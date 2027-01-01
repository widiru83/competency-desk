import { buildQuestion } from './helpers.mjs';

const REF_URLS = {
  'ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model':
    'https://www.iso.org/iso-31000-risk-management.html',
  'NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments':
    'https://csrc.nist.gov/pubs/sp/800/30/r1/final',
};

const ISO_REF =
  'ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model';
const ISO_VER = '2018 / 2020';
const NIST_REF = 'NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments';
const NIST_VER = 'Rev. 1';

const RAW_ERM_QUESTIONS = [
  // ================= 1. risk_gov (13 items: 0001–0013) =================
  {
    domainKey: 'risk_gov',
    subdomain: 'ISO 31000 Principles',
    learningObjective:
      'ERM-RG-01: Apply the ISO 31000 value creation and protection principle to enterprise risk work',
    competency: 'Risk Principles',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-iso-principles-lng-terminal',
    decisionProblem:
      'Reframing an LNG terminal risk office perceived as a compliance roadblock into a value-enabling discipline.',
    reasoningPattern:
      'ISO 31000 centers risk management on creating and protecting value by informing real decisions iteratively rather than freezing static registers.',
    stemEn:
      'Liquefied natural gas terminal executives complain that their risk register merely delays berth expansions without sharpening decisions. Under ISO 31000 principles, which orientation best corrects this perception?',
    stemId:
      'Eksekutif terminal gas alam cair menilai daftar risiko hanya menunda ekspansi dermaga tanpa mempertajam keputusan. Menurut prinsip ISO 31000, orientasi mana yang paling tepat untuk memperbaikinya?',
    choices: [
      {
        en: 'Embed dynamic risk insights into berth planning to create and protect value.',
        id: 'Tanamkan wawasan risiko dinamis dalam rencana dermaga untuk melindungi nilai.',
        rationaleEn:
          'Correct: ISO 31000 states that creating and protecting value is the overarching purpose, achieved by integrating dynamic risk input into decisions.',
        rationaleId:
          'Benar: ISO 31000 menegaskan tujuan utama adalah menciptakan dan melindungi nilai melalui integrasi wawasan risiko dinamis dalam keputusan.',
        isCorrect: true,
      },
      {
        en: 'Freeze the berth register for three years so annual compliance audits stay identical.',
        id: 'Bekukan daftar risiko dermaga selama tiga tahun agar audit tahunan tetap seragam.',
        rationaleEn:
          'Freezing the register contradicts the dynamic principle, leaving berth expansion blind to changing LNG tanker traffic and weather.',
        rationaleId:
          'Membekukan daftar risiko bertentangan dengan prinsip dinamis dan mengabaikan perubahan lalu lintas kapal serta cuaca laut.',
        isCorrect: false,
      },
      {
        en: 'Route every minor jetty maintenance ticket through the chief executive for signature.',
        id: 'Salurkan setiap tiket perawatan dermaga kecil kepada direktur utama untuk tanda tangan.',
        rationaleEn:
          'Centralizing routine maintenance slows operations without tying risk depth to decision materiality or value protection.',
        rationaleId:
          'Memusatkan perawatan rutin justru menghambat operasi tanpa menyesuaikan kedalaman kajian dengan materialitas keputusan.',
        isCorrect: false,
      },
      {
        en: 'Eliminate qualitative judgment and retain berth risks only when loss history exists.',
        id: 'Hapus penilaian kualitatif dan catat risiko dermaga hanya bila pernah terjadi rugi.',
        rationaleEn:
          'Ignoring low-frequency, high-severity LNG hazards until losses occur leaves value unprotected against foreseeable tail events.',
        rationaleId:
          'Mengabaikan bahaya LNG berfrekuensi rendah namun berdampak besar hingga kerugian terjadi membuat nilai terminal tidak terlindungi.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'ISO 31000 frames risk management as iterative, structured, dynamic, and integrated into decision-making so it creates and protects organizational value rather than producing static compliance paperwork.',
    explanationId:
      'ISO 31000 menempatkan manajemen risiko sebagai proses dinamis dan terintegrasi dalam pengambilan keputusan guna menciptakan serta melindungi nilai organisasi, bukan sekadar dokumen kepatuhan statis.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'ISO 31000 Principles — Value Creation and Dynamic Integration',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'ISO 31000 Framework & Leadership',
    learningObjective:
      'ERM-RG-02: Evaluate leadership accountability in embedding an ISO 31000 risk framework',
    competency: 'Framework Design',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-framework-leadership-orthopedic-implant',
    decisionProblem:
      'Addressing stalled risk framework adoption inside an orthopedic implant manufacturer where division heads treat risk reviews as optional.',
    reasoningPattern:
      'Leadership and commitment drive ISO 31000 framework effectiveness by tying mandates, resource allocation, and decision accountability directly to line executives.',
    stemEn:
      'Orthopedic implant makers launched an enterprise risk framework, yet machining and sterilization directors skip quarterly reviews and assign junior clerks to update registers. What should the executive team do first?',
    stemId:
      'Produsen implan ortopedi meluncurkan kerangka risiko perusahaan, tetapi direktur pemesinan dan sterilisasi melewatkan tinjauan kuartalan dan menugaskan staf junior. Apa langkah awal jajaran eksekutif?',
    choices: [
      {
        en: 'Mandate director-level accountability tied to product release budgets and oversight.',
        id: 'Tetapkan akuntabilitas direktur yang terkait anggaran rilis produk dan pengawasan.',
        rationaleEn:
          'Correct: ISO 31000 places leadership and commitment at the center of the framework, requiring top management to assign authority, accountability, and resources to line leaders.',
        rationaleId:
          'Benar: ISO 31000 menempatkan kepemimpinan dan komitmen di pusat kerangka kerja dengan menugaskan wewenang, akuntabilitas, serta sumber daya kepada pimpinan lini.',
        isCorrect: true,
      },
      {
        en: 'Upgrade the spreadsheet template into a cloud dashboard with brighter color coding.',
        id: 'Perbarui templat lembar kerja menjadi dasbor awan dengan pewarnaan lebih cerah.',
        rationaleEn:
          'Visual software refreshes cannot fix missing executive sponsorship or delegated authority across machining and sterilization units.',
        rationaleId:
          'Pembaruan visual perangkat lunak tidak dapat menggantikan sponsor eksekutif dan akuntabilitas yang hilang di unit produksi.',
        isCorrect: false,
      },
      {
        en: 'Shift sterilization and machining risk ownership fully to the central risk secretary.',
        id: 'Alihkan kepemilikan risiko sterilisasi dan pemesinan sepenuhnya ke sekretaris risiko.',
        rationaleEn:
          'Transferring ownership to a central coordinator breaks line accountability because clerks and coordinators lack operational control over implants.',
        rationaleId:
          'Memindahkan kepemilikan ke koordinator pusat merusak akuntabilitas lini karena tim pusat tidak mengendalikan operasi pabrik.',
        isCorrect: false,
      },
      {
        en: 'Suspend quarterly implant risk reviews until regulators issue a formal warning letter.',
        id: 'Tangguhkan tinjauan risiko implan kuartalan hingga regulator mengirim surat peringatan.',
        rationaleEn:
          'Waiting for regulatory citations erodes patient safety and demonstrates failed leadership commitment under the framework.',
        rationaleId:
          'Menunggu teguran regulator membahayakan keselamatan pasien serta mencerminkan lemahnya komitmen kepemimpinan kerangka risiko.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Under ISO 31000, the framework hinges on leadership and commitment: top management must issue clear mandates, integrate risk into operational budgets and decisions, and hold unit leaders accountable.',
    explanationId:
      'Dalam ISO 31000, keberhasilan kerangka kerja bertumpu pada kepemimpinan dan komitmen manajemen puncak dalam menetapkan mandat, sumber daya, serta akuntabilitas langsung pimpinan unit.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'ISO 31000 Framework — Leadership, Integration, and Accountability',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Scope, Context & Risk Criteria',
    learningObjective:
      'ERM-RG-03: Distinguish internal and external context factors when setting ISO 31000 risk criteria',
    competency: 'Context & Criteria',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-scope-context-electric-utility',
    decisionProblem:
      'Diagnosing why a regional electric utility ranked substation wildfire risk inconsistently across three service territories.',
    reasoningPattern:
      'Risk criteria must be defined upfront using shared external and internal context so ratings mean the same thing across units before assessments begin.',
    stemEn:
      'Regional electric utility planners notice three districts score identical substation wildfire exposures as low, medium, and critical during budget ranking. Which missing process step most directly causes this discrepancy?',
    stemId:
      'Perencana utilitas listrik daerah menemukan tiga distrik menilai paparan kebakaran gardu yang identik sebagai rendah, sedang, dan kritis saat menyusun anggaran. Langkah proses mana yang hilang sehingga memicu selisih ini?',
    choices: [
      {
        en: 'Defining uniform scope, context, and risk criteria before districts score exposures.',
        id: 'Menetapkan ruang lingkup, konteks, dan kriteria risiko seragam sebelum penilaian.',
        rationaleEn:
          'Correct: ISO 31000 establishes scope, context, and explicit consequence/likelihood criteria prior to risk assessment so district comparisons remain calibrated.',
        rationaleId:
          'Benar: ISO 31000 mewajibkan penetapan ruang lingkup, konteks, dan kriteria dampak serta kemungkinan secara seragam sebelum asesmen dimulai.',
        isCorrect: true,
      },
      {
        en: 'Outsourcing wildfire vegetation clearing to a single regional forestry contractor.',
        id: 'Menyerahkan pemangkasan vegetasi jalur listrik ke satu kontraktor kehutanan daerah.',
        rationaleEn:
          'Selecting a clearing contractor changes treatment execution later; it does not resolve uncalibrated scoring scales across districts.',
        rationaleId:
          'Penunjukan kontraktor mengubah eksekusi mitigasi di hilir, tetapi tidak memperbaiki ketiadaan kalibrasi skala penilaian antardistrik.',
        isCorrect: false,
      },
      {
        en: 'Buying extra liability insurance for the district that assigned the critical rating.',
        id: 'Membeli asuransi tanggung gugat tambahan bagi distrik berperingkat kritis tersebut.',
        rationaleEn:
          'Purchasing insurance reacts to an uncalibrated label and could starve higher-exposure districts that under-scored identical hazards.',
        rationaleId:
          'Membeli asuransi berdasarkan label belum terkalibrasi berisiko salah mengalokasikan dana ke distrik yang tidak paling rentan.',
        isCorrect: false,
      },
      {
        en: 'Merging all district registers into one PDF archive without revising scale definitions.',
        id: 'Menggabungkan semua daftar distrik menjadi satu arsip PDF tanpa merevisi definisi.',
        rationaleEn:
          'Concatenating uncalibrated district sheets preserves conflicting scoring meanings inside a larger document.',
        rationaleId:
          'Menyatukan dokumen tanpa menyelaraskan definisi skala hanya menyalin ketidakkonsistenan peringkat ke dalam satu berkas.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Establishing scope, internal/external context, and explicit risk criteria (consequence bands, time horizons, likelihood anchors) precedes assessment so cross-unit prioritization stays comparable.',
    explanationId:
      'Penetapan ruang lingkup, konteks internal/eksternal, serta kriteria risiko yang eksplisit mendahului asesmen agar pembandingan lintas unit usaha konsisten dan dapat diaudit.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'ISO 31000 Process — Establishing Scope, Context, and Criteria',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'COSO ERM Strategy Integration',
    learningObjective:
      'ERM-RG-04: Apply COSO ERM strategy-setting integration when evaluating expansion alternatives',
    competency: 'Strategy & Risk',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-coso-strategy-ferry-operator',
    decisionProblem:
      'Identifying where COSO ERM expects risk assessment to enter a passenger ferry operator route-expansion decision.',
    reasoningPattern:
      'COSO ERM embeds risk evaluation directly inside strategy and objective-setting—examining the risk of alternative strategies and misalignment—not merely after a strategy is locked.',
    stemEn:
      'Passenger ferry operator directors approve an overnight high-speed route solely from revenue forecasts, asking the risk team to catalog vessel hazards only after signing charter leases. Which COSO ERM component is violated?',
    stemId:
      'Direksi operator feri penumpang menyetujui rute cepat malam semata-mata dari proyeksi pendapatan dan meminta tim risiko mendata bahaya setelah sewa kapal ditandatangani. Komponen COSO ERM mana yang terabaikan?',
    choices: [
      {
        en: 'Strategy and objective-setting, evaluating risk across route choices upfront.',
        id: 'Strategi dan penetapan tujuan, yang menilai risiko tiap opsi bisnis sejak awal.',
        rationaleEn:
          'Correct: COSO ERM integrates risk into strategy and objective-setting—testing alternative route options, business context, and objective alignment before locking lease commitments.',
        rationaleId:
          'Benar: COSO ERM mengintegrasikan risiko ke dalam strategi dan penetapan tujuan agar alternatif rute serta keselarasan tujuan diuji sebelum kontrak dikunci.',
        isCorrect: true,
      },
      {
        en: 'Annual statutory payroll reconciliation performed by the maritime accounting office.',
        id: 'Rekonsiliasi gaji tahunan wajib yang dijalankan kantor akuntansi maritim perusahaan.',
        rationaleEn:
          'Payroll reconciliation is a financial reporting control unrelated to pre-commitment strategic route selection.',
        rationaleId:
          'Rekonsiliasi gaji merupakan kontrol akuntansi keuangan yang tidak berkaitan dengan evaluasi risiko opsi strategi rute.',
        isCorrect: false,
      },
      {
        en: 'Vessel hull-paint warranty tracking managed by dockyard maintenance supervisors.',
        id: 'Pelacakan garansi cat lambung kapal yang dikelola pengawas perawatan galangan.',
        rationaleEn:
          'Tracking dockyard warranties is a narrow asset-maintenance task rather than a COSO ERM component for strategy evaluation.',
        rationaleId:
          'Pelacakan garansi cat lambung adalah tugas perawatan aset teknis, bukan komponen COSO ERM untuk pemilihan strategi.',
        isCorrect: false,
      },
      {
        en: 'Post-launch passenger loyalty surveys distributed six months after route opening.',
        id: 'Survei loyalitas penumpang yang disebar enam bulan setelah rute baru beroperasi.',
        rationaleEn:
          'Post-launch satisfaction surveys happen well after irreversible charter commitments and cannot substitute for upfront strategic risk testing.',
        rationaleId:
          'Survei pascapeluncuran berlangsung jauh setelah komitmen sewa terkunci sehingga tidak menggantikan uji risiko strategi awal.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'COSO ERM comprises five interrelated components: Governance & Culture; Strategy & Objective-Setting; Performance; Review & Revision; and Information, Communication & Reporting—requiring risk evaluation while weighing strategic alternatives.',
    explanationId:
      'Lima komponen COSO ERM mencakup Tata Kelola & Budaya, Strategi & Penetapan Tujuan, Kinerja, Tinjauan & Revisi, serta Informasi, Komunikasi & Pelaporan—menuntut evaluasi risiko saat menimbang pilihan strategi.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'COSO ERM Framework — Five Components and Strategy Integration',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'IIA Three Lines Model',
    learningObjective:
      'ERM-RG-05: Protect third-line internal audit independence under the IIA Three Lines Model',
    competency: 'Three Lines Independence',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-three-lines-reinsurer',
    decisionProblem:
      'Resolving a proposed dual role where Internal Audit sets underwriting limits and later audits compliance with them.',
    reasoningPattern:
      'Under the IIA Three Lines Model, Internal Audit (third line) provides independent assurance and must not assume management accountability for owning risks or designing/executing controls.',
    stemEn:
      'Specialty reinsurer executives short on actuaries propose that the head of Internal Audit personally approve catastrophe treaty limits for 18 months while retaining assurance audits over underwriting. How should the board respond?',
    stemId:
      'Eksekutif reasuransi spesialis yang kekurangan aktuaris mengusulkan kepala Audit Internal menyetujui batas traktat bencana selama 18 bulan sambil tetap mengaudit penjaminan emisi. Bagaimana sikap dewan yang tepat?',
    choices: [
      {
        en: 'Decline the dual role so Internal Audit keeps independence from management decisions.',
        id: 'Tolak peran ganda agar Audit Internal tetap independen dari keputusan manajemen.',
        rationaleEn:
          'Correct: Under the IIA Three Lines Model, approving treaty limits is first- or second-line management duty; performing it destroys third-line objectivity when auditing underwriting.',
        rationaleId:
          'Benar: Menurut Model Tiga Lini IIA, menyetujui batas traktat adalah tugas manajemen lini pertama/kedua yang merusak objektivitas audit lini ketiga.',
        isCorrect: true,
      },
      {
        en: 'Approve the dual role permanently as long as the auditor discloses it in footnotes.',
        id: 'Setujui peran ganda secara tetap asalkan auditor mencantumkannya di catatan kaki.',
        rationaleEn:
          'Disclosure does not cure a fundamental self-review conflict where Internal Audit assures limits it personally authorized.',
        rationaleId:
          'Pengungkapan tidak menghilangkan benturan telaah diri ketika Audit Internal memeriksa batas risiko yang disetujuinya sendiri.',
        isCorrect: false,
      },
      {
        en: 'Move catastrophe treaty pricing fully inside Internal Audit with no actuarial team.',
        id: 'Pindahkan seluruh penetapan harga traktat bencana ke Audit Internal tanpa aktuaris.',
        rationaleEn:
          'Shifting commercial pricing into the third line collapses both operational capability and independent assurance across the reinsurer.',
        rationaleId:
          'Menempatkan penentuan harga komersial di lini ketiga meruntuhkan kapabilitas bisnis sekaligus menghapus fungsi asuransi independen.',
        isCorrect: false,
      },
      {
        en: 'Replace board oversight of underwriting limits with an anonymous broker poll.',
        id: 'Ganti pengawasan dewan atas batas traktat dengan jajak pendapat pialang anonim.',
        rationaleEn:
          'External broker polls introduce conflict of interest and cannot replace internal accountability or independent third-line assurance.',
        rationaleId:
          'Jajak pendapat pialang menimbulkan benturan kepentingan dan tidak dapat menggantikan akuntabilitas manajemen maupun audit independen.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'The IIA Three Lines Model separates management roles (first line delivering value and owning risk; second line advising, monitoring, and challenging) from third-line Internal Audit, whose independence requires freedom from operational decision ownership.',
    explanationId:
      'Model Tiga Lini IIA memisahkan peran manajemen (lini pertama pemilik risiko operasional dan lini kedua pengawas/pendamping) dari lini ketiga Audit Internal yang wajib bebas dari kewenangan operasional.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'IIA Three Lines Model — Role Separation and Audit Independence',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Appetite, Tolerance & Capacity',
    learningObjective:
      'ERM-RG-06: Differentiate risk capacity, risk appetite, and risk tolerance in institutional planning',
    competency: 'Risk Appetite',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-appetite-tolerance-capacity-flood',
    decisionProblem:
      'Correctly matching three flood-authority dollar thresholds to capacity, appetite, and tolerance.',
    reasoningPattern:
      'Capacity is the maximum risk an entity can bear without violating viability/solvency; appetite is the amount it is willing to pursue; tolerance is the acceptable variance around specific objectives.',
    stemEn:
      'Municipal flood-control authority leaders set three figures: $90M debt-covenant limit, $40M target annual reserve drawdown to fund levees, and ±$5M variance allowed per drainage basin. Which sequence correctly maps capacity, appetite, and tolerance?',
    stemId:
      'Otoritas pengendalian banjir menetapkan tiga angka: batas kovenan utang $90 juta, target cadangan tahunan $40 juta untuk tanggul, dan deviasi ±$5 juta per daerah aliran. Urutan mana yang tepat untuk kapasitas, selera, dan toleransi risiko?',
    choices: [
      {
        en: 'Capacity $90M, appetite $40M, and basin-level tolerance ±$5M.',
        id: 'Kapasitas $90 juta, selera $40 juta, dan toleransi ±$5 juta.',
        rationaleEn:
          'Correct: Capacity ($90M) is the hard viability ceiling; appetite ($40M) is the chosen broad exposure; tolerance (±$5M) is the operational variance band around each objective.',
        rationaleId:
          'Benar: Kapasitas ($90 juta) adalah batas daya tahan maksimum; selera ($40 juta) adalah eksposur yang dipilih; toleransi (±$5 juta) adalah rentang deviasi tiap target.',
        isCorrect: true,
      },
      {
        en: 'Capacity $40M, appetite $90M, and basin-level tolerance ±$5M.',
        id: 'Kapasitas $40 juta, selera $90 juta, dan toleransi ±$5 juta.',
        rationaleEn:
          'Appetite cannot sustainably exceed hard debt-covenant capacity; reversing $90M and $40M breaches solvency thresholds by design.',
        rationaleId:
          'Selera risiko tidak boleh melampaui kapasitas batas utang; menukar $90 juta dan $40 juta melanggar batas ketahanan finansial.',
        isCorrect: false,
      },
      {
        en: 'Capacity ±$5M, appetite $40M, and basin-level tolerance $90M.',
        id: 'Kapasitas ±$5 juta, selera $40 juta, dan toleransi $90 juta.',
        rationaleEn:
          'The narrow ±$5M operational band is tolerance around basin targets, not the entity-wide maximum covenant capacity of $90M.',
        rationaleId:
          'Rentang sempit ±$5 juta adalah toleransi deviasi operasional, bukan kapasitas maksimum kovenan utang sebesar $90 juta.',
        isCorrect: false,
      },
      {
        en: 'Capacity $90M, appetite ±$5M, and basin-level tolerance $40M.',
        id: 'Kapasitas $90 juta, selera ±$5 juta, dan toleransi $40 juta.',
        rationaleEn:
          'This reverses strategic risk appetite ($40M) with the localized variance limit (±$5M) around basin budgets.',
        rationaleId:
          'Pemetaan ini menukar selera risiko strategis ($40 juta) dengan batas deviasi lokal (±$5 juta) pada anggaran daerah aliran.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Risk capacity defines the absolute ceiling before covenants or solvency break; risk appetite states the broader exposure the board chooses to accept pursuing objectives; risk tolerance sets measurable variance bands around specific targets.',
    explanationId:
      'Kapasitas risiko adalah batas maksimum daya tahan organisasi; selera risiko adalah tingkat eksposur yang dipilih untuk mencapai sasaran; toleransi risiko adalah batas deviasi operasional di sekitar target tertentu.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'COSO ERM — Risk Capacity, Appetite, and Tolerance Definitions',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Board Risk Committee Mandate',
    learningObjective:
      'ERM-RG-07: Distinguish board risk committee oversight from executive day-to-day risk management',
    competency: 'Board Oversight',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-board-committee-grain-coop',
    decisionProblem:
      'Defining the right charter scope for a grain export cooperative board risk committee versus its trading desk managers.',
    reasoningPattern:
      'Board risk committees set policy direction, approve appetite statements, and challenge management assurance—they do not execute individual operational trades or daily hedge tickets.',
    stemEn:
      'Grain export cooperative directors draft a charter for their new Board Risk Committee and debate whether directors should sign individual wheat-barge hedging tickets each morning. Which charter boundary is sound?',
    stemId:
      'Direktur koperasi ekspor biji-bijian menyusun piagam Komite Risiko Dewan dan memperdebatkan apakah direksi harus meneken tiket lindung nilai tongkang gandum tiap pagi. Batas piagam mana yang tepat?',
    choices: [
      {
        en: 'Approve hedge-limit policy and oversee breaches while managers sign daily tickets.',
        id: 'Setujui kebijakan batas lindung nilai dan awasi pelanggaran saat manajer bertindak.',
        rationaleEn:
          'Correct: The board committee sets appetite, approves risk policy limits, and monitors compliance, while executive management runs daily wheat hedging within delegated limits.',
        rationaleId:
          'Benar: Komite dewan menetapkan kebijakan dan batas selera serta mengawasi kepatuhan, sedangkan manajemen mengeksekusi transaksi harian sesuai delegasi.',
        isCorrect: true,
      },
      {
        en: 'Require three non-executive directors to co-sign every daily grain hedge ticket.',
        id: 'Wajibkan tiga direktur non-eksekutif ikut meneken setiap tiket lindung nilai harian.',
        rationaleEn:
          'Micromanaging daily hedge tickets blurs oversight with management execution and introduces dangerous delay in volatile grain markets.',
        rationaleId:
          'Mencampuri tiket transaksi harian mengaburkan batas pengawasan dan eksekusi serta memperlambat respons pada volatilitas harga biji-bijian.',
        isCorrect: false,
      },
      {
        en: 'Delegate appetite-limit approval entirely to junior elevator grain dispatch clerks.',
        id: 'Serahkan persetujuan batas selera risiko sepenuhnya ke staf pengirim gudang biji.',
        rationaleEn:
          'Dispatch clerks lack enterprise capital visibility and authority to set board-level risk appetite policies.',
        rationaleId:
          'Staf pengirim tidak memiliki visibilitas permodalan maupun kewenangan untuk menetapkan batas selera risiko tingkat dewan.',
        isCorrect: false,
      },
      {
        en: 'Exclude commodity-price limits from the charter and review only office fire drills.',
        id: 'Keluarkan batas harga komoditas dari piagam dan tinjau latihan kebakaran kantor saja.',
        rationaleEn:
          'Omitting core commodity exposures leaves the cooperative’s largest existential financial risk outside board oversight.',
        rationaleId:
          'Mengabaikan eksposur harga komoditas membuat risiko finansial terbesar koperasi berada di luar pengawasan komite dewan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective board risk committees exercise strategic oversight—approving risk appetite, policies, and escalation rules—while leaving transactional execution to management under clear delegation.',
    explanationId:
      'Komite risiko dewan menjalankan pengawasan strategis melalui persetujuan selera risiko, kebijakan, dan aturan pelaporan, sambil menyerahkan eksekusi harian kepada manajemen sesuai delegasi.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Board Risk Committee Charter and Management Delegation',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Risk Culture & Incentives',
    learningObjective:
      'ERM-RG-08: Diagnose incentive-driven risk culture failures in high-throughput operations',
    competency: 'Risk Culture',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'complex_case',
    scenarioFamily: 'erm-culture-incentives-semi-test',
    decisionProblem:
      'Fixing wafer-test quality shortcuts triggered by bonus formulas that reward raw unit volume over escape-defect risk.',
    reasoningPattern:
      'Risk culture reflects actual behaviors shaped by performance incentives, psychological safety, and leadership signals—not poster slogans or handbook attestations alone.',
    stemEn:
      'Semiconductor test house engineers face bonuses tied 100% to hourly wafer throughput; anonymous surveys reveal operators skip marginal burn-in retests to protect shifts, despite signed ethics posters. What structural fix addresses the root cause?',
    stemId:
      'Insinyur rumah uji semikonduktor menerima bonus 100% dari keluaran wafer per jam; survei anonim mengungkap operator melewati uji ulang burn-in meski poster etika telah ditandatangani. Perbaikan struktural mana yang mengatasi akar masalah?',
    choices: [
      {
        en: 'Rebalance bonus formulas with defect-escape penalties and protect stop-line calls.',
        id: 'Seimbangkan rumus bonus dengan penalti cacat lolos serta lindungi penghentian lini.',
        rationaleEn:
          'Correct: Aligning compensation with risk-adjusted quality metrics and protecting staff who halt suspect wafer lots corrects the behavioral incentive driving skipped retests.',
        rationaleId:
          'Benar: Menyelaraskan insentif dengan metrik mutu berbasis risiko dan melindungi staf yang menghentikan lot cacat memperbaiki akar perilaku jalan pintas.',
        isCorrect: true,
      },
      {
        en: 'Circulate a longer annual handbook attestation promising zero testing shortcuts.',
        id: 'Edarkan pernyataan tahunan lebih panjang yang menjanjikan nol jalan pintas pengujian.',
        rationaleEn:
          'Additional paperwork ignores the monetary bonus conflict that already persuaded operators to bypass burn-in checks.',
        rationaleId:
          'Dokumen pernyataan baru mengabaikan konflik insentif finansial yang mendorong operator melewati pengujian ulang burn-in.',
        isCorrect: false,
      },
      {
        en: 'Raise hourly throughput targets by another 15% to offset occasional customer returns.',
        id: 'Naikkan target keluaran per jam sebesar 15% lagi guna menutup biaya retur pelanggan.',
        rationaleEn:
          'Intensifying pure volume targets accelerates skipped burn-in retests, magnifying warranty liability and customer defection risk.',
        rationaleId:
          'Memperberat target volume murni justru memperparah jalan pintas pengujian serta memperbesar klaim garansi dan kehilangan pelanggan.',
        isCorrect: false,
      },
      {
        en: 'Shut down the anonymous survey channel so conflicting morale scores stop appearing.',
        id: 'Tutup kanal survei anonim agar skor moral yang bertentangan tidak lagi muncul.',
        rationaleEn:
          'Suppressing upward warning channels worsens blind spots and destroys psychological safety across the test floor.',
        rationaleId:
          'Menutup saluran pelaporan anonim memperburuk titik buta manajemen dan menghancurkan rasa aman psikologis para operator.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Risk culture is driven by what leaders reward, tolerate, and punish. Realigning compensation formulas with risk-adjusted outcomes and safeguarding stop-work authority fixes systemic shortcuts far more effectively than ethics slogans.',
    explanationId:
      'Budaya risiko dibentuk oleh apa yang diberi penghargaan dan ditoleransi pimpinan. Penyesuaian rumus bonus dan perlindungan wewenang penghentian lini jauh lebih efektif ketimbang slogan etika.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'COSO ERM — Desired Culture, Incentives, and Behavioral Signals',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Emerging & Strategic Risk Oversight',
    learningObjective:
      'ERM-RG-09: Structure emerging-risk horizon scanning beyond historical loss registers',
    competency: 'Emerging Risks',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-emerging-risk-vaccine-coldchain',
    decisionProblem:
      'Detecting slow-moving regulatory and refrigerant phase-out shifts invisible in a distributor’s 12-month incident log.',
    reasoningPattern:
      'Emerging risks lack stable historical frequency data, so oversight relies on horizon scanning, weak-signal monitoring, external trend indicators, and cross-functional scenario workshops.',
    stemEn:
      'Cold-chain vaccine distributor managers rely purely on trailing 12-month spoilage logs to refresh their enterprise register, missing a pending regional ban on synthetic refrigerants. Which practice closes this strategic blind spot?',
    stemId:
      'Manajer distributor vaksin rantai dingin hanya memakai catatan kerusakan 12 bulan terakhir untuk memperbarui daftar risiko, sehingga melewatkan larangan refrigeran sintetis. Praktik mana yang menutup titik buta strategis ini?',
    choices: [
      {
        en: 'Add structured horizon scanning covering regulatory drafts and refrigerant tech shifts.',
        id: 'Tambahkan pemindaian cakrawala terstruktur atas draf regulasi dan tren refrigeran.',
        rationaleEn:
          'Correct: Emerging risks lack internal loss history; tracking draft treaties, supply transitions, and weak external signals surfaces strategic exposures before bans take effect.',
        rationaleId:
          'Benar: Risiko baru belum memiliki histori kerugian internal sehingga perlu pemindaian draf regulasi, perubahan teknologi, dan sinyal eksternal sejak dini.',
        isCorrect: true,
      },
      {
        en: 'Extend the trailing spoilage log window from 12 months back to 10 historical years.',
        id: 'Perpanjang rentang catatan kerusakan historis dari 12 bulan menjadi 10 tahun lalu.',
        rationaleEn:
          'Looking further backward reveals past equipment failures, not unprecedented upcoming phase-outs of synthetic cooling gases.',
        rationaleId:
          'Melihat lebih jauh ke belakang hanya memotret kerusakan masa lalu, bukan larangan regulasi baru atas gas pendingin sintetis.',
        isCorrect: false,
      },
      {
        en: 'Remove strategic threats lacking exact historical probabilities from board agendas.',
        id: 'Hapus ancaman strategis tanpa probabilitas historis pasti dari agenda rapat dewan.',
        rationaleEn:
          'Requiring actuarial precision before raising an emerging threat guarantees strategic surprise on pending policy transitions.',
        rationaleId:
          'Menuntut angka probabilitas pasti sebelum melapor memastikan organisasi selalu terlambat mengantisipasi perubahan kebijakan baru.',
        isCorrect: false,
      },
      {
        en: 'Assign warehouse forklift drivers to track international environmental treaty negotiations.',
        id: 'Tugaskan pengemudi forklift gudang untuk memantau perundingan perjanjian lingkungan.',
        rationaleEn:
          'Forklift operators lack regulatory-intelligence scope; horizon scanning requires cross-functional legal, engineering, and supply-chain input.',
        rationaleId:
          'Operator forklift tidak memiliki akses intelijen regulasi; pemindaian butuh kolaborasi hukum, teknik, dan rantai pasok.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Because emerging risks evolve rapidly without reliable past loss data, ERM programs combine trailing registers with dedicated horizon scanning, external policy watchlists, and exploratory workshops.',
    explanationId:
      'Karena risiko baru belum memiliki histori kerugian yang stabil, program ERM memadukan daftar risiko historis dengan pemindaian cakrawala, pemantauan kebijakan eksternal, dan lokakarya eksploratif.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Emerging Risk Identification and Strategic Horizon Scanning',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Enterprise Risk Taxonomy',
    learningObjective:
      'ERM-RG-10: Apply a harmonized risk taxonomy to enable clean enterprise aggregation',
    competency: 'Risk Taxonomy',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-taxonomy-mining-haul-fleet',
    decisionProblem:
      'Preventing double-counting and missing categories when three mine sites label tire-blowout downtime differently.',
    reasoningPattern:
      'A mutually exclusive, collectively exhaustive (MECE) risk taxonomy ensures consistent labeling across subsidiaries so corporate aggregation reflects real exposure rather than naming quirks.',
    stemEn:
      'Mining haul-fleet operator sites report identical haul-truck tire blowouts as "safety," "fleet vendor delay," and "ore shortfall," distorting consolidated board totals. Which intervention best resolves the reporting overlap?',
    stemId:
      'Tiga tambang operator armada truk melaporkan ledakan ban identik sebagai "keselamatan," "keterlambatan vendor," dan "kekurangan bijih," sehingga merusak total laporan dewan. Intervensi mana yang paling tepat?',
    choices: [
      {
        en: 'Publish a MECE risk taxonomy separating root cause, event, and impact tags cleanly.',
        id: 'Terbitkan taksonomi risiko MECE yang memisahkan tag sebab, kejadian, dan dampak.',
        rationaleEn:
          'Correct: Harmonizing definitions and tagging cause, event, and consequence separately stops three sites from counting one mechanical failure under conflicting buckets.',
        rationaleId:
          'Benar: Menyelaraskan definisi serta memisahkan label sebab, kejadian, dan dampak mencegah penghitungan ganda lintas tambang.',
        isCorrect: true,
      },
      {
        en: 'Sum all three site categories together as separate threats in the executive deck.',
        id: 'Jumlahkan ketiga kategori lokasi tersebut sebagai ancaman terpisah pada laporan.',
        rationaleEn:
          'Adding differently named entries for the same hazard triples apparent frequency and misallocates capital across mine sites.',
        rationaleId:
          'Menjumlahkan label berbeda untuk kejadian serupa melipatgandakan frekuensi semu dan mengacaukan alokasi anggaran tambang.',
        isCorrect: false,
      },
      {
        en: 'Let each mine superintendent invent local labels as long as quarterly totals drop.',
        id: 'Biarkan tiap kepala tambang membuat label lokal selama total angka kuartalan turun.',
        rationaleEn:
          'Ad-hoc labeling masks risk migration and prevents corporate benchmarking across haul fleets.',
        rationaleId:
          'Label bebas menyembunyikan perpindahan risiko dan menghambat perbandingan kinerja keselamatan antararmada tambang.',
        isCorrect: false,
      },
      {
        en: 'Classify every operational stoppage under financial liquidity risk to shrink charts.',
        id: 'Kelompokkan seluruh penghentian operasi ke risiko likuiditas demi meringkas grafik.',
        rationaleEn:
          'Collapsing distinct hazards into one catch-all liquidity label destroys visibility into fleet maintenance root causes.',
        rationaleId:
          'Menyatukan semua bahaya ke satu kategori likuiditas menghapus visibilitas akar masalah perawatan ban dan armada.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'A harmonized MECE enterprise risk taxonomy standardizes category boundaries and distinguishes causal drivers from events and downstream impacts, enabling accurate portfolio roll-ups.',
    explanationId:
      'Taksonomi risiko MECE yang seragam menstandarkan batas kategori serta memisahkan pemicu sebab, kejadian, dan dampak sehingga agregasi portofolio tetap akurat.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Taxonomy Harmonization and Cause-Event-Impact Coding',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Escalation Criteria & Protocols',
    learningObjective:
      'ERM-RG-11: Design objective risk escalation triggers and timelines for threshold breaches',
    competency: 'Threshold Triggers',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-escalation-criteria-cocoa-processor',
    decisionProblem:
      'Eliminating hesitation over when warehouse humidity breaches require notifying senior executives at a cocoa processor.',
    reasoningPattern:
      'Clear trigger thresholds pair quantitative metrics, named recipients, response SLAs, and interim containment steps so urgent threats move promptly without ad-hoc debate.',
    stemEn:
      'Cocoa processing cooperative warehouse leads debate for five days before notifying executives about mold-inducing humidity spikes because policy only says "report serious incidents promptly." Which policy rewrite prevents future delay?',
    stemId:
      'Kepala gudang koperasi pengolah kakao berdebat lima hari sebelum melapor soal lonjakan kelembapan pemicu jamur karena kebijakan hanya menyebut "lapor insiden serius segera." Revisi mana yang mencegah keterlambatan serupa?',
    choices: [
      {
        en: 'Specify humidity thresholds, exact notification SLAs, recipients, and triage steps.',
        id: 'Tetapkan ambang kelembapan, SLA pelaporan pasti, penerima, serta langkah triase.',
        rationaleEn:
          'Correct: Objective trigger levels tied to time-bound SLAs and named roles remove ambiguity and prevent multi-day debates while beans spoil.',
        rationaleId:
          'Benar: Ambang objektif yang terhubung dengan SLA waktu serta penerima jelas menghapus keraguan dan mencegah perdebatan berlarut saat biji kakao rusak.',
        isCorrect: true,
      },
      {
        en: 'Replace "serious incidents" with "unusual events" while keeping timelines unwritten.',
        id: 'Ganti frasa "insiden serius" menjadi "kejadian tak biasa" tanpa batas waktu tertulis.',
        rationaleEn:
          'Swapping one vague adjective for another leaves leads arguing about severity thresholds and response urgency.',
        rationaleId:
          'Mengganti satu istilah kabur dengan istilah kabur lain tidak menyelesaikan perdebatan ambang bahaya maupun batas waktu lapor.',
        isCorrect: false,
      },
      {
        en: 'Hold humidity alerts until the next scheduled annual cooperative general assembly.',
        id: 'Tahan peringatan kelembapan hingga rapat umum tahunan koperasi berikutnya tiba.',
        rationaleEn:
          'Annual assembly reporting is far too slow for biological mold growth that ruins export cocoa lots within days.',
        rationaleId:
          'Pelaporan tahunan jauh terlalu lambat untuk mencegah pertumbuhan jamur yang merusak stok kakao ekspor dalam hitungan hari.',
        isCorrect: false,
      },
      {
        en: 'Fine warehouse leads automatically whenever they submit an early humidity alert.',
        id: 'Denda kepala gudang secara otomatis setiap kali mengirim peringatan kelembapan dini.',
        rationaleEn:
          'Penalizing early warnings punishes transparency and encourages staff to hide deteriorating storage conditions.',
        rationaleId:
          'Mendenda pelapor awal menghukum transparansi dan mendorong staf menyembunyikan penurunan kondisi penyimpanan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective threshold criteria replace subjective wording with measurable numeric triggers, maximum notification windows, named accountable recipients, and immediate interim containment actions.',
    explanationId:
      'Kriteria ambang yang efektif mengganti kata sifat subjektif dengan angka pemicu terukur, tenggat pemberitahuan, penerima yang jelas, dan tindakan penahanan awal.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Reporting Criteria, Thresholds, and Notification SLAs',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Risk Owner Accountability',
    learningObjective:
      'ERM-RG-12: Distinguish risk ownership accountability from delegated control execution',
    competency: 'Accountability Assignment',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-risk-owner-telecom-tower',
    decisionProblem:
      'Clarifying who stays accountable when a telecom tower landlord outsources backup-generator load testing to a field vendor.',
    reasoningPattern:
      'Operational control tasks may be delegated to internal specialists or third-party vendors, but ultimate accountability for accepting or treating the risk stays with the designated risk owner.',
    stemEn:
      'Telecom tower landlord managers outsource monthly backup-generator load tests to a regional contractor and mark the contractor as the "risk owner" in the register. Under ISO 31000 accountability rules, what is flawed?',
    stemId:
      'Manajer penyedia menara telekomunikasi mengalihdayakan uji beban generator ke kontraktor lokal lalu mencatat kontraktor sebagai "pemilik risiko." Menurut aturan akuntabilitas ISO 31000, apa kesalahannya?',
    choices: [
      {
        en: 'Control tasks can be outsourced, yet internal management retains risk ownership.',
        id: 'Tugas kontrol boleh dialihdayakan, tetapi manajemen internal tetap pemilik risiko.',
        rationaleEn:
          'Correct: A contractor can execute generator testing, but only an internal risk owner holds the authority and accountability for residual tower-outage exposure.',
        rationaleId:
          'Benar: Kontraktor dapat menjalankan uji generator, namun hanya pemilik risiko internal yang memegang wewenang dan akuntabilitas atas risiko padam menara.',
        isCorrect: true,
      },
      {
        en: 'Backup-generator tests should never appear inside an enterprise tower risk register.',
        id: 'Uji generator cadangan tidak boleh tercantum dalam daftar risiko menara perusahaan.',
        rationaleEn:
          'Power-continuity controls for towers are core infrastructure safeguards that belong in the risk and control register.',
        rationaleId:
          'Kontrol kontinuitas daya menara merupakan pengaman infrastruktur inti yang relevan dicatat dalam daftar risiko dan kontrol.',
        isCorrect: false,
      },
      {
        en: 'Risk ownership must rotate weekly among field technicians on every tower site.',
        id: 'Kepemilikan risiko wajib digilir tiap minggu antar teknisi lapangan di tiap menara.',
        rationaleEn:
          'Rotating ownership weekly destroys continuity, decision authority, and budget control over tower resilience.',
        rationaleId:
          'Pergiliran mingguan merusak kesinambungan, wewenang keputusan, dan pengendalian anggaran atas ketahanan daya menara.',
        isCorrect: false,
      },
      {
        en: 'Outsourced maintenance vendors can accept corporate SLA penalties on the board’s behalf.',
        id: 'Vendor perawatan alih daya berhak menerima risiko denda SLA atas nama direksi.',
        rationaleEn:
          'Vendors cannot decide enterprise risk acceptance; contractual indemnities only transfer limited financial cost, not customer-outage accountability.',
        rationaleId:
          'Vendor tidak berwenang menyetujui penerimaan risiko perusahaan; ganti rugi kontrak hanya mengalihkan sebagian biaya, bukan akuntabilitas layanan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'ISO 31000 requires a single clearly identified risk owner with authority and resources to manage a risk. Task execution may be delegated to teams or vendors, while accountability remains internal.',
    explanationId:
      'ISO 31000 mensyaratkan satu pemilik risiko internal yang berwenang dan bertanggung jawab penuh. Pelaksanaan tugas kontrol dapat didelegasikan kepada vendor, tetapi akuntabilitas tetap di dalam organisasi.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'ISO 31000 Framework — Risk Owner Authority and Accountability',
  },
  {
    domainKey: 'risk_gov',
    subdomain: 'Framework Maturity & Continual Improvement',
    learningObjective:
      'ERM-RG-13: Evaluate continual improvement indicators for an enterprise risk framework',
    competency: 'Framework Improvement',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'expert_judgment',
    scenarioFamily: 'erm-framework-improvement-petrochem',
    decisionProblem:
      'Measuring whether a petrochemical depot’s ERM program actually improves decisions rather than merely counting completed templates.',
    reasoningPattern:
      'Continual improvement under ISO 31000 evaluates real outcome metrics—decision quality, surprise reduction, and timely control action—rather than administrative activity volume.',
    stemEn:
      'Petrochemical storage depot executives brag that their ERM office achieved 100% on-time register submissions, yet two major vapor-valve near misses went unflagged before audits found them. Which review conclusion is most accurate?',
    stemId:
      'Eksekutif depot penyimpanan petrokimia membanggakan 100% ketepatan unggah daftar risiko, tetapi dua nyaris-insiden katup uap besar baru terungkap saat audit. Kesimpulan tinjauan mana yang paling tepat?',
    choices: [
      {
        en: 'Submission speed is activity noise; measure near-miss surfacing and decision rigor.',
        id: 'Kecepatan unggah hanya aktivitas; ukur deteksi nyaris-insiden dan mutu keputusan.',
        rationaleEn:
          'Correct: ISO 31000 framework evaluation looks past paperwork punctuality to test whether risk practices actually detect critical exposures early and improve management choices.',
        rationaleId:
          'Benar: Evaluasi kerangka ISO 31000 menilai hasil nyata—seperti deteksi dini risiko kritis dan kualitas keputusan—bukan sekadar ketepatan waktu formulir.',
        isCorrect: true,
      },
      {
        en: 'Keep current metrics unchanged because 100% submission proves mature risk protection.',
        id: 'Pertahankan metrik saat ini karena 100% unggahan membuktikan kematangan proteksi.',
        rationaleEn:
          'Treating timely paperwork as proof of maturity ignores unflagged high-hazard vapor-valve failures occurring in operations.',
        rationaleId:
          'Menganggap kepatuhan formulir sebagai bukti kematangan mengabaikan fakta bahwa kegagalan katup berbahaya luput terdeteksi.',
        isCorrect: false,
      },
      {
        en: 'Double the register column count so depots type longer narratives before each deadline.',
        id: 'Gandakan jumlah kolom daftar risiko agar depot menulis narasi lebih panjang tiap bulan.',
        rationaleEn:
          'Adding bureaucratic fields increases tick-box fatigue without strengthening frontline hazard challenge or verification.',
        rationaleId:
          'Menambah kolom administratif memicu kelelahan pengisian formulir tanpa memperkuat verifikasi maupun keberanian mengungkap bahaya lapangan.',
        isCorrect: false,
      },
      {
        en: 'Cancel internal audits of vapor valves because audits create negative ERM statistics.',
        id: 'Hentikan audit internal katup uap karena temuan audit memperburuk statistik ERM.',
        rationaleEn:
          'Removing independent audit removes the very feedback loop that uncovered the depot’s dangerous blind spot.',
        rationaleId:
          'Menghapus audit justru menghilangkan mekanisme umpan balik independen yang berhasil menemukan titik buta berbahaya di depot.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Framework continual improvement measures effectiveness through risk-informed decisions, early surfacing of near misses, and mitigation closure—not superficial submission counts.',
    explanationId:
      'Perbaikan berkelanjutan kerangka kerja mengukur efektivitas lewat kualitas keputusan berbasis risiko, deteksi dini nyaris-insiden, dan penutupan mitigasi—bukan sekadar persentase pengumpulan formulir.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'ISO 31000 Framework — Evaluation and Continual Improvement',
  },

  // ================= 2. risk_id_analysis (15 items: 0014–0028) =================
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Bow-Tie Diagram Analysis',
    learningObjective:
      'ERM-IA-01: Map preventive barriers, top event, and recovery barriers correctly on a bow-tie diagram',
    competency: 'Bow-Tie Modeling',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-bowtie-airport-fuel-farm',
    decisionProblem:
      'Placing automated overfill shutoffs and foam deluge systems on the right sides of an aviation fuel-farm bow-tie diagram.',
    reasoningPattern:
      'On a bow-tie diagram, threats and preventive barriers sit left of the central top event (loss of control), while mitigative/recovery barriers and consequences sit to its right.',
    stemEn:
      'Regional airport fuel farm engineers build a bow-tie diagram with "jet-fuel tank containment loss" as the top event. Where do high-level auto-shutoff valves and foam deluge suppression belong?',
    stemId:
      'Insinyur depot bahan bakar bandara membangun diagram bow-tie dengan "lepasnya tangki avtur" sebagai kejadian puncak. Di sisi mana katup tutup otomatis dan sistem busa pemadam harus ditempatkan?',
    choices: [
      {
        en: 'Auto-shutoff on the left as preventive; foam deluge on the right as mitigative.',
        id: 'Katup tutup di sisi kiri preventif; sistem busa pemadam di sisi kanan mitigatif.',
        rationaleEn:
          'Correct: Auto-shutoff valves interrupt causes before containment fails (left/preventive), whereas foam deluge reduces fire severity after release (right/mitigative).',
        rationaleId:
          'Benar: Katup tutup mencegah penyebab sebelum tumpahan terjadi (kiri/preventif), sedangkan busa pemadam menekan dampak sesudah kebocoran (kanan/mitigatif).',
        isCorrect: true,
      },
      {
        en: 'Foam deluge on the left as preventive; auto-shutoff on the right as mitigative.',
        id: 'Sistem busa di sisi kiri preventif; katup tutup di sisi kanan mitigatif.',
        rationaleEn:
          'Foam deluge activates after release begins to limit escalation into fire, while auto-shutoffs act beforehand to stop overfilling.',
        rationaleId:
          'Busa pemadam bekerja setelah kebocoran terjadi untuk membatasi kebakaran, sedangkan katup tutup mencegah tangki meluap sebelumnya.',
        isCorrect: false,
      },
      {
        en: 'Both auto-shutoff and foam deluge on the left because they use piped hardware.',
        id: 'Keduanya di sisi kiri karena sama-sama menggunakan perangkat perpipaan fisik.',
        rationaleEn:
          'Bow-tie placement reflects timing relative to the top event, not whether barriers share mechanical piping hardware.',
        rationaleId:
          'Posisi pada bow-tie ditentukan oleh waktu kerja relatif terhadap kejadian puncak, bukan jenis perangkat keras perpipaan.',
        isCorrect: false,
      },
      {
        en: 'Both auto-shutoff and foam deluge on the right because spills trigger alarms.',
        id: 'Keduanya di sisi kanan karena tumpahan bahan bakar memicu bunyi alarm tangki.',
        rationaleEn:
          'Auto-shutoff stops tank overfill prior to loss of containment, so it sits on the preventive left branch rather than post-event recovery.',
        rationaleId:
          'Katup tutup otomatis menghentikan pengisian sebelum tangki bocor, sehingga berada di cabang preventif kiri, bukan pemulihan kanan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Bow-tie analysis visualizes threats flowing left-to-right into a central top event and consequences branching right. Preventive barriers block threats on the left; recovery/mitigative barriers dampen impacts on the right.',
    explanationId:
      'Diagram bow-tie memetakan ancaman dari kiri menuju kejadian puncak dan konsekuensi ke kanan. Penghalang preventif mencegah penyebab di kiri; penghalang mitigatif meredam dampak di kanan.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Assessment Techniques — Bow-Tie Causes, Barriers, and Consequences',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Risk Identification Techniques',
    learningObjective:
      'ERM-IA-02: Select the most suitable identification method among SWIFT, Delphi, FMEA, and HAZOP',
    competency: 'Identification Methods',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-identification-fmea-aquaculture',
    decisionProblem:
      'Choosing a component-level failure mode analysis method for an aquaculture hatchery’s oxygenation pump assembly.',
    reasoningPattern:
      'FMEA examines how each individual component can fail, the effect of each failure, and severity/occurrence/detection ratings; SWIFT uses structured "what-if" prompts; HAZOP uses process guidewords.',
    stemEn:
      'Aquaculture hatchery engineers want a systematic bottom-up table tracing each oxygenation pump seal, sensor, and impeller failure mode, its effect on fry survival, and detection difficulty. Which technique best fits?',
    stemId:
      'Insinyur pembenihan akuakultur membutuhkan tabel sistematis bawah-ke-atas yang menelusuri tiap mode gagal segel, sensor, dan impeler pompa oksigen beserta dampaknya pada benih ikan. Teknik mana yang paling sesuai?',
    choices: [
      {
        en: 'FMEA, mapping component failure modes, effects, severity, and detection gaps.',
        id: 'FMEA, yang memetakan mode gagal komponen, efek, tingkat keparahan, dan deteksi.',
        rationaleEn:
          'Correct: Failure Mode and Effects Analysis (FMEA) systematically evaluates each hardware subcomponent, its failure effect on oxygen flow, and detection capability.',
        rationaleId:
          'Benar: FMEA mengevaluasi tiap subkomponen pompa secara terstruktur, mencakup mode kegagalan, akibat pada aliran oksigen, dan kemudahan deteksi.',
        isCorrect: true,
      },
      {
        en: 'Simple brainstorming with no component list and no failure-effect recording.',
        id: 'Curah pendapat bebas tanpa daftar komponen dan tanpa pencatatan efek gagal.',
        rationaleEn:
          'Unstructured brainstorming misses systematic component seals and omits severity and detection evaluation.',
        rationaleId:
          'Curah pendapat tidak terstruktur berisiko melewatkan komponen penting serta mengabaikan penilaian keparahan dan deteksi.',
        isCorrect: false,
      },
      {
        en: 'Pure financial ratio trending across quarterly hatchery utility electricity bills.',
        id: 'Tren rasio keuangan murni dari tagihan listrik kuartalan gedung pembenihan.',
        rationaleEn:
          'Aggregate electricity ratios cannot isolate individual pump seal or dissolved-oxygen sensor failure modes.',
        rationaleId:
          'Rasio tagihan listrik agregat tidak mampu mengisolasi kegagalan segel pompa atau sensor oksigen terlarut secara spesifik.',
        isCorrect: false,
      },
      {
        en: 'Annual market-price forecasting for farmed shrimp across coastal export buyers.',
        id: 'Peramalan harga pasar tahunan udang budidaya pada pembeli ekspor pesisir.',
        rationaleEn:
          'Commodity price forecasting analyzes revenue volatility rather than physical oxygen-pump component failures.',
        rationaleId:
          'Peramalan harga menganalisis gejolak pendapatan pasar, bukan kegagalan teknis komponen pompa oksigenasi kolam.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'FMEA provides bottom-up reliability assessment of individual components (failure mode, local/system effect, severity, occurrence, detection). By contrast, SWIFT uses structured "what-if" workshops, HAZOP uses parameter guidewords, and Delphi gathers anonymous expert forecasts.',
    explanationId:
      'FMEA melakukan analisis keandalan bawah-ke-atas per komponen (mode gagal, dampak, keparahan, frekuensi, dan deteksi), berbeda dari SWIFT berbasis "bagaimana jika", HAZOP berbasis kata panduan, atau Delphi berbasis konsensus anonim.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Assessment Preparation — Component Failure Identification Methods',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Cause, Event & Impact Separation',
    learningObjective:
      'ERM-IA-03: Distinguish risk source, risk event, and consequence in NIST SP 800-30 risk statements',
    competency: 'Risk Statement Syntax',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-cause-event-impact-water-utility',
    decisionProblem:
      'Decomposing a garbled water-utility risk register entry into clear risk source/threat, event, and adverse impact.',
    reasoningPattern:
      'Precise risk statements keep the source/threat condition separate from the uncertain event and its downstream consequences so controls target the right link.',
    stemEn:
      'Municipal water treatment utility analysts receive a vague risk line: "aging chlorination pipe corrosion, boil-water advisories, and public lawsuits." Which breakdown cleanly separates risk source, risk event, and impact?',
    stemId:
      'Analis utilitas air bersih menerima catatan kabur: "korosi pipa klorinasi tua, peringatan rebus air, dan gugatan publik." Pemilahan mana yang tepat memisahkan sumber risiko, kejadian risiko, dan dampak?',
    choices: [
      {
        en: 'Source: corroded pipe; event: dosing leak/loss; impact: advisories and lawsuits.',
        id: 'Sumber: korosi pipa; kejadian: bocornya dosis klorin; dampak: imbauan dan gugatan.',
        rationaleEn:
          'Correct: Pipe corrosion is the underlying source/vulnerability, loss of chlorination dosing is the uncertain risk event, and boil-water notices plus lawsuits are downstream impacts.',
        rationaleId:
          'Benar: Korosi adalah sumber kerentanan, kebocoran atau gagalnya dosis klorin adalah kejadian risiko, sedangkan imbauan rebus air dan gugatan adalah dampak.',
        isCorrect: true,
      },
      {
        en: 'Source: public lawsuits; event: pipe corrosion; impact: boil-water dosing plans.',
        id: 'Sumber: gugatan publik; kejadian: korosi pipa; dampak: rencana dosis rebus air.',
        rationaleEn:
          'Lawsuits are an end consequence triggered after unsafe water occurs, not the physical source initiating chlorination failure.',
        rationaleId:
          'Gugatan adalah akibat akhir sesudah air bermasalah, bukan sumber fisik yang memicu kegagalan sistem klorinasi.',
        isCorrect: false,
      },
      {
        en: 'Source: dosing leak; event: public lawsuits; impact: corroded pipe metallurgy.',
        id: 'Sumber: bocor dosis; kejadian: gugatan publik; dampak: korosi metalurgi pipa.',
        rationaleEn:
          'This reverses cause and effect: corrosion exists before leaks, and leaks trigger legal claims rather than vice versa.',
        rationaleId:
          'Urutan ini terbalik secara kausal: korosi mendahului kebocoran, dan kebocoran memicu klaim hukum, bukan sebaliknya.',
        isCorrect: false,
      },
      {
        en: 'Source: boil-water notice; event: corroded pipe; impact: unchlorinated backup valves.',
        id: 'Sumber: imbauan rebus air; kejadian: korosi pipa; dampak: katup cadangan tanpa klorin.',
        rationaleEn:
          'Boil-water advisories are a post-event public impact rather than the initiating threat or vulnerability source.',
        rationaleId:
          'Imbauan rebus air adalah dampak bagi publik pascakejadian, bukan sumber ancaman atau kerentanan awal.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'NIST SP 800-30 separates threat/vulnerability conditions (sources) from the triggering threat event and the resulting adverse impact so treatment teams can break the chain at the most cost-effective point.',
    explanationId:
      'NIST SP 800-30 memisahkan kondisi sumber/kerentanan dari kejadian pemicu dan dampak buruk yang timbul agar tim mitigasi dapat memutus rantai risiko di titik paling efektif.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Model Elements — Threat Sources, Events, and Adverse Impacts',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Risk Velocity & Interconnectivity',
    learningObjective:
      'ERM-IA-04: Factor risk velocity and contagion links into prioritization beyond likelihood × impact',
    competency: 'Velocity & Contagion',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-velocity-interconnect-rail-freight',
    decisionProblem:
      'Prioritizing between two equal-score rail risks where one hits within 2 hours and stalls three connected corridors.',
    reasoningPattern:
      'Traditional likelihood × impact matrices ignore speed of onset (velocity) and cascading interconnectivity; fast, tightly coupled risks leave little time to react and merit higher readiness priority.',
    stemEn:
      'Intermodal rail freight carrier analysts rate two risks identically at $6M annual expected exposure: (X) gradual railcar wheel wear over 18 months, and (Y) dispatch-signaling outage cascading across three hubs in 90 minutes. Which prioritization insight is strongest?',
    stemId:
      'Analis operator kereta barang menilai dua risiko sama besar ($6 juta eksposur tahunan): (X) keausan roda selama 18 bulan, dan (Y) padamnya sinyal pusat yang menjalar ke tiga simpul dalam 90 menit. Prioritas mana yang paling tajam?',
    choices: [
      {
        en: 'Prioritize Y higher because extreme velocity and hub contagion cut reaction time.',
        id: 'Prioritaskan Y lebih tinggi karena kecepatan dan penularan simpul menekan waktu reaksi.',
        rationaleEn:
          'Correct: Even with identical expected loss, Y’s 90-minute onset and cross-hub contagion eliminate manual workaround slack, demanding pre-positioned automated controls.',
        rationaleId:
          'Benar: Meski eksposur sama, kecepatan 90 menit dan efek berantai ke tiga simpul menghapus ruang reaksi manual sehingga butuh kontrol otomatis lebih dulu.',
        isCorrect: true,
      },
      {
        en: 'Prioritize X strictly higher because steel wheel wear spans a longer calendar period.',
        id: 'Prioritaskan X lebih tinggi karena keausan roda baja berlangsung lebih lama di kalender.',
        rationaleEn:
          'Longer duration actually gives maintenance crews ample lead time to inspect and replace wheels before catastrophic failure.',
        rationaleId:
          'Rentang waktu panjang justru memberi teknisi banyak kesempatan inspeksi serta penggantian roda sebelum gagal.',
        isCorrect: false,
      },
      {
        en: 'Treat X and Y as fully identical since expected dollar values match in the register.',
        id: 'Perlakukan X dan Y persis sama karena angka eksposur dolar keduanya setara di daftar.',
        rationaleEn:
          'Relying purely on expected dollars hides differences in response window, cascade breadth, and crisis containment difficulty.',
        rationaleId:
          'Hanya melihat nilai ekspektasi dolar menyembunyikan perbedaan jendela waktu respons dan luasnya dampak berantai.',
        isCorrect: false,
      },
      {
        en: 'Lower Y’s rating because 90-minute outages end quickly compared with 18-month wear.',
        id: 'Turunkan peringkat Y karena gangguan 90 menit cepat selesai dibanding keausan 18 bulan.',
        rationaleEn:
          'Velocity measures how rapidly a threat reaches full impact, not how painless recovery is; rapid cascades often cause severe multi-hub backlogs.',
        rationaleId:
          'Kecepatan risiko mengukur seberapa cepat dampak puncak tercapai, bukan ringannya pemulihan; efek berantai sering memicu kemacetan berkepanjangan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'High-velocity, interconnected risks leave management virtually no reaction window once triggered and amplify losses across linked assets, warranting higher readiness priority than equal-EMV slow-onset risks.',
    explanationId:
      'Risiko berkecepatan tinggi dan saling terhubung tidak memberi ruang reaksi memadai serta memperluas dampak lintas aset, sehingga layak diprioritaskan di atas risiko lambat bernilai ekspektasi sama.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Analysis Dimensions — Velocity, Persistence, and Interconnectivity',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Quantitative Loss & Safeguard ROI',
    learningObjective:
      'ERM-IA-05: Compute SLE, ALE, and net annualized safeguard value to justify risk controls',
    competency: 'SLE / ALE Math',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'analytical',
    scenarioFamily: 'erm-ale-sle-biologics-lyophilization',
    decisionProblem:
      'Calculating net annual safeguard value for a dual-compressor telemetry sensor protecting a biologics freeze-drying batch.',
    reasoningPattern:
      'SLE = Asset Value × Exposure Factor; ALE = SLE × ARO; Net Annual Safeguard Value = (ALE_before − ALE_after) − Annualized Control Cost.',
    isMath: true,
    stemEn:
      'Biologics lyophilization plant engineers protect a $1,200,000 freeze-drying batch with a 35% spoilage exposure factor per compressor fault. Fault ARO is 0.5/year (once every 2 years). A $48,000/year telemetry sensor cuts ARO to 0.1/year without changing the exposure factor. What is the net annual safeguard value?',
    stemId:
      'Insinyur pabrik liofilisasi biologis melindungi batch pengeringan beku senilai $1.200.000 dengan faktor paparan kerusakan 35% per gangguan kompresor. ARO awal adalah 0,5/tahun. Sensor telemetri $48.000/tahun menekan ARO menjadi 0,1/tahun tanpa mengubah faktor paparan. Berapa nilai pengamanan bersih tahunan?',
    choices: [
      {
        en: '$120,000 per year net benefit after subtracting sensor cost.',
        id: 'Manfaat bersih $120.000 per tahun setelah biaya sensor.',
        rationaleEn:
          'Correct: SLE = $1,200,000 × 0.35 = $420,000. ALE drops from $210,000 (0.5) to $42,000 (0.1), saving $168,000; minus $48,000 sensor cost leaves $120,000/year.',
        rationaleId:
          'Benar: SLE = $1.200.000 × 0,35 = $420.000. ALE turun dari $210.000 menjadi $42.000 (hemat $168.000); dikurangi biaya $48.000 tersisa $120.000/tahun.',
        isCorrect: true,
      },
      {
        en: '$168,000 per year ignoring the $48,000 annual sensor expense.',
        id: 'Manfaat $168.000 per tahun tanpa memotong biaya tahunan sensor.',
        rationaleEn:
          '$168,000 is the gross ALE reduction before deducting the $48,000/year annualized cost of the telemetry control.',
        rationaleId:
          '$168.000 adalah penurunan ALE kotor sebelum dikurangi biaya tahunan kontrol sensor sebesar $48.000.',
        isCorrect: false,
      },
      {
        en: '$372,000 per year by treating full SLE as an annual saving.',
        id: 'Manfaat $372.000 per tahun karena memakai SLE penuh tahunan.',
        rationaleEn:
          'Subtracting $48,000 from a single-event loss ($420,000) ignores ARO, wrongly assuming a fault happens every year and drops to zero.',
        rationaleId:
          'Mengurangkan $48.000 dari SLE ($420.000) mengabaikan ARO sehingga keliru menganggap gangguan terjadi tiap tahun lalu menjadi nol.',
        isCorrect: false,
      },
      {
        en: '$72,000 per year after deducting the sensor cost twice over.',
        id: 'Manfaat $72.000 per tahun akibat biaya sensor terkurang dua kali.',
        rationaleEn:
          'Double-counting the $48,000/year telemetry fee understates net safeguard value ($168,000 − $96,000 instead of − $48,000).',
        rationaleId:
          'Pengurangan ganda biaya sensor $48.000/tahun merendahkan nilai pengamanan bersih secara keliru.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'SLE = $1,200,000 × 35% = $420,000. Baseline ALE = $420,000 × 0.5 = $210,000. Post-control ALE = $420,000 × 0.1 = $42,000. Gross annual savings = $168,000. Subtracting the $48,000 annual sensor cost yields $120,000/year net safeguard value.',
    explanationId:
      'SLE = $1.200.000 × 35% = $420.000. ALE awal = $420.000 × 0,5 = $210.000. ALE sesudah kontrol = $420.000 × 0,1 = $42.000. Penghematan kotor = $168.000, lalu dikurangi biaya sensor $48.000 menjadi $120.000/tahun.',
    formula: 'SLE = AV × EF; ALE = SLE × ARO; Safeguard Value = (ALE_before − ALE_after) − Annual Control Cost',
    calcEn:
      '1) SLE = $1,200,000 × 0.35 = $420,000. 2) ALE_before = $420,000 × 0.5 = $210,000/yr. 3) ALE_after = $420,000 × 0.1 = $42,000/yr. 4) Gross ALE reduction = $210,000 − $42,000 = $168,000/yr. 5) Net safeguard value = $168,000 − $48,000 = $120,000/yr.',
    calcId:
      '1) SLE = $1.200.000 × 0,35 = $420.000. 2) ALE awal = $420.000 × 0,5 = $210.000/thn. 3) ALE akhir = $420.000 × 0,1 = $42.000/thn. 4) Penghematan kotor = $168.000/thn. 5) Nilai bersih = $168.000 − $48.000 = $120.000/thn.',
    assumptionsEn:
      'Single-batch value ($1.2M), exposure factor (35%), and annualized sensor cost ($48k) remain constant, with no collateral regulatory recall losses or sensor false-trip downtime.',
    assumptionsId:
      'Nilai batch ($1,2 juta), faktor paparan (35%), dan biaya sensor tahunan ($48 ribu) tetap konstan tanpa biaya penarikan regulasi tambahan maupun penghentian palsu.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Quantitative Impact Analysis — SLE, ALE, and Control Value',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'VaR vs Expected Shortfall (CVaR)',
    learningObjective:
      'ERM-IA-06: Explain why Expected Shortfall (CVaR) addresses tail blind spots missed by Value at Risk (VaR)',
    competency: 'Tail Risk Metrics',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-var-cvar-offshore-wind',
    decisionProblem:
      'Comparing two offshore wind-farm portfolios that show identical 99% VaR yet vastly different hurricane-tail losses.',
    reasoningPattern:
      'VaR gives the loss threshold exceeded with probability (1 − α) but says nothing about loss severity beyond that quantile; Expected Shortfall (CVaR) averages all losses in the tail beyond VaR.',
    stemEn:
      'Offshore wind-farm consortium analysts compare two hedging portfolios sharing an identical 1-year 99% VaR of $25M. Portfolio Beta carries a severe 0.5% chance of losing $140M in an extreme typhoon, while Alpha caps extreme loss at $35M. Which metric exposes Beta’s danger?',
    stemId:
      'Analis konsorsium pembangkit angin lepas pantai membandingkan dua portofolio dengan VaR 99% satu tahun yang sama yaitu $25 juta. Portofolio Beta berpeluang 0,5% rugi $140 juta akibat topan ekstrem, sedangkan Alpha maksimal $35 juta. Metrik mana yang mengungkap bahaya Beta?',
    choices: [
      {
        en: 'Expected Shortfall (CVaR), averaging loss severity beyond the 99% VaR threshold.',
        id: 'Expected Shortfall (CVaR), yang merata-ratakan keparahan rugi di atas VaR 99%.',
        rationaleEn:
          'Correct: Expected Shortfall captures the average magnitude of tail losses beyond the 99th-percentile cutoff, immediately distinguishing Beta’s $140M typhoon tail from Alpha’s $35M cap.',
        rationaleId:
          'Benar: Expected Shortfall menghitung rata-rata besarnya kerugian ekor di atas batas VaR 99%, sehingga langsung membedakan ekor $140 juta Beta dari $35 juta Alpha.',
        isCorrect: true,
      },
      {
        en: 'Mean annual expected loss alone, ignoring the 0.5% catastrophic typhoon quantile.',
        id: 'Rata-rata rugi tahunan saja tanpa melihat kuantil topan katastropik 0,5%.',
        rationaleEn:
          'A low-probability tail contributes modestly to the simple mean, obscuring severe insolvency exposure in Beta.',
        rationaleId:
          'Ekor berpeluang kecil hanya sedikit menggeser rata-rata biasa sehingga menyamarkan potensi kebangkrutan Beta.',
        isCorrect: false,
      },
      {
        en: 'Median annual turbine downtime, which ignores rare severe typhoon events completely.',
        id: 'Median waktu henti turbin tahunan yang sepenuhnya mengabaikan kejadian topan langka.',
        rationaleEn:
          'The 50th-percentile median sits nowhere near the extreme 99th+ percentile tail and cannot separate Alpha from Beta.',
        rationaleId:
          'Median persentil ke-50 jauh dari ekor ekstrem di atas persentil ke-99 sehingga tidak mampu membedakan Alpha dan Beta.',
        isCorrect: false,
      },
      {
        en: 'Standard 99% VaR repeated quarterly without examining losses past the cutoff.',
        id: 'VaR 99% standar yang diulang tiap kuartal tanpa memeriksa rugi melewati ambang.',
        rationaleEn:
          'Recomputing the same VaR quantile still blinds executives to how steeply losses spike once the 99% threshold is breached.',
        rationaleId:
          'Menghitung ulang kuantil VaR yang sama tetap membutakan manajemen terhadap lonjakan rugi setelah ambang 99% tertembus.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Value at Risk (VaR) identifies a cutoff quantile but is blind to loss magnitude beyond it and lacks sub-additivity in some settings. Expected Shortfall (CVaR) averages all tail losses past VaR, capturing catastrophic severity.',
    explanationId:
      'VaR hanya menunjukkan ambang kerugian pada persentil tertentu namun buta terhadap besarnya rugi di luar ambang tersebut. Expected Shortfall (CVaR) merata-ratakan seluruh kerugian ekor yang melampaui VaR.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Quantitative Risk Metrics — Value at Risk and Expected Shortfall',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Monte Carlo & Tornado Sensitivity',
    learningObjective:
      'ERM-IA-07: Interpret sensitivity tornado charts generated from Monte Carlo simulation',
    competency: 'Simulation & Sensitivity',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-monte-carlo-tornado-cement',
    decisionProblem:
      'Prioritizing risk-mitigation budget using a Monte Carlo sensitivity tornado chart for a cement kiln retrofit.',
    reasoningPattern:
      'The widest top bar of a tornado chart identifies the uncertain input driving the greatest variance in the target outcome, guiding where data refinement or mitigation has the highest leverage.',
    stemEn:
      'Cement kiln and clinker plant analysts run a 10,000-trial Monte Carlo forecast for retrofit cost. In the resulting tornado chart, coal-price swing spans ±$14M, refractory-brick cost spans ±$6M, and courier freight spans ±$0.8M. Where should mitigation focus first?',
    stemId:
      'Analis pabrik semen dan klinker menjalankan simulasi Monte Carlo 10.000 iterasi untuk biaya retrofit. Grafik tornado menunjukkan ayunan harga batu bara ±$14 juta, bata tahan api ±$6 juta, dan ongkos kirim ±$0,8 juta. Di mana mitigasi harus difokuskan dulu?',
    choices: [
      {
        en: 'Coal-price exposure first, because it drives the widest swing in total retrofit cost.',
        id: 'Paparan harga batu bara dulu karena menyumbang ayunan terbesar biaya retrofit.',
        rationaleEn:
          'Correct: A tornado chart ranks inputs by output sensitivity; locking coal supply terms or hedges addresses the largest source of retrofit budget variance.',
        rationaleId:
          'Benar: Grafik tornado mengurutkan variabel menurut sensitivitas hasil; penguncian harga batu bara langsung menekan sumber varians biaya terbesar.',
        isCorrect: true,
      },
      {
        en: 'Courier freight first, because smaller bars are cheapest to eliminate immediately.',
        id: 'Ongkos kirim dulu karena batang terkecil paling murah untuk segera dihapuskan.',
        rationaleEn:
          'Eliminating ±$0.8M freight variance barely moves total project uncertainty while ±$14M coal swings remain exposed.',
        rationaleId:
          'Menghilangkan varians ±$0,8 juta nyaris tidak mengubah ketidakpastian proyek ketika ayunan batu bara ±$14 juta tetap terbuka.',
        isCorrect: false,
      },
      {
        en: 'Average all three bars equally and divide contingency reserves in three equal parts.',
        id: 'Rata-ratakan ketiga batang dan bagi cadangan kontingensi menjadi tiga bagian sama.',
        rationaleEn:
          'Equal slicing ignores the fact that coal-price variance dominates total cost uncertainty compared with minor freight.',
        rationaleId:
          'Pembagian rata mengabaikan dominasi varians harga batu bara dibanding ongkos kirim yang relatif kecil.',
        isCorrect: false,
      },
      {
        en: 'Discard the simulation because Monte Carlo outputs never specify one exact dollar figure.',
        id: 'Buang simulasi karena hasil Monte Carlo tidak menyebut satu angka dolar tunggal.',
        rationaleEn:
          'Probabilistic ranges are the very strength of Monte Carlo modeling, capturing realistic uncertainty rather than false single-point precision.',
        rationaleId:
          'Rentang probabilistik justru keunggulan utama Monte Carlo karena menampilkan ketidakpastian nyata dibanding angka tunggal semu.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Sensitivity tornado charts from Monte Carlo simulations visually prioritize uncertain inputs by their swing impact on the target KPI, directing hedging and data-gathering effort to the top variance drivers.',
    explanationId:
      'Grafik tornado dari simulasi Monte Carlo memeringkat variabel tidak pasti berdasarkan besarnya ayunan pada target KPI agar upaya mitigasi dan pengumpulan data tertuju pada pemicu varians utama.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Simulation Analysis — Monte Carlo Forecasts and Tornado Sensitivity',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Correlated vs Independent Probabilities',
    learningObjective:
      'ERM-IA-08: Quantify expected-loss understatement caused by falsely assuming event independence',
    competency: 'Correlation Risk Math',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-correlation-math-subsea-cable',
    decisionProblem:
      'Computing how much a subsea fiber operator understates dual-trunk outage expected loss when ignoring shared anchor-drag correlation.',
    reasoningPattern:
      'P(A ∩ B) = P(A) × P(B | A), which equals P(A) × P(B) only under strict independence; common-cause hazards raise P(B | A) sharply and multiply joint expected loss.',
    isMath: true,
    stemEn:
      'Subsea fiber-optic cable operator engineers estimate a simultaneous outage of both northern and southern trunks costs $4,000,000. Each trunk has a 5% annual failure probability (0.05). Under shared anchor-drag storms, P(south fails | north fails) = 40% (0.40). By how much does assuming independence understate expected annual dual-outage loss?',
    stemId:
      'Operator kabel serat optik bawah laut mengestimasi padamnya dua jalur (utara dan selatan) bersamaan merugikan $4.000.000. Peluang gagal tiap jalur 5% per tahun (0,05). Saat badai tarik jangkar bersama, P(selatan gagal | utara gagal) = 40% (0,40). Berapa selisih kekurangan estimasi rugi tahunan jika diasumsikan independen?',
    choices: [
      {
        en: '$70,000/year understated ($80k correlated minus $10k independent).',
        id: 'Kurang catat $70.000/thn ($80 ribu korelasi vs $10 ribu bebas).',
        rationaleEn:
          'Correct: Independent joint probability = 0.05 × 0.05 = 0.0025 → $10,000. Correlated = 0.05 × 0.40 = 0.02 → $80,000. Gap = $80,000 − $10,000 = $70,000/year.',
        rationaleId:
          'Benar: Probabilitas independen = 0,05 × 0,05 = 0,0025 ($10.000). Terkorelasi = 0,05 × 0,40 = 0,02 ($80.000). Selisih = $70.000/tahun.',
        isCorrect: true,
      },
      {
        en: '$10,000 per year understated using independent probability alone.',
        id: 'Kurang catat $10.000 per tahun memakai peluang independen saja.',
        rationaleEn:
          '$10,000 is the naive independent expected loss itself, not the $70,000 shortfall versus the correlated storm exposure.',
        rationaleId:
          '$10.000 adalah nilai ekspektasi independen itu sendiri, bukan selisih kekurangan $70.000 terhadap eksposur badai terkorelasi.',
        isCorrect: false,
      },
      {
        en: '$390,000 per year understated by adding 0.05 plus 0.40 as joint odds.',
        id: 'Kurang catat $390.000 per tahun akibat menjumlahkan 0,05 dan 0,40.',
        rationaleEn:
          'Joint probability multiplies P(A) by P(B | A), giving 0.02—not adding marginal and conditional probabilities together.',
        rationaleId:
          'Peluang gabungan mengalikan P(A) dengan P(B | A) menghasilkan 0,02, bukan menjumlahkan peluang marjinal dan kondisional.',
        isCorrect: false,
      },
      {
        en: '$80,000 per year understated by omitting the $10,000 independent baseline.',
        id: 'Kurang catat $80.000 per tahun tanpa mengurangkan angka dasar $10.000.',
        rationaleEn:
          '$80,000 is the total correlated expected loss; subtracting the $10,000 already modeled under independence yields the $70,000 understatement.',
        rationaleId:
          '$80.000 adalah total ekspektasi rugi terkorelasi; dikurangi $10.000 yang sudah dihitung menghasilkan selisih $70.000.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Independence gives P(A∩B) = 0.05 × 0.05 = 0.0025 ($10,000/yr). Accounting for storm correlation gives P(A∩B) = 0.05 × 0.40 = 0.02 ($80,000/yr). Assuming independence understates expected dual-outage loss by $70,000/year (8× too low).',
    explanationId:
      'Asumsi independen memberi P(A∩B) = 0,05 × 0,05 = 0,0025 ($10.000/thn). Korelasi badai memberi P(A∩B) = 0,05 × 0,40 = 0,02 ($80.000/thn). Jadi estimasi independen kurang catat $70.000/tahun (8 kali lebih rendah).',
    formula: 'Gap = Loss × [P(A)×P(B|A) − P(A)×P(B)]',
    calcEn:
      '1) Independent P(N∩S) = 0.05 × 0.05 = 0.0025; EML_indep = $4,000,000 × 0.0025 = $10,000/yr. 2) Correlated P(N∩S) = 0.05 × 0.40 = 0.02; EML_corr = $4,000,000 × 0.02 = $80,000/yr. 3) Understatement gap = $80,000 − $10,000 = $70,000/yr.',
    calcId:
      '1) Independen P(U∩S) = 0,05 × 0,05 = 0,0025; EML_indep = $4.000.000 × 0,0025 = $10.000/thn. 2) Terkorelasi P(U∩S) = 0,05 × 0,40 = 0,02; EML_corr = $4.000.000 × 0,02 = $80.000/thn. 3) Selisih = $80.000 − $10.000 = $70.000/thn.',
    assumptionsEn:
      'Loss of $4M applies strictly to simultaneous trunk outage within the same annual window; marginal P(north fails) remains 0.05 and conditional P(south | north) equals 0.40 across the full year.',
    assumptionsId:
      'Kerugian $4 juta berlaku pada padam serentak kedua jalur dalam satu tahun; peluang marjinal jalur utara tetap 0,05 dan peluang bersyarat selatan tetap 0,40.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Analysis — Dependency Modeling and Correlated Threat Events',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Fat-Tail vs Gaussian Traps',
    learningObjective:
      'ERM-IA-09: Recognize how normal-distribution assumptions underprice fat-tail operational and credit shocks',
    competency: 'Distribution Selection',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Evaluate',
    questionType: 'conceptual',
    scenarioFamily: 'erm-fat-tail-credit-union',
    decisionProblem:
      'Avoiding reserve shortfalls caused by modeling regional credit-union default spikes with a thin-tailed bell curve.',
    reasoningPattern:
      'Real-world financial, cyber, and catastrophe losses exhibit skewness and heavy (fat) tails where extreme events occur orders of magnitude more often than a Gaussian bell curve predicts.',
    stemEn:
      'Regional cooperative credit union analysts use a Gaussian normal curve calibrated to benign calm years to size loan-default reserves, claiming a 5-sigma surge occurs once in 3.5 million years. Why is this capital model dangerous?',
    stemId:
      'Analis koperasi kredit daerah memakai kurva normal Gaussian dari tahun tenang untuk menentukan cadangan gagal bayar, mengklaim lonjakan 5-sigma terjadi sekali dalam 3,5 juta tahun. Mengapa model modal ini berbahaya?',
    choices: [
      {
        en: 'Default waves show fat tails and correlation spikes far exceeding Gaussian odds.',
        id: 'Gelombang gagal bayar berekor gemuk dan berkorelasi jauh melampaui kurva Gaussian.',
        rationaleEn:
          'Correct: Systemic recessions produce skewed, heavy-tailed default clusters that occur every decade or two—dramatically more often than thin-tailed Gaussian math implies.',
        rationaleId:
          'Benar: Resesi sistemik memicu klaster gagal bayar berekor gemuk jauh lebih sering ketimbang prediksi ekor tipis distribusi normal Gaussian.',
        isCorrect: true,
      },
      {
        en: 'Gaussian models overstate tail loss by tenfold, tying up far too much equity cash.',
        id: 'Model Gaussian membesar-besarkan rugi ekor sepuluh kali lipat dan membekukan modal.',
        rationaleEn:
          'Thin-tailed Gaussian distributions systematically understate extreme tail risk rather than overstating it.',
        rationaleId:
          'Distribusi normal berekor tipis secara sistematis meremehkan risiko ekstrem, bukan membesar-besarkannya.',
        isCorrect: false,
      },
      {
        en: 'Adding three extra decimal places to calm-year mean defaults fixes tail error.',
        id: 'Menambah tiga angka desimal pada rata-rata tahun tenang memperbaiki galat ekor.',
        rationaleEn:
          'Extra precision on a thin-tailed assumption from benign years cannot reveal rare correlated recession shocks.',
        rationaleId:
          'Menambah presisi desimal pada data tahun tenang tidak mampu memunculkan guncangan resesi langka yang berkorelasi.',
        isCorrect: false,
      },
      {
        en: 'Gaussian curves forbid calculating any interest-rate sensitivity on mortgages.',
        id: 'Kurva Gaussian melarang penghitungan sensitivitas suku bunga pada portofolio KPR.',
        rationaleEn:
          'The flaw lies in underestimating tail-event frequency and correlation, not a mathematical prohibition on interest-rate calculations.',
        rationaleId:
          'Kelemahannya terletak pada estimasi frekuensi ekor yang terlalu rendah, bukan larangan matematis menghitung sensitivitas bunga.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Gaussian assumptions underestimate extreme tail probabilities in credit, cyber, and supply-chain losses because crises induce contagion and heavy tails. Stress testing and heavy-tailed distributions (e.g., t, lognormal, extreme-value) guard against reserve inadequacy.',
    explanationId:
      'Asumsi Gaussian meremehkan peluang kejadian ekor ekstrem pada risiko kredit, siber, dan rantai pasok karena krisis memicu penularan. Uji tekanan dan distribusi berekor gemuk melindungi kecukupan cadangan.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Statistical Assumptions — Heavy Tails vs Normal Approximations',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Ordinal Heatmap Aggregation Fallacy',
    learningObjective:
      'ERM-IA-10: Identify mathematical fallacies when adding or multiplying ordinal heatmap scores',
    competency: 'Risk Matrix Limits',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'analytical',
    scenarioFamily: 'erm-heatmap-fallacy-satellite',
    decisionProblem:
      'Stopping a satellite imagery firm from averaging ordinal 1–5 risk matrix scores across departments to claim exposure dropped.',
    reasoningPattern:
      'Ordinal labels (1–5) preserve rank order only, not equal dollar intervals; multiplying or summing ordinal ratings creates meaningless scores and hides high-severity tail items.',
    stemEn:
      'Commercial satellite imagery provider managers assign 1–5 ordinal scores to each risk, multiply them, and average all 40 entries into a board score of "6.4 — down from 7.2," despite adding one catastrophic orbital-collision risk rated 1×5. What is wrong mathematically?',
    stemId:
      'Manajer penyedia citra satelit memberi skor ordinal 1–5, mengalikannya, lalu merata-ratakan 40 risiko menjadi "6,4 — turun dari 7,2," meski ada risiko tabrakan orbit baru berskor 1×5. Apa kekeliruan matematisnya?',
    choices: [
      {
        en: 'Ordinal scores lack equal intervals; averaging hides a severe 1×5 collision risk.',
        id: 'Skor ordinal tak berinterval setara; rata-rata menyembunyikan tabrakan orbit 1×5.',
        rationaleEn:
          'Correct: Ordinal ratings are labels, not ratio-scale dollars; summing or averaging them violates measurement theory and masks existential low-frequency hazards inside portfolio averages.',
        rationaleId:
          'Benar: Skor ordinal hanya menyatakan urutan, bukan selisih dolar setara; merata-ratakannya menyesatkan secara matematis dan menutupi bahaya katastropik.',
        isCorrect: true,
      },
      {
        en: 'The board should square every 1–5 ordinal label before averaging them across teams.',
        id: 'Dewan sebaiknya mengkuadratkan setiap label ordinal 1–5 sebelum dirata-ratakan.',
        rationaleEn:
          'Applying nonlinear exponents to ordinal labels magnifies the arbitrary spacing flaw without creating real quantitative units.',
        rationaleId:
          'Mengkuadratkan label ordinal hanya memperbesar distorsi skala tanpa menghasilkan satuan risiko kuantitatif yang sah.',
        isCorrect: false,
      },
      {
        en: 'Adding ten low 1×1 office risks proves total satellite orbital risk has declined.',
        id: 'Menambah sepuluh risiko kantor 1×1 membuktikan risiko tabrakan orbit ikut turun.',
        rationaleEn:
          'Adding trivial items artificially depresses an arithmetic average (dilution effect) while real orbital exposure worsens.',
        rationaleId:
          'Penambahan risiko sepele menekan rata-rata secara semu (efek dilusi) padahal eksposur tabrakan orbit sebenarnya meningkat.',
        isCorrect: false,
      },
      {
        en: 'A 1×5 orbital collision warrants zero tracking until its likelihood score hits 4.',
        id: 'Tabrakan orbit berskor 1×5 tidak perlu dipantau sebelum skor peluang mencapai 4.',
        rationaleEn:
          'A low-likelihood catastrophic event (5 impact) demands dedicated extreme-risk scrutiny rather than waiting for near-certainty.',
        rationaleId:
          'Kejadian berpeluang rendah tetapi berdampak katastropik tetap wajib mendapat pengawasan khusus tanpa menunggu hampir pasti.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Ordinal heatmap scores (1–5) convey rank order without equal monetary intervals. Arithmetic sums, products, and averages across matrices violate scale theory and suffer dilution that hides extreme tail risks.',
    explanationId:
      'Skor peta panas ordinal (1–5) tidak memiliki interval nilai yang seragam. Menjumlahkan, mengalikan, atau merata-ratakannya melanggar teori pengukuran dan menutupi risiko ekstrem di balik rata-rata.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Semi-Quantitative Matrices — Limitations of Ordinal Score Aggregation',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Cognitive Biases — Anchoring & Optimism',
    learningObjective:
      'ERM-IA-11: Mitigate anchoring and optimism bias in expert risk-estimation workshops',
    competency: 'Bias Debiasing',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-anchoring-bias-port-crane',
    decisionProblem:
      'Preventing a port crane director’s optimistic opening cost guess from distorting workshop estimation ranges.',
    reasoningPattern:
      'Anchoring pulls estimates toward the first number spoken aloud; optimism bias narrows downside ranges. Independent pre-meeting ranges and reference-class forecasting counter both.',
    stemEn:
      'Port container crane terminal directors open a risk workshop by announcing, "I bet berth-automation delays stay under 3 weeks and $500k." Subsequent specialist estimates cluster tightly at 2–4 weeks despite similar ports averaging 11 weeks. What counters this bias best?',
    stemId:
      'Direktur terminal derek peti kemas membuka lokakarya risiko dengan berkata, "Menurut saya keterlambatan otomasi di bawah 3 minggu dan $500 ribu." Estimasi spesialis pun menumpuk di 2–4 minggu padahal rata-rata pelabuhan serupa 11 minggu. Apa penangkal terbaiknya?',
    choices: [
      {
        en: 'Collect blind estimates upfront and calibrate against outside port delay history.',
        id: 'Kumpulkan estimasi tertutup sejak awal lalu kalibrasi dengan data pelabuhan lain.',
        rationaleEn:
          'Correct: Blind pre-workshop submissions remove the executive anchor, while reference-class forecasting (11-week peer benchmark) corrects systemic optimism bias.',
        rationaleId:
          'Benar: Masukan tertutup mencegah efek jangkar ucapan direktur, sedangkan data pembanding pelabuhan serupa (11 minggu) mengoreksi bias optimisme.',
        isCorrect: true,
      },
      {
        en: 'Invite the director to repeat the 3-week figure louder before every breakout round.',
        id: 'Minta direktur mengulangi angka 3 minggu lebih tegas sebelum tiap sesi diskusi.',
        rationaleEn:
          'Repeating an executive anchor reinforces deference and compresses specialist estimates even further away from empirical reality.',
        rationaleId:
          'Mengulang angka jangkar direktur memperkuat kepatuhan psikologis dan menjauhkan estimasi dari bukti empiris lapangan.',
        isCorrect: false,
      },
      {
        en: 'Discard historical 11-week benchmarks from peer container ports as irrelevant noise.',
        id: 'Abaikan data pembanding 11 minggu dari pelabuhan peti kemas lain sebagai derau.',
        rationaleEn:
          'Throwing away external reference classes is the textbook driver of optimism bias and inside-view planning fallacy.',
        rationaleId:
          'Membuang data kelas referensi eksternal justru memicu bias optimisme serta kesalahan perencanaan sudut pandang internal.',
        isCorrect: false,
      },
      {
        en: 'Vote publicly by raised hands to confirm the director’s preferred 3-week target.',
        id: 'Lakukan pemungutan suara angkat tangan demi mengukuhkan target 3 minggu direktur.',
        rationaleEn:
          'Public voting exposes junior specialists to hierarchy pressure and amplifies conformity around the initial anchor.',
        rationaleId:
          'Pemungutan suara terbuka menekan spesialis junior akibat hierarki sehingga memperkuat konformitas pada angka jangkar.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Anchoring and optimism biases systematically depress risk estimates when leaders speak numbers first and ignore peer base rates. Collecting blind inputs and using reference-class outside data restores realism.',
    explanationId:
      'Bias jangkar dan optimisme menekan estimasi risiko saat pimpinan menyebut angka lebih dulu dan mengabaikan data pembanding. Pengumpulan estimasi tertutup dan referensi eksternal memulihkan objektivitas.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Workshop Facilitation — Anchoring, Optimism, and Reference Classes',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Availability Heuristic',
    learningObjective:
      'ERM-IA-12: Correct availability bias triggered by vivid recent news events during risk budgeting',
    competency: 'Availability Bias',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-availability-bias-geothermal',
    decisionProblem:
      'Stopping a geothermal utility from draining turbine maintenance funds to chase a vivid but rare distant headline.',
    reasoningPattern:
      'The availability heuristic exaggerates probabilities of vivid, recent, easily recalled events; objective base-rate exposure comparison prevents knee-jerk budget misallocation.',
    stemEn:
      'Geothermal power plant operators see viral footage of a volcanic ash cloud grounding jets 2,000 km away and immediately demand moving 70% of steam-turbine corrosion funds into rooftop ash vacuums. Which response demonstrates sound risk judgment?',
    stemId:
      'Operator pembangkit panas bumi melihat video viral awan abu vulkanik 2.000 km jauhnya lalu mendesak pemindahan 70% dana anti-korosi turbin ke penyedot abu atap. Respons mana yang menunjukkan pertimbangan risiko sehat?',
    choices: [
      {
        en: 'Compare local ash base rates against proven turbine corrosion exposure before shifting.',
        id: 'Bandingkan probabilitas abu lokal dengan paparan korosi turbin nyata sebelum pindah.',
        rationaleEn:
          'Correct: Testing vivid headlines against site-specific volcanic likelihood and quantified corrosion loss prevents availability bias from gutting essential turbine defenses.',
        rationaleId:
          'Benar: Menguji berita viral terhadap data bahaya lokal dan kerugian korosi terukur mencegah bias ketersediaan menguras dana proteksi turbin.',
        isCorrect: true,
      },
      {
        en: 'Reallocate 70% instantly before geological studies finish so headlines stay calm.',
        id: 'Pindahkan 70% dana seketika sebelum kajian geologi usai agar isu media mereda.',
        rationaleEn:
          'Shifting core maintenance budgets based purely on viral imagery creates severe corrosion failure risk at the actual plant.',
        rationaleId:
          'Mengalihkan anggaran perawatan inti semata karena video viral menciptakan risiko kegagalan korosi nyata pada turbin.',
        isCorrect: false,
      },
      {
        en: 'Remove corrosion tracking from the register until a media crew films a cracked pipe.',
        id: 'Hapus pemantauan korosi dari daftar hingga awak media meliput pipa yang retak.',
        rationaleEn:
          'Ignoring verified engineering corrosion hazards simply because they lack dramatic video footage compounds tail exposure.',
        rationaleId:
          'Mengabaikan bahaya korosi terverifikasi hanya karena kurang dramatis di media justru memperbesar risiko kerusakan fatal.',
        isCorrect: false,
      },
      {
        en: 'Purchase ash vacuums for every administrative office while leaving roofs untouched.',
        id: 'Beli penyedot abu untuk tiap ruang kantor sambil membiarkan atap turbin tak terlindung.',
        rationaleEn:
          'Buying mismatched office equipment wastes capital without mitigating either ash ingestion or steam-turbine corrosion.',
        rationaleId:
          'Membeli peralatan kantor yang tidak relevan memboroskan modal tanpa memitigasi risiko abu maupun korosi turbin uap.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'The availability heuristic causes decision-makers to overestimate risks that come easily to mind from vivid media coverage. Grounding allocations in local base rates and asset-specific loss estimates keeps defenses proportionate.',
    explanationId:
      'Heuristik ketersediaan membuat pengambil keputusan melebih-lebihkan risiko yang mudah diingat akibat liputan dramatis. Kalibrasi memakai data frekuensi lokal menjaga proporsionalitas anggaran mitigasi.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Cognitive Biases in Risk Analysis — Availability Heuristic',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Scenario Analysis & Stress Pathways',
    learningObjective:
      'ERM-IA-13: Construct multi-factor plausible scenario analyses rather than isolated single-variable tweaks',
    competency: 'Scenario Analysis',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-scenario-sterile-fill-pharma',
    decisionProblem:
      'Designing a compound adverse scenario for a sterile-fill pharmaceutical plant facing simultaneous supplier and cold-storage shocks.',
    reasoningPattern:
      'High-value scenario analysis bundles plausible interacting factors (cause chain, response friction, market knock-on) into coherent narratives rather than adjusting one isolated spreadsheet input.',
    stemEn:
      'Generic pharmaceutical sterile-fill plant planners want to test plant continuity beyond a simple "API price +10%" budget check. Which scenario design yields the most realistic risk assessment?',
    stemId:
      'Perencana pabrik obat steril generik ingin menguji kontinuitas melampaui sekadar cek anggaran "harga bahan aktif +10%." Desain skenario mana yang memberi asesmen risiko paling realistis?',
    choices: [
      {
        en: 'Model a joint API export halt, isolator filter backlog, and recall audit together.',
        id: 'Modelkan henti ekspor bahan aktif, macetnya filter isolator, dan audit secara bersama.',
        rationaleEn:
          'Correct: Coherent multi-factor scenarios expose interacting supply, regulatory, and manufacturing bottlenecks that isolated single-variable tweaks overlook.',
        rationaleId:
          'Benar: Skenario multifaktor yang koheren menyingkap hambatan pasokan, regulasi, dan produksi yang saling memicu dan luput dari uji satu variabel.',
        isCorrect: true,
      },
      {
        en: 'Test office stationery price +10% while holding sterile lines and suppliers steady.',
        id: 'Uji kenaikan alat tulis kantor +10% dengan lini steril dan pemasok tetap stabil.',
        rationaleEn:
          'Altering an immaterial expense leaves core sterile-fill supply and regulatory risks completely untested.',
        rationaleId:
          'Mengubah pos biaya kecil tidak menguji risiko inti pasokan bahan aktif maupun kepatuhan ruang steril.',
        isCorrect: false,
      },
      {
        en: 'Run only the optimistic base case assuming zero batch rejections for five years.',
        id: 'Jalankan kasus dasar optimis saja dengan asumsi nol batch ditolak selama lima tahun.',
        rationaleEn:
          'An optimistic baseline is not a stress scenario and cannot reveal liquidity or contract-penalty thresholds.',
        rationaleId:
          'Asumsi optimis bukan skenario uji tekanan sehingga gagal mengungkap batas likuiditas maupun penalti kontrak.',
        isCorrect: false,
      },
      {
        en: 'Shift API price by +0.5% in isolation while forbidding other variables from moving.',
        id: 'Ubah harga bahan aktif +0,5% terpisah sambil melarang variabel lain ikut bergerak.',
        rationaleEn:
          'A trivial one-variable nudge misses realistic compound disruptions occurring simultaneously during pharma supply crises.',
        rationaleId:
          'Perubahan mikro satu variabel gagal menangkap gangguan majemuk yang kerap terjadi serentak pada krisis pasokan farmasi.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective scenario analysis tests coherent combinations of correlated stressors—supply halts, equipment downtime, regulatory scrutiny—to evaluate resilience under realistic compound conditions.',
    explanationId:
      'Analisis skenario yang efektif menguji kombinasi stresor yang saling berkorelasi—seperti gangguan pasokan, hambatan alat, dan pemeriksaan regulator—guna menilai ketahanan secara realistis.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Assessment Scenarios — Multi-Factor Threat Event Modeling',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'NIST SP 800-30 Likelihood Components',
    learningObjective:
      'ERM-IA-14: Combine threat-event initiation likelihood with vulnerability-driven impact probability',
    competency: 'NIST Likelihood Pair',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-nist-likelihood-district-heating',
    decisionProblem:
      'Explaining why overall likelihood under NIST SP 800-30 evaluates both threat initiation and success/adverse impact.',
    reasoningPattern:
      'NIST SP 800-30 derives overall likelihood from two factors: (1) likelihood that a threat event is initiated/occurs, and (2) likelihood that the event results in adverse impact given vulnerabilities and controls.',
    stemEn:
      'District heating steam utility assessors note that unauthorized dial-in probes hit their substation modems weekly, yet hardware isolators block access on 99.8% of tries. Under NIST SP 800-30, how should overall likelihood be evaluated?',
    stemId:
      'Asesor utilitas uap pemanas distrik melihat upaya akses ilegal menghantam modem gardu tiap minggu, namun isolator perangkat keras memblokir 99,8% upaya. Menurut NIST SP 800-30, bagaimana peluang keseluruhan harus dinilai?',
    choices: [
      {
        en: 'Pair high initiation frequency with low impact-success odds given isolator defense.',
        id: 'Padukan frekuensi inisiasi tinggi dengan peluang sukses rendah berkat isolator keras.',
        rationaleEn:
          'Correct: NIST SP 800-30 combines likelihood of threat-event initiation with likelihood of adverse impact once vulnerabilities and existing controls are factored in.',
        rationaleId:
          'Benar: NIST SP 800-30 menggabungkan peluang terjadinya inisiasi ancaman dengan peluang timbulnya dampak buruk setelah memperhitungkan kontrol isolator.',
        isCorrect: true,
      },
      {
        en: 'Use weekly probe volume alone and rate overall likelihood automatically catastrophic.',
        id: 'Gunakan volume upaya mingguan saja dan tetapkan peluang otomatis katastropik.',
        rationaleEn:
          'Conflating initiation attempts with successful breach overstates actual risk by ignoring strong physical isolator defenses.',
        rationaleId:
          'Menyamakan jumlah percobaan dengan kebobolan sukses membesar-besarkan risiko karena mengabaikan isolator fisik.',
        isCorrect: false,
      },
      {
        en: 'Set overall likelihood to literal zero because isolators stop 99.8% of attempts.',
        id: 'Tetapkan peluang menjadi nol mutlak karena isolator menahan 99,8% percobaan.',
        rationaleEn:
          'A 0.2% residual penetration path combined with weekly probing is non-zero and still warrants monitoring and testing.',
        rationaleId:
          'Celah sisa 0,2% yang terus diuji tiap minggu bukan nol mutlak sehingga tetap memerlukan pemantauan dan pengujian.',
        isCorrect: false,
      },
      {
        en: 'Ignore dial-in modem threats completely unless attackers physically enter the boiler.',
        id: 'Abaikan ancaman modem sepenuhnya kecuali penyerang masuk fisik ke ruang ketel.',
        rationaleEn:
          'Remote adversarial vectors threaten cyber-physical steam controls without requiring physical presence inside the boiler room.',
        rationaleId:
          'Ancaman jarak jauh tetap membahayakan kontrol uap siber-fisik tanpa memerlukan kehadiran fisik penyerang di ruang ketel.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'NIST SP 800-30 separates (a) likelihood of threat-event initiation/occurrence from (b) likelihood that the event yields adverse impact given predisposing conditions and control strength.',
    explanationId:
      'NIST SP 800-30 memisahkan peluang inisiasi ancaman dari peluang terjadinya dampak buruk setelah mempertimbangkan kerentanan serta efektivitas kontrol yang ada.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Likelihood Determination — Initiation and Adverse Impact Factors',
  },
  {
    domainKey: 'risk_id_analysis',
    subdomain: 'Delphi Anonymous Iteration',
    learningObjective:
      'ERM-IA-15: Use iterative anonymous Delphi rounds to mitigate dominant-voice groupthink',
    competency: 'Delphi Technique',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-delphi-battery-recycling',
    decisionProblem:
      'Gathering honest thermal-runaway estimates from chemists and plant operators without a loud vice president steering consensus.',
    reasoningPattern:
      'The Delphi technique gathers independent anonymous inputs across iterative rounds with summarized feedback, reducing hierarchy pressure, dominant voices, and groupthink.',
    stemEn:
      'Lithium-ion battery recycling facility leaders need realistic thermal-runaway likelihood estimates, yet in live meetings junior chemists defer instantly whenever a vocal vice president dismisses fire scenarios. Which method neutralizes that dynamic?',
    stemId:
      'Pimpinan fasilitas daur ulang baterai lithium-ion butuh estimasi jujur risiko pelarian termal, tetapi kimiawan junior langsung diam saat seorang wakil presiden vokal menepis skenario api. Metode mana yang menetralkan dinamika ini?',
    choices: [
      {
        en: 'Run iterative anonymous Delphi rounds sharing summarized reasons between cycles.',
        id: 'Jalankan putaran Delphi anonim berulang dengan berbagi ringkasan alasan tiap siklus.',
        rationaleEn:
          'Correct: Anonymity shields chemists from status pressure while iterative feedback converges judgments around technical evidence rather than vocal dominance.',
        rationaleId:
          'Benar: Anonimitas melindungi kimiawan dari tekanan hierarki sambil putaran umpan balik menyatukan penilaian berbasis bukti teknis.',
        isCorrect: true,
      },
      {
        en: 'Assign the vocal vice president to draft the final fire probability solo overnight.',
        id: 'Tugaskan wakil presiden vokal menyusun angka peluang api sendirian dalam semalam.',
        rationaleEn:
          'Solo estimation institutionalizes the very confirmation bias and blind spot that silenced frontline chemical expertise.',
        rationaleId:
          'Estimasi sepihak mengukuhkan bias konfirmasi dan titik buta yang menyingkirkan keahlian kimiawan lapangan.',
        isCorrect: false,
      },
      {
        en: 'Host an open town-hall debate requiring everyone to defend estimates on stage.',
        id: 'Gelar debat terbuka dengan mewajibkan tiap peserta membela angkanya di panggung.',
        rationaleEn:
          'Public stage debates reward rhetorical confidence over empirical caution, making junior chemists even less likely to dissent.',
        rationaleId:
          'Debat panggung menguntungkan retorika lantang dibanding kehati-hatian empiris sehingga memperburuk keengganan berbeda pendapat.',
        isCorrect: false,
      },
      {
        en: 'Average guesses once after naming each chemist beside their written fire estimate.',
        id: 'Rata-ratakan tebakan sekali setelah mencantumkan nama kimiawan di tiap estimasi.',
        rationaleEn:
          'Attaching names defeats anonymity, and a single pass skips the iterative evidence-sharing round that refines judgments.',
        rationaleId:
          'Pencantuman nama merusak anonimitas dan satu putaran menghapus diskusi bukti yang menyempurnakan kualitas estimasi.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Delphi combines anonymous written estimates with controlled summary feedback across multiple rounds, curbing dominant personalities and hierarchy pressure during high-stakes technical risk assessments.',
    explanationId:
      'Teknik Delphi menggabungkan estimasi tertulis anonim dan umpan balik ringkas berulang guna menekan dominasi figur vokal serta tekanan hierarki dalam asesmen risiko teknis.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Expert Elicitation — Iterative Anonymous Delphi Consensus',
  },

  // ================= 3. risk_treatment (12 items: 0029–0040) =================
  {
    domainKey: 'risk_treatment',
    subdomain: 'Risk Response Options',
    learningObjective:
      'ERM-RT-01: Choose among avoid, reduce, transfer/share, accept, and pursue risk responses',
    competency: 'Response Selection',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-response-options-aircraft-mro',
    decisionProblem:
      'Deciding whether to exit an uncertified aircraft-part repair line whose liability exceeds revenue and cannot be insured affordably.',
    reasoningPattern:
      'When downside exposure exceeds appetite/viability, cannot be cost-effectively reduced, and lacks affordable transfer, risk avoidance (exiting the activity) is the appropriate response.',
    stemEn:
      'Aircraft MRO hangar directors discover one niche landing-gear plating contract earns $180k/year, carries $25M uncapped crash-liability exposure, lacks affordable insurance, and cannot meet certification safely. Which risk response fits best?',
    stemId:
      'Direktur hanggar MRO pesawat mendapati satu kontrak pelapisan roda pendarat menghasilkan $180 ribu/tahun, membawa liabilitas $25 juta tanpa plafon, tak dapat diasuransikan wajar, dan gagal memenuhi sertifikasi. Respons mana yang paling tepat?',
    choices: [
      {
        en: 'Avoid the exposure by terminating or declining the uncertified plating contract line.',
        id: 'Hindari eksposur dengan menghentikan atau menolak lini kontrak pelapisan tersebut.',
        rationaleEn:
          'Correct: When unmitigable, uninsurable liability dwarfs returns and breaches safety requirements, exiting the activity removes the source of risk completely.',
        rationaleId:
          'Benar: Saat liabilitas tak terasuransikan dan tak tersertifikasi jauh melampaui imbal hasil, menghindari aktivitas menghapus sumber risiko sepenuhnya.',
        isCorrect: true,
      },
      {
        en: 'Accept the $25M uncapped crash exposure passively while booking $180k revenue.',
        id: 'Terima pasif eksposur kecelakaan $25 juta tanpa plafon demi pendapatan $180 ribu.',
        rationaleEn:
          'Accepting existential, uncertified safety liability for trivial revenue violates fiduciary duty and risk capacity.',
        rationaleId:
          'Menerima liabilitas keselamatan yang mengancam kelangsungan usaha demi laba kecil melanggar batas kapasitas risiko.',
        isCorrect: false,
      },
      {
        en: 'Pursue expansion by bidding on ten more identical uncertified plating contracts.',
        id: 'Kejar perluasan dengan menawar sepuluh kontrak pelapisan serupa tanpa sertifikasi.',
        rationaleEn:
          'Multiplying an asymmetric, non-compliant loss exposure destroys firm equity rather than capturing viable upside.',
        rationaleId:
          'Menggandakan eksposur rugi tak patuh yang asimetris justru menghancurkan ekuitas, bukan menciptakan peluang bernilai.',
        isCorrect: false,
      },
      {
        en: 'Retain the contract and buy a tiny $50k office property policy as supposed transfer.',
        id: 'Pertahankan kontrak dan beli polis properti kantor $50 ribu sebagai transfer risiko.',
        rationaleEn:
          'Office property insurance excludes aviation product-liability crashes and leaves the $25M exposure uncovered.',
        rationaleId:
          'Polis properti kantor mengecualikan liabilitas penerbangan sehingga eksposur $25 juta tetap terbuka penuh.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Risk treatment spans avoid (exit activity), reduce/mitigate, share/transfer, retain/accept, and pursue (for positive opportunities). Avoidance is warranted when no feasible control or transfer brings an unviable hazard inside appetite.',
    explanationId:
      'Respons risiko mencakup menghindar, mengurangi, membagi/mengalihkan, menerima, serta mengejar peluang. Penghindaran tepat bila tak ada kontrol atau transfer wajar yang mampu menekan risiko ke dalam selera.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Treatment Options — Avoid, Reduce, Share, Accept, and Pursue',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'ALARP Cost-Benefit Justification',
    learningObjective:
      'ERM-RT-02: Apply ALARP gross-disproportion reasoning to safety risk-reduction investments',
    competency: 'ALARP Evaluation',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'expert_judgment',
    scenarioFamily: 'erm-alarp-pulp-paper-mill',
    decisionProblem:
      'Judging whether an ultra-expensive boiler retrofit passes the ALARP reasonableness test after residual risk is already tiny.',
    reasoningPattern:
      'ALARP (As Low As Reasonably Practicable) requires implementing further safety reductions unless the sacrifice (cost, time, effort) is grossly disproportionate to the incremental risk reduction achieved.',
    stemEn:
      'Pulp and paper mill cooperative engineers already reduced recovery-boiler rupture risk inside the tolerable ALARP zone ($12k/year residual statistical life/loss value). An optional titanium shell adds $18M upfront to cut that residual by $2k/year. What justifies declining it?',
    stemId:
      'Insinyur koperasi pabrik bubur kertas telah menekan risiko ledakan boiler ke zona ALARP wajar (nilai sisa $12 ribu/tahun). Cangkang titanium opsional berbiaya $18 juta hanya mengurangi sisa itu $2 ribu/tahun. Dasar apa yang membenarkan penolakannya?',
    choices: [
      {
        en: 'Cost is grossly disproportionate to the tiny incremental gain beyond tolerable ALARP.',
        id: 'Biaya sangat tak sebanding dibanding tambahan proteksi kecil di zona ALARP wajar.',
        rationaleEn:
          'Correct: Under ALARP, declining further expenditure requires documenting that sacrifice ($18M) is grossly disproportionate to the marginal risk benefit ($2k/year) while keeping current safeguards active.',
        rationaleId:
          'Benar: Menurut prinsip ALARP, penolakan biaya tambahan wajib didokumentasikan karena pengorbanan ($18 juta) sangat tidak proporsional dibanding manfaat marginal ($2 ribu/tahun).',
        isCorrect: true,
      },
      {
        en: 'Safety risks never warrant spending capital whenever residual odds fall below half.',
        id: 'Risiko keselamatan tak layak didanai bila peluang sisa sudah turun di bawah separuh.',
        rationaleEn:
          'ALARP does not stop at arbitrary 50% probability; tolerable thresholds depend on consequence severity and proportionality.',
        rationaleId:
          'Prinsip ALARP tidak memakai patokan sembarang 50%; ambang kelayakan ditentukan oleh keparahan dampak dan proporsionalitas.',
        isCorrect: false,
      },
      {
        en: 'Spend the $18M anyway because zero residual risk is mandatory in industrial plants.',
        id: 'Belanjakan $18 juta itu karena risiko sisa nol wajib tercapai di pabrik industri.',
        rationaleEn:
          'Absolute zero risk is physically impossible and bankrupting the mill on negligible incremental gains misallocates capital away from higher real hazards.',
        rationaleId:
          'Risiko nol mutlak mustahil dicapai; menghabiskan $18 juta untuk manfaat mikro menguras dana dari bahaya nyata lain.',
        isCorrect: false,
      },
      {
        en: 'Dismantle current boiler pressure valves to recover funds equal to the $18M quote.',
        id: 'Bongkar katup pengaman boiler yang ada demi menghemat dana setara $18 juta.',
        rationaleEn:
          'Removing existing effective controls pushes boiler rupture back into the unacceptable zone, violating ALARP immediately.',
        rationaleId:
          'Melepas kontrol pengaman yang sudah efektif mengembalikan risiko ledakan ke zona tak tertoleransi dan melanggar ALARP.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'ALARP distinguishes unacceptable risks (must reduce regardless of cost or stop activity), the tolerable region (reduce until sacrifice is grossly disproportionate to incremental benefit), and broadly acceptable risks (maintain controls).',
    explanationId:
      'ALARP membagi risiko menjadi tak tertoleransi (wajib turun atau dihentikan), zona dapat ditoleransi (turunkan sampai biaya sangat tidak sebanding dibanding manfaat), dan dapat diterima luas (pertahankan kontrol).',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Evaluation — ALARP Principle and Proportionality Justification',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Risk-Adjusted Capital Trade-Offs',
    learningObjective:
      'ERM-RT-03: Compare expansion projects using risk-adjusted returns rather than raw nominal profit',
    competency: 'Risk-Adjusted Capital',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'complex_case',
    scenarioFamily: 'erm-raroc-toll-bridge',
    decisionProblem:
      'Choosing between two toll-bridge capital bids with different headline margins and economic capital requirements.',
    reasoningPattern:
      'Risk-adjusted performance (such as RAROC = Risk-Adjusted Return ÷ Economic Capital) prevents favoring volatile high-margin projects that consume excessive downside capital.',
    stemEn:
      'Toll-bridge concession operator boards compare two bids: Bridge North nets $18M expected annual income needing $150M economic capital (12% RAROC); Bridge South nets $15M needing $75M capital (20% RAROC) with milder seismic tail exposure. Which allocation maximizes risk-adjusted value?',
    stemId:
      'Dewan operator jembatan tol membandingkan dua tender: Jembatan Utara berpendapatan $18 juta dengan modal ekonomi $150 juta (RAROC 12%); Jembatan Selatan $15 juta dengan modal $75 juta (RAROC 20%) dan ekor seismik lebih ringan. Alokasi mana yang unggul?',
    choices: [
      {
        en: 'Select Bridge South because it generates higher return per unit of risk capital.',
        id: 'Pilih Jembatan Selatan karena menghasilkan imbal hasil per unit modal risiko lebih tinggi.',
        rationaleEn:
          'Correct: Bridge South delivers 20% RAROC versus 12% on North—freeing $75M of scarce capital capacity while cutting extreme seismic exposure.',
        rationaleId:
          'Benar: Jembatan Selatan memberi RAROC 20% dibanding 12% di Utara, menghemat $75 juta modal ekonomi sekaligus menekan risiko seismik ekstrem.',
        isCorrect: true,
      },
      {
        en: 'Select Bridge North solely because $18M headline income exceeds $15M nominally.',
        id: 'Pilih Jembatan Utara semata karena pendapatan $18 juta lebih besar dari $15 juta.',
        rationaleEn:
          'Ranking strictly by raw income ignores the double economic capital ($150M vs $75M) tied up against severe seismic downside.',
        rationaleId:
          'Memilih hanya dari laba kotor mengabaikan kebutuhan modal ekonomi dua kali lipat untuk menanggung risiko seismik.',
        isCorrect: false,
      },
      {
        en: 'Ignore economic capital ratios and pick whichever bid employs more toll clerks.',
        id: 'Abaikan rasio modal ekonomi dan pilih proyek yang menyerap lebih banyak petugas tol.',
        rationaleEn:
          'Headcount size has no link to solvency buffer efficiency or risk-adjusted shareholder return.',
        rationaleId:
          'Jumlah tenaga kerja tidak mencerminkan efisiensi modal penyangga maupun imbal hasil berbasis risiko.',
        isCorrect: false,
      },
      {
        en: 'Double debt leverage on Bridge North to force its raw cash figure above Bridge South.',
        id: 'Gandakan utang pada Jembatan Utara agar angka kas kotornya tampak jauh lebih tinggi.',
        rationaleEn:
          'Adding financial leverage amplifies tail insolvency risk without improving underlying asset RAROC.',
        rationaleId:
          'Menambah rasio utang memperbesar risiko gagal bayar ekor tanpa memperbaiki imbal hasil aset terhadap risiko.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Comparing investments via raw profit favors risky capital hogs. Risk-adjusted capital metrics like RAROC divide expected risk-adjusted profit by required economic capital to reward sustainable value creation.',
    explanationId:
      'Membandingkan proyek dengan laba nominal menguntungkan proyek berisiko boros modal. Metrik RAROC membagi laba setelah disesuaikan risiko terhadap modal ekonomi yang dibutuhkan.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk-Adjusted Performance and Economic Capital Allocation',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Residual Risk & Multiplicative Controls',
    learningObjective:
      'ERM-RT-04: Calculate residual expected loss across sequential independent risk controls',
    competency: 'Residual Risk Math',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'analytical',
    scenarioFamily: 'erm-residual-risk-ammonia-terminal',
    decisionProblem:
      'Refuting an additive "135% risk reduction" claim by computing true multiplicative residual exposure on an ammonia tank farm.',
    reasoningPattern:
      'Independent sequential controls multiply remaining risk fractions: Residual = Inherent × Π(1 − effectiveness_i), never subtracting summed percentages below zero.',
    isMath: true,
    stemEn:
      'Bulk ammonia fertilizer terminal engineers face $4,000,000 inherent annual spill exposure. Three independent controls act sequentially: auto-shutoff (60% reduction), vapor-recovery dike (50% reduction of remainder), and continuous leak sensor (25% reduction of remainder). What is the true residual annual exposure?',
    stemId:
      'Terminal pupuk amonia curah menghadapi eksposur tumpahan inheren $4.000.000/tahun. Tiga kontrol independen bekerja berurutan: katup tutup otomatis (pangkas 60%), tanggul penahan uap (pangkas 50% sisanya), dan sensor bocor (pangkas 25% sisanya). Berapa eksposur sisa tahunan?',
    choices: [
      {
        en: '$600,000 residual exposure (85% combined reduction across all three layers).',
        id: 'Eksposur sisa $600.000 (penurunan gabungan 85% dari tiga lapisan kontrol).',
        rationaleEn:
          'Correct: Residual multiplier = (1 − 0.60) × (1 − 0.50) × (1 − 0.25) = 0.40 × 0.50 × 0.75 = 0.15; $4,000,000 × 0.15 = $600,000/year.',
        rationaleId:
          'Benar: Pengali sisa = 0,40 × 0,50 × 0,75 = 0,15; $4.000.000 × 0,15 = $600.000/tahun (reduksi gabungan 85%).',
        isCorrect: true,
      },
      {
        en: '$0 residual exposure because 60% plus 50% plus 25% adds past 100% total.',
        id: 'Eksposur sisa $0 karena 60% ditambah 50% ditambah 25% melampaui 100%.',
        rationaleEn:
          'Adding control percentages commits the defense-in-depth fallacy; independent layers each cut only the remaining fraction left by prior controls.',
        rationaleId:
          'Menjumlahkan persentase kontrol adalah kesalahan aditif; setiap lapisan hanya menekan sisa risiko dari lapisan sebelumnya.',
        isCorrect: false,
      },
      {
        en: '$800,000 residual exposure after leaving out the third leak-sensor layer.',
        id: 'Eksposur sisa $800.000 karena lapisan sensor bocor ketiga tidak dihitung.',
        rationaleEn:
          '$800,000 reflects only shutoff and dike (0.40 × 0.50 × $4M), forgetting the 25% reduction from continuous leak sensing.',
        rationaleId:
          '$800.000 hanya menghitung dua lapisan pertama (0,40 × 0,50 × $4 juta) tanpa pengurangan 25% dari sensor bocor.',
        isCorrect: false,
      },
      {
        en: '$1,400,000 residual exposure from averaging the three control percentages.',
        id: 'Eksposur sisa $1.400.000 akibat merata-ratakan ketiga persentase kontrol.',
        rationaleEn:
          'Averaging control percentages (45%) applies only one layer’s worth of protection instead of multiplying all three sequential layers.',
        rationaleId:
          'Merata-ratakan persentase (45%) mengabaikan efek penggandaan tiga lapisan pertahanan independen berurutan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Independent sequential barriers multiply residual survival fractions: 0.40 × 0.50 × 0.75 = 0.15 (15% residual, 85% total reduction). On $4,000,000 inherent exposure, residual risk equals $600,000/year—never $0.',
    explanationId:
      'Penghalang independen berurutan mengalikan fraksi risiko tersisa: 0,40 × 0,50 × 0,75 = 0,15 (sisa 15%, turun 85%). Pada eksposur inheren $4.000.000, risiko sisa adalah $600.000/tahun—bukan $0.',
    formula: 'Residual Risk = Inherent Risk × (1 − e1) × (1 − e2) × (1 − e3)',
    calcEn:
      '1) Remainder after shutoff = 1 − 0.60 = 0.40. 2) Remainder after dike = 0.40 × (1 − 0.50) = 0.20. 3) Remainder after sensor = 0.20 × (1 − 0.25) = 0.15 (85% total reduction). 4) Residual annual exposure = $4,000,000 × 0.15 = $600,000.',
    calcId:
      '1) Sisa pasca katup tutup = 1 − 0,60 = 0,40. 2) Sisa pasca tanggul = 0,40 × 0,50 = 0,20. 3) Sisa pasca sensor = 0,20 × 0,75 = 0,15 (turun 85%). 4) Risiko sisa = $4.000.000 × 0,15 = $600.000.',
    assumptionsEn:
      'The three controls fail independently with no shared power-bus or operator common-cause failure; nominal effectiveness percentages already reflect operating reliability.',
    assumptionsId:
      'Ketiga kontrol bekerja independen tanpa kegagalan penyebab bersama (mis. listrik padam serentak), dan persentase efektivitas sudah mencerminkan keandalan operasi.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Mitigation — Inherent vs Residual Exposure Across Layered Controls',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Secondary Risk Identification',
    learningObjective:
      'ERM-RT-05: Anticipate and evaluate secondary risks introduced by a primary risk treatment',
    competency: 'Secondary Risks',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-secondary-risk-dairy-union',
    decisionProblem:
      'Recognizing new operational hazards created when a dairy plant replaces local milk trucks with one automated chiller rail spur.',
    reasoningPattern:
      'Every risk treatment can spawn secondary risks (new failure modes, vendor lock-in, single points of failure) that must be assessed before approving the mitigation.',
    stemEn:
      'Regional dairy processing union managers eliminate highway milk-tanker crash risk by switching 100% of raw intake to a single leased refrigerated rail spur. What key step is missing before signing the exclusive rail contract?',
    stemId:
      'Manajer koperasi pengolahan susu menghapus risiko kecelakaan truk tangki jalan raya dengan mengalihkan 100% pasokan ke satu jalur kereta berpendingin sewaan. Langkah penting apa yang hilang sebelum meneken kontrak eksklusif?',
    choices: [
      {
        en: 'Assess secondary risks like derailment lock-in and spoilage during rail strikes.',
        id: 'Nilai risiko sekunder seperti macetnya jalur tunggal dan susu basi saat mogok.',
        rationaleEn:
          'Correct: Eliminating highway crashes creates a single-point-of-failure secondary risk (rail outage, strike, refrigeration breakdown) that requires its own assessment and contingency.',
        rationaleId:
          'Benar: Menghapus kecelakaan truk memunculkan risiko sekunder titik gagal tunggal (gangguan rel, pemogokan, pendingin rusak) yang wajib dinilai sebelum kontrak.',
        isCorrect: true,
      },
      {
        en: 'Delete highway-crash history immediately and skip analyzing rail failure modes.',
        id: 'Hapus catatan kecelakaan truk segera dan lewati analisis kegagalan jalur kereta.',
        rationaleEn:
          'Assuming a treatment carries zero side effects blinds the union to catastrophic milk spoilage if the single spur shuts down.',
        rationaleId:
          'Menganggap mitigasi bebas efek samping membuat koperasi buta terhadap pembusukan susu massal bila jalur tunggal terhenti.',
        isCorrect: false,
      },
      {
        en: 'Sell all backup milk-reception truck bays before the first train run is tested.',
        id: 'Jual seluruh dermaga penerimaan truk cadangan sebelum uji coba kereta pertama.',
        rationaleEn:
          'Removing truck-bay fallback options eliminates operational redundancy before secondary rail risks are validated.',
        rationaleId:
          'Menghapus dermaga truk sebelum uji coba menghilangkan cadangan operasional dan memperbesar ketergantungan tunggal.',
        isCorrect: false,
      },
      {
        en: 'Assume refrigerated rail cars never face derailments, labor halts, or power loss.',
        id: 'Asumsikan gerbong berpendingin tak pernah anjlok, terdampak mogok, atau hilang daya.',
        rationaleEn:
          'Zero-failure assumptions violate basic risk analysis and leave raw dairy intake exposed during peak summer demand.',
        rationaleId:
          'Asumsi nihil kegagalan bertentangan dengan prinsip analisis risiko dan membuat pasokan susu rentan pada musim puncak.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Risk treatment alters the risk profile rather than freezing it. Evaluating secondary risks introduced by a mitigation (e.g., concentration, labor disruptions, new cyber vulnerabilities) ensures the cure is not worse than the original threat.',
    explanationId:
      'Penanganan risiko mengubah profil risiko alih-alih menghapusnya secara sempurna. Evaluasi risiko sekunder memastikan solusi baru tidak menciptakan kerentanan lebih parah ketimbang ancaman awal.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Treatment — Secondary Risk Assessment and Trade-Offs',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Natural FX Hedge vs Derivatives',
    learningObjective:
      'ERM-RT-06: Compare natural operational FX hedges against financial derivatives for basis and cash risks',
    competency: 'Currency Hedging',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-fx-hedge-coffee-roaster',
    decisionProblem:
      'Evaluating whether matching USD export revenue with USD green-bean debt beats layering speculative FX options.',
    reasoningPattern:
      'Natural operational hedges match revenue and cost/debt currencies directly with minimal counterparty/margin-call risk, whereas derivatives transfer FX swings precisely but introduce fees, margin liquidity, and basis risks.',
    stemEn:
      'Coffee roaster and green-bean importer treasurers earn 65% of sales in USD while buying beans in USD, yet a bank pitches high-fee USD/local-currency forward derivatives matching 100% of gross revenue. Which treasury evaluation is strongest?',
    stemId:
      'Bendahara penyangrai kopi dan importir biji memperoleh 65% penjualan dalam USD sekaligus membeli biji dalam USD, namun bank menawarkan kontrak berjangka berbiaya tinggi atas 100% pendapatan. Evaluasi mana yang paling kuat?',
    choices: [
      {
        en: 'Credit the 65% natural offset first; hedge only the net mismatched cash exposure.',
        id: 'Perhitungkan lindung nilai alami 65% dulu; lindungi hanya selisih bersih kas.',
        rationaleEn:
          'Correct: Hedging 100% of gross USD sales ignores natural USD bean costs, effectively over-hedging and turning a risk reducer into a speculative currency bet plus bank fees.',
        rationaleId:
          'Benar: Melindungi 100% penjualan kotor mengabaikan biaya biji USD alami sehingga berujung lindung nilai berlebih yang bersifat spekulatif dan mahal.',
        isCorrect: true,
      },
      {
        en: 'Execute the 100% gross forward package immediately to lock in every sales line.',
        id: 'Ambil paket berjangka 100% pendapatan kotor segera agar semua angka terkunci.',
        rationaleEn:
          'Over-hedging gross inflows creates an artificial currency mismatch when USD costs already offset 65% of those sales.',
        rationaleId:
          'Melindungi arus masuk kotor tanpa mengurangkan biaya USD justru menciptakan ketimpangan valas baru dan risiko margin call.',
        isCorrect: false,
      },
      {
        en: 'Stop buying beans in USD and switch exclusively to unhedged spot retail auctions.',
        id: 'Hentikan pembelian biji USD dan beralih penuh ke lelang tunai lokal tanpa kontrak.',
        rationaleEn:
          'Abandoning USD sourcing dismantles the company’s free natural hedge and increases supply-cost volatility.',
        rationaleId:
          'Meninggalkan pembelian USD menghapus lindung nilai alami gratis dan justru memperbesar gejolak biaya bahan baku.',
        isCorrect: false,
      },
      {
        en: 'Replace treasury FX matching with complex cross-currency swaps double revenue size.',
        id: 'Ganti pencocokan kas dengan swap lintas mata uang bernilai dua kali pendapatan.',
        rationaleEn:
          'Doubling notional derivative exposure massively magnifies counterparty, liquidity, and mark-to-market loss risk.',
        rationaleId:
          'Menggandakan nominal derivatif memperbesar eksposur pihak lawan, likuiditas margin, dan risiko rugi nilai pasar secara drastis.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective FX risk treatment computes net currency exposure after natural operational offsets (matching inflows and outflows in the same currency). Layering derivatives on gross inflows creates accidental speculation and excess fee/margin drain.',
    explanationId:
      'Pengelolaan valas efektif menghitung eksposur bersih sesudah lindung nilai alami (pencocokan arus masuk dan keluar). Membeli derivatif atas angka kotor menciptakan spekulasi tak disengaja dan pemborosan biaya.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Financial Risk Transfer — Natural Operational Hedges vs Derivatives',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Insurance Retention & Aggregate Stop-Loss',
    learningObjective:
      'ERM-RT-07: Calculate expected total annual cost of insurance with per-claim and aggregate deductible caps',
    competency: 'Insurance Retention Math',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'analytical',
    scenarioFamily: 'erm-insurance-cap-soybean-coop',
    decisionProblem:
      'Evaluating whether a cargo-spoilage policy with a per-claim deductible and aggregate annual cap beats full self-retention.',
    reasoningPattern:
      'Expected total cost of risk = Annual Premium + min(Claims × Per-Claim Deductible, Aggregate Deductible Cap) when each claim exceeds the per-claim deductible.',
    isMath: true,
    stemEn:
      'Soybean crushing cooperative managers budget exactly 2 cargo-spoilage claims of $180,000 each year ($360,000 full self-retention). A carrier offers coverage for $150,000 annual premium, $75,000 per-claim deductible, and a $120,000 aggregate annual deductible cap. What is the expected total annual cost under this policy?',
    stemId:
      'Koperasi pengolah kedelai menganggarkan tepat 2 klaim kerusakan kargo masing-masing $180.000 per tahun ($360.000 ditanggung sendiri). Asuransi menawarkan premi $150.000/tahun, deduktibel $75.000 per klaim, dan batas deduktibel agregat $120.000/tahun. Berapa total biaya tahunan polis ini?',
    choices: [
      {
        en: '$270,000 total annual cost ($150,000 premium plus $120,000 capped retention).',
        id: 'Total biaya $270.000/tahun ($150.000 premi ditambah $120.000 retensi terbatasi).',
        rationaleEn:
          'Correct: Uncapped deductibles total 2 × $75,000 = $150,000, which hits the $120,000 aggregate cap. Total cost = $150,000 premium + $120,000 = $270,000/year ($90,000 cheaper than full retention).',
        rationaleId:
          'Benar: Total deduktibel tanpa batas adalah 2 × $75.000 = $150.000, lalu dibatasi plafon agregat $120.000. Total = $150.000 + $120.000 = $270.000/tahun.',
        isCorrect: true,
      },
      {
        en: '$300,000 total annual cost by omitting the $120,000 aggregate deductible cap.',
        id: 'Total biaya $300.000/tahun tanpa memperhitungkan batas agregat $120.000.',
        rationaleEn:
          'Paying both $75,000 deductibles ($150,000) ignores the contractual $120,000 aggregate stop-loss ceiling.',
        rationaleId:
          'Menghitung dua deduktibel penuh ($150.000) mengabaikan klausul plafon deduktibel agregat tahunan sebesar $120.000.',
        isCorrect: false,
      },
      {
        en: '$360,000 total annual cost equal to retaining both cargo losses uninsured.',
        id: 'Total biaya $360.000/tahun setara menanggung penuh dua klaim tanpa asuransi.',
        rationaleEn:
          '$360,000 is the uninsured full-retention cost, ignoring the $90,000 net savings delivered by the capped insurance structure.',
        rationaleId:
          '$360.000 adalah biaya tanpa asuransi, mengabaikan penghematan bersih $90.000 yang diberi struktur polis berplafon.',
        isCorrect: false,
      },
      {
        en: '$225,000 total annual cost by counting only a single $75,000 claim deductible.',
        id: 'Total biaya $225.000/tahun karena hanya menghitung satu deduktibel $75.000.',
        rationaleEn:
          'With two $180,000 claims, retained loss reaches the full $120,000 aggregate cap—not just one $75,000 deductible.',
        rationaleId:
          'Dengan dua klaim senilai $180.000, retensi mencapai batas penuh $120.000, bukan hanya satu kali deduktibel $75.000.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Uncapped per-claim retention = 2 × $75,000 = $150,000. Because the policy caps aggregate annual retention at $120,000, the cooperative pays $150,000 premium + $120,000 retained loss = $270,000/year, saving $90,000 versus $360,000 self-retention.',
    explanationId:
      'Retensi tanpa batas = 2 × $75.000 = $150.000. Karena plafon agregat tahunan $120.000 berlaku, total biaya = premi $150.000 + retensi $120.000 = $270.000/tahun (hemat $90.000 dibanding $360.000).',
    formula: 'Total Cost = Premium + min(n × Per-Claim Deductible, Aggregate Cap)',
    calcEn:
      '1) Gross self-retention = 2 × $180,000 = $360,000. 2) Raw deductibles = 2 × $75,000 = $150,000. 3) Apply aggregate cap: min($150,000, $120,000) = $120,000. 4) Total annual cost = $150,000 + $120,000 = $270,000/yr.',
    calcId:
      '1) Retensi penuh = 2 × $180.000 = $360.000. 2) Deduktibel kotor = 2 × $75.000 = $150.000. 3) Plafon agregat: min($150.000, $120.000) = $120.000. 4) Total = $150.000 + $120.000 = $270.000/thn.',
    assumptionsEn:
      'Exactly two covered claims of $180,000 each occur within the policy year, carrier credit risk is negligible, and policy limits comfortably cover $360,000 gross loss.',
    assumptionsId:
      'Tepat dua klaim $180.000 yang dijamin terjadi dalam setahun, risiko gagal bayar penanggung diabaikan, dan plafon polis mencakup penuh $360.000.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Transfer — Deductibles, Retention, and Aggregate Stop-Loss Caps',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Control Hierarchy',
    learningObjective:
      'ERM-RT-08: Classify preventive, detective, and corrective controls accurately in operational defense-in-depth',
    competency: 'Control Types',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-control-types-municipal-brt',
    decisionProblem:
      'Verifying that a transit agency’s fare-gate safeguards cover preventive, detective, and corrective tiers properly.',
    reasoningPattern:
      'Preventive controls stop unwanted events before occurrence; detective controls identify events occurring or completed; corrective controls restore operations and remediate root causes afterward.',
    stemEn:
      'Municipal bus rapid transit (BRT) agency auditors examine three fare-revenue controls: (1) smart-card encryption blocking cloned passes, (2) nightly mismatch alert reports, and (3) card-revocation hotlist patching. Which mapping is exact?',
    stemId:
      'Auditor badan bus rapid transit (BRT) memeriksa tiga kontrol pendapatan tiket: (1) enkripsi kartu pintar pemblokir kloning, (2) laporan peringatan selisih malam, dan (3) penambalan daftar cabut kartu. Pemetaan mana yang tepat?',
    choices: [
      {
        en: '(1) Preventive, (2) Detective, and (3) Corrective control functions.',
        id: 'Fungsi (1) Preventif, (2) Detektif, dan (3) Korektif.',
        rationaleEn:
          'Correct: Encryption blocks fraud upfront (preventive), nightly alerts flag anomalies after swipe (detective), and hotlist revocation stops ongoing misuse and restores integrity (corrective).',
        rationaleId:
          'Benar: Enkripsi mencegah kloning di awal (preventif), laporan malam menemukan kejanggalan (detektif), dan daftar cabut memulihkan integritas kartu (korektif).',
        isCorrect: true,
      },
      {
        en: '(1) Detective, (2) Preventive, and (3) Corrective control functions.',
        id: 'Fungsi (1) Detektif, (2) Preventif, dan (3) Korektif.',
        rationaleEn:
          'Nightly reports detect mismatches only after rides occur, whereas card encryption blocks cloned passes before boarding.',
        rationaleId:
          'Laporan malam mendeteksi selisih sesudah transaksi, sedangkan enkripsi kartu memblokir kloning sebelum penumpang masuk.',
        isCorrect: false,
      },
      {
        en: '(1) Preventive, (2) Corrective, and (3) Detective control functions.',
        id: 'Fungsi (1) Preventif, (2) Korektif, dan (3) Detektif.',
        rationaleEn:
          'Alert reports identify anomalies (detective) rather than remediating them; hotlist patching performs the corrective fix.',
        rationaleId:
          'Laporan peringatan berperan mendeteksi anomali, bukan memperbaiki; penambalan daftar cabutlah yang bersifat korektif.',
        isCorrect: false,
      },
      {
        en: '(1) Corrective, (2) Detective, and (3) Preventive control functions.',
        id: 'Fungsi (1) Korektif, (2) Detektif, dan (3) Preventif.',
        rationaleEn:
          'Encryption precedes fraud as a preventive barrier, whereas hotlist patching reacts after fraudulent passes appear.',
        rationaleId:
          'Enkripsi bekerja mencegah penipuan di awal, sedangkan pembaruan daftar cabut merespons sesudah kartu palsu ditemukan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Defense-in-depth blends preventive controls (block unwanted events), detective controls (spot failures promptly), and corrective controls (halt ongoing loss, repair flaws, and restore safe state).',
    explanationId:
      'Pertahanan berlapis memadukan kontrol preventif (menghalangi kejadian), detektif (mengenali kegagalan dengan cepat), dan korektif (menghentikan kerugian serta memulihkan keadaan normal).',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Control Taxonomy — Preventive, Detective, and Corrective Safeguards',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Control Design vs Operating Effectiveness',
    learningObjective:
      'ERM-RT-09: Distinguish sound control design from failed operating effectiveness during testing',
    competency: 'Control Effectiveness',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-design-vs-operating-glass-furnace',
    decisionProblem:
      'Diagnosing why a well-written furnace-cooling valve lockout SOP still failed during a real night-shift repair.',
    reasoningPattern:
      'Design effectiveness asks whether a control, if executed as intended, prevents or detects the risk; operating effectiveness tests whether staff actually execute it consistently over time.',
    stemEn:
      'Specialty glass furnace manufacturer engineers drafted a rigorous dual-signature SOP for cooling-valve lockouts that eliminates scalding risk when followed. Yet auditors pull 30 maintenance logs and find 14 night-shift sheets signed by one operator alone. Which finding is accurate?',
    stemId:
      'Insinyur pabrik kaca khusus menyusun SOP kunci katup pendingin dua tanda tangan yang efektif mencegah cedera bila dipatuhi. Namun auditor memeriksa 30 log dan menemukan 14 lembar shift malam hanya diteken satu operator. Temuan mana yang tepat?',
    choices: [
      {
        en: 'Control design is effective, yet operating effectiveness fails on night shifts.',
        id: 'Desain kontrol efektif, tetapi efektivitas operasional gagal di shift malam.',
        rationaleEn:
          'Correct: Because dual sign-off mitigates the hazard when executed, design passes; 14 of 30 single-signed logs prove inconsistent real-world execution (operating failure).',
        rationaleId:
          'Benar: Prosedur dua tanda tangan secara teori memitigasi risiko (desain lulus), tetapi 14 dari 30 log tunggal membuktikan kegagalan pelaksanaan operasional.',
        isCorrect: true,
      },
      {
        en: 'Operating effectiveness passes fully because zero workers suffered burns this month.',
        id: 'Efektivitas operasional lulus penuh karena bulan ini tidak ada pekerja terbakar.',
        rationaleEn:
          'Luck without compliance is not control effectiveness; a 47% bypass rate demonstrates serious operating deficiency.',
        rationaleId:
          'Tidak adanya korban sementara bukan bukti kontrol berjalan; tingkat pelanggaran 47% menegaskan kelemahan operasional serius.',
        isCorrect: false,
      },
      {
        en: 'Control design failed completely, so rewrite the SOP with three signatures instead.',
        id: 'Desain kontrol gagal total, maka ubah SOP menjadi tiga tanda tangan saja.',
        rationaleEn:
          'Adding a third required signature makes night-shift shortcuts even more likely without diagnosing why two operators weren’t staffed or enforcing compliance.',
        rationaleId:
          'Menambah tanda tangan ketiga justru memicu jalan pintas baru jika akar kurangnya staf atau pengawasan shift malam tidak dibereskan.',
        isCorrect: false,
      },
      {
        en: 'Exclude night-shift sheets from audit testing since daytime logs showed compliance.',
        id: 'Kecualikan log shift malam dari pengujian karena log shift siang sudah patuh.',
        rationaleEn:
          'Cherry-picking compliant shifts conceals the exact population where operating control effectiveness broke down.',
        rationaleId:
          'Memilih sampel shift siang saja menutupi populasi shift malam yang justru mengalami kegagalan kontrol.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Control assurance separates design effectiveness (does the control work conceptually?) from operating effectiveness (is it actually followed consistently across all shifts and periods?).',
    explanationId:
      'Asuransi kontrol memisahkan efektivitas desain (apakah rancangan mampu menekan risiko?) dari efektivitas operasional (apakah dijalankan konsisten di seluruh shift dan waktu?).',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Control Assessment — Design Adequacy vs Operating Effectiveness',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Remediation Prioritization',
    learningObjective:
      'ERM-RT-10: Sequence remediation actions by exposure reduction, feasibility, and control dependencies',
    competency: 'Remediation Sequencing',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-remediation-priority-dredging',
    decisionProblem:
      'Ordering four overdue audit findings for a dredging contractor under a fixed $300k Q1 remediation budget.',
    reasoningPattern:
      'Effective remediation prioritizes high residual-exposure reduction, foundational dependencies, and quick high-leverage wins ahead of cosmetic low-risk fixes.',
    stemEn:
      'Dredging and marine reclamation contractor teams have $300k to address two items this quarter: Item A ($260k, closes a critical unpatched vessel-navigation breach exposing $18M loss) or Item B ($260k, standardizes cabin logo templates with $40k brand risk). Which sequencing logic is sound?',
    stemId:
      'Kontraktor pengerukan laut punya dana $300 ribu untuk menuntaskan satu temuan kuartal ini: Item A ($260 ribu, menutup celah navigasi kapal berisiko $18 juta) atau Item B ($260 ribu, menyeragamkan templat logo kabin berisiko $40 ribu). Pengurutan mana yang tepat?',
    choices: [
      {
        en: 'Fund Item A immediately because it slashes major vessel exposure per dollar spent.',
        id: 'Danai Item A segera karena memangkas eksposur kapal terbesar per dolar biaya.',
        rationaleEn:
          'Correct: Both cost $260k, yet Item A eliminates massive operational and safety exposure ($18M vs $40k), delivering vastly superior risk reduction.',
        rationaleId:
          'Benar: Keduanya berbiaya $260 ribu, namun Item A menutup eksposur keselamatan kapal $18 juta dibanding $40 ribu sehingga jauh lebih bernilai.',
        isCorrect: true,
      },
      {
        en: 'Fund Item B first because logo templates close faster and improve audit count.',
        id: 'Danai Item B dulu karena templat logo cepat selesai dan memperbaiki jumlah temuan.',
        rationaleEn:
          'Optimizing closure count over residual exposure leaves vessels exposed to an $18M navigation failure for another quarter.',
        rationaleId:
          'Mengejar jumlah temuan tutup mengorbankan keselamatan kapal dan membiarkan risiko navigasi $18 juta tetap terbuka.',
        isCorrect: false,
      },
      {
        en: 'Split the $300k evenly, delivering half-finished patches and half-finished logos.',
        id: 'Bagi rata dana $300 ribu sehingga tambalan navigasi dan logo setengah selesai.',
        rationaleEn:
          'Partially funding a $260k navigation fix leaves the vessel vulnerability unclosed while wasting money on half-done branding.',
        rationaleId:
          'Pendanaan setengah jalan tidak menutup kerentanan navigasi kapal dan membuang anggaran untuk pengerjaan yang tak tuntas.',
        isCorrect: false,
      },
      {
        en: 'Defer both items until a competitor suffers an actual grounding accident at sea.',
        id: 'Tunda kedua item sampai pesaing mengalami kecelakaan kandas kapal di laut.',
        rationaleEn:
          'Waiting for peer disasters leaves an identified critical navigation weakness unmitigated across active dredging fleets.',
        rationaleId:
          'Menunggu kecelakaan pesaing membiarkan kelemahan navigasi kritis tetap terbuka pada armada pengerukan aktif.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Constrained remediation budgets prioritize risk reduction per dollar, legal/safety urgency, and dependency order—not raw finding-closure counts or cosmetic quick tasks.',
    explanationId:
      'Anggaran remediasi terbatas diprioritaskan berdasarkan penurunan eksposur risiko per dolar, urgensi keselamatan/hukum, serta urutan ketergantungan—bukan jumlah temuan kosmetik.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Response Execution — Remediation Prioritization and Resource Limits',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Concentration Risk Caps',
    learningObjective:
      'ERM-RT-11: Mitigate single-source supplier concentration risk using exposure caps and qualified backups',
    competency: 'Concentration Caps',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-concentration-cap-rare-earth',
    decisionProblem:
      'Reducing single-factory dependency for neodymium alloy supply inside a rare-earth magnet fabricator.',
    reasoningPattern:
      'Concentration caps limit maximum volume, geography, or spend share tied to any single counterparty, paired with pre-qualified alternative capacity that can absorb switching volume.',
    stemEn:
      'Rare-earth magnet fabricator procurement relies on one smelter for 92% of neodymium alloy, risking full factory shutdown if export permits pause. Board policy sets a 60% single-supplier cap. Which plan meaningfully enforces that cap?',
    stemId:
      'Pengadaan pabrik magnet tanah jarang bergantung 92% pada satu peleburan untuk paduan neodimium, sehingga terancam berhenti bila izin ekspor tertunda. Kebijakan dewan menetapkan batas 60% per pemasok. Rencana mana yang nyata menegakkan batas itu?',
    choices: [
      {
        en: 'Pre-qualify two alternate smelters across distinct regions and cap primary at 55%.',
        id: 'Kualifikasi dua peleburan di wilayah berbeda dan batasi pemasok utama di 55%.',
        rationaleEn:
          'Correct: Qualifying geographically distinct backups and actively shifting volume below 60% eliminates correlated export-permit single-source dependency.',
        rationaleId:
          'Benar: Kualifikasi cadangan lintas wilayah dan pengalihan volume di bawah 60% memutus ketergantungan izin ekspor pada satu negara atau peleburan.',
        isCorrect: true,
      },
      {
        en: 'Keep 92% volume at the same smelter but sign a non-binding backup letter of intent.',
        id: 'Pertahankan 92% di peleburan lama sambil meneken surat minat cadangan tak mengikat.',
        rationaleEn:
          'Unqualified letters of intent provide zero tested alloy purity or guaranteed surge volume during an actual export halt.',
        rationaleId:
          'Surat minat tanpa uji kualitas dan kontrak kapasitas tidak menjamin pasokan nyata saat izin ekspor dibekukan.',
        isCorrect: false,
      },
      {
        en: 'Add a sister subsidiary of the exact same smelter inside the same export jurisdiction.',
        id: 'Tambahkan anak usaha dari peleburan yang sama di dalam yurisdiksi ekspor serupa.',
        rationaleEn:
          'Splitting invoices between affiliates under one parent and one export regime preserves true correlated concentration risk.',
        rationaleId:
          'Memecah faktur ke anak usaha satu induk dan satu wilayah regulasi tetap mempertahankan risiko konsentrasi yang berkorelasi.',
        isCorrect: false,
      },
      {
        en: 'Raise the board concentration cap quietly from 60% to 95% without informing directors.',
        id: 'Naikkan batas konsentrasi dari 60% menjadi 95% diam-diam tanpa melapor ke direksi.',
        rationaleEn:
          'Hiding policy breaches behind silent limit increases violates governance authority and leaves factory survival exposed.',
        rationaleId:
          'Mengubah batas kebijakan secara diam-diam melanggar otoritas dewan serta membiarkan pabrik rentan berhenti total.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective concentration controls enforce quantitative share caps across truly independent suppliers and jurisdictions, backed by technical qualification and active volume allocation—not paper letters of intent.',
    explanationId:
      'Kontrol konsentrasi yang efektif menegakkan batas porsi pada pemasok dan yurisdiksi yang benar-benar independen, didukung kualifikasi teknis serta alokasi volume nyata.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Supply Concentration Limits and Diversification Controls',
  },
  {
    domainKey: 'risk_treatment',
    subdomain: 'Formal Risk Acceptance',
    learningObjective:
      'ERM-RT-12: Structure accountable, time-bound formal risk acceptance records with review expirations',
    competency: 'Risk Acceptance',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-risk-acceptance-pension-fund',
    decisionProblem:
      'Preventing temporary legacy-portal exceptions from turning into permanent unmonitored exposures at a pension administrator.',
    reasoningPattern:
      'Informed risk acceptance requires authority commensurate with the risk, explicit written rationale, compensating controls, and an expiry date triggering mandatory reassessment.',
    stemEn:
      'Private pension fund administrator IT leads defer upgrading an aging actuarial spreadsheet macro for six months because replacement software ships in Q3, asking to "accept the risk informally." What makes the acceptance defensible?',
    stemId:
      'Tim TI pengelola dana pensiun swasta menunda pembaruan makro lembar kerja aktuaria selama enam bulan sambil menunggu perangkat lunak baru kuartal III, dan meminta "penerimaan risiko informal." Syarat apa yang membuatnya sah?',
    choices: [
      {
        en: 'Signed executive waiver, compensating checks, and a six-month expiry.',
        id: 'Persetujuan tertulis eksekutif disertai kontrol kompensasi dan tenggat enam bulan.',
        rationaleEn:
          'Correct: Formal acceptance documents residual exposure, interim compensating controls (e.g., dual recalculation), accountable executive approval, and a firm sunset date.',
        rationaleId:
          'Benar: Penerimaan formal mencatat eksposur sisa, kontrol kompensasi sementara, tanda tangan pejabat berwenang, serta tanggal kedaluwarsa wajib tinjau.',
        isCorrect: true,
      },
      {
        en: 'A verbal corridor nod from the spreadsheet developer accepting risk indefinitely.',
        id: 'Anggukan lisan dari pembuat lembar kerja untuk menerima risiko tanpa batas waktu.',
        rationaleEn:
          'Developers lack enterprise risk-acceptance authority, and verbal indefinite waivers disappear during audits and turnover.',
        rationaleId:
          'Pengembang tidak berwenang menerima risiko korporat, dan persetujuan lisan tanpa batas waktu sulit diaudit.',
        isCorrect: false,
      },
      {
        en: 'Deleting the macro entry from the risk register until Q3 software launches live.',
        id: 'Menghapus entri makro dari daftar risiko hingga perangkat lunak kuartal III aktif.',
        rationaleEn:
          'Erasing an active exposure conceals unmitigated actuarial calculation errors from oversight committees.',
        rationaleId:
          'Menghapus entri aktif menyembunyikan potensi salah hitung aktuaria dari pengawasan manajemen dan auditor.',
        isCorrect: false,
      },
      {
        en: 'Granting a ten-year blanket exemption covering every future pension spreadsheet.',
        id: 'Memberi pengecualian menyeluruh sepuluh tahun untuk seluruh lembar kerja pensiun.',
        rationaleEn:
          'Blanket long-term exemptions bypass periodic review and invite unchecked spreadsheet drift across member payouts.',
        rationaleId:
          'Pengecualian menyeluruh sepuluh tahun menghapus peninjauan berkala dan membuka celah kesalahan pembayaran manfaat pensiun.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Risk acceptance must be informed, properly authorized, documented with residual exposure and interim compensating controls, and time-bound so temporary exceptions never silently become permanent liabilities.',
    explanationId:
      'Penerimaan risiko wajib didasari pemahaman lengkap, disetujui pejabat berwenang, didukung kontrol kompensasi sementara, serta dibatasi masa berlaku agar wajib ditinjau ulang.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Retention — Authorized, Time-Bound Acceptance Documentation',
  },

  // ================= 4. resilience (10 items: 0041–0050) =================
  {
    domainKey: 'resilience',
    subdomain: 'Business Impact Analysis (BIA)',
    learningObjective:
      'ERM-RS-01: Distinguish Business Impact Analysis (BIA) from threat-centric risk assessment under ISO 22301',
    competency: 'BIA Fundamentals',
    level: 1,
    difficulty: 'foundation',
    bloomLevel: 'Understand',
    questionType: 'conceptual',
    scenarioFamily: 'erm-bia-purpose-postal-hub',
    decisionProblem:
      'Explaining what a BIA measures when an automated postal sorting hub plans continuity priorities without guessing specific outage causes.',
    reasoningPattern:
      'A BIA analyzes how loss of a process hurts the organization over time (financial, regulatory, operational), prioritizing recovery independent of the specific trigger event.',
    stemEn:
      'Automated postal sorting hub planners begin ISO 22301 continuity planning and ask what distinguishes a Business Impact Analysis (BIA) from a standard threat-likelihood register. Which explanation is accurate?',
    stemId:
      'Perencana pusat sortir pos otomatis memulai rencana kontinuitas ISO 22301 dan menanyakan beda Business Impact Analysis (BIA) dari daftar risiko ancaman biasa. Penjelasan mana yang akurat?',
    choices: [
      {
        en: 'BIA quantifies time-sensitive downtime impacts and sets recovery priorities first.',
        id: 'BIA mengukur dampak waktu henti tiap proses dan menetapkan prioritas pemulihan.',
        rationaleEn:
          'Correct: BIA maps how financial, legal, and service damage escalates over outage duration (establishing MTPD/RTO), regardless of whether power loss, fire, or cyber triggered it.',
        rationaleId:
          'Benar: BIA memetakan eskalasi kerugian seiring lamanya henti layanan guna menentukan MTPD dan RTO, terlepas dari penyebab gangguannya.',
        isCorrect: true,
      },
      {
        en: 'BIA predicts exact dates of future storms, power strikes, and cyber compromises.',
        id: 'BIA meramal tanggal pasti badai, pemadaman listrik, dan peretasan di masa depan.',
        rationaleEn:
          'Forecasting threat dates belongs to hazard/threat monitoring rather than impact-over-time continuity analysis.',
        rationaleId:
          'Meramal tanggal kejadian ancaman bukan fungsi BIA; BIA berfokus pada konsekuensi terhentinya proses seiring waktu.',
        isCorrect: false,
      },
      {
        en: 'BIA replaces annual financial audits by certifying bank balances for regulators.',
        id: 'BIA menggantikan audit keuangan tahunan dengan mengesahkan saldo bank regulator.',
        rationaleEn:
          'Continuity impact analyses prioritize operational recovery windows rather than auditing statutory financial statements.',
        rationaleId:
          'Analisis dampak kontinuitas menentukan prioritas pemulihan operasional, bukan mengaudit laporan keuangan tahunan.',
        isCorrect: false,
      },
      {
        en: 'BIA ranks sorting machines strictly by original purchase invoice price from vendors.',
        id: 'BIA mengurutkan mesin sortir hanya dari harga beli faktur awal pemasok mesin.',
        rationaleEn:
          'An inexpensive customs-barcode server can halt national mail far faster than an expensive lobby display, so value depends on outage impact over time.',
        rationaleId:
          'Server murah yang menopang sortir utama bisa jauh lebih kritis daripada aset mahal yang tak menghambat aliran surat.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Under ISO 22301, the BIA evaluates how service disruptions escalate over hours and days across critical activities, deriving MTPD, RTO, RPO, and resource dependencies without depending on a single outage cause.',
    explanationId:
      'Menurut ISO 22301, BIA menilai seberapa cepat dampak gangguan membesar dari jam ke hari untuk menetapkan MTPD, RTO, RPO, dan kebutuhan sumber daya tanpa bergantung pada satu penyebab tunggal.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Business Continuity (ISO 22301 Alignment) — Business Impact Analysis',
  },
  {
    domainKey: 'resilience',
    subdomain: 'MTPD, RTO & RPO Ordering',
    learningObjective:
      'ERM-RS-02: Validate consistent alignment among RPO, RTO, and MTPD recovery targets',
    competency: 'Recovery Objectives',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-rto-rpo-mtpd-hospital',
    decisionProblem:
      'Spotting an impossible continuity target where a hospital diagnostics system sets RTO equal to or longer than its MTPD.',
    reasoningPattern:
      'RTO must be strictly less than MTPD (leaving buffer before unacceptable viability loss, e.g. for verification/work recovery time), while RPO bounds maximum tolerable data loss measured backward from the outage.',
    stemEn:
      'Regional hospital diagnostics network leaders review four proposed recovery specifications for their pathology lab information system. Which combination is internally valid and leaves safe recovery margin before irreversible patient-care disruption?',
    stemId:
      'Pimpinan jaringan diagnostik rumah sakit meninjau empat spesifikasi pemulihan sistem informasi patologi. Kombinasi mana yang valid secara internal dan menyisakan margin aman sebelum gangguan layanan pasien tak terpulihkan?',
    choices: [
      {
        en: 'MTPD 8 hours, RTO 4 hours, and RPO 15 minutes of maximum data loss.',
        id: 'MTPD 8 jam, RTO 4 jam, dan RPO 15 menit batas maksimum kehilangan data.',
        rationaleEn:
          'Correct: Bringing systems back in 4 hours (RTO) leaves a 4-hour verification/safety cushion inside the 8-hour MTPD, while 15-minute RPO tightly caps unrecorded lab samples.',
        rationaleId:
          'Benar: Pemulihan 4 jam (RTO) menyisakan bantalan aman 4 jam di dalam batas MTPD 8 jam, sementara RPO 15 menit membatasi kehilangan data sampel.',
        isCorrect: true,
      },
      {
        en: 'MTPD 4 hours, RTO 8 hours, and RPO 15 minutes of maximum data loss.',
        id: 'MTPD 4 jam, RTO 8 jam, dan RPO 15 menit batas maksimum kehilangan data.',
        rationaleEn:
          'An 8-hour RTO violates a 4-hour MTPD by design—irreversible harm occurs four hours before recovery finishes.',
        rationaleId:
          'RTO 8 jam melampaui MTPD 4 jam sejak rancangan; dampak fatal terjadi empat jam sebelum sistem pulih.',
        isCorrect: false,
      },
      {
        en: 'MTPD 8 hours, RTO 12 hours, and RPO 24 hours of maximum data loss.',
        id: 'MTPD 8 jam, RTO 12 jam, dan RPO 24 jam batas maksimum kehilangan data.',
        rationaleEn:
          'Both the 12-hour outage recovery and losing a full day of pathology results exceed safe hospital tolerances.',
        rationaleId:
          'Pemulihan 12 jam maupun hilangnya data patologi selama 24 jam sama-sama melampaui batas toleransi rumah sakit.',
        isCorrect: false,
      },
      {
        en: 'MTPD 6 hours, RTO 6 hours, and RPO 10 hours of maximum data loss.',
        id: 'MTPD 6 jam, RTO 6 jam, dan RPO 10 jam batas maksimum kehilangan data.',
        rationaleEn:
          'Setting RTO equal to MTPD leaves zero margin for data verification/backlog clearance (WRT), and 10-hour data loss exceeds MTPD itself.',
        rationaleId:
          'Menyamakan RTO dengan MTPD menghapus ruang verifikasi data (WRT), dan kehilangan data 10 jam melampaui MTPD.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Sound continuity targets enforce RTO < MTPD (typically RTO + Work Recovery Time ≤ MTPD) so systems restore and validate before unacceptable harm occurs, alongside an RPO aligned to data-loss tolerance.',
    explanationId:
      'Target kontinuitas yang sehat menjaga RTO < MTPD (idealnya RTO + waktu verifikasi kerja ≤ MTPD) agar layanan pulih sebelum batas kerusakan tercapai, disertai RPO sesuai toleransi kehilangan data.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Continuity Metrics — Valid Alignment of MTPD, RTO, and RPO',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Risk Appetite Utilization Monitoring',
    learningObjective:
      'ERM-RS-03: Compute risk appetite buffer utilization and trigger status against early-warning limits',
    competency: 'Appetite Utilization Math',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-appetite-util-gas-pipeline',
    decisionProblem:
      'Calculating current aggregate Earnings-at-Risk utilization relative to board appetite ceiling versus hard viability capacity.',
    reasoningPattern:
      'Appetite Utilization % = Aggregate Net Exposure ÷ Risk Appetite Ceiling. Comparing against hard capacity instead of appetite masks early-warning breaches.',
    isMath: true,
    stemEn:
      'Gas transmission pipeline company directors approve a $50,000,000 annual Earnings-at-Risk (EaR) appetite ceiling, an 80% early-warning trigger, and $80,000,000 hard risk capacity. Current net exposures are outage $18.5M, tariff/fuel $14.0M, and counterparty credit $11.5M (total $44.0M). What is appetite utilization and trigger status?',
    stemId:
      'Direksi perusahaan pipa transmisi gas menetapkan plafon selera Earnings-at-Risk (EaR) $50.000.000, pemicu peringatan dini 80%, dan kapasitas keras $80.000.000. Eksposur bersih saat ini: padam $18,5 juta, tarif/bahan bakar $14,0 juta, dan kredit $11,5 juta (total $44,0 juta). Berapa utilisasi selera dan status pemicunya?',
    choices: [
      {
        en: '88% of appetite utilized, breaching the 80% early-warning trigger by 8 points.',
        id: 'Utilisasi selera 88%, melampaui pemicu peringatan dini 80% sebesar 8 poin.',
        rationaleEn:
          'Correct: $44.0M ÷ $50.0M = 88% utilization (leaving $6.0M headroom), which breaches the 80% early-warning trigger ($40.0M) and requires prompt corrective action.',
        rationaleId:
          'Benar: $44,0 juta ÷ $50,0 juta = 88% (sisa ruang $6,0 juta), menembus ambang peringatan 80% ($40,0 juta) sehingga memicu langkah korektif.',
        isCorrect: true,
      },
      {
        en: '55% utilized against capacity, staying safely below the 80% warning line.',
        id: 'Utilisasi 55% terhadap kapasitas, masih aman di bawah garis peringatan 80%.',
        rationaleEn:
          'Dividing $44.0M by hard capacity ($80.0M) ignores the board’s tighter $50.0M appetite limit and masks an active warning breach.',
        rationaleId:
          'Membagi $44,0 juta dengan kapasitas keras ($80,0 juta) mengabaikan batas selera $50,0 juta dan menutupi pelanggaran aktif.',
        isCorrect: false,
      },
      {
        en: '65% of appetite utilized after excluding counterparty credit exposure.',
        id: 'Utilisasi selera 65% setelah mengeluarkan eksposur risiko kredit lawan.',
        rationaleEn:
          'Omitting the $11.5M credit exposure understates aggregate EaR ($32.5M instead of $44.0M) and hides the trigger breach.',
        rationaleId:
          'Mengeluarkan eksposur kredit $11,5 juta mengecilkan EaR agregat ($32,5 juta) sehingga menyembunyikan pelanggaran ambang.',
        isCorrect: false,
      },
      {
        en: '12% of appetite utilized because only $6.0M headroom remains unused.',
        id: 'Utilisasi selera 12% karena hanya tersisa $6,0 juta ruang belum terpakai.',
        rationaleEn:
          '12% ($6.0M ÷ $50.0M) represents remaining unutilized headroom, whereas utilized exposure stands at 88%.',
        rationaleId:
          'Angka 12% ($6,0 juta ÷ $50,0 juta) adalah sisa ruang cadangan, bukan persentase utilisasi aktual yang sudah mencapai 88%.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Aggregate net EaR = $18.5M + $14.0M + $11.5M = $44.0M. Utilization vs the $50.0M appetite ceiling = $44.0M / $50.0M = 88%, leaving $6.0M (12%) headroom and exceeding the 80% early-warning threshold ($40.0M) by 8 percentage points.',
    explanationId:
      'Total EaR bersih = $18,5 juta + $14,0 juta + $11,5 juta = $44,0 juta. Utilisasi terhadap plafon selera $50,0 juta = 88% (sisa 12% atau $6,0 juta), menembus ambang peringatan 80% ($40,0 juta) sebesar 8 poin persentase.',
    formula: 'Appetite Utilization (%) = (Sum of Net Exposures ÷ Risk Appetite Ceiling) × 100',
    calcEn:
      '1) Aggregate EaR = $18.5M + $14.0M + $11.5M = $44.0M. 2) Early-warning dollar line = 0.80 × $50.0M = $40.0M. 3) Appetite utilization = ($44.0M ÷ $50.0M) × 100 = 88%. 4) Gap above trigger = 88% − 80% = +8 pts ($4.0M over trigger; $6.0M headroom below ceiling).',
    calcId:
      '1) EaR agregat = $18,5 + $14,0 + $11,5 = $44,0 juta. 2) Garis peringatan = 0,80 × $50,0 juta = $40,0 juta. 3) Utilisasi = ($44,0 ÷ $50,0) × 100 = 88%. 4) Kelebihan atas pemicu = +8 poin (sisa $6,0 juta ke plafon).',
    assumptionsEn:
      'The three desk EaR exposures ($18.5M, $14.0M, $11.5M) are reported on an additive post-diversification basis for the same 1-year confidence level with no double-counting.',
    assumptionsId:
      'Ketiga nilai EaR ($18,5 juta; $14,0 juta; $11,5 juta) telah disajikan secara aditif pasca-diversifikasi pada tingkat keyakinan satu tahun yang seragam.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Appetite Monitoring — Buffer Utilization and Early-Warning Limits',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Leading KRIs vs Lagging KPIs',
    learningObjective:
      'ERM-RS-04: Select forward-looking leading KRIs instead of lagging loss KPIs for proactive monitoring',
    competency: 'KRI Design',
    level: 3,
    difficulty: 'advanced',
    bloomLevel: 'Analyze',
    questionType: 'analytical',
    scenarioFamily: 'erm-kri-vs-kpi-bunker-fuel',
    decisionProblem:
      'Choosing early-warning fuel-quality KRIs that alert a maritime bunker-fuel supplier before contaminated fuel damages vessel engines.',
    reasoningPattern:
      'Lagging KPIs record losses or fines already incurred; leading KRIs measure rising exposure or weakening control conditions early enough to intervene before failure.',
    stemEn:
      'Maritime bunker-fuel supplier executives want an early-warning indicator (leading KRI) for contaminated-fuel engine claims, rather than a backward-looking loss KPI. Which metric gives actionable advance warning before vessels depart port?',
    stemId:
      'Eksekutif pemasok bahan bakar bunker maritim meminta indikator peringatan dini (KRI terdepan) atas klaim kerusakan mesin akibat bahan bakar tercemar, bukan KPI rugi masa lalu. Metrik mana yang memberi peringatan dini sebelum kapal berlayar?',
    choices: [
      {
        en: 'Share of incoming fuel barges missing independent lab sulfur checks pre-load.',
        id: 'Persentase tongkang masuk yang belum lolos uji lab sulfur sebelum pemuatan.',
        rationaleEn:
          'Correct: Tracking unverified incoming batches detects deteriorating control rigor prior to loading ships, enabling holds before engine damage occurs.',
        rationaleId:
          'Benar: Memantau persentase tongkang tanpa uji lab mengungkap melemahnya kontrol sebelum bahan bakar dimuat ke kapal sehingga bisa ditahan lebih awal.',
        isCorrect: true,
      },
      {
        en: 'Total court settlements paid over the prior calendar year for blown engines.',
        id: 'Total penyelesaian sengketa pengadilan tahun lalu akibat mesin kapal rusak.',
        rationaleEn:
          'Court settlements are classic lagging indicators counted months or years after bad fuel already harmed customer vessels.',
        rationaleId:
          'Nilai denda pengadilan adalah indikator tertinggal yang baru muncul berbulan-bulan sesudah kerusakan mesin terjadi.',
        isCorrect: false,
      },
      {
        en: 'Annual count of customer shipping fleets that permanently cancelled contracts.',
        id: 'Jumlah tahunan armada pelanggan yang sudah memutus kontrak secara permanen.',
        rationaleEn:
          'Lost accounts reflect irreversible downstream damage rather than giving advance notice to intercept contaminated fuel.',
        rationaleId:
          'Hilangnya pelanggan mencatat kerugian akhir yang tak terpulihkan, bukan peringatan dini sebelum bahan bakar dimuat.',
        isCorrect: false,
      },
      {
        en: 'Prior-quarter insurance deductible write-offs posted to maritime loss ledgers.',
        id: 'Penghapusan deduktibel asuransi kuartal lalu pada buku besar kerugian maritim.',
        rationaleEn:
          'Accounting write-offs confirm past losses after claims close and offer zero pre-departure preventive leverage.',
        rationaleId:
          'Pencatatan deduktibel akuntansi hanya mengonfirmasi kerugian lampau tanpa peluang mencegah pemuatan bahan bakar bermasalah.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Effective KRIs track leading drivers—such as skipped lab checks, backlog growth, or near-miss rates—giving operators time to intervene before lagging KPIs like claims, fines, and lost clients materialize.',
    explanationId:
      'KRI yang efektif memantau pemicu awal—seperti uji lab terlewat atau tumpukan inspeksi—agar tim dapat bertindak sebelum KPI tertinggal seperti klaim, denda, dan kehilangan pelanggan terjadi.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Ongoing Monitoring — Leading Key Risk Indicators vs Lagging Metrics',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Crisis Testing — Tabletop vs Live Failover',
    learningObjective:
      'ERM-RS-05: Distinguish what tabletop discussions validate versus live operational failover drills',
    competency: 'Resilience Exercises',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-tabletop-vs-failover-transformer',
    decisionProblem:
      'Assessing whether a two-hour boardroom tabletop proves a transformer plant can cut over ERP servers within its 4-hour RTO.',
    reasoningPattern:
      'Tabletop exercises validate communication roles, escalation paths, and decision logic safely, whereas live technical failover drills are required to prove actual throughput, timing, and technical recovery within RTO.',
    stemEn:
      'High-voltage transformer manufacturer managers run a smooth two-hour conference-room tabletop exercise and conclude their factory ERP meets its 4-hour failover RTO without ever switching live servers. What gap does this claim hide?',
    stemId:
      'Manajer pabrik transformator tegangan tinggi sukses menggelar latihan diskusi meja dua jam lalu menyimpulkan ERP pabrik memenuhi RTO 4 jam tanpa pernah mengalihkan server nyata. Celah apa yang disembunyikan klaim tersebut?',
    choices: [
      {
        en: 'Tabletops test roles and coordination; live failover proves real timing and cutover.',
        id: 'Latihan meja menguji peran dan koordinasi; failover nyata membuktikan waktu alih.',
        rationaleEn:
          'Correct: Discussion exercises cannot reveal broken replication scripts, stale firewall rules, or unmeasured database rebuild times—only controlled live failover verifies the 4-hour RTO.',
        rationaleId:
          'Benar: Diskusi meja tidak mengungkap skrip replikasi rusak, aturan firewall usang, atau lambatnya pemulihan basis data; hanya failover langsung yang memverifikasi RTO 4 jam.',
        isCorrect: true,
      },
      {
        en: 'Concluding smoothly guarantees RTO meets 2 hours because the meeting took 2 hours.',
        id: 'Rapat lancar menjamin RTO menjadi 2 jam karena durasi diskusi berlangsung 2 jam.',
        rationaleEn:
          'Meeting duration measures discussion speed, not actual bytes transferred or technical ERP recovery performance.',
        rationaleId:
          'Durasi rapat mengukur kecepatan diskusi, bukan lamanya transfer data maupun waktu pemulihan teknis sistem ERP.',
        isCorrect: false,
      },
      {
        en: 'Live failover drills should be skipped forever to avoid discovering software glitches.',
        id: 'Failover langsung sebaiknya dilewati selamanya agar galat sistem tidak terlihat.',
        rationaleEn:
          'Avoiding tests guarantees hidden glitches surface during an actual unscheduled outage when stakes are highest.',
        rationaleId:
          'Menghindari pengujian memastikan kerusakan tersembunyi justru meledak saat gangguan nyata terjadi.',
        isCorrect: false,
      },
      {
        en: 'Tabletop workshops eliminate the need to store offsite backups or contact lists.',
        id: 'Latihan meja menghapus kebutuhan cadangan di luar lokasi serta daftar kontak darurat.',
        rationaleEn:
          'Discussion exercises verify familiarity with procedures; they never replace actual backup copies or current call trees.',
        rationaleId:
          'Diskusi meja menguji pemahaman prosedur, bukan menggantikan keberadaan salinan cadangan atau daftar kontak aktif.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Resilience assurance uses progressive testing: tabletop exercises sharpen decision roles and communication, while technical failover drills validate real cutover sequences, dependencies, and actual recovery times against RTO.',
    explanationId:
      'Pengujian ketahanan bersifat bertingkat: latihan meja melatih koordinasi dan keputusan, sedangkan uji failover teknis memvalidasi urutan alih sistem, ketergantungan, serta waktu pulih nyata terhadap RTO.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Resilience Validation — Tabletop Exercises vs Live Failover Drills',
  },
  {
    domainKey: 'resilience',
    subdomain: 'BIA Downtime Financial Loss & RTO Gap',
    learningObjective:
      'ERM-RS-06: Quantify avoided outage loss and MTPD breach closure from shortening RTO',
    competency: 'BIA Loss Math',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'analytical',
    scenarioFamily: 'erm-bia-rto-gap-fiber-preform',
    decisionProblem:
      'Measuring direct downtime savings and MTPD margin gained by upgrading switchgear at a fiber-optic preform drawing plant.',
    reasoningPattern:
      'Avoided direct loss per outage = (RTO_old − RTO_new) × hourly downtime cost; viability margin = MTPD − RTO_new (negative before upgrade indicates a breach).',
    isMath: true,
    stemEn:
      'Fiber-optic preform drawing plant BIA data sets MTPD at 12 hours, direct outage cost at $45,000 per hour, and current generator failover RTO at 14 hours (breaching MTPD). Hot-standby switchgear lowers RTO to 6 hours. What direct loss is avoided per outage, and what safety margin vs MTPD results?',
    stemId:
      'Data BIA pabrik penarikan preform serat optik menetapkan MTPD 12 jam, biaya henti langsung $45.000/jam, dan RTO generator saat ini 14 jam (melampaui MTPD). Switchgear siaga panas memangkas RTO ke 6 jam. Berapa kerugian langsung yang dihemat per gangguan dan margin aman terhadap MTPD?',
    choices: [
      {
        en: '$360,000 avoided per outage, creating a 6-hour safety margin below MTPD.',
        id: 'Hemat $360.000 per gangguan dengan margin aman 6 jam di bawah MTPD.',
        rationaleEn:
          'Correct: Saving 8 hours (14 − 6) × $45,000/hour = $360,000 avoided per outage, shifting from a 2-hour breach to a 6-hour buffer (12 − 6).',
        rationaleId:
          'Benar: Penghematan 8 jam (14 − 6) × $45.000/jam = $360.000 per gangguan, mengubah pelanggaran 2 jam menjadi bantalan aman 6 jam (12 − 6).',
        isCorrect: true,
      },
      {
        en: '$270,000 avoided per outage, leaving a 2-hour safety margin below MTPD.',
        id: 'Hemat $270.000 per gangguan dengan margin aman 2 jam di bawah MTPD.',
        rationaleEn:
          '$270,000 is the remaining 6-hour outage cost (6 × $45,000), not the 8 hours avoided; 2 hours was the old breach.',
        rationaleId:
          '$270.000 adalah sisa biaya 6 jam gangguan, bukan nilai 8 jam yang dihemat; angka 2 jam adalah pelanggaran lama.',
        isCorrect: false,
      },
      {
        en: '$630,000 avoided per outage, assuming zero hours of downtime after upgrade.',
        id: 'Hemat $630.000 per gangguan dengan asumsi nol jam henti pasca-upgrade.',
        rationaleEn:
          '$630,000 assumes downtime drops from 14 hours to 0, overlooking the 6 hours still needed for hot-standby recovery.',
        rationaleId:
          '$630.000 mengasumsikan waktu henti turun menjadi nol, padahal pemulihan siaga panas tetap membutuhkan 6 jam.',
        isCorrect: false,
      },
      {
        en: '$90,000 avoided per outage by counting only the 2-hour gap past MTPD.',
        id: 'Hemat $90.000 per gangguan akibat hanya menghitung celah 2 jam di atas MTPD.',
        rationaleEn:
          'Measuring only 14 − 12 = 2 hours overlooks the other 6 hours eliminated between 12 hours and the new 6-hour RTO.',
        rationaleId:
          'Hanya menghitung 14 − 12 = 2 jam mengabaikan 6 jam tambahan yang berhasil dipangkas dari 12 jam menuju RTO 6 jam.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Outage duration drops by 14 − 6 = 8 hours. At $45,000/hour, direct avoided loss = $360,000 per outage (down from $630,000 to $270,000). Relative to the 12-hour MTPD, a 2-hour violation becomes a 6-hour safety buffer.',
    explanationId:
      'Durasi henti turun 14 − 6 = 8 jam. Pada tarif $45.000/jam, kerugian langsung yang dihemat = $360.000 per gangguan (turun dari $630.000 menjadi $270.000), mengubah defisit 2 jam menjadi bantalan 6 jam di bawah MTPD.',
    formula: 'Avoided Loss = (RTO_old − RTO_new) × Hourly Loss; Safety Margin = MTPD − RTO_new',
    calcEn:
      '1) Old outage cost = 14 hr × $45,000/hr = $630,000. 2) New outage cost = 6 hr × $45,000/hr = $270,000. 3) Avoided loss = $630,000 − $270,000 = $360,000. 4) Safety margin = 12 hr − 6 hr = 6 hours below MTPD (was −2 hr breach).',
    calcId:
      '1) Biaya lama = 14 jam × $45.000 = $630.000. 2) Biaya baru = 6 jam × $45.000 = $270.000. 3) Penghematan = $360.000. 4) Margin aman = 12 − 6 = 6 jam di bawah MTPD (sebelumnya melanggar 2 jam).',
    assumptionsEn:
      'Hourly cost ($45k) is linear across hours 0–14 and excludes discrete contract-termination penalties triggered once MTPD (12 hours) is breached.',
    assumptionsId:
      'Biaya $45 ribu/jam bersifat linear pada rentang 0–14 jam dan belum memasukkan penalti pemutusan kontrak saat MTPD 12 jam terlampaui.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'BIA Quantitative Recovery Gap — RTO, MTPD, and Avoided Downtime Loss',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Reverse Stress Testing',
    learningObjective:
      'ERM-RS-07: Apply reverse stress testing to identify plausible failure scenarios causing insolvency',
    competency: 'Reverse Stress Testing',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'complex_case',
    scenarioFamily: 'erm-reverse-stress-waste-incinerator',
    decisionProblem:
      'Uncovering hidden combinations of tipping-fee collapse and emissions shutdown that would force debt default at a waste incinerator.',
    reasoningPattern:
      'Forward stress tests ask "what happens if X occurs?"; reverse stress tests start from a fatal outcome (default/viability breach) and work backward to uncover plausible combinations that break the firm.',
    stemEn:
      'Municipal solid-waste incinerator treasurers survive standard forward tests (electricity −15% or repair +20% separately). Yet lenders ask for a reverse stress test. How should the team construct that analysis?',
    stemId:
      'Bendahara insinerator sampah kota lolos uji tekanan maju standar (listrik −15% atau biaya perbaikan +20% terpisah). Namun kreditur meminta reverse stress test. Bagaimana tim harus menyusunnya?',
    choices: [
      {
        en: 'Start from covenant breach and trace plausible joint shocks that push cash below zero.',
        id: 'Mulai dari gagal kovenan lalu telusuri kombinasi guncangan nyata penguras kas.',
        rationaleEn:
          'Correct: Reverse stress testing defines the business-breaking endpoint first (debt default), then identifies realistic compound combinations—such as dioxin halt plus lost tipping fees—that cause it.',
        rationaleId:
          'Benar: Reverse stress test menetapkan titik kehancuran lebih dulu (gagal kovenan), lalu mencari kombinasi realistis—seperti penghentian emisi dan hilangnya biaya olah—yang memicunya.',
        isCorrect: true,
      },
      {
        en: 'Repeat electricity −15% and repair +20% separately using a larger spreadsheet font.',
        id: 'Ulangi listrik −15% dan perbaikan +20% terpisah dengan huruf lembar kerja lebih besar.',
        rationaleEn:
          'Re-running benign single-factor forward tests never explores the severe joint breaking points lenders asked to expose.',
        rationaleId:
          'Mengulang uji maju satu faktor yang ringan tidak menyingkap titik patah gabungan yang diminta oleh kreditur.',
        isCorrect: false,
      },
      {
        en: 'Model an alien meteor destroying the incinerator while keeping financial terms hidden.',
        id: 'Modelkan meteor menghancurkan pabrik sambil menyembunyikan data keuangan pinjaman.',
        rationaleEn:
          'Absurd non-business scenarios yield zero actionable insight compared with plausible operational, market, and regulatory failure paths.',
        rationaleId:
          'Skenario tidak realistis tidak menghasilkan tindakan mitigasi berguna dibanding kombinasi operasional, pasar, dan regulasi yang masuk akal.',
        isCorrect: false,
      },
      {
        en: 'Average the last five profitable years to assert that covenant default cannot occur.',
        id: 'Rata-ratakan lima tahun laba terakhir untuk menyatakan gagal kovenan mustahil terjadi.',
        rationaleEn:
          'Historical averages prove nothing about downside liquidity survival under simultaneous plant outages and revenue loss.',
        rationaleId:
          'Rata-rata historis tidak membuktikan daya tahan likuiditas saat pabrik berhenti bersamaan dengan turunnya pendapatan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Reverse stress testing works backward from a critical failure state (insolvency, covenant breach, license revocation) to uncover plausible compound shocks that conventional single-factor forward tests miss.',
    explanationId:
      'Reverse stress testing bergerak mundur dari titik gagal kritis (gagal bayar, pelanggaran kovenan, pencabutan izin) guna mengungkap kombinasi stresor realistis yang luput dari uji maju biasa.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Stress Testing — Reverse Stress Test Methodology and Breaking Points',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Board Reporting Clarity & Aggregation',
    learningObjective:
      'ERM-RS-08: Design concise board risk reports that preserve correlated tails and decision context',
    competency: 'Board Risk Reporting',
    level: 5,
    difficulty: 'mastery',
    bloomLevel: 'Evaluate',
    questionType: 'expert_judgment',
    scenarioFamily: 'erm-board-reporting-air-nav',
    decisionProblem:
      'Fixing an overloaded 140-page air-navigation board risk pack that buries two red radar-redundancy breaches inside summary greens.',
    reasoningPattern:
      'Effective board reporting separates material risk concentrations, trend direction, appetite headroom, and required board decisions from noisy operational detail—avoiding misleading overall green averages.',
    stemEn:
      'National air-navigation service provider directors receive a 140-page quarterly risk pack whose cover stamps "Overall Enterprise Status: Green" by averaging 90 departmental items, burying two critical radar-backup failures. How should reporting be redesigned?',
    stemId:
      'Direksi penyedia navigasi udara menerima laporan kuartalan 140 halaman berlabel sampul "Status Perusahaan: Hijau" dari rata-rata 90 item, mengubur dua kegagalan radar cadangan kritis. Bagaimana pelaporan harus dirancang ulang?',
    choices: [
      {
        en: 'Lead with top tail risks, breached limits, trend arrows, and needed board actions.',
        id: 'Awali dengan risiko ekor utama, batas tertembus, tren, dan keputusan direksi.',
        rationaleEn:
          'Correct: Exception-based executive summaries surface critical red items, appetite utilization, directional trends, and specific remediation choices without hiding them inside blended green averages.',
        rationaleId:
          'Benar: Ringkasan berbasis pengecualian menampilkan item merah kritis, utilisasi selera, arah tren, dan opsi tindakan tanpa terkubur rata-rata hijau.',
        isCorrect: true,
      },
      {
        en: 'Expand the quarterly pack to 300 pages adding raw shift rosters from every tower.',
        id: 'Perbesar laporan menjadi 300 halaman dengan jadwal shift mentah tiap menara.',
        rationaleEn:
          'Adding raw operational volume deepens information overload and hides critical radar-backup failures even further.',
        rationaleId:
          'Menambah tumpukan data mentah memperparah kelebihan informasi dan makin mengubur kegagalan radar cadangan kritis.',
        isCorrect: false,
      },
      {
        en: 'Keep the "Overall Green" cover stamp so investors see steady annual safety optics.',
        id: 'Pertahankan label sampul "Hijau" agar investor melihat kesan keselamatan stabil.',
        rationaleEn:
          'Cosmetic green averaging obscures life-safety radar failures and exposes directors to severe oversight liability.',
        rationaleId:
          'Label hijau kosmetik menutupi kegagalan radar keselamatan penerbangan serta memicu risiko tanggung jawab pengawasan direksi.',
        isCorrect: false,
      },
      {
        en: 'Delete trend comparisons and limit breaches so pages stay uncluttered and calm.',
        id: 'Hapus perbandingan tren dan pelanggaran batas agar halaman terlihat bersih tenang.',
        rationaleEn:
          'Stripping trends and breaches removes the very decision-useful signals directors require to authorize fixes.',
        rationaleId:
          'Menghilangkan tren dan pelanggaran menghapus sinyal utama yang dibutuhkan direksi untuk menyetujui perbaikan.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Board-level risk reports should be concise, exception-focused, and transparent—highlighting material exposures, appetite breaches, correlated concentrations, velocity/trends, and concrete decisions required.',
    explanationId:
      'Laporan risiko tingkat dewan harus ringkas, berfokus pada pengecualian penting, dan transparan—menyoroti eksposur material, pelanggaran selera, konsentrasi terkorelasi, tren, serta keputusan yang diperlukan.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Risk Communication and Reporting — Board Aggregation and Clarity',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Dynamic Review Triggers',
    learningObjective:
      'ERM-RS-09: Trigger out-of-cycle risk reassessments when material context changes invalidate assumptions',
    competency: 'Review Triggers',
    level: 2,
    difficulty: 'practitioner',
    bloomLevel: 'Apply',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-dynamic-triggers-timberland',
    decisionProblem:
      'Updating a sawmill estate’s wildfire and export risk assessment immediately after a drought emergency and tariff change rather than waiting 10 months.',
    reasoningPattern:
      'Static annual risk reviews lag fast-changing environments; predefined material event triggers (regulatory shifts, major incidents, weather anomalies, acquisitions) compel immediate out-of-cycle reassessment.',
    stemEn:
      'Timberland and sawmill estate managers completed their annual risk refresh in January. In March, the government bans raw-log exports and regional drought hits a 40-year high. Under dynamic monitoring rules, what should happen next?',
    stemId:
      'Manajer kawasan hutan dan penggergajian kayu menyelesaikan tinjauan risiko tahunan pada Januari. Pada Maret, pemerintah melarang ekspor kayu bulat dan kekeringan mencapai rekor 40 tahun. Menurut pemantauan dinamis, apa langkah berikutnya?',
    choices: [
      {
        en: 'Launch an immediate reassessment covering fire limits and cash flow.',
        id: 'Jalankan asesmen ulang segera di luar jadwal atas batas api dan arus kas.',
        rationaleEn:
          'Correct: Material external shocks invalidate January assumptions immediately, requiring dynamic reassessment of wildfire readiness, liquidity, and treatment plans.',
        rationaleId:
          'Benar: Guncangan eksternal material langsung menggugurkan asumsi Januari sehingga menuntut asesmen ulang atas kesiapan api, likuiditas, dan mitigasi.',
        isCorrect: true,
      },
      {
        en: 'Wait ten months for next January’s calendar slot so yearly cycles stay tidy.',
        id: 'Tunggu sepuluh bulan hingga jadwal Januari berikutnya agar siklus tahunan rapi.',
        rationaleEn:
          'Waiting until January leaves the estate executing obsolete plans through an entire dry wildfire season and export ban.',
        rationaleId:
          'Menunggu Januari membiarkan organisasi memakai rencana usang sepanjang musim kebakaran kering dan larangan ekspor.',
        isCorrect: false,
      },
      {
        en: 'Adjust January fire scores down by half so budget reserves remain untouched.',
        id: 'Turunkan skor risiko api Januari separuh agar cadangan anggaran tetap utuh.',
        rationaleEn:
          'Manipulating risk scores downward during a 40-year drought hides severe danger to protect short-term budget optics.',
        rationaleId:
          'Menurunkan skor risiko saat rekor kekeringan 40 tahun menyembunyikan bahaya besar demi menjaga tampilan anggaran jangka pendek.',
        isCorrect: false,
      },
      {
        en: 'Log the export ban solely inside HR recruitment files without warning finance.',
        id: 'Catat larangan ekspor hanya di arsip rekrutmen SDM tanpa memberi tahu keuangan.',
        rationaleEn:
          'Export bans directly hit revenue, working capital, and mill covenants, demanding integrated finance and operations reassessment.',
        rationaleId:
          'Larangan ekspor menghantam pendapatan dan modal kerja sehingga memerlukan asesmen terpadu bersama tim keuangan dan operasi.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'NIST SP 800-30 emphasizes ongoing monitoring with explicit event-driven update triggers—such as regulatory shifts, severe weather changes, or operational incidents—so risk assessments never grow stale.',
    explanationId:
      'NIST SP 800-30 menekankan pemantauan berkelanjutan dengan pemicu pembaruan berbasis kejadian—seperti perubahan regulasi, anomali cuaca, atau insiden—agar asesmen risiko tidak kedaluwarsa.',
    refTitle: NIST_REF,
    refVersion: NIST_VER,
    refSection: 'Risk Assessment Maintenance — Event-Driven Dynamic Update Triggers',
  },
  {
    domainKey: 'resilience',
    subdomain: 'Assurance Feedback & Post-Incident Learning',
    learningObjective:
      'ERM-RS-10: Close the resilience loop using blameless post-incident reviews and external assurance feedback',
    competency: 'Lessons Learned Loop',
    level: 4,
    difficulty: 'professional',
    bloomLevel: 'Evaluate',
    questionType: 'situational_judgment',
    scenarioFamily: 'erm-lessons-learned-freight-broker',
    decisionProblem:
      'Converting a customs-clearance ransomware outage and external audit finding into verified control upgrades at a freight brokerage.',
    reasoningPattern:
      'Resilience grows when organizations pair blameless root-cause reviews and external assurance feedback with tracked control redesign, register calibration, and follow-up re-testing.',
    stemEn:
      'Regional freight-forwarding brokerage teams recover from a 30-hour customs-API outage; an external auditor flags outdated recovery runbooks and unverified backup logs. Which post-incident action truly closes the resilience loop?',
    stemId:
      'Tim pialang ekspedisi kargo pulih dari gangguan API bea cukai selama 30 jam; auditor eksternal menandai buku panduan usang dan log cadangan belum terverifikasi. Langkah pasca-insiden mana yang benar-benar menutup siklus ketahanan?',
    choices: [
      {
        en: 'Run a blameless review, update runbooks and KRIs, and re-test recovery timing.',
        id: 'Gelar ulasan tanpa menyalahkan, perbarui panduan dan KRI, serta uji ulang waktu pulih.',
        rationaleEn:
          'Correct: Converting external findings and incident timelines into updated controls, recalibrated risk estimates, and verified re-testing hardens resilience before the next outage.',
        rationaleId:
          'Benar: Mengubah temuan auditor dan kronologi insiden menjadi pembaruan kontrol, kalibrasi risiko, serta uji ulang memulihkan ketahanan nyata.',
        isCorrect: true,
      },
      {
        en: 'Discipline the night customs clerk publicly and archive the outage folder shut.',
        id: 'Beri sanksi terbuka kepada petugas malam lalu tutup arsip insiden selamanya.',
        rationaleEn:
          'Blaming individuals hides systemic runbook and backup defects and discourages staff from reporting future near misses.',
        rationaleId:
          'Menyalahkan individu menutupi cacat sistemik buku panduan serta menghancurkan keberanian staf melapor nyaris-insiden.',
        isCorrect: false,
      },
      {
        en: 'File the external auditor report in legal storage without alerting operations teams.',
        id: 'Simpan laporan auditor eksternal di arsip hukum tanpa memberi tahu tim operasi.',
        rationaleEn:
          'Silencing independent assurance findings blocks operations from fixing the exact vulnerabilities that caused a 30-hour halt.',
        rationaleId:
          'Menyimpan temuan asuransi independen menghalangi operasi memperbaiki celah yang memicu penghentian layanan 30 jam.',
        isCorrect: false,
      },
      {
        en: 'Declare resilience fixed once the API returns online with no re-testing scheduled.',
        id: 'Nyatakan ketahanan pulih begitu API kembali aktif tanpa menjadwalkan uji ulang.',
        rationaleEn:
          'Restoring live traffic fixes symptoms momentarily; without remediating and re-testing backups, the same outage recurs.',
        rationaleId:
          'Menyala kembali hanya menyelesaikan gejala sesaat; tanpa perbaikan dan uji ulang cadangan, gangguan serupa akan berulang.',
        isCorrect: false,
      },
    ],
    explanationEn:
      'Closing the ERM resilience loop combines external assurance findings with blameless post-incident analysis, updating controls, runbooks, KRIs, and risk estimates—then verifying changes via re-testing.',
    explanationId:
      'Penutupan siklus ketahanan ERM memadukan temuan asuransi eksternal dengan evaluasi pasca-insiden tanpa menyalahkan untuk memperbarui kontrol, buku panduan, KRI, dan estimasi risiko lalu mengujinya ulang.',
    refTitle: ISO_REF,
    refVersion: ISO_VER,
    refSection: 'Monitoring and Assurance — External Feedback and Post-Incident Learning',
  },
];

export const ERM_QUESTIONS = RAW_ERM_QUESTIONS.map((spec, index) =>
  buildQuestion({
    ...spec,
    id: `ERM-${String(index + 1).padStart(4, '0')}`,
    version: '1.8.0',
    trackId: 'ERM',
    refUrl: REF_URLS[spec.refTitle],
    rotateSeed: index * 13 + 2,
  })
);
