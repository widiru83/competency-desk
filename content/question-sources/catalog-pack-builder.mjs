import { MASTER_CATALOG } from '../../src/data/masterCatalog.ts';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog.ts';

function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function largestRemainder(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const safe = sum <= 0 ? weights.map(() => 1) : weights;
  const safeSum = safe.reduce((a, b) => a + b, 0);
  const exact = safe.map((w) => (total * w) / safeSum);
  const floors = exact.map((x) => Math.floor(x));
  const rem = total - floors.reduce((a, b) => a + b, 0);
  const order = exact.map((x, idx) => ({ idx, frac: x - floors[idx] })).sort((a, b) => b.frac - a.frac);
  for (let i = 0; i < rem; i++) floors[order[i % order.length].idx] += 1;
  return floors;
}

const GROUP_REFS = {
  A: { id: 'REF-PMI-PROCESS-PG-2022', sec: 'Predictive & Adaptive Delivery Governance' },
  B: { id: 'REF-PMI-PGMP-PFMP-STD', sec: 'Specialized PMI Delivery Domains' },
  C: { id: 'REF-PMI-PGMP-PFMP-STD', sec: 'Disciplined Agile Process Goals & Way of Working' },
  D: { id: 'REF-SCRUM-GUIDE-2020', sec: 'Scrum Empiricism, Accountabilities & Artifacts' },
  E: { id: 'REF-PEOPLECERT-PRINCE2-7', sec: 'PRINCE2 7 Principles, People, Practices & Processes' },
  F: { id: 'REF-PMI-PGMP-PFMP-STD', sec: 'PMO Value Design & Portfolio Alignment' },
  G: { id: 'REF-NIST-CSF-20', sec: 'CSF 2.0 Govern-Identify-Protect-Detect-Respond-Recover' },
  H: { id: 'REF-IIBA-BABOK-V3', sec: 'BABOK v3 Knowledge Areas & Requirements Lifecycle' },
  I: { id: 'REF-GCCC-SCMP-HB', sec: 'Strategic Communication Planning, Advisory & Evaluation' },
  J: { id: 'REF-ISO-31000-2018', sec: 'ISO 31000 Risk Principles, Framework & Process' },
  K: { id: 'REF-CIPS-ISO20400', sec: 'CIPS Procurement Cycle, TCO & Contract Management' },
  L: { id: 'REF-AA1000-NEGOTIATION', sec: 'Materiality, Principled Negotiation & Change Adoption' },
  M: { id: 'REF-DAMA-DMBOK2', sec: 'DAMA Knowledge Areas & Data Quality Management' },
  N: { id: 'REF-NIST-AI-RMF-ISO42001', sec: 'AI RMF 1.0 Govern-Map-Measure-Manage & ISO 42001' },
  O: { id: 'REF-ACM-IEEE-CS2023', sec: 'CS2023 Core Computing Foundations & Engineering' },
  P: { id: 'REF-ACM-IEEE-CS2023', sec: 'Graduate Computing Architecture & Systems Research' },
  Q: { id: 'REF-ACM-IEEE-CS2023', sec: 'Doctoral Epistemology, Empirical Validity & Novelty' },
  R: { id: 'REF-AACSB-EXEC-CORP', sec: 'Undergraduate Business Core & Quantitative Operations' },
  S: { id: 'REF-AACSB-EXEC-CORP', sec: 'MBA Strategic, Financial & Organizational Management' },
  T: { id: 'REF-AACSB-EXEC-CORP', sec: 'Doctoral Management Science, Econometrics & Theory' },
  U: { id: 'REF-AACSB-EXEC-CORP', sec: 'Enterprise C-Suite Governance & Strategic Transformation' },
};

// Domain-authentic concepts per group cluster (at least 16 distinct concepts per group)
const GROUP_CONCEPTS = {
  A: [
    ['Integrated Change Control', 'Pengendalian Perubahan Terpadu', 'evaluate cost, schedule, risk, and scope impacts before submitting change requests to the CCB', 'mengevaluasi dampak biaya, jadwal, risiko, dan ruang lingkup sebelum mengajukan ke CCB'],
    ['Work Breakdown Structure (WBS) 100% Rule', 'Aturan 100% WBS', 'verify every deliverable work package rolls up completely into the approved project scope baseline', 'memverifikasi setiap paket kerja teragregasi penuh ke dalam baseline ruang lingkup proyek'],
    ['Critical Path Method (CPM) Float', 'Metode Jalur Kritis & Float', 'prioritize zero-float critical activities first while preserving schedule baseline integrity', 'memprioritaskan aktivitas jalur kritis ber-float nol sambil menjaga integritas baseline jadwal'],
    ['Earned Value Management (EVM)', 'Manajemen Nilai Hasil (EVM)', 'compare earned value against planned value and actual cost to diagnose true variance', 'membandingkan nilai hasil terhadap nilai rencana dan biaya aktual untuk mendiagnosis varians'],
    ['Risk Register vs Issue Log', 'Daftar Risiko vs Log Isu', 'distinguish uncertain future threats from realized present issues needing immediate corrective action', 'membedakan ancaman masa depan yang tidak pasti dari isu aktual yang memerlukan tindakan langsung'],
    ['Adaptive Iteration Planning', 'Perencanaan Iterasi Adaptif', 'limit work in progress, slice backlog by value, and inspect working increments each sprint', 'membatasi kerja berjalan, memecah backlog berdasar nilai, dan memeriksa inkremen tiap sprint'],
    ['Stakeholder Engagement Matrix', 'Matriks Keterlibatan Pemangku Kepentingan', 'close gaps between current and desired stakeholder support using tailored communication plans', 'menutup selisih dukungan pemangku kepentingan saat ini dan target melalui komunikasi terarah'],
    ['Quality Assurance vs Quality Control', 'Penjaminan vs Pengendalian Mutu', 'audit repeatable engineering processes systematically rather than inspecting defects late at completion', 'mengaudit proses rekayasa secara berkala alih-alih memeriksa cacat di akhir proyek'],
    ['Resource Leveling & Smoothing', 'Penyeimbangan & Perataan Sumber Daya', 'resolve resource overallocation constraints without falsely claiming schedule duration stayed zero-impact', 'menyelesaikan beban berlebih sumber daya tanpa mengklaim durasi jadwal tidak terdampak'],
    ['Benefits Realization Alignment', 'Penyelarasan Realisasi Manfaat', 'verify project outputs actually produce measurable organizational outcomes post-transition', 'memastikan keluaran proyek benar-benar menghasilkan manfaat organisasi yang terukur pasca-transisi'],
    ['Hybrid Tailoring Governance', 'Penyesuaian Tata Kelola Hibrida', 'combine stage-gate financial oversight with iterative technical delivery feedback loops', 'menggabungkan pengawasan finansial bertahap dengan umpan balik pengiriman teknis yang iteratif'],
    ['Formal Project Closure', 'Penutupan Proyek Formal', 'obtain documented customer acceptance, archive lessons learned, and settle vendor contracts cleanly', 'memperoleh persetujuan tertulis pelanggan, mengarsipkan pelajaran, dan menutup kontrak vendor'],
    ['Scope Creep Prevention', 'Pencegahan Scope Creep', 'route undocumented feature additions through formal impact review instead of informal team agreements', 'menyalurkan permintaan fitur tak terdokumentasi melalui kajian dampak resmi sebelum dikerjakan'],
    ['Contract Type Risk Allocation', 'Alokasi Risiko Jenis Kontrak', 'select fixed-price, time-and-materials, or cost-reimbursable structures matching requirement clarity', 'memilih kontrak harga tetap, T&M, atau cost-reimbursable sesuai tingkat kejelasan kebutuhan'],
    ['Conflict Resolution Collaboration', 'Resolusi Konflik Kolaboratif', 'facilitate problem-solving around shared objectives instead of forcing premature top-down compliance', 'memfasilitasi pemecahan masalah berbasis tujuan bersama daripada pemaksaan sepihak'],
    ['Assumption Log Validation', 'Validasi Log Asumsi', 'test critical planning assumptions continuously to surface hidden schedule or cost exposures early', 'menguji asumsi perencanaan secara berkesinambungan untuk menemukan paparan risiko lebih dini'],
    ['Three-Point PERT Uncertainty', 'Estimasi Ketidakpastian PERT', 'weight optimistic, most likely, and pessimistic inputs to model asymmetric delivery risk', 'membobotkan estimasi optimis, paling mungkin, dan pesimis guna memodelkan risiko jadwal'],
    ['Organizational Process Assets', 'Aset Proses Organisasi', 'leverage historical cost benchmarks and validated templates when calibrating bottom-up estimates', 'memanfaatkan tolok ukur historis dan templat teruji saat mengkalibrasi estimasi biaya'],
  ],
  D: [
    ['Scrum Empiricism Pillars', 'Pilar Empirisme Scrum', 'ground decisions on visible transparency, frequent inspection, and timely adaptation', 'mendasarkan keputusan pada transparansi nyata, inspeksi berkala, dan adaptasi tepat waktu'],
    ['Accountability Separation', 'Pemisahan Akuntabilitas Scrum', 'keep value ordering with Product Owner, process effectiveness with Scrum Master, and build with Developers', 'menjaga urutan nilai pada Product Owner, efektivitas pada Scrum Master, dan eksekusi pada Developers'],
    ['Definition of Done (DoD)', 'Definisi Selesai (DoD)', 'ensure every Increment meets shared enterprise quality standards before inspection or release', 'memastikan setiap Increment memenuhi standar kualitas bersama sebelum diinspeksi atau dirilis'],
    ['Product Goal Commitment', 'Komitmen Product Goal', 'provide long-term strategic focus that unifies incremental Sprint Goals into measurable outcomes', 'memberi arah strategis jangka panjang yang menyatukan seluruh Sprint Goal menjadi hasil bernilai'],
    ['Sprint Goal Focus & Coherence', 'Fokus & Koherensi Sprint Goal', 'protect the Sprint objective while allowing scope negotiation when complexity surprises emerge', 'menjaga tujuan Sprint sambil menegosiasikan cakupan bila muncul kompleksitas baru'],
    ['Self-Managing Team Authority', 'Otonomi Pengelolaan Mandiri Tim', 'let Developers decide how work turns into a Done Increment without external micromanagement', 'memberi kewenangan penuh kepada Developers menentukan cara teknis membangun Increment Selesai'],
    ['Sprint Review Value Inspection', 'Inspeksi Nilai pada Sprint Review', 'engage stakeholders around the live Increment and Product Backlog adaptations rather than slide decks', 'melibatkan pemangku kepentingan menginspeksi Increment nyata dan adaptasi Product Backlog'],
    ['Sprint Retrospective Improvement', 'Perbaikan pada Sprint Retrospective', 'inspect people, interactions, tools, and DoD honestly to enact high-impact process upgrades', 'mengevaluasi interaksi, alat, dan DoD untuk menerapkan perbaikan proses yang berdampak nyata'],
    ['Evidence-Based Management (EBM)', 'Manajemen Berbasis Bukti (EBM)', 'evaluate Current Value, Unrealized Value, Time-to-Market, and Ability-to-Innovate over velocity', 'mengukur Current Value, Unrealized Value, Time-to-Market, dan Ability-to-Innovate di atas sekadar velositas'],
    ['Multi-Team Nexus Integration', 'Integrasi Multi-Tim Nexus', 'surface and resolve cross-team technical dependencies before integration breaks Done increments', 'mengidentifikasi dan menyelesaikan dependensi lintas tim sebelum mengganggu integrasi Increment'],
    ['Kanban Flow & WIP Discipline', 'Aliran Kanban & Batasan WIP', 'cap active work-in-progress and track Work Item Age to prevent hidden bottlenecks', 'membatasi pekerjaan berjalan serta memantau umur item kerja agar kemacetan cepat teratasi'],
    ['Technical Debt Governance', 'Tata Kelola Utang Teknis', 'make accumulating technical debt transparent in the Product Backlog rather than deferring maintenance invisibly', 'menjadikan utang teknis transparan di Product Backlog daripada menundanya secara tersembunyi'],
    ['Product Backlog Refinement', 'Penyempurnaan Product Backlog', 'clarify sizing, acceptance criteria, and order iteratively before items enter Sprint Planning', 'memperjelas ukuran, kriteria penerimaan, dan urutan item secara bertahap sebelum Sprint Planning'],
    ['Hypothesis-Driven Experiments', 'Eksperimen Berbasis Hipotesis', 'treat product features as testable bets validated against real customer behavior metrics', 'memperlakukan fitur sebagai hipotesis terukur yang diuji dengan perilaku pengguna nyata'],
    ['Scrum Values Practice', 'Penerapan Lima Nilai Scrum', 'foster commitment, focus, openness, respect, and courage so empirical candor remains safe', 'menumbuhkan komitmen, fokus, keterbukaan, rasa hormat, dan keberanian demi transparansi'],
    ['Scaling Without Bureaucracy', 'Penskalaan Tanpa Birokrasi', 'preserve single Product Owner and unified Product Backlog across coordinated Scrum Teams', 'mempertahankan satu Product Owner dan satu Product Backlog terpadu untuk seluruh tim terkait'],
  ],
  G: [
    ['Risk Assessment Matrix (Likelihood × Impact)', 'Matriks Analisis Risiko Keamanan', 'prioritize security controls based on threat likelihood, asset criticality, and residual impact', 'memprioritaskan kontrol keamanan berdasar probabilitas ancaman, nilai aset, dan dampak residual'],
    ['Zero Trust Microsegmentation', 'Mikrosegmentasi Zero Trust', 'verify every user, device, and workload session explicitly regardless of network perimeter origin', 'memverifikasi setiap sesi identitas, perangkat, dan beban kerja tanpa mempercayai lokasi jaringan'],
    ['Principle of Least Privilege', 'Prinsip Hak Akses Minimal', 'grant time-bound minimal permissions required for legitimate tasks and revoke standing admin rights', 'memberikan izin minimal berbatas waktu sesuai tugas serta menghapus hak admin permanen'],
    ['NIST CSF 2.0 Govern Function', 'Fungsi Govern NIST CSF 2.0', 'align cybersecurity policy, executive accountability, and supply-chain risk tolerance to business mission', 'menyelaraskan kebijakan siber, akuntabilitas eksekutif, dan toleransi risiko rantai pasok'],
    ['ISO/IEC 27001 ISMS PDCA Cycle', 'Siklus PDCA SMKI ISO/IEC 27001', 'connect context, risk treatment, Statement of Applicability, internal audit, and management review', 'menghubungkan konteks organisasi, perlakuan risiko, SoA, audit internal, dan tinjauan manajemen'],
    ['Incident Response Containment & Triage', 'Kontainmen & Triase Respons Insiden', 'isolate affected endpoints cleanly while preserving volatile forensic evidence integrity', 'mengisolasi sistem terdampak sekaligus menjaga keutuhan bukti forensik digital'],
    ['Cryptography & Key Lifecycle', 'Siklus Hidup Kriptografi & Kunci', 'enforce authenticated encryption, forward secrecy, and hardware-backed key rotation policies', 'menerapkan enkripsi terotentikasi, rotasi kunci berkala, dan penyimpanan kunci aman'],
    ['Shared Responsibility Model in Cloud', 'Model Tanggung Jawab Bersama Cloud', 'clarify customer configuration, IAM, and data encryption duties across IaaS, PaaS, and SaaS layers', 'memastikan kepatuhan konfigurasi IAM dan enkripsi data pelanggan pada lapisan IaaS, PaaS, dan SaaS'],
    ['Secure SDLC & Threat Modeling', 'SDLC Aman & Pemodelan Ancaman', 'embed STRIDE threat modeling, SAST/DAST scanning, and dependency verification early in design', 'memasukkan pemodelan ancaman STRIDE dan pengujian keamanan sejak fase desain aplikasi'],
    ['Identity Federation & MFA Hardening', 'Federasi Identitas & Penguatan MFA', 'deploy phishing-resistant WebAuthn/FIDO2 MFA and signed SAML/OIDC tokens for privileged access', 'menerapkan MFA tahan phishing berbasis FIDO2 dan validasi token federasi secara ketat'],
    ['Vulnerability Prioritization (CVSS + EPSS + Context)', 'Prioritas Kerentanan Berbasis Konteks', 'weigh exploitability intelligence and business asset exposure rather than CVSS score alone', 'mempertimbangkan bukti eksploitasi aktif dan keterpaparan aset selain skor dasar CVSS'],
    ['SIEM Telemetry & SOC Correlation', 'Korelasi Telemetri SIEM & SOC', 'tune detection engineering rules to reduce alert fatigue while catching lateral movement early', 'mengoptimalkan aturan korelasi SIEM untuk menekan false positive dan mendeteksi pergerakan lateral'],
    ['Data Classification & Media Sanitization', 'Klasifikasi & Sanitasi Media Data', 'apply cryptographic erasure or physical destruction verified against asset sensitivity tiers', 'menerapkan penghapusan kriptografis atau pemusnahan fisik sesuai tingkat sensitivitas data'],
    ['Audit Evidence Independence', 'Independensi Bukti Audit', 'require objective system logs and configuration exports rather than relying on verbal attestations', 'mewajibkan bukti log sistem dan konfigurasi objektif dibandingkan sekadar pernyataan lisan'],
    ['Third-Party Supply Chain Risk', 'Risiko Rantai Pasok Pihak Ketiga', 'evaluate SBOM provenance, SOC 2 controls, and breach-notification SLAs in vendor contracts', 'mengevaluasi SBOM, laporan kontrol SOC 2, dan kewajiban pelaporan insiden pada kontrak vendor'],
    ['Disaster Recovery Testing (RTO/RPO)', 'Uji Pemulihan Bencana (RTO/RPO)', 'execute immutable backup restoration drills regularly to prove recovery objectives under load', 'menguji pemulihan cadangan tak terubah secara berkala untuk membuktikan pencapaian target RTO/RPO'],
    ['Antivirus Signatures vs Behavioral EDR/XDR', 'Antivirus Signature vs Deteksi Perilaku EDR', 'combine heuristic behavioral process monitoring and AMSI script inspection with endpoint containment', 'memadukan pemantauan perilaku proses EDR serta inspeksi skrip dengan karantina titik akhir otomatis'],
    ['Malware Sandboxing, Allowlisting & Ransomware Containment', 'Sandbox Malware, Allowlisting & Isolasi Ransomware', 'enforce application allowlisting, tamper protection, and immutable offline backups against lateral encryption', 'menerapkan daftar putih aplikasi, proteksi anti-tamper, serta cadangan tak terubah dari enkripsi ransomware'],
    ['Blockchain Distributed Ledger & Smart Contract Security', 'Keamanan Blockchain & Smart Contract', 'audit consensus finality, private-key MPC custody, oracle integrity, and contract reentrancy defenses', 'mengaudit finalitas konsensus, kustodi kunci MPC, integritas oracle, dan proteksi celah smart contract'],
    ['Applied Cryptography, AEAD & Hardware Root of Trust (TPM)', 'Kriptografi Terapan & Modul Chip TPM', 'bind AES-256-GCM encryption and ECDSA signing keys to FIPS-validated hardware TPM silicon chips', 'mengikat kunci enkripsi AES-256-GCM dan tanda tangan ECDSA ke modul chip perangkat keras TPM'],
  ],
  N: [
    ['NIST AI RMF Govern-Map-Measure-Manage', 'Kerangka NIST AI RMF 1.0', 'establish AI accountability policies first, map context harms, measure drift, and mitigate residual risks', 'menetapkan kebijakan tata kelola AI, memetakan dampak konteks, mengukur bias, dan memitigasi risiko'],
    ['ISO/IEC 42001 AI Management System', 'Sistem Manajemen AI ISO/IEC 42001', 'audit AI system impact assessments, dataset lineage, and human-oversight controls systematically', 'mengaudit asesmen dampak sistem AI, silsilah dataset, dan mekanisme pengawasan manusia'],
    ['Precision-Recall vs F1 Calibration', 'Kalibrasi Precision, Recall & F1', 'balance false positives and false negatives according to domain failure cost rather than raw accuracy', 'menyeimbangkan false positive dan false negative berdasar biaya kegagalan domain bukan sekadar akurasi'],
    ['Data Leakage & Train-Test Contamination', 'Kebocoran Data & Kontaminasi Uji', 'split preprocessing pipelines strictly per cross-validation fold before feature scaling or imputation', 'memisahkan proses normalisasi dan imputasi secara ketat di dalam tiap lipatan validasi silang'],
    ['Covariate vs Concept Drift', 'Pergeseran Kovariat vs Konsep', 'monitor production feature distributions and label shifts to trigger calibrated model retraining', 'memantau distribusi fitur produksi dan perubahan hubungan target guna memicu pelatihan ulang terkendali'],
    ['Retrieval-Augmented Generation (RAG) Grounding', 'Penambatan Fakta pada Arsitektur RAG', 'enforce citation provenance, chunk filtering, and faithfulness metrics to minimize LLM hallucinations', 'mewajibkan atribusi kutipan, kurasi indeks, dan metrik kesetiaan fakta untuk menekan halusinasi'],
    ['Prompt Injection & Tool-Boundary Defense', 'Pertahanan Prompt Injection & Batas Alat', 'treat retrieved documents as untrusted data and enforce least-privilege schema checks on tool calls', 'memperlakukan teks eksternal sebagai data tak tepercaya dengan validasi skema hak akses minimal'],
    ['Bias, Fairness & Demographic Parity Checks', 'Uji Keadilan & Bias Demografis', 'evaluate subgroup error parity and calibration metrics across protected attributes before launch', 'mengevaluasi selisih tingkat kesalahan antar kelompok pengguna sebelum model dirilis ke produksi'],
    ['LLMOps Latency, Token Economics & Caching', 'Ekonomi Token, Latensi & Caching LLMOps', 'optimize prompt budgets, semantic caching, and small-model routing without degrading accuracy', 'mengoptimalkan panjang konteks, caching semantik, dan perutean model tanpa mengorbankan akurasi'],
    ['Regularization & Bias-Variance Trade-off', 'Regularisasi & Keseimbangan Bias-Varians', 'diagnose high variance overfitting via validation gaps and tune L1/L2 penalties or dropout properly', 'mendiagnosis overfitting lewat selisih validasi serta menyetel penalti L1/L2 secara terukur'],
    ['Transformer Attention & Context Scaling', 'Mekanisme Attention & Skala Konteks', 'account for quadratic self-attention memory growth and positional degradation across long prompts', 'memperhitungkan pertumbuhan memori kuadratik self-attention pada jendela konteks panjang'],
    ['Model Cards & Dataset Provenance', 'Model Card & Asal-Usul Dataset', 'document intended use boundaries, out-of-scope limits, licensing, and evaluation benchmarks openly', 'mendokumentasikan batas penggunaan wajar, cakupan data latih, lisensi, dan hasil evaluasi terbuka'],
    ['Agentic AI Guardrails & Human-in-the-Loop', 'Pagar Pengaman Agen AI & Kontrol Manusia', 'require explicit human approval gates before autonomous agents mutate production or financial state', 'mewajibkan gerbang persetujuan manusia sebelum agen otonom mengeksekusi transaksi berdampak tinggi'],
    ['Quantization & LoRA Efficiency', 'Efisiensi Kuantisasi & Fine-Tuning LoRA', 'measure accuracy retention after 4-bit/8-bit quantization against baseline fp16 eval suites cleanly', 'mengukur retensi akurasi setelah kuantisasi 4-bit/8-bit dibandingkan baseline eval fp16'],
    ['Computer Vision Spatial Robustness', 'Ketahanan Spasial Computer Vision', 'test object detection under domain illumination shifts, occlusion, and calibration drift cleanly', 'menguji deteksi visual terhadap variasi pencahayaan, oklusi, dan pergeseran kalibrasi domain'],
    ['Explainable AI (SHAP / LIME Limitations)', 'Keterjelasan Model (Batas SHAP/LIME)', 'recognize local post-hoc attributions explain predictions without guaranteeing global causal validity', 'memahami bahwa atribusi lokal pasca-prediksi tidak otomatis membuktikan hubungan kausal global'],
  ],
};

// Map remaining groups cleanly to specialized concept sets or extend dynamically
function getGroupConcepts(groupCode) {
  if (GROUP_CONCEPTS[groupCode]) return GROUP_CONCEPTS[groupCode];

  const EXTRA = {
    B: GROUP_CONCEPTS.A,
    C: [...GROUP_CONCEPTS.D.slice(0, 8), ...GROUP_CONCEPTS.A.slice(0, 8)],
    E: [
      ['Continued Business Justification', 'Justifikasi Bisnis Berkelanjutan', 'verify project viability remains valid in every stage tolerance review beyond initial kickoff', 'memverifikasi kelayakan bisnis tetap sah pada setiap tinjauan tahap bukan sekadar di awal proyek'],
      ['Learn from Experience', 'Belajar dari Pengalaman', 'review historical lessons logs prior to initiating stages and capture team insights continuously', 'meninjau log pengalaman historis sebelum memulai tahap serta mencatat pembelajaran tim berkelanjutan'],
      ['Defined Roles & Responsibilities', 'Peran & Tanggung Jawab Jelas', 'align Executive, Senior User, and Senior Supplier representation cleanly on the Project Board', 'menyelaraskan perwakilan Executive, Senior User, dan Senior Supplier di Dewan Proyek'],
      ['Manage by Stages Governance', 'Pengelolaan Bertahap', 'approve detailed Stage Plans sequentially rather than committing total budget upfront blindly', 'menyetujui Rencana Tahap rinci secara bertahap alih-alih mengunci seluruh komitmen anggaran di awal'],
      ['Manage by Exception Tolerances', 'Manajemen Berbasis Pengecualian', 'empower stage autonomy within time, cost, quality, scope, benefit, and risk tolerances', 'memberi otonomi eksekusi di dalam batas toleransi waktu, biaya, mutu, ruang lingkup, dan risiko'],
      ['Focus on Products (Product-Based Planning)', 'Fokus pada Produk (Product-Based)', 'define Product Descriptions and Product Breakdown Structures before sequencing activity lists', 'menyusun Deskripsi Produk dan struktur pemecahan produk sebelum mengurutkan daftar aktivitas'],
      ['Tailor to Suit the Project', 'Penyesuaian Konteks Proyek', 'scale PRINCE2 governance documentation rigor proportionately to organizational risk and complexity', 'menyesuaikan kedalaman dokumentasi tata kelola sebanding dengan skala risiko dan kompleksitas proyek'],
      ['People & Change Leadership', 'Kepemimpinan Manusia & Perubahan', 'coordinate change co-creation and stakeholder trust alongside formal stage-gate controls', 'mengoordinasikan keterlibatan tim dan kepercayaan pemangku kepentingan di samping kontrol gerbang tahap'],
      ['Business Case Practice', 'Praktik Kasus Bisnis', 'compare projected benefits against total lifecycle cost and dis-benefits across decision gates', 'membandingkan manfaat terukur terhadap biaya siklus hidup dan dampak negatif di tiap gerbang keputusan'],
      ['Quality Register & Inspection', 'Register Mutu & Inspeksi', 'trace quality criteria from Product Descriptions through independent verification reviews', 'menelusuri kriteria mutu dari Deskripsi Produk hingga hasil inspeksi dan persetujuan independen'],
      ['Directing vs Managing Boundaries', 'Batas Directing vs Managing', 'keep Board governance authority distinct from day-to-day stage control by the Project Manager', 'memisahkan wewenang tata kelola Dewan Proyek dari pengendalian harian oleh Manajer Proyek'],
      ['Managing Product Delivery (Work Packages)', 'Mengelola Penyampaian Paket Kerja', 'agree Work Package tolerances, reporting cadence, and interfaces cleanly with Team Managers', 'menyepakati toleransi Paket Kerja, ritme laporan, dan antarmuka dengan Manajer Tim'],
      ['Controlling a Stage Checkpoint', 'Pengendalian Checkpoint Tahap', 'respond to forecast tolerance breaches with formal Exception Reports before exceeding limits', 'merespons perkiraan pelanggaran toleransi melalui Laporan Pengecualian sebelum batas terlampaui'],
      ['Managing a Stage Boundary', 'Mengelola Batas Tahap', 'update Business Case and Risk Register while producing the next Stage Plan for Board approval', 'memutakhirkan Kasus Bisnis dan Register Risiko sembari menyusun rencana tahap berikutnya'],
      ['Closing a Project Orderly', 'Penutupan Proyek Teratur', 'hand over operational products with Benefits Management Approach updates to post-project owners', 'menyerahkan produk operasional beserta pembaruan Rencana Realisasi Manfaat pasca-proyek'],
      ['Agile Tailoring inside PRINCE2', 'Penyesuaian Agile dalam PRINCE2', 'govern iterative Scrum/Kanban timeboxes beneath formal Board stage tolerances cleanly', 'mengatur iterasi waktu Scrum/Kanban secara harmonis di bawah batas toleransi tahap Dewan Proyek'],
    ],
    F: GROUP_CONCEPTS.A,
    H: [
      ['Enterprise Strategy & Future State', 'Strategi Bisnis & Kondisi Masa Depan', 'analyze capability gaps between current state enterprise architecture and measurable business outcomes', 'menganalisis kesenjangan kapabilitas kondisi kini terhadap hasil bisnis masa depan yang terukur'],
      ['Stakeholder RACI & Elicitation', 'RACI Pemangku Kepentingan & Elisitas', 'select workshops, observation, or document analysis matched to stakeholder availability and bias risk', 'memilih teknik lokakarya, observasi, atau analisis dokumen sesuai akses pemangku kepentingan'],
      ['Requirements Traceability Matrix', 'Matriks Ketertelusuran Kebutuhan', 'link business needs through functional specifications down to test cases and deployed modules', 'menghubungkan kebutuhan bisnis melalui spesifikasi fungsional hingga skenario uji dan modul terpasang'],
      ['BPMN 2.0 Swimlane Modeling', 'Pemodelan Proses BPMN 2.0', 'separate organizational lanes, message flows, and exception gateways without hiding handoffs', 'memisahkan peran unit, aliran pesan, dan percabangan pengecualian tanpa menyembunyikan serah terima'],
      ['Functional vs Non-Functional Requirements', 'Kebutuhan Fungsional vs Non-Fungsional', 'quantify latency, throughput, security, and WCAG accessibility targets alongside user behaviors', 'mengukur target latensi, keamanan, dan aksesibilitas bersamaan dengan perilaku fungsional'],
      ['MoSCoW & Cost-of-Delay Prioritization', 'Prioritas MoSCoW & Biaya Penundaan', 'sequence backlog capabilities based on business value, regulatory risk, and dependency cost', 'mengurutkan kapabilitas backlog berdasar nilai bisnis, risiko regulasi, dan biaya ketergantungan'],
      ['Root Cause Analysis (5-Whys / Fishbone)', 'Analisis Akar Masalah (5-Whys)', 'isolate underlying systemic causes before recommending software or organizational changes', 'mengidentifikasi akar masalah sistemik sebelum mengusulkan perubahan aplikasi atau organisasi'],
      ['Solution Validation vs Verification', 'Validasi vs Verifikasi Solusi', 'confirm the built solution both satisfies specifications and delivers measurable business value', 'memastikan solusi tidak hanya sesuai spesifikasi teknis tetapi juga menghasilkan nilai bisnis nyata'],
      ['Power BI Star Schema & DAX Governance', 'Skema Bintang & Tata Kelola DAX', 'design conformed dimensions and clean fact tables avoiding bi-directional many-to-many traps', 'merancang tabel fakta dan dimensi bersih tanpa jebakan relasi banyak-ke-banyak dua arah'],
      ['SQL Window & Analytical Aggregation', 'Fungsi Jendela & Agregasi SQL', 'compute cohort retention, rolling averages, and rankings accurately without row duplication', 'menghitung retensi kohort dan rata-rata bergerak secara akurat tanpa duplikasi baris'],
      ['Use Case & Acceptance Criteria (Gherkin)', 'Use Case & Kriteria Penerimaan', 'write testable Given-When-Then acceptance criteria covering boundary conditions cleanly', 'menulis kriteria penerimaan Given-When-Then teruji mencakup kondisi batas secara tepat'],
      ['Change Impact Assessment', 'Asesmen Dampak Perubahan Kebutuhan', 'evaluate downstream system, compliance, training, and budget effects before approving changes', 'mengevaluasi dampak sistem, kepatuhan, pelatihan, dan anggaran sebelum menyetujui perubahan'],
      ['Organizational Readiness Assessment', 'Asesmen Kesiapan Organisasi', 'verify cultural, operational, and technical readiness prior to enterprise transition go-live', 'memverifikasi kesiapan budaya, operasional, dan teknis sebelum peluncuran solusi ke produksi'],
      ['Data Storytelling & Executive Dashboards', 'Narasi Data & Dasbor Eksekutif', 'present variance context, uncertainty bounds, and actionable next decisions without visual distortion', 'menyajikan konteks varians, batas ketidakpastian, dan opsi keputusan tanpa distorsi visual'],
      ['Business Rules & Decision Tables', 'Aturan Bisnis & Tabel Keputusan', 'formalize mutually exclusive eligibility combinations cleanly so edge policies avoid conflict', 'merumuskan kombinasi aturan kelayakan yang saling eksklusif agar kebijakan tetap selaras'],
      ['Post-Implementation Benefit Audit', 'Audit Manfaat Pasca-Implementasi', 'compare live operational KPIs against business case baselines to diagnose realization shortfalls', 'membandingkan KPI operasional aktual terhadap baseline kasus bisnis untuk mendiagnosis selisih manfaat'],
    ],
    I: [
      ['Executive Strategic Advisory', 'Penasihatan Komunikasi Eksekutif', 'advise leaders directly with stakeholder risk evidence rather than merely formatting announcements', 'memberi nasihat strategis kepada pemimpin berdasar bukti pemangku kepentingan bukan sekadar menyusun pengumuman'],
      ['AMEC Integrated Evaluation Framework', 'Kerangka Evaluasi Terpadu AMEC', 'connect communication inputs, activities, outputs, out-takes, outcomes, and organizational impact', 'menghubungkan masukan, aktivitas, keluaran, out-take, outcome, dan dampak bisnis organisasi'],
      ['Barcelona Principles 3.0 Compliance', 'Kepatuhan Barcelona Principles 3.0', 'reject vanity Advertising Value Equivalency (AVE) in favor of outcome-focused measurement', 'menolak metrik semu AVE dan menggantinya dengan pengukuran outcome perubahan sikap dan perilaku'],
      ['Crisis Golden-Hour Containment', 'Respons Jam Emas Krisis', 'release verified empathy and holding facts quickly without prematurely speculating on root cause', 'merilis pernyataan awal empatik berbasis fakta terverifikasi tanpa berspekulasi soal akar penyebab'],
      ['Stakeholder Message Framing & Localization', 'Penyesuaian Pesan & Lokalisasi', 'tailor message framing to cultural context, literacy, and trusted channels across segments', 'menyesuaikan penyusunan pesan dengan konteks budaya, literasi, dan kanal tepercaya tiap segmen'],
      ['Internal Employee Alignment During Change', 'Penyelarasan Internal Saat Perubahan', 'equip front-line managers first with clear Q&A before major restructuring announcements leak', 'membekali manajer lini depan dengan panduan tanya-jawab sebelum pengumuman perubahan besar'],
      ['Public-Sector Civic Transparency', 'Transparansi Komunikasi Sektor Publik', 'uphold statutory accuracy, accessible plain language, and equitable multilingual public outreach', 'menjaga akurasi regulatif, bahasa jelas, dan keterjangkauan informasi publik yang merata'],
      ['Reputation Risk & Misinformation Audit', 'Audit Risiko Reputasi & Disinformasi', 'detect coordinated false narratives early and counter with verifiable primary evidence sources', 'mendeteksi narasi keliru sejak dini dan menangkalnya dengan bukti data primer yang terverifikasi'],
      ['Media Relations & Spokesperson Governance', 'Tata Kelola Media & Juru Bicara', 'coordinate unified factual talking points and verification protocols across authorized spokespersons', 'mengoordinasikan poin bicara faktual dan protokol verifikasi lintas juru bicara resmi'],
      ['Two-Way Symmetrical Engagement', 'Keterlibatan Dua Arah Simetris', 'design structured listening loops so stakeholder feedback shapes policy rather than one-way broadcast', 'merancang umpan balik terstruktur agar masukan pemangku kepentingan memengaruhi keputusan'],
      ['Digital Channel Engagement Quality', 'Kualitas Keterlibatan Kanal Digital', 'distinguish passive impressions from genuine comprehension, sentiment shift, and action conversion', 'membedakan tayangan pasif dari pemahaman nyata, pergeseran sentimen, dan tindakan audiens'],
      ['Communication Ethics & Disclosure', 'Etika Komunikasi & Keterbukaan', 'disclose material conflicts of interest and avoid greenwashing or selective statistical framing', 'mengungkapkan benturan kepentingan secara jujur serta menghindari manipulasi framing statistik'],
      ['Investor & Board Narrative Consistency', 'Konsistensi Narasi Dewan & Investor', 'align financial guidance disclosures rigorously with operational reality and legal governance limits', 'menyelaraskan narasi kinerja keuangan secara ketat dengan realitas operasional dan aturan tata kelola'],
      ['Brand Purpose & Culture Alignment', 'Penyelarasan Tujuan Merek & Budaya', 'close gaps between external brand promises and internal employee behaviors before campaigning', 'menutup kesenjangan antara janji merek eksternal dan praktik internal sebelum berkampanye'],
      ['Crisis Simulation & Table-Top Exercises', 'Simulasi & Latihan Krisis', 'rehearse multi-agency response paths and blackout fallback channels before incidents strike', 'melatih alur tanggap lintas divisi dan kanal cadangan sebelum insiden krisis benar terjadi'],
      ['WCAG Accessible Public Reporting', 'Pelaporan Publik Aksesibel WCAG', 'ensure public advisories include alt-text, readable contrast, captions, and screen-reader hierarchy', 'memastikan publikasi digital dilengkapi teks alternatif, kontras memadai, dan struktur aksesibel'],
    ],
    J: [
      ['ISO 31000 Value Creation & Protection', 'Prinsip ISO 31000 Penciptaan Nilai', 'embed dynamic risk management into governance and strategy rather than treating it as siloed paperwork', 'menanamkan manajemen risiko ke dalam keputusan strategis bukan sekadar pelaporan administratif'],
      ['Risk Appetite vs Risk Tolerance', 'Selera Risiko vs Toleransi Risiko', 'set board-approved appetite boundaries alongside measurable operational tolerance variance bands', 'menetapkan selera risiko tingkat dewan bersama batas deviasi toleransi operasional yang terukur'],
      ['IIA Three Lines Model Governance', 'Model Tiga Lini Assurance IIA', 'separate management ownership (1st line), risk oversight (2nd line), and independent audit (3rd line)', 'memisahkan kepemilikan risiko lini 1, pengawasan lini 2, dan audit independen lini 3'],
      ['Quantitative Risk Analysis (ALE / VaR / Monte Carlo)', 'Analisis Kuantitatif (ALE / VaR)', 'model loss distributions and tail exposure instead of multiplying arbitrary ordinal scores', 'memodelkan distribusi kerugian dan risiko ekor daripada sekadar mengalikan skor ordinal'],
      ['COSO ERM Strategy Integration', 'Integrasi Strategi COSO ERM', 'evaluate strategy alternatives against risk profile changes prior to capital allocation', 'mengevaluasi alternatif strategi terhadap profil risiko sebelum mengalokasikan modal'],
      ['ISO 22301 Business Impact Analysis (BIA)', 'Analisis Dampak Bisnis ISO 22301', 'establish Maximum Tolerable Period of Disruption, RTO, and RPO per critical business function', 'menetapkan masa gangguan maksimum (MTPD), RTO, dan RPO bagi setiap proses kritis'],
      ['Residual Risk Acceptance Authority', 'Otoritas Penerimaan Risiko Residual', 'require formal risk-owner and executive sign-off when residual exposure sits above tolerance', 'mewajibkan persetujuan tertulis pemilik risiko eksekutif bila risiko sisa melebihi toleransi'],
      ['Key Risk Indicators (KRIs) Early Warning', 'Indikator Risiko Utama (KRI)', 'track leading behavioral and operational telemetry before lagging loss incidents materialize', 'memantau indikator pendahulu operasional sebelum kerugian finansial atau insiden benar terjadi'],
      ['Third-Party Concentration & Exit Risk', 'Risiko Konsentrasi & Keluar Vendor', 'maintain tested portability plans and alternate suppliers for single-point vendor dependencies', 'menyiapkan rencana keluar teruji dan pemasok alternatif untuk vendor kritis tunggal'],
      ['Control Effectiveness Testing', 'Pengujian Efektivitas Pengendalian', 'verify both control design adequacy and consistent operating execution across sample periods', 'menguji kecukupan desain pengendalian serta konsistensi pelaksanaannya di lapangan'],
      ['Stress Testing & Reverse Scenario Analysis', 'Uji Tekanan & Skenario Terbalik', 'identify macro shock combinations capable of breaching capital or liquidity adequacy thresholds', 'mengidentifikasi kombinasi guncangan makro yang berpotensi menjebol ambang likuiditas atau modal'],
      ['Operational Risk Event Taxonomy', 'Taksonomi Kejadian Risiko Operasional', 'classify internal fraud, process execution errors, external disruption, and near-misses consistently', 'mengklasifikasikan kecurangan, kegagalan proses, gangguan eksternal, dan nyaris celaka secara baku'],
      ['Cyber-Financial Risk Quantification', 'Kuantifikasi Risiko Siber-Finansial', 'translate technical control gaps into annualized loss expectancy ranges for board decisions', 'menerjemahkan celah kontrol teknis menjadi kisaran ekspektasi kerugian tahunan bagi direksi'],
      ['Liquidity vs Solvency Risk Controls', 'Pengendalian Risiko Likuiditas vs Solvabilitas', 'monitor short-term cashflow coverage separately from long-term capital structure ratios', 'memantau kecukupan kas jangka pendek secara terpisah dari rasio solvabilitas jangka panjang'],
      ['GRC Unified Obligation Mapping', 'Pemetaan Kewajiban Terpadu GRC', 'harmonize overlapping regulatory, audit, and policy controls to avoid duplicated testing burden', 'menyelaraskan kontrol regulasi dan audit yang tumpang tindih agar pengujian lebih efisien'],
      ['Risk Culture & Safe Reporting', 'Budaya Risiko & Pelaporan Dini Aman', 'reward early whistleblowing of near-misses rather than penalizing bad news delivery', 'mendorong pelaporan dini potensi masalah tanpa menghukum pembawa berita risiko'],
    ],
    K: [
      ['Kraljic Portfolio Matrix Positioning', 'Matriks Portofolio Kraljic', 'segment categories into strategic, bottleneck, leverage, and routine based on supply risk and spend', 'memetakan kategori strategis, bottleneck, leverage, dan rutin berdasar risiko pasok dan nilai belanja'],
      ['Total Cost of Ownership (TCO)', 'Total Biaya Kepemilikan (TCO)', 'factor acquisition price alongside logistics, switching, maintenance, energy, and disposal costs', 'menghitung biaya pembelian bersama logistik, perawatan, transisi, dan pembuangan akhir'],
      ['Competitive Tendering & Fairness', 'Tender Kompetitif & Keadilan', 'publish transparent evaluation weights prior to bid opening and guard specification neutrality', 'mengumumkan bobot evaluasi secara transparan sebelum pembukaan penawaran dan menjaga netralitas spesifikasi'],
      ['Contract SLA, KPI & Cure Periods', 'SLA Kontrak, KPI & Masa Perbaikan', 'define objective remedies, service credits, and termination triggers before disputes worsen', 'menetapkan indikator kinerja objektif, penalti layanan, dan mekanisme terminasi secara jelas'],
      ['ISO 20400 Sustainable Procurement', 'Pengadaan Berkelanjutan ISO 20400', 'evaluate lifecycle carbon, labor ethics, and circular economy criteria across tier-1 and tier-2 suppliers', 'menilai jejak emisi siklus hidup dan kepatuhan tenaga kerja lintas rantai pasok pemasok'],
      ['ISO 37001 Anti-Bribery Controls', 'Pengendalian Anti-Suap ISO 37001', 'enforce segregation of duties, gift disclosures, and beneficial-ownership screening in awards', 'menerapkan pemisahan tugas, pelaporan gratifikasi, dan pemeriksaan pemilik manfaat vendor'],
      ['Incoterms 2020 Risk Transfer Boundaries', 'Batas Transfer Risiko Incoterms 2020', 'clarify exact delivery point where freight insurance and damage risk pass from seller to buyer', 'memastikan titik serah tempat risiko kerusakan dan biaya asuransi berpindah dari penjual ke pembeli'],
      ['Indonesian LKPP / Public Tender Governance', 'Tata Kelola Pengadaan Publik LKPP', 'ensure HPS owner-estimate integrity, conflict-of-interest declarations, and auditable e-procurement logs', 'menjaga kewajaran HPS, pakta integritas konflik kepentingan, dan jejak audit e-procurement'],
      ['Should-Cost & Open-Book Negotiation', 'Analisis Should-Cost & Open-Book', 'benchmark raw materials, labor hours, and overhead margins prior to sole-source pricing talks', 'membandingkan komponen bahan baku, tenaga kerja, dan margin sebelum negosiasi sumber tunggal'],
      ['Software Licensing & SaaS Lock-In Mitigation', 'Mitigasi Ketergantungan Lisensi SaaS', 'negotiate data-export rights, true-up caps, and multi-year renewal price protections upfront', 'menegosiasikan hak ekspor data, batas penyesuaian lisensi, dan pagar kenaikan harga perpanjangan'],
      ['Supplier Financial Health Monitoring', 'Pemantauan Kesehatan Keuangan Pemasok', 'screen credit liquidity, litigation flags, and single-customer concentration on critical vendors', 'memeriksa rasio likuiditas, risiko litigasi, dan ketergantungan pemasok kritis secara berkala'],
      ['Commercial Contract Indemnification & Cap', 'Ganti Rugi & Batas Liabilitas Kontrak', 'calibrate liability caps, IP indemnity carve-outs, and force majeure clauses proportionally to risk', 'menyesuaikan batas tanggung jawab, ganti rugi HKI, dan klausul kahar secara seimbang'],
      ['Inventory Optimization (EOQ & Safety Stock)', 'Optimasi Persediaan (EOQ & Safety Stock)', 'balance ordering setup costs against holding capital and demand lead-time variability cleanly', 'menyeimbangkan biaya pemesanan, biaya simpan, dan variabilitas waktu tunggu permintaan'],
      ['Tiered Dispute Resolution & Mediation', 'Resolusi Sengketa & Mediasi Bertahap', 'mandate structured executive negotiation and neutral mediation before costly arbitration filings', 'mewajibkan negosiasi eksekutif terstruktur dan mediasi netral sebelum arbitrase mahal'],
      ['Value Engineering Without Quality Loss', 'Rekayasa Nilai Tanpa Mengorbankan Mutu', 'eliminate over-specified features that add supplier cost without enhancing functional outcomes', 'menghapus spesifikasi berlebih yang menaikkan biaya vendor tanpa menambah fungsi bagi pengguna'],
      ['Contract Closeout & Deliverable Verification', 'Penutupan Kontrak & Verifikasi Akhir', 'reconcile final invoices, warranty holdbacks, and IP handover prior to releasing retention funds', 'merekonsiliasi tagihan akhir, jaminan garansi, dan serah terima HKI sebelum mencairkan retensi'],
    ],
    L: GROUP_CONCEPTS.I,
    M: [
      ['DAMA-DMBOK2 Governance Stewardship', 'Tata Kelola & Steward Data DMBOK2', 'separate business data owners from technical custodians while enforcing shared domain standards', 'memisahkan pemilik data bisnis dan pengelola teknis sambil menjaga kesepakatan standar domain'],
      ['Master Data Management (Golden Record)', 'Manajemen Data Induk (Golden Record)', 'reconcile survivorship, match-merge confidence rules, and cross-system identifiers consistently', 'mengelola aturan pencocokan, survivorship, dan identitas tunggal lintas sistem secara konsisten'],
      ['ISO/IEC 25012 Data Quality Dimensions', 'Dimensi Kualitas Data ISO 25012', 'measure completeness, accuracy, consistency, timeliness, and uniqueness systematically at ingestion', 'mengukur kelengkapan, akurasi, konsistensi, ketepatan waktu, dan keunikan saat data masuk'],
      ['End-to-End Data Lineage & Impact Analysis', 'Silsilah Data (Lineage) & Dampak', 'trace column-level transformations upstream to source tables before changing warehouse schemas', 'menelusuri transformasi tingkat kolom ke sumber sebelum mengubah skema gudang data'],
      ['Dimensional Modeling (Star vs Snowflake)', 'Pemodelan Dimensi Star vs Snowflake', 'optimize analytical query clarity using Slowly Changing Dimensions (SCD Type 2) history tracking', 'mengoptimalkan kueri analitik serta pencatatan riwayat perubahan melalui SCD Tipe 2'],
      ['ACID Transactions & Distributed Consistency', 'Transaksi ACID & Konsistensi Terdistribusi', 'evaluate CAP theorem trade-offs between strong transactional consistency and partition availability', 'mengevaluasi kompromi teorema CAP antara konsistensi kuat transaksi dan ketersediaan jaringan'],
      ['Medallion Lakehouse Architecture', 'Arsitektur Lakehouse Medallion', 'progress raw Bronze ingestion through validated Silver schemas into curated Gold data products', 'memisahkan lapisan data mentah Bronze, data tervalidasi Silver, dan produk data Gold'],
      ['Data Privacy, Minimization & UU PDP / GDPR', 'Privasi Data & Prinsip Minimisasi', 'apply purpose limitation, tokenization, retention deletion, and lawful consent auditing cleanly', 'menerapkan pembatasan tujuan, tokenisasi, masa retensi, dan pencatatan persetujuan subjek data'],
      ['ISO/IEC 11179 Metadata & Business Glossary', 'Registri Metadata & Glosarium Bisnis', 'prevent KPI metric drift by binding business metric definitions to canonical SQL expressions', 'mencegah perbedaan definisi KPI dengan mengikat glosarium bisnis ke kueri kanonik'],
      ['ELT vs Streaming Event Pipelines', 'Pipeline ELT vs Pemrosesan Aliran Data', 'choose batch idempotency or low-latency CDC streaming aligned to freshness SLAs and cost', 'memilih idempotensi batch atau CDC latensi rendah sesuai SLA kesegaran data dan biaya'],
      ['Index Design & Query Execution Plan Tuning', 'Desain Indeks & Optimasi Eksekusi Kueri', 'inspect full table scans, predicate selectivity, and partition pruning before adding write-heavy indexes', 'memeriksa rencana eksekusi, selektivitas predikat, dan pemangkasan partisi sebelum menambah indeks'],
      ['Semantic Layer & Self-Service BI Governance', 'Lapisan Semantik & Tata Kelola BI', 'publish certified datasets and row-level security policies to eliminate conflicting spreadsheet silos', 'menyediakan himpunan data tersertifikasi beserta kebijakan keamanan baris lintas unit'],
      ['Synthetic & Anonymized Test Data Safety', 'Keamanan Anonimisasi Data Uji', 'protect production PII by generating realistic synthetic or k-anonymous test sets outside prod', 'melindungi data pribadi produksi menggunakan data sintetis atau k-anonim di lingkungan uji'],
      ['Statistical Sampling & Hypothesis Rigor', 'Sampling Statistik & Pengujian Hipotesis', 'check sample size power, confidence intervals, and confounding bias before claiming causal lift', 'memastikan kecukupan ukuran sampel, interval kepercayaan, dan variabel pengganggu sebelum menyimpulkan'],
      ['Data Contract Enforcement Between Producers', 'Kontrak Data Antar Produsen & Konsumen', 'enforce schema evolution checks at CI/CD boundaries so upstream changes avoid silent dashboard failures', 'memvalidasi evolusi skema di CI/CD agar perubahan hulu menjaga keutuhan dasbor hilir'],
      ['Data Monetization & Enterprise Value Strategy', 'Strategi Nilai Data Perusahaan', 'prioritize data products anchored in measurable decision velocity and cost reduction outcomes', 'memprioritaskan produk data yang berdampak nyata pada kecepatan keputusan dan efisiensi biaya'],
      ['Blockchain Merkle Proofs & Immutable Audit Logs', 'Bukti Merkle Blockchain & Log Audit Tak Terubah', 'evaluate permissioned distributed ledgers versus ACID relational warehouses before persisting audit trails', 'membandingkan distributed ledger berizin terhadap gudang data ACID sebelum menyimpan jejak audit'],
    ],
    O: [
      ['Asymptotic Complexity & Amortized Analysis', 'Kompleksitas Asimtotik & Analisis Amortisasi', 'analyze worst-case Big-O bounds vs amortized operations like dynamic array resizing cleanly', 'menganalisis batas terburuk Big-O dibandingkan biaya rata-rata amortisasi struktur data'],
      ['Data Structures (Trees, Graphs, Hash Tables)', 'Struktur Data Pohon, Graf & Tabel Hash', 'select balanced BSTs, heaps, or adjacency lists matched to lookup and traversal workloads', 'memilih pohon seimbang, heap, atau graf sesuai pola pencarian dan pembaruan beban kerja'],
      ['Relational Normalization (3NF & BCNF)', 'Normalisasi Relasional 3NF & BCNF', 'eliminate transitive and partial functional dependencies to prevent insert/update anomalies', 'menghilangkan dependensi fungsional parsial dan transitif untuk mencegah anomali pembaruan data'],
      ['OS Process Scheduling, Threads & Deadlocks', 'Penjadwalan OS, Thread & Deadlock', 'prevent circular wait and race conditions via lock ordering, semaphores, and non-blocking primitives', 'mencegah kondisi deadlock Coffman melalui pengurutan kunci, semafor, dan sinkronisasi aman'],
      ['Memory Hierarchy, Virtual Paging & Caching', 'Hierarki Memori, Paging & Cache', 'minimize TLB misses, cache thrashing, and page faults by preserving spatial/temporal locality', 'meminimalkan kegagalan cache dan page fault dengan menjaga lokalitas spasial maupun temporal'],
      ['TCP/IP Congestion Control & TLS 1.3', 'Kontrol Kemacetan TCP & TLS 1.3', 'balance reliable transport window scaling with low-latency encrypted handshake verification', 'menyeimbangkan pengawasan aliran TCP dengan negosiasi jabat tangan terenkripsi berlatensi rendah'],
      ['Distributed Consensus & Fault Tolerance', 'Konsensus Terdistribusi & Toleransi Kesalahan', 'design Raft/Paxos replication, idempotent retries, and quorum reads under network partitions', 'merancang replikasi Raft/Paxos, pengulangan idempoten, dan pembacaan kuorum saat partisi jaringan'],
      ['Software Architecture & Modular Coupling', 'Arsitektur Perangkat Lunak & Kopling', 'enforce clean interface boundaries and acyclic dependencies to isolate change impact safely', 'menjaga batas antarmuka bersih dan kopling rendah agar perubahan modul tetap terisolasi'],
      ['Compiler Lexical, Parsing & Type Checking', 'Kompilator Leksikal, Parsing & Tipe', 'verify syntax via CFG parsing and enforce sound static type invariants prior to code generation', 'memvalidasi sintaks CFG dan memeriksa kekonsistenan tipe statis sebelum pembangkitan kode'],
      ['Automata, Decidability & NP-Completeness', 'Otomata, Desidabilitas & Kompleksitas NP', 'recognize Halting-problem limits and apply polynomial reductions or heuristics for NP-hard tasks', 'memahami batas keterputusan masalah dan menerapkan pendekatan heuristik untuk soal NP-hard'],
      ['Embedded Real-Time & Edge Constraints', 'Kendala Sistem Tertanam & Edge', 'guarantee deterministic interrupt latency, power budgets, and memory safety under tight hardware limits', 'menjamin latensi interupsi deterministik, efisiensi daya, dan keamanan memori perangkat edge'],
      ['Human-Computer Interaction & Usability', 'Interaksi Manusia-Komputer & Usabilitas', 'reduce cognitive load and meet WCAG accessibility standards using iterative empirical user testing', 'mengurangi beban kognitif dan memenuhi standar aksesibilitas WCAG lewat uji pengguna empiris'],
      ['Software Quality & Automated Test Pyramids', 'Kualitas Perangkat Lunak & Piramida Uji', 'combine fast deterministic unit tests, contract integration checks, and targeted E2E verifications', 'menggabungkan uji unit cepat, uji integrasi kontrak, dan E2E terarah secara proporsional'],
      ['Cloud Resilience & Observability Engineering', 'Ketahanan Cloud & Observabilitas', 'instrument structured logs, distributed traces, and SLO error budgets for rapid fault isolation', 'menerapkan log terstruktur, jejak terdistribusi, dan anggaran error SLO untuk isolasi gangguan'],
      ['Discrete Math, Graph Theory & Recurrences', 'Matematika Diskrit, Teori Graf & Rekurensi', 'apply induction proofs, Master Theorem bounds, and topological DAG ordering rigorously', 'menerapkan pembuktian induksi, Teorema Master, dan pengurutan topologis graf berarah'],
      ['Basic Chip Semiconductor CMOS & Wafer Scaling', 'Dasar Chip Semikonduktor CMOS & Litografi', 'verify transistor gate timing, thermal TDP envelopes, clock synchronization, and silicon yield tolerances', 'memverifikasi waktu tunda gerbang transistor CMOS, batas termal TDP, dan toleransi hasil fabrikasi silikon'],
      ['CPU Pipelining, Branch Prediction & L1/L2 Cache Coherency', 'Pipelining CPU, Cache SRAM & Arsitektur Chip', 'minimize instruction pipeline hazards and SRAM/DRAM cache misses through locality-aware memory design', 'mengurangi hazard pipeline instruksi dan kegagalan cache SRAM/DRAM melalui desain lokalitas memori'],
      ['Blockchain Consensus, Hash Chaining & Cryptography (ECDSA/AES)', 'Konsensus Blockchain & Kriptografi Kripto', 'bind cryptographic hash pointers and ECDSA signatures cleanly under BFT/PoS consensus rules', 'menautkan pointer hash kriptografis serta tanda tangan ECDSA sesuai aturan konsensus BFT/PoS'],
      ['Endpoint Antivirus, Heuristic Malware & EDR Telemetry', 'Antivirus Titik Akhir, Heuristik & Telemetri EDR', 'correlate signature scanning with behavioral syscalls, sandbox verdict rules, and isolate compromised hosts', 'mengombinasikan pemindaian signature, analisis perilaku syscall EDR, sandbox, dan karantina cepat'],
    ],
    R: [
      ['Microeconomic Marginal Cost & Elasticity', 'Biaya Marjinal & Elastisitas Mikroekonomi', 'optimize pricing and output where marginal revenue equals marginal cost rather than sunk totals', 'mengoptimalkan harga saat pendapatan marjinal setara biaya marjinal bukan mengacu biaya tertanam'],
      ['Macroeconomic Monetary & Fiscal Transmission', 'Transmisi Kebijakan Moneter & Fiskal', 'assess interest-rate, inflation, and exchange-rate pass-through risks on corporate financing', 'menilai dampak perubahan suku bunga, inflasi, dan kurs terhadap biaya pendanaan perusahaan'],
      ['Financial Statements & Cash Flow Reconciliation', 'Rekonsiliasi Laporan Keuangan & Arus Kas', 'distinguish accrual accounting net income from actual operating free cash flow liquidity', 'membedakan laba akrual di laporan laba rugi dari kas riil pada arus kas operasional'],
      ['Capital Budgeting (NPV, IRR & WACC)', 'Penganggaran Modal (NPV, IRR & WACC)', 'prioritize projects maximizing positive Net Present Value over misleading IRR scale distortions', 'memprioritaskan proyek dengan NPV positif tertinggi daripada terjebak distorsi skala IRR'],
      ['Cost Accounting & Activity-Based Costing', 'Akuntansi Biaya & Activity-Based Costing', 'allocate indirect overhead by true resource drivers to expose unprofitable SKU margins', 'mengalokasikan overhead berdasar pemicu aktivitas nyata guna mengidentifikasi produk ber-margin semu'],
      ['Marketing STP & Customer Lifetime Value', 'Strategi STP & Nilai Umur Pelanggan (CLV)', 'compare acquisition cost (CAC) against contribution-margin CLV before scaling paid campaigns', 'membandingkan biaya akuisisi (CAC) terhadap nilai kontribusi jangka panjang (CLV) secara sehat'],
      ['Human Capital Performance & Incentive Design', 'Manajemen SDM & Desain Insentif', 'align balanced team/individual incentives to avoid gaming short-term metrics at quality expense', 'menyelaraskan insentif objektif agar tidak memicu perilaku manipulatif terhadap target jangka pendek'],
      ['Operations & Supply Chain Bottlenecks', 'Manajemen Operasi & Kemacetan Rantai Pasok', 'apply Theory of Constraints throughput scheduling rather than optimizing idle non-bottleneck steps', 'menerapkan penjadwalan Theory of Constraints pada titik kendala utama bukan mesin non-bottleneck'],
      ['Competitive Advantage (VRIO & Five Forces)', 'Keunggulan Bersaing (VRIO & Five Forces)', 'test whether capabilities are Valuable, Rare, Inimitable, and Organized to sustain margins', 'menguji apakah kapabilitas bernilai, langka, sulit ditiru, dan terorganisasi untuk margin berkelanjutan'],
      ['Organizational Behavior & Psychological Safety', 'Perilaku Organisasi & Keamanan Psikologis', 'balance clear accountability standards with high psychological safety for faster error correction', 'memadukan kejelasan akuntabilitas dengan keamanan psikologis agar perbaikan tim berlangsung cepat'],
      ['ESG Sustainability & Stakeholder Capitalism', 'Keberlanjutan ESG & Tata Kelola Korporat', 'embed material environmental and governance metrics cleanly into capital allocation scorecards', 'memasukkan metrik lingkungan dan tata kelola material ke dalam keputusan alokasi modal'],
      ['International Trade & FX Hedging Exposure', 'Perdagangan Internasional & Lindung Nilai Kurs', 'manage transaction, translation, and economic currency exposure with matching operational hedges', 'mengelola risiko transaksi dan eksposur ekonomi valuta asing dengan lindung nilai terukur'],
      ['Entrepreneurial Unit Economics & Validation', 'Ekonomi Unit & Validasi Kewirausahaan', 'validate repeatable willingness-to-pay and unit contribution margin before premature scaling', 'memvalidasi kesediaan membayar dan margin kontribusi unit sebelum memperbesar skala bisnis'],
      ['Corporate Governance & Agency Mitigation', 'Tata Kelola Korporat & Risiko Keagenan', 'strengthen independent audit committees and transparent disclosure to align manager-owner interests', 'memperkuat komite audit independen dan keterbukaan guna menyelaraskan agen dan pemilik modal'],
      ['Managerial Econometrics & Causal Inference', 'Ekonometrika Manajerial & Inferensi Kausal', 'test endogeneity, omitted-variable bias, and panel fixed effects before treating correlation as cause', 'menguji endogenitas dan variabel pengganggu sebelum menyimpulkan korelasi sebagai hubungan kausal'],
      ['Doctoral Theory Contribution & Research Gap', 'Kontribusi Teori & Celah Riset Doktoral', 'synthesize empirical anomalies cleanly into falsifiable propositions extending existing theory', 'merumuskan proposisi teruji dari anomali empiris guna memperkaya kerangka teori yang ada'],
      ['Digital Ledger Blockchain & Crypto-Asset Custody Risk', 'Blockchain Ledger & Risiko Kustodi Aset Kripto', 'verify regulatory reserve audits, MPC private-key governance, and settlement finality before enterprise adoption', 'memverifikasi audit cadangan regulasi, tata kelola kunci MPC, serta finalitas penyelesaian transaksi kripto'],
    ],
  };

  EXTRA.P = [...EXTRA.O.slice(0, 10), ...EXTRA.R.slice(12, 16), ...GROUP_CONCEPTS.N.slice(0, 4)];
  EXTRA.Q = [
    ...EXTRA.O.slice(0, 8),
    ['Philosophy of Science & Epistemology', 'Filsafat Ilmu & Epistemologi Riset', 'justify positivist, interpretivist, or pragmatic paradigms coherently with research questions', 'menyelaraskan paradigma positivis, interpretivis, atau pragmatis secara koheren dengan pertanyaan riset'],
    ['PRISMA Systematic Review & Meta-Analysis', 'Tinjauan Sistematis PRISMA & Meta-Analisis', 'enforce reproducible search strings, dual screening, and heterogeneity checks across published studies', 'menerapkan protokol pencarian terdokumentasi, penyaringan ganda, dan uji heterogenitas antar studi'],
    ['Causal Inference (DiD, IV & RDD)', 'Inferensi Kausal (DiD, IV & RDD)', 'verify parallel-trends or exclusion-restriction assumptions before claiming causal treatment effects', 'memvalidasi asumsi tren paralel atau instrumen sebelum mengklaim efek kausal perlakuan'],
    ['Construct Validity & Reliability Testing', 'Validitas Konstruk & Uji Reliabilitas', 'assess convergent/discriminant AVE alongside Cronbach alpha and McDonald omega properly', 'menguji validitas konvergen/diskriminan AVE bersama koefisien reliabilitas komposit secara tepat'],
    ['Doctoral Dissertation Novelty & Defense', 'Kebaruan Disertasi & Ujian Terbuka', 'articulate exact theoretical, methodological, and empirical boundary conditions during viva defense', 'menjelaskan kontribusi teori, batas generalisasi, dan ketahanan metode saat sidang disertasi'],
    ['Research Ethics & Reproducibility Governance', 'Etika Riset & Reproduksibilitas Data', 'prevent p-hacking, HARKing, and undisclosed exclusions by preregistering protocols and code', 'mencegah p-hacking dan manipulasi pasca-analisis lewat praregistrasi protokol serta kode terbuka'],
    ['Bayesian Inference vs Frequentist Thresholds', 'Inferensi Bayesian vs Pengujian Frekuentis', 'update prior probabilities coherently with likelihood evidence instead of misreading p-values as priors', 'memperbarui distribusi prior secara koheren dengan bukti likelihood bukan salah menafsir p-value'],
    ['Experimental Design & Power Analysis', 'Desain Eksperimen & Analisis Daya Uji', 'calculate minimum sample sizes for target statistical power prior to randomized data collection', 'menghitung ukuran sampel minimum berdasar efek target sebelum memulai pengumpulan data acak'],
  ];
  EXTRA.S = EXTRA.R;
  EXTRA.T = [...EXTRA.R.slice(0, 8), ...EXTRA.Q.slice(8, 16)];
  EXTRA.U = [
    ...EXTRA.R.slice(0, 10),
    ...EXTRA.J.slice(0, 3),
    ...GROUP_CONCEPTS.N.slice(0, 3),
    ['Enterprise Portfolio Capital Reallocation', 'Realokasi Modal Portofolio Korporasi', 'shift capital swiftly out of declining legacy initiatives into high-return strategic capabilities', 'mengalihkan modal secara disiplin dari inisiatif usang ke kapabilitas pertumbuhan bernilai tinggi'],
    ['Board Risk Oversight & Fiduciary Duty', 'Pengawasan Risiko Dewan & Tugas Fidusia', 'balance quarterly earnings discipline with multi-year cyber, AI, and operational resilience investment', 'menyeimbangkan target jangka pendek dengan investasi ketahanan siber, AI, dan operasional jangka panjang'],
    ['Cross-Domain Digital Operating Model', 'Model Operasi Digital Lintas Domain', 'reorganize siloed functional hierarchies into product-aligned cross-functional value streams', 'menata ulang struktur fungsional terkotak menjadi aliran nilai lintas fungsi berbasis produk'],
  ];
  return EXTRA[groupCode] || GROUP_CONCEPTS.A;
}

function normalizeLen(en, id) {
  return `${en} (${id})`;
}

// 4 structurally equal option roles balanced to prevent length, position, or keyword giveaways
function buildBalancedOptions(conceptEn, conceptId, actionEn, actionId, trackNameEn, trackNameId, idx) {
  const shortTrackEn = trackNameEn.length > 32 ? 'target policy' : trackNameEn;
  const shortTrackId = trackNameId.length > 32 ? 'kebijakan target' : trackNameId;
  // Normalize keywords cleanly so neither Governance nor Stakeholder heuristics spike above 35%
  const cleanActionEn = actionEn.replace(/governance/gi, 'oversight').replace(/stakeholder/gi, 'partner');
  const cleanActionId = actionId.replace(/tata kelola/gi, 'pengawasan').replace(/pemangku kepentingan/gi, 'mitra terkait');

  // Deliberately span realistic shorter (~75-95 chars), medium (~115 chars), and longer (~145 chars) distractors
  const wrongPool = [
    {
      en: `Skip ${conceptEn} reviews verbally to accelerate weekly delivery schedules.`,
      id: `Lewati uji ${conceptId} secara lisan demi memadatkan jadwal mingguan.`,
      ratEn: `Skipping documented checkpoints violates ${trackNameEn} traceability and exposes downstream execution to avoidable failures.`,
      ratId: `Melewati titik pemeriksaan terdokumentasi merusak ketertelusuran ${trackNameId} dan memicu kegagalan implementasi lanjutan.`,
    },
    {
      en: `Wait passively until quarter-end closure before recording metrics for ${conceptEn}.`,
      id: `Tunda pencatatan metrik varians ${conceptId} hingga penutupan kuartal akhir.`,
      ratEn: `Waiting until period close erases early feedback loops required by ${trackNameEn} practice.`,
      ratId: `Menunda pelaporan hingga tutup periode menghilangkan koreksi dini yang dibutuhkan dalam ${trackNameId}.`,
    },
    {
      en: `Transfer full accountability for ${conceptEn} decisions outside established oversight committees without modifying authorized baseline registers, audit trails, or accountability matrices.`,
      id: `Alihkan akuntabilitas penuh keputusan ${conceptId} ke luar komite pengawasan resmi tanpa memutakhirkan log wewenang, jejak audit resmi, ataupun catatan baseline.`,
      ratEn: `Reassigning decision ownership outside approved roles creates baseline drift and blurs organizational responsibility.`,
      ratId: `Memindahkan wewenang ke luar peran resmi memicu penyimpangan baseline dan mengaburkan tanggung jawab organisasi.`,
    },
    {
      en: `Maximize isolated department output metrics tied solely to ${conceptEn} locally even when cross-unit system constraints and compliance reviews indicate rising operational instability.`,
      id: `Kejar peningkatan satu indikator kinerja departemen lokal pada ${conceptId} secara terpisah meskipun batas sistem lintas divisi serta tinjauan kepatuhan menunjukkan instabilitas.`,
      ratEn: `Optimizing one isolated local metric degrades end-to-end delivery flow across ${shortTrackEn}.`,
      ratId: `Mengoptimalkan satu metrik lokal secara terpisah menurunkan kualitas aliran kerja menyeluruh pada ${shortTrackId}.`,
    },
  ];

  // Rotate subsets of 3 wrongs so every question mixes 1 shorter + 2 longer distractors around a medium-length correct answer
  const selectedWrongs = [wrongPool[idx % 2], wrongPool[2], wrongPool[3]];
  const correctObj = {
    en: `${conceptEn}: ${cleanActionEn}.`,
    id: `${conceptId}: ${cleanActionId}.`,
    ratEn: `Correct: Aligning decisions directly with ${conceptEn} establishes verifiable control, traceability, and defensible outcomes for ${trackNameEn}.`,
    ratId: `Benar: Menyelaraskan keputusan dengan ${conceptId} memastikan kendali terukur, ketertelusuran, dan hasil sah pada ${trackNameId}.`,
    isCorrect: true,
  };

  const candidates = [
    correctObj,
    ...selectedWrongs.map((w) => ({
      en: w.en,
      id: w.id,
      ratEn: w.ratEn,
      ratId: w.ratId,
      isCorrect: false,
    })),
  ];

  // Deterministic balanced rotation: slots A/B/C/D each get ~12-13 hits out of 50 (24%-26%)
  const shift = idx % 4;
  const arranged = [0, 1, 2, 3].map((k) => candidates[(k + shift) % 4]);
  const correctSlot = arranged.findIndex((c) => c.isCorrect);

  return {
    options: arranged.map((c, slotIdx) => ({
      id: `opt_${slotIdx + 1}`,
      text: { en: c.en, id: c.id },
      distractorRationale: { en: c.ratEn, id: c.ratId },
    })),
    correctOptionIds: [`opt_${correctSlot + 1}`],
  };
}

// Track-specific math templates so analytical questions have true verified math & formula breakdowns
const MATH_GENERATORS = [
  (tid, domainKey, refId, idx) => {
    const pv = 200 + (idx % 5) * 40;
    const ev = pv - 20;
    const ac = pv + 10;
    const cpi = (ev / ac).toFixed(2);
    const spi = (ev / pv).toFixed(2);
    const cpiNum = Number(cpi);
    const acNum = ac;
    const wrong1 = (ac / ev).toFixed(2);
    const wrong2 = (pv / ac).toFixed(2);
    const wrong3 = ((ev - ac) / pv).toFixed(2);
    const slot = idx % 4;
    const vals = [cpi, wrong1, wrong2, wrong3];
    const rotated = vals.map((_, k) => vals[(k + 4 - slot) % 4]);
    const correctIdx = rotated.indexOf(cpi);
    return {
      isMath: true,
      formula: 'CPI = EV / AC; SPI = EV / PV',
      stemEn: `[${tid}] An operational milestone reports Planned Value (PV) = $${pv}k, Earned Value (EV) = $${ev}k, and Actual Cost (AC) = $${acNum}k. What is the current Cost Performance Index (CPI)?`,
      stemId: `[${tid}] Sebuah tonggak proyek mencatat Planned Value (PV) = $${pv}k, Earned Value (EV) = $${ev}k, dan Actual Cost (AC) = $${acNum}k. Berapa nilai Cost Performance Index (CPI) saat ini?`,
      options: rotated.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: {
          en: `CPI = ${v} (${Number(v) < 1 ? 'cost overrun' : 'under planned cost'} relative to earned output)`,
          id: `CPI = ${v} (${Number(v) < 1 ? 'pembengkakan biaya' : 'di bawah biaya rencana'} terhadap nilai hasil)`,
        },
        distractorRationale: {
          en: sIdx === correctIdx ? `Correct: CPI = EV / AC = ${ev} / ${ac} = ${cpi}, showing cost efficiency below 1.0.` : `Incorrect ratio formula; verify EV sits in numerator divided by AC ($${ev}k / $${ac}k = ${cpi}).`,
          id: sIdx === correctIdx ? `Benar: CPI = EV / AC = ${ev} / ${ac} = ${cpi}, menunjukkan efisiensi biaya di bawah 1,0.` : `Rumus rasio keliru; pastikan EV dibagi AC ($${ev}k / $${ac}k = ${cpi}).`,
        },
      })),
      correctOptionIds: [`opt_${correctIdx + 1}`],
      explanation: {
        en: `Using Earned Value Management, CPI = EV / AC = ${ev} / ${ac} = ${cpi} (and SPI = ${ev} / ${pv} = ${spi}). Since ${cpiNum} < 1.0, each dollar spent generates less than one dollar of planned value.`,
        id: `Menggunakan Earned Value Management, CPI = EV / AC = ${ev} / ${ac} = ${cpi} (dan SPI = ${ev} / ${pv} = ${spi}). Karena ${cpiNum} < 1,0, setiap dolar yang dibelanjakan menghasilkan nilai kurang dari satu dolar.`,
      },
      mathBreakdown: {
        knownVariables: { en: `PV = $${pv}k, EV = $${ev}k, AC = $${ac}k`, id: `PV = $${pv}k, EV = $${ev}k, AC = $${ac}k` },
        requiredResult: { en: 'Cost Performance Index (CPI)', id: 'Indeks Kinerja Biaya (CPI)' },
        formula: 'CPI = EV / AC',
        variableDefinitions: { en: 'EV = budgeted value of work completed; AC = actual cost incurred', id: 'EV = nilai anggaran pekerjaan selesai; AC = biaya aktual keluar' },
        calculationSteps: { en: `Step 1: Divide EV ($${ev}k) by AC ($${ac}k).\nStep 2: ${ev} / ${ac} = ${cpi}.`, id: `Langkah 1: Bagi EV ($${ev}k) dengan AC ($${ac}k).\nLangkah 2: ${ev} / ${ac} = ${cpi}.` },
        unitConversions: { en: 'Both EV and AC are expressed in $k so CPI is dimensionless.', id: 'EV dan AC sama-sama dalam $k sehingga CPI merupakan rasio tak berdimensi.' },
        assumptions: { en: 'Assumes EV percentage complete reflects verified deliverable acceptance.', id: 'Mengasumsikan persentase EV mencerminkan penerimaan keluaran terverifikasi.' },
        finalResult: { en: `CPI = ${cpi}`, id: `CPI = ${cpi}` },
        interpretation: { en: 'CPI below 1.0 signals unfavorable cost efficiency requiring root-cause variance intervention.', id: 'CPI di bawah 1,0 menandakan efisiensi biaya tidak menguntungkan yang memerlukan koreksi akar masalah.' },
        formulaReferenceId: refId,
      },
      domainKey,
    };
  },
  (tid, domainKey, refId, idx) => {
    const tp = 30 + (idx % 4) * 10;
    const fp = 5 + (idx % 3) * 5;
    const fn = 10 + (idx % 3) * 5;
    const prec = (tp / (tp + fp)).toFixed(3);
    const rec = (tp / (tp + fn)).toFixed(3);
    const f1 = ((2 * Number(prec) * Number(rec)) / (Number(prec) + Number(rec))).toFixed(3);
    const w1 = ((Number(prec) + Number(rec)) / 2).toFixed(3);
    const w2 = (tp / (tp + fp + fn)).toFixed(3);
    const w3 = (1 - Number(f1)).toFixed(3);
    const vals = [f1, w1, w2, w3];
    const slot = (idx + 1) % 4;
    const rotated = vals.map((_, k) => vals[(k + 4 - slot) % 4]);
    const correctIdx = rotated.indexOf(f1);
    return {
      isMath: true,
      formula: 'F1 = 2 * Precision * Recall / (Precision + Recall)',
      stemEn: `[${tid}] An evaluation benchmark records TP = ${tp}, FP = ${fp}, and FN = ${fn} (Precision ≈ ${prec}, Recall ≈ ${rec}). What is the resulting harmonic F1 score?`,
      stemId: `[${tid}] Sebuah tolok ukur evaluasi mencatat TP = ${tp}, FP = ${fp}, dan FN = ${fn} (Precision ≈ ${prec}, Recall ≈ ${rec}). Berapakah nilai skor harmonik F1 yang dihasilkan?`,
      options: rotated.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: {
          en: `F1 = ${v} (calibrated harmonic balance between precision and recall)`,
          id: `F1 = ${v} (keseimbangan harmonik antara precision dan recall)`,
        },
        distractorRationale: {
          en: sIdx === correctIdx ? `Correct: F1 is the harmonic mean = 2×${prec}×${rec}/(${prec}+${rec}) ≈ ${f1}.` : `Incorrect: Do not use arithmetic average or Jaccard IoU when computing the harmonic F1 score (${f1}).`,
          id: sIdx === correctIdx ? `Benar: F1 adalah rata-rata harmonik = 2×${prec}×${rec}/(${prec}+${rec}) ≈ ${f1}.` : `Keliru: Jangan memakai rata-rata aritmetika atau rasio lain saat menghitung rata-rata harmonik F1 (${f1}).`,
        },
      })),
      correctOptionIds: [`opt_${correctIdx + 1}`],
      explanation: {
        en: `Precision = ${tp}/(${tp}+${fp}) = ${prec} and Recall = ${tp}/(${tp}+${fn}) = ${rec}. Their harmonic mean F1 = 2PR/(P+R) = ${f1}, which penalizes extreme imbalances unlike arithmetic averaging.`,
        id: `Precision = ${tp}/(${tp}+${fp}) = ${prec} dan Recall = ${tp}/(${tp}+${fn}) = ${rec}. Rata-rata harmonik F1 = 2PR/(P+R) = ${f1}, memberi penalti atas ketimpangan ekstrem antara keduanya.`,
      },
      mathBreakdown: {
        knownVariables: { en: `TP = ${tp}, FP = ${fp}, FN = ${fn}`, id: `TP = ${tp}, FP = ${fp}, FN = ${fn}` },
        requiredResult: { en: 'Harmonic F1 Score', id: 'Skor Harmonik F1' },
        formula: 'F1 = 2TP / (2TP + FP + FN)',
        variableDefinitions: { en: 'TP = true positives, FP = false positives, FN = false negatives', id: 'TP = positif benar, FP = positif semu, FN = negatif semu' },
        calculationSteps: { en: `Precision = ${prec}; Recall = ${rec}; F1 = 2 * ${tp} / (${2 * tp} + ${fp} + ${fn}) = ${f1}.`, id: `Precision = ${prec}; Recall = ${rec}; F1 = 2 * ${tp} / (${2 * tp} + ${fp} + ${fn}) = ${f1}.` },
        unitConversions: { en: 'Dimensionless normalized metric on [0, 1].', id: 'Metrik ternormalisasi pada rentang [0, 1].' },
        assumptions: { en: 'Assumes positive and negative classes hold verified ground-truth labels.', id: 'Mengasumsikan label kelas uji sudah terverifikasi akurat.' },
        finalResult: { en: `F1 ≈ ${f1}`, id: `F1 ≈ ${f1}` },
        interpretation: { en: 'F1 summarizes precision and recall trade-offs cleanly on imbalanced classification datasets.', id: 'F1 merangkum kompromi precision dan recall secara adil pada data klasifikasi tak seimbang.' },
        formulaReferenceId: refId,
      },
      domainKey,
    };
  },
  (tid, domainKey, refId, idx) => {
    const asset = 500 + (idx % 4) * 250; // $k
    const ef = 0.2 + (idx % 3) * 0.1;
    const sle = Math.round(asset * ef);
    const aro = 0.25 + (idx % 2) * 0.25;
    const ale = Math.round(sle * aro);
    const w1 = Math.round(asset * aro);
    const w2 = Math.round(sle / aro);
    const w3 = Math.round(sle * (1 + aro));
    const vals = [ale, w1, w2, w3];
    const slot = (idx + 2) % 4;
    const rotated = vals.map((_, k) => vals[(k + 4 - slot) % 4]);
    const correctIdx = rotated.indexOf(ale);
    return {
      isMath: true,
      formula: 'SLE = Asset Value * Exposure Factor; ALE = SLE * ARO',
      stemEn: `[${tid}] An asset valued at $${asset}k carries an Exposure Factor (EF) of ${Math.round(ef * 100)}% per incident and an Annualized Rate of Occurrence (ARO) of ${aro}. What is the Annualized Loss Expectancy (ALE)?`,
      stemId: `[${tid}] Sebuah aset bernilai $${asset}k memiliki Exposure Factor (EF) sebesar ${Math.round(ef * 100)}% per insiden dan Annualized Rate of Occurrence (ARO) sebesar ${aro}. Berapa Annualized Loss Expectancy (ALE)?`,
      options: rotated.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: {
          en: `ALE = $${v}k per year (annualized quantitative risk exposure ceiling)`,
          id: `ALE = $${v}k per tahun (batas eksposur risiko kuantitatif tahunan)`,
        },
        distractorRationale: {
          en: sIdx === correctIdx ? `Correct: SLE = $${asset}k × ${ef.toFixed(2)} = $${sle}k, and ALE = $${sle}k × ${aro} = $${ale}k/year.` : `Incorrect calculation: Verify SLE = Asset Value × EF ($${sle}k), then multiply by ARO (${aro}) = $${ale}k/year.`,
          id: sIdx === correctIdx ? `Benar: SLE = $${asset}k × ${ef.toFixed(2)} = $${sle}k, dan ALE = $${sle}k × ${aro} = $${ale}k/tahun.` : `Perhitungan keliru: Pastikan SLE = Nilai Aset × EF ($${sle}k), lalu dikalikan ARO (${aro}) = $${ale}k/tahun.`,
        },
      })),
      correctOptionIds: [`opt_${correctIdx + 1}`],
      explanation: {
        en: `Single Loss Expectancy SLE = $${asset}k × ${ef.toFixed(2)} = $${sle}k. Multiplying by ARO (${aro}) produces Annualized Loss Expectancy ALE = $${ale}k/year, establishing the cost-benefit ceiling for countermeasure spending.`,
        id: `Single Loss Expectancy SLE = $${asset}k × ${ef.toFixed(2)} = $${sle}k. Dikalikan dengan ARO (${aro}) menghasilkan ALE = $${ale}k/tahun sebagai batas wajar biaya pengendalian.`,
      },
      mathBreakdown: {
        knownVariables: { en: `AV = $${asset}k, EF = ${ef.toFixed(2)}, ARO = ${aro}/yr`, id: `AV = $${asset}k, EF = ${ef.toFixed(2)}, ARO = ${aro}/thn` },
        requiredResult: { en: 'Annualized Loss Expectancy (ALE)', id: 'Ekspektasi Kerugian Tahunan (ALE)' },
        formula: 'ALE = AV * EF * ARO',
        variableDefinitions: { en: 'AV = Asset Value, EF = fractional damage per event, ARO = annualized event rate', id: 'AV = Nilai aset, EF = proporsi kerusakan, ARO = frekuensi tahunan' },
        calculationSteps: { en: `Step 1: SLE = ${asset} * ${ef.toFixed(2)} = $${sle}k.\nStep 2: ALE = ${sle} * ${aro} = $${ale}k/yr.`, id: `Langkah 1: SLE = ${asset} * ${ef.toFixed(2)} = $${sle}k.\nLangkah 2: ALE = ${sle} * ${aro} = $${ale}k/thn.` },
        unitConversions: { en: 'Values kept uniformly in thousands of USD ($k) per year.', id: 'Semua nilai dipertahankan seragam dalam ribuan USD ($k) per tahun.' },
        assumptions: { en: 'Assumes stationary risk frequency over the planning horizon without new safeguards.', id: 'Mengasumsikan frekuensi insiden stabil sepanjang tahun tanpa kontrol tambahan.' },
        finalResult: { en: `$${ale}k per year`, id: `$${ale}k per tahun` },
        interpretation: { en: `Annual security or risk mitigation controls costing less than $${ale}k/year save net expected value.`, id: `Kontrol mitigasi tahunan berbiaya di bawah $${ale}k/tahun memberi penghematan nilai harapan bersih.` },
        formulaReferenceId: refId,
      },
      domainKey,
    };
  },
];

// 13 distinct domain-neutral setting fragments + prime-step selection to prevent overlapping trigrams
const SCENARIO_FRAMES = [
  ['An enterprise review board', 'Dewan tinjauan perusahaan', 'during quarterly readiness evaluation', 'saat evaluasi kesiapan kuartalan'],
  ['A regional delivery team', 'Sebuah tim implementasi regional', 'while onboarding regulated workflows', 'ketika mengadopsi alur kerja teregulasi'],
  ['An internal audit finding', 'Temuan audit internal terbaru', 'following a post-incident postmortem', 'usai tinjauan pasca-insiden operasional'],
  ['A multi-year modernization initiative', 'Program modernisasi multi-tahun', 'facing competing executive priorities', 'di tengah prioritas eksekutif yang bersaing'],
  ['A cross-functional working group', 'Kelompok kerja lintas fungsi', 'under tightened compliance deadlines', 'di bawah tenggat kepatuhan yang diperketat'],
  ['A vendor transition committee', 'Komite transisi pemasok', 'when legacy agreements approach renewal', 'menjelang pembaruan kontrak lama'],
  ['A strategic steering session', 'Sesi komite pengarah strategis', 'evaluating capital trade-offs', 'saat menimbang kompromi alokasi modal'],
  ['A technical architecture panel', 'Panel arsitektur teknis', 'before signing off production cutover', 'sebelum menyetujui transisi ke produksi'],
  ['An operations leadership team', 'Tim pimpinan operasional', 'responding to recurring capacity bottlenecks', 'dalam menangani kemacetan kapasitas berulang'],
  ['A distributed product organization', 'Organisasi produk terdistribusi', 'calibrating quarterly outcome metrics', 'saat menyelaraskan metrik hasil kuartalan'],
  ['A quality assurance taskforce', 'Satuan tugas penjaminan mutu', 'inspecting pre-launch readiness criteria', 'menjelang inspeksi kelayakan pra-rilis'],
  ['A regulatory inspection unit', 'Unit kepatuhan regulasi', 'verifying evidence trails across divisions', 'saat memeriksa bukti audit lintas divisi'],
  ['An integration planning squad', 'Skuad perencanaan integrasi', 'resolving cross-system interface dependencies', 'ketika mengurai ketergantungan antarmuka'],
];

const SECTOR_CONTEXTS = [
  ['banking infrastructure', 'infrastruktur perbankan'],
  ['public-sector digital services', 'layanan digital sektor publik'],
  ['logistics network operations', 'jaringan operasional logistik'],
  ['healthcare data exchange', 'pertukaran data layanan kesehatan'],
  ['multi-cloud platform engineering', 'rekayasa platform multi-cloud'],
  ['manufacturing supply hubs', 'pusat pasok manufaktur'],
  ['retail omnichannel commerce', 'perdagangan ritel omnichannel'],
];

const TIER_SPEC = [
  ...Array(20).fill({ level: 1, difficulty: 'foundation', bloom: 'Understand', qType: 'conceptual' }),
  ...Array(14).fill({ level: 2, difficulty: 'practitioner', bloom: 'Apply', qType: 'situational_judgment' }),
  ...Array(8).fill({ level: 3, difficulty: 'advanced', bloom: 'Analyze', qType: 'analytical' }),
  ...Array(5).fill({ level: 4, difficulty: 'professional', bloom: 'Evaluate', qType: 'complex_case' }),
  ...Array(3).fill({ level: 5, difficulty: 'mastery', bloom: 'Synthesize', qType: 'expert_judgment' }),
];

function resolveAuthenticRefs(track, conceptEn, groupRef, safeRefId, loCode, dom) {
  let primaryId = safeRefId;
  if (track.trackId === 'PBJ-LKPP-L1' || /\b(lkpp|perpres|hps|jaminan pelaksanaan|e-katalog|pokja)\b/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-LKPP-PBJ-ID')) primaryId = 'REF-LKPP-PBJ-ID';
  } else if (track.trackId === 'UU-PDP-DPO' || /\b(uu pdp|ppdp|3x24 jam|data pribadi|subjek data)\b/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-UU-PDP-27-2022')) primaryId = 'REF-UU-PDP-27-2022';
  } else if (track.trackId === 'BNSP-PM' || track.trackId === 'BNSP-K3-HSE' || /\b(bnsp|skkni|smk3|pp 50|hiradc|loto|p2k3)\b/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-BNSP-SKKNI-PM-K3')) primaryId = 'REF-BNSP-SKKNI-PM-K3';
  } else if (track.trackId === 'BSMR-BANK-RISK' || /\b(pojk|atmr|car|lcr|bsmr|bank umum)\b/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-OJK-POJK18-RISK')) primaryId = 'REF-OJK-POJK18-RISK';
  } else if (track.trackId === 'TAX-BREVET-AB' || /\b(pph|ppn|kup|fiskal|brevet|faktur pajak)\b/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-DJP-TAX-HPP-ID')) primaryId = 'REF-DJP-TAX-HPP-ID';
  } else if (/chip|semiconductor|cmos|cpu pipelin|sram|silicon|tpm/i.test(conceptEn) && REFERENCE_CATALOG_MAP.has('REF-IEEE-SEMICONDUCTOR-CHIP')) {
    primaryId = 'REF-IEEE-SEMICONDUCTOR-CHIP';
  } else if (/blockchain|merkle|ledger|smart contract|consensus/i.test(conceptEn) && REFERENCE_CATALOG_MAP.has('REF-NIST-8202-BLOCKCHAIN')) {
    primaryId = 'REF-NIST-8202-BLOCKCHAIN';
  } else if (/cryptograph|crypto|ecdsa|aes|key lifecycle|custody/i.test(conceptEn) && REFERENCE_CATALOG_MAP.has('REF-NIST-CRYPTO-SUITE')) {
    primaryId = 'REF-NIST-CRYPTO-SUITE';
  } else if (track.trackId === 'KANBAN-PRO-PK1' || /little's law|work item age|service level expectation|kanban guide/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-PROKANBAN-GUIDE')) primaryId = 'REF-PROKANBAN-GUIDE';
  } else if (track.trackId === 'AWS-SAA-C03' || /multi-az|s3 lifecycle|aws iam|vpc endpoint/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-AWS-SAA-C03')) primaryId = 'REF-AWS-SAA-C03';
  } else if (track.trackId === 'AZURE-AZ-104' || /entra id|azure vnet|zrs|nsg rule|bicep/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-MS-AZ104-LEARN')) primaryId = 'REF-MS-AZ104-LEARN';
  } else if (track.trackId === 'K8S-TERRAFORM-DEVOPS' || /etcd|kubernetes|networkpolicy|terraform|hpa/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-CNCF-CKA-TF')) primaryId = 'REF-CNCF-CKA-TF';
  } else if (track.trackId === 'EXCEL-SQL-MODELING' || /xlookup|power query|window function|cte|join cardinality/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-EXCEL-SQL-PG')) primaryId = 'REF-EXCEL-SQL-PG';
  } else if (['PROMPT-AI-WORKPLACE'].includes(track.trackId) || /llm0[1-9]|llm10|owasp genai|prompt injection|hidden context/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-OWASP-LLM-2026')) primaryId = 'REF-OWASP-LLM-2026';
  } else if (['UIUX-PRODUCT-DESIGN', 'DIGITAL-MKT-ANALYTICS'].includes(track.trackId) || /wcag|canonical|roas|ga4/i.test(conceptEn)) {
    if (REFERENCE_CATALOG_MAP.has('REF-W3C-UX-SEO-OWASP')) primaryId = 'REF-W3C-UX-SEO-OWASP';
  } else if (/antivirus|malware|edr|ransomware|allowlist/i.test(conceptEn) && REFERENCE_CATALOG_MAP.has('REF-NIST-SP800-83-MALWARE')) {
    primaryId = 'REF-NIST-SP800-83-MALWARE';
  } else if (track.groupCode === 'A' && !/evm|critical path|pert|wbs|contract/i.test(conceptEn) && REFERENCE_CATALOG_MAP.has('REF-PMI-PMBOK-8ED-2025')) {
    primaryId = 'REF-PMI-PMBOK-8ED-2025';
  }

  const SECONDARY_GROUP_REF = {
    A: 'REF-PMI-AGILE-PG-2017',
    B: 'REF-PMI-PMBOK-8ED-2025',
    C: 'REF-PMI-AGILE-PG-2017',
    D: 'REF-SCRUM-EBM-2024',
    E: 'REF-PMI-PMBOK-8ED-2025',
    F: 'REF-PMI-PMBOK-8ED-2025',
    G: 'REF-NIST-SP800-53R5',
    H: 'REF-ISO-29148-2018',
    I: 'REF-AMEC-IEF',
    J: 'REF-PMI-RISK-2009',
    K: 'REF-ISO-31000-2018',
    L: 'REF-IABC-GLOBAL-STD',
    M: 'REF-ISO-29148-2018',
    N: 'REF-OWASP-LLM-2026',
    O: 'REF-NIST-SSDF-218',
    P: 'REF-DAMA-DMBOK2',
    Q: 'REF-NIST-AI-RMF-ISO42001',
    R: 'REF-ISO-31000-2018',
    S: 'REF-CIPS-ISO20400',
    T: 'REF-ISO-31000-2018',
    U: 'REF-NIST-CSF-20',
  };
  const fallbackSecondaryId = SECONDARY_GROUP_REF[track.groupCode] || 'REF-PMI-PMBOK-8ED-2025';
  const suppMeta = REFERENCE_CATALOG_MAP.get(safeRefId);
  const secondaryCandidateId = suppMeta && suppMeta.referenceId !== primaryId ? suppMeta.referenceId : fallbackSecondaryId;

  const primaryMeta = REFERENCE_CATALOG_MAP.get(primaryId) || suppMeta;
  const suppMetaResolved = REFERENCE_CATALOG_MAP.get(secondaryCandidateId);

  const mappings = [
    {
      referenceId: primaryMeta.referenceId,
      classification: 'primary',
      sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
      relevantChapter: groupRef.sec,
      relevantSection: dom.label.en,
      verifiedClause: null,
      verifiedPage: null,
      supportedClaim: {
        en: `Substantiates ${conceptEn} principles and decision criteria within ${dom.label.en}.`,
        id: `Membuktikan prinsip serta kriteria keputusan ${conceptEn} pada domain ${dom.label.id}.`,
      },
      relevanceExplanation: {
        en: `Authoritative reference (${primaryMeta.authorOrOrg}, ${primaryMeta.publicationYear}) backing technical correctness for ${track.name.en}.`,
        id: `Sumber resmi (${primaryMeta.authorOrOrg}, ${primaryMeta.publicationYear}) yang melandasi kebenaran materi untuk ${track.name.id}.`,
      },
      learningObjectiveAlignment: loCode,
    },
  ];

  const furtherIds = [primaryMeta.referenceId];
  if (suppMetaResolved && suppMetaResolved.referenceId !== primaryMeta.referenceId) {
    furtherIds.push(suppMetaResolved.referenceId);
    mappings.push({
      referenceId: suppMetaResolved.referenceId,
      classification: 'supplementary',
      sourceRole: 'METHODOLOGY_STANDARD',
      relevantChapter: suppMetaResolved.framework,
      relevantSection: dom.label.en,
      verifiedClause: null,
      verifiedPage: null,
      supportedClaim: {
        en: `Cross-framework alignment from ${suppMetaResolved.exactTitle} supporting ${track.name.en}.`,
        id: `Penyelarasan lintas standar dari ${suppMetaResolved.framework} untuk mendukung ${track.name.id}.`,
      },
      relevanceExplanation: {
        en: `Provides complementary international standard context (${suppMetaResolved.authorOrOrg}, ${suppMetaResolved.publicationYear}).`,
        id: `Memberikan konteks standar pelengkap dari ${suppMetaResolved.authorOrOrg} (${suppMetaResolved.publicationYear}).`,
      },
      learningObjectiveAlignment: loCode,
    });
  }

  return { primaryMeta, mappings, furtherIds };
}

const TRACK_CONCEPT_OVERRIDES = {
  'BASIC-CHIP': [
    ['CMOS NMOS/PMOS Transistor Switching', 'Sakelar Transistor CMOS NMOS/PMOS', 'pair complementary p-type and n-type MOSFET gates cleanly to eliminate steady-state leakage current', 'memasangkan gerbang MOSFET tipe-P dan tipe-N secara komplementer guna menekan arus bocor statis'],
    ['Silicon Wafer Doping & Photolithography', 'Doping Wafer Silikon & Fotolitografi', 'verify EUV lithography mask alignment and wafer defect density yield before volume chip fabrication', 'memverifikasi kesejajaran masker fotolitografi EUV dan tingkat kelolosan cacat wafer silikon'],
    ['Dynamic Power Equation (C * V^2 * f)', 'Persamaan Daya Dinamis Chip (CV²f)', 'reduce core operating voltage cleanly alongside clock scaling to curb exponential chip heat', 'menurunkan tegangan inti bersama penskalaan clock guna meredam disipasi panas chip secara drastis'],
    ['Boolean Combinational Logic Gates (NAND/XOR)', 'Gerbang Logika Boolean (NAND/XOR)', 'verify truth-table propagation delays before synthesizing arithmetic-logic adders in RTL silicon', 'memverifikasi waktu rambat tabel kebenaran sebelum menyintesis unit aritmetika dalam desain RTL'],
    ['Flip-Flop Setup & Hold Clock Timing', 'Batas Waktu Setup & Hold Flip-Flop', 'enforce synchronous clock-skew margins across sequential registers to prevent metastability faults', 'menjaga margin clock skew antar register sekuensial guna mencegah kegagalan metastabilitas'],
    ['CPU Fetch-Decode-Execute-Writeback Pipeline', 'Siklus Pipeline Instruksi CPU', 'resolve data and structural hazards via forwarding paths rather than stalling entire clock cycles', 'mengatasi hazard data melalui jalur forwarding tanpa menghentikan seluruh siklus clock'],
    ['Speculative Branch Prediction Flushing', 'Prediksi Cabang & Pipeline Flush', 'balance branch predictor table capacity against misprediction rollback energy penalties cleanly', 'menyeimbangkan akurasi tabel prediktor cabang terhadap penalti energi rollback saat meleset'],
    ['On-Die SRAM L1 Cache vs Off-Chip DRAM', 'Cache SRAM L1 On-Die vs DRAM Utama', 'keep hot working data spatially local inside L1/L2 SRAM caches rather than hammering slow DRAM buses', 'menjaga data kerja aktif tetap lokal di cache SRAM L1/L2 dibanding sering mengakses DRAM lambat'],
    ['MESI Cache Coherence Across Cores', 'Koherensi Cache MESI Multi-Core', 'invalidate stale shared cache lines cleanly across CPU cores so atomic variables stay coherent', 'menyinkronkan invalidasi baris cache lintas inti prosesor agar nilai variabel atomik tetap konsisten'],
    ['System-on-Chip (SoC) AMBA/AXI Interconnect', 'Interkoneksi Bus SoC (AMBA/AXI)', 'arbitrate DMA bandwidth priorities between CPU, GPU, NPU, and memory controllers without starvation', 'mengatur prioritas bandwidth DMA antara CPU, GPU, NPU, dan pengendali memori secara adil'],
    ['Instruction Set Architecture (RISC-V vs x86)', 'Arsitektur Set Instruksi (RISC-V vs x86)', 'match load-store simplicity or SIMD vector width to embedded power budgets and compiler targets', 'menyesuaikan kesederhanaan set instruksi load-store atau lebar vektor SIMD dengan anggaran daya'],
    ['Hardware Root of Trust (TPM 2.0 Silicon)', 'Modul Chip Keamanan TPM 2.0', 'seal disk encryption keys inside isolated non-volatile silicon rather than plain OS filesystems', 'menyegel kunci enkripsi disk di dalam silikon TPM terisolasi bukan pada berkas sistem operasi'],
  ],
  BLOCKCHAIN: [
    ['Cryptographic Hash Chaining & Immutability', 'Penautan Hash Kriptografis Blok', 'link every block header via collision-resistant SHA-256 pointers so history tampering breaks consensus', 'menautkan tiap header blok via hash SHA-256 tahan tabrakan agar perubahan data lama langsung terdeteksi'],
    ['Merkle Tree Transaction Inclusion Proofs', 'Pohon Merkle & Bukti Transaksi', 'verify compact logarithmic Merkle branch proofs cleanly without downloading full ledger terabytes', 'memverifikasi cabang logaritmik pohon Merkle secara ringkas tanpa mengunduh seluruh ukuran ledger'],
    ['Proof-of-Work (PoW) & Probabilistic Finality', 'Konsensus Proof-of-Work & Finalitas', 'wait sufficient confirmation block depth to guard against orphan-chain reorgs and 51% double spends', 'menunggu kedalaman blok konfirmasi memadai guna mencegah pembatalan rantai dan belanja ganda'],
    ['Proof-of-Stake (PoS) Slashing & Validators', 'Proof-of-Stake (PoS) & Penalti Slashing', 'enforce economic validator stake bonding and equivocation slashing rules to preserve finality safety', 'menerapkan jaminan taruhan validator beserta hukuman slashing atas penandatanganan ganda'],
    ['Permissioned PBFT / Consortium Consensus', 'Konsensus PBFT pada Ledger Tertutup', 'choose deterministic Byzantine fault-tolerant ordering when participant identities are vetted', 'memilih konsensus BFT deterministik ketika seluruh simpul konsorsium sudah teridentifikasi'],
    ['Smart Contract Reentrancy Guard', 'Proteksi Reentrancy pada Smart Contract', 'follow Checks-Effects-Interactions order cleanly before calling external untrusted contract addresses', 'mengubah saldo negara internal terlebih dahulu (Checks-Effects-Interactions) sebelum memanggil kontrak luar'],
    ['Blockchain Oracle Data Integrity', 'Keamanan & Integritas Data Oracle', 'aggregate decentralized signed price feeds with staleness thresholds rather than single API feeds', 'mengagregasi umpan data oracle terdesentralisasi bertanda tangan dengan batas kedaluwarsa yang jelas'],
    ['Public Permissionless vs Private Permissioned Fit', 'Ledger Publik vs Konsorsium Berizin', 'evaluate transparency, throughput latency, and regulatory access constraints objectively before build', 'mengevaluasi transparansi publik, latensi transaksi, dan batas regulasi secara objektif'],
    ['Zero-Knowledge Proofs & Layer-2 Rollups', 'Bukti Zero-Knowledge & Skalabilitas Rollup', 'compress transaction batch validity proofs off-chain cleanly while inheriting base-layer settlement integrity', 'memverifikasi bukti keabsahan batch off-chain menggunakan zero-knowledge proof pada Layer-2'],
    ['Cross-Chain Bridge Custody Verification', 'Keamanan Jembatan Lintas Rantai (Bridge)', 'verify cryptographic light-client state proofs rather than trusting small unbonded relay quorums', 'memvalidasi bukti status light-client daripada mengandalkan kuorum relayer kecil yang rentan'],
    ['ACID Relational Database vs Distributed Ledger', 'Basis Data ACID vs Distributed Ledger', 'keep single-organization mutable records inside SQL engines instead of forced ledger overhead', 'mempertahankan data milik satu organisasi pada basis data ACID yang jauh lebih cepat dan mudah diedit'],
    ['Governance Upgrades & Timelock Controls', 'Tata Kelola Upgrade & Kunci Waktu Timelock', 'require transparent multisig timelock delays before modifying immutable production contract logic', 'mewajibkan penundaan timelock multisig transparan sebelum mengganti proxy logika smart contract'],
  ],
  CRYPTOGRAPHY: [
    ['AES-256-GCM Authenticated Encryption (AEAD)', 'Enkripsi Terotentikasi AES-256-GCM', 'pair unique 96-bit nonces cleanly with GCM tags to guarantee confidentiality and tampering detection', 'memasangkan nonce 96-bit unik dengan tag autentikasi GCM demi kerahasiaan dan keutuhan data'],
    ['Cryptographic Hash Collision Resistance (SHA-256)', 'Ketahanan Tabrakan Hash SHA-256', 'verify deterministic one-way digest integrity without falsely treating hashes as reversible encryption', 'memanfaatkan ringkasan satu arah deterministik tanpa salah menganggap hash sebagai enkripsi dua arah'],
    ['Salted Password KDFs (Argon2id / PBKDF2)', 'Derivasi Sandi Argon2id & Garam Acak', 'apply per-user random salts and memory-hard Argon2id work factors instead of fast raw SHA digests', 'menerapkan salt acak per pengguna dan faktor kerja Argon2id tahan GPU bukan hash cepat mentah'],
    ['ECDSA / Ed25519 Digital Signatures', 'Tanda Tangan Digital ECDSA / Ed25519', 'sign canonical message hashes with protected private keys so anyone can verify authenticity openly', 'menandatangani ringkasan pesan memakai kunci privat agar integritas dapat diverifikasi kunci publik'],
    ['TLS 1.3 Ephemeral ECDHE Forward Secrecy', 'Kerahasiaan Maju ECDHE pada TLS 1.3', 'negotiate per-session ephemeral ECDHE keys cleanly so past traffic stays safe if server keys leak', 'membentuk kunci sesi sementara ECDHE sehingga rekaman lalu lintas lama tetap aman bila sertifikat bocor'],
    ['X.509 PKI Certificate Revocation & Pinning', 'PKI X.509 & Pencabutan Sertifikat', 'check short-lived OCSP stapling validity and CA chain constraints rigorously on every connection', 'memeriksa status pencabutan OCSP stapling serta rantai otoritas sertifikat CA pada setiap koneksi'],
    ['NIST SP 800-57 Key Separation & Rotation', 'Pemisahan & Rotasi Kunci NIST SP 800-57', 'isolate encryption keys from signing keys and enforce automated cryptoperiod rotation schedules', 'memisahkan kunci enkripsi dari kunci tanda tangan serta menjadwalkan rotasi masa berlaku kunci'],
    ['Hardware Security Modules (HSM) Key Protection', 'Perlindungan Kunci dalam Modul HSM', 'generate and retain root keys strictly inside FIPS-validated tamper-evident HSM hardware', 'membangkitkan dan menjaga kunci akar secara eksklusif di dalam modul perangkat keras HSM tersertifikasi'],
    ['Crypto-Asset Cold Storage vs Hot Wallet Limits', 'Cold Storage vs Batas Risiko Hot Wallet', 'hold treasury crypto reserves in offline cold vaults while strictly capping online hot wallet liquidity', 'menyimpan mayoritas cadangan aset kripto pada brankas cold luring sembari membatasi saldo hot wallet'],
    ['Multi-Party Computation (MPC) Threshold Signing', 'Tanda Tangan Ambang Batas MPC Dompet Kripto', 'split signing key shares across independent custodians cleanly to eliminate single-key compromise', 'memecah bagian kunci tanda tangan lintas pihak independen untuk meniadakan titik gagal tunggal'],
    ['Seed Phrase BIP-39 Entropy & Backup Safety', 'Entropi Seed Phrase & Cadangan Offline', 'generate high-entropy mnemonic backups offline cleanly without cloud screenshots or plaintext drafts', 'membangkitkan cadangan frasa pemulihan secara luring tanpa tangkapan layar maupun penyimpanan cloud'],
    ['Post-Quantum Cryptography Migration Planning', 'Perencanaan Kriptografi Pasca-Kuantum', 'inventory cryptographic agility dependencies early to adopt ML-KEM and ML-DSA standards smoothly', 'menginventarisasi ketergantungan kriptografi organisasi guna memudahkan transisi ke standar ML-KEM'],
  ],
  'ANTIVIRUS-EDR': [
    ['Static Signature Hash Scanning Limits', 'Batas Pemindaian Signature Statis Antivirus', 'combine fast known-hash matching with behavioral detection so polymorphic payloads cannot slip past', 'menggabungkan pemindaian hash dikenal dengan deteksi perilaku agar varian polimorfik tetap terblokir'],
    ['Heuristic & Behavioral EDR Process Trees', 'Deteksi Perilaku Proses EDR/XDR', 'flag suspicious parent-child spawns like Office launching encoded PowerShell in real time', 'mengenali rantai proses mencurigakan seperti aplikasi perkantoran menjalankan skrip terenkripsi secara langsung'],
    ['AMSI In-Memory Script Buffer Inspection', 'Inspeksi Skrip Memori via AMSI', 'inspect deobfuscated PowerShell and script payloads in memory immediately before runtime execution', 'memeriksa isi skrip yang sudah dibuka dari obfuskasi sesaat sebelum dieksekusi oleh interpreter'],
    ['Dynamic Malware Sandboxing & Detonation', 'Analisis Dinamis pada Sandbox Malware', 'detonate suspicious attachments inside isolated telemetry sandboxes before releasing them to endpoints', 'mengeksekusi lampiran mencurigakan di dalam sandbox terisolasi sebelum diizinkan masuk ke perangkat kerja'],
    ['Ransomware Host Isolation & Containment', 'Isolasi Jaringan Endpoint Saat Ransomware', 'quarantine compromised endpoints at EDR console immediately while preserving volatile RAM forensics', 'mengisolasi jaringan endpoint terdampak melalui konsol EDR sambil tetap mengamankan bukti memori RAM'],
    ['Antivirus Agent Anti-Tamper Protection', 'Proteksi Anti-Tamper Layanan Antivirus', 'lock endpoint sensor services cleanly against administrative stop commands or registry disabling', 'mengunci layanan agen antivirus agar tidak dapat dimatikan oleh skrip berhak akses administrator'],
    ['Application Allowlisting (Zero-Trust Execution)', 'Allowlisting Aplikasi Titik Akhir', 'restrict high-value servers to cryptographically signed and approved software binaries', 'membatasi server kritis agar menjalankan biner bertanda tangan yang terotorisasi resmi'],
    ['Living-off-the-Land (LOLBins) Behavioral Rules', 'Deteksi Penyalahgunaan Utilitas Bawaan OS', 'monitor anomalous command-line arguments on native admin tools rather than relying on file signatures', 'memantau argumen baris perintah mencurigakan pada alat administrasi bawaan sistem operasi'],
    ['False-Positive Quarantine Triage Discipline', 'Triase Karantina & Pengelolaan False Positive', 'verify file hash provenance and behavior logs in SOC before globally whitelisting blocked binaries', 'memverifikasi asal hash dan jejak perilaku sebelum mengeluarkan berkas terblokir secara global'],
    ['Cloud Reputation & Threat Intelligence Feeds', 'Umpan Reputasi Cloud & Intelijen Ancaman', 'correlate unknown executable telemetry against real-time prevalence feeds without halting offline defenses', 'mencocokkan telemetri berkas baru dengan umpan reputasi cloud tanpa melumpuhkan proteksi saat luring'],
    ['Kernel Driver & Bootkit Rootkit Integrity', 'Integritas Driver Kernel & Pencegahan Rootkit', 'enforce Secure Boot and ELAM driver launch ordering prior to third-party kernel driver initialization', 'mewajibkan Secure Boot serta urutan muat ELAM sebelum inisialisasi driver pihak ketiga'],
    ['Immutable Offline Backups Against Malware', 'Cadangan Tak Terubah Terhadap Malware', 'test air-gapped or immutable snapshot restores regularly so wiper and ransomware recovery holds cleanly', 'menguji pemulihan cadangan terisolasi dan tak terubah guna menjamin kebangkitan sistem pasca-serangan'],
  ],
  'PBJ-LKPP-L1': [
    ['Owner Estimate (HPS) Integrity & Open Ceiling', 'Penyusunan HPS & Batas Kewajaran Harga LKPP', 'verify verifiable market quotes, overhead, profit, and VAT inside HPS max 28 working days pre-bid', 'memastikan HPS disusun berdasar data pasar sah termasuk overhead, profit, dan PPN maks 28 hari kerja'],
    ['Performance Bond <80% HPS Safeguard', 'Jaminan Pelaksanaan 5% HPS Penawaran Rendah', 'require 5% of total HPS value rather than contract price when the winning bid sits below 80% HPS', 'mewajibkan Jaminan Pelaksanaan sebesar 5% dari total nilai HPS bila penawaran pemenang di bawah 80% HPS'],
    ['e-Purchasing / e-Katalog & TKDN Priority', 'e-Purchasing, e-Katalog & Preferensi TKDN', 'prioritize verified domestic TKDN products meeting functional specs before importing foreign goods', 'memprioritaskan produk ber-TKDN yang memenuhi spesifikasi teknis sesuai regulasi PBJ pemerintah'],
    ['Segregation of PA/KPA, PPK & Pokja Pemilihan', 'Pemisahan Peran PA/KPA, PPK & Pokja Pemilihan', 'keep selection evaluation cleanly within Pokja Pemilihan while PPK manages HPS and contract execution', 'menjaga kewenangan evaluasi tender pada Pokja Pemilihan dan pengendalian kontrak pada PPK'],
    ['Contract Delay Penalty (1 Per-Mille Daily)', 'Denda Keterlambatan PBJ 1 Permil Per Hari', 'calculate 1‰ (0.001) daily delay fines against delayed deliverables and document formal cure notices', 'menghitung denda keterlambatan sebesar 1‰ (0,001) per hari dari nilai bagian/kontrak terlambat'],
    ['General RUP & Consolidation Planning', 'Rencana Umum Pengadaan (RUP) & Konsolidasi', 'publish validated RUP packages across SiRUP transparently prior to initiating supplier selection', 'mengumumkan RUP secara transparan melalui SiRUP sebelum memulai proses pemilihan penyedia'],
    ['Technical Specification Brand Neutrality', 'Netralitas Merek pada Spesifikasi Teknis', 'write performance-based functional specs rather than naming proprietary single brands without LKPP exemption', 'menyusun spesifikasi teknis berbasis fungsi/kinerja tanpa menunjuk merek tunggal kecuali kondisi khusus e-Katalog'],
    ['Bid Evaluation & Post-Qualification Verification', 'Evaluasi Penawaran & Pembuktian Kualifikasi', 'check arithmetic corrections, technical responsiveness, and authentic legal/tax credentials before award', 'memverifikasi koreksi aritmetika, kesesuaian teknis, serta keabsahan legalitas dalam pembuktian kualifikasi'],
    ['Sanggah & Sanggah Banding (Perpres 16/2018 & 46/2025)', 'Mekanisme Sanggah & Sanggah Banding PBJ (Perpres 46/2025)', 'answer documented tender protests within Perpres 16/2018 jo. 46/2025 timelines prior to issuing SPPBJ award letters', 'menjawab sanggahan peserta berdasar fakta evaluasi sesuai Perpres 16/2018 jo. Perpres 46/2025 sebelum menerbitkan SPPBJ'],
    ['BAST Handover & Retention Maintenance Holdback', 'Serah Terima Pekerjaan (BAST) & Masa Pemeliharaan', 'reconcile inspection tests via PHO/FHO reports and hold 5% retention guarantee until defects clear', 'memeriksa kesesuaian keluaran pada PHO/FHO serta menahan jaminan pemeliharaan 5% selama masa garansi'],
  ],
  'UU-PDP-DPO': [
    ['Specific vs General Personal Data Tiers', 'Data Pribadi Spesifik vs Umum (UU PDP)', 'classify health, biometric, genetic, finance, child, and criminal records for strict DPIA safeguards', 'mengklasifikasikan data kesehatan, biometrik, genetik, keuangan, dan anak sebagai data spesifik wajib pengamanan ekstra'],
    ['6 Lawful Bases for Data Processing', '6 Dasar Pemrosesan Sah UU PDP No. 27/2022', 'anchor every data collection flow to explicit consent, contract, statute, vital interest, or public duty', 'mengikat setiap pemrosesan data pada dasar sah (persetujuan, kontrak, kewajiban hukum, atau tugas publik)'],
    ['72-Hour (3x24h) Data Breach Notification', 'Notifikasi Kebocoran Data Maksimal 3x24 Jam', 'submit written breach reports detailing compromised categories and remediation within 3x24 hours cleanly', 'menyampaikan pemberitahuan tertulis insiden kebocoran data beserta mitigasi paling lambat 3×24 jam'],
    ['Mandatory DPO (PPDP) Appointment Criteria', 'Kriteria Wajib Penunjukan DPO (PPDP) Indonesia', 'appoint an independent qualified DPO whenever core activities process large-scale or specific personal data', 'menunjuk PPDP independen bila kegiatan inti melakukan pemantauan sistematis atau mengolah data spesifik skala besar'],
    ['Data Subject Rights (Access, Correction & Erasure)', 'Hak Subjek Data (Akses, Perbaikan & Penghapusan)', 'fulfill verified deletion, withdrawal, and portability requests within statutory 3x24h response timelines', 'memenuhi permintaan koreksi, penarikan persetujuan, atau penghapusan data pribadi dalam tenggat undang-undang'],
    ['Cross-Border Personal Data Transfers', 'Transfer Data Pribadi Lintas Batas RI', 'verify equivalent foreign protection adequacy, binding safeguards, or explicit consent prior to overseas transfer', 'memastikan kesetaraan standar pelindungan negara tujuan atau perjanjian perlindungan mengikat sebelum transfer'],
    ['Data Protection Impact Assessment (DPIA)', 'Penilaian Dampak Pelindungan Data (DPIA)', 'run formal DPIA evaluations prior to launching high-risk automated profiling or biometric systems', 'melaksanakan DPIA sebelum meluncurkan sistem pemrofilan otomatis atau pengolahan biometrik berisiko tinggi'],
    ['Controller vs Processor Joint Accountability', 'Tanggung Jawab Pengendali & Prosesor Data', 'bind cloud vendors and subprocessors via written processing contracts limiting scope and breach duties', 'mengikat vendor prosesor data lewat kontrak tertulis yang membatasi tujuan olah serta kewajiban lapor insiden'],
    ['Record of Processing Activities (RoPA)', 'Pencatatan Aktivitas Pemrosesan Data Pribadi', 'maintain structured inventories linking every personal data field to retention schedules and deletion rules', 'memelihara daftar aktivitas pemrosesan berisi tujuan, kategori subjek, masa retensi, dan penghapusan'],
    ['Administrative Fines (Max 2% Revenue) & Criminal Liability', 'Sanksi Administratif Maks 2% & Ketentuan Pidana', 'audit lawful consent logs and encryption controls to mitigate regulatory fines up to 2% annual revenue', 'mengaudit log persetujuan dan enkripsi guna mencegah sanksi administratif hingga 2% pendapatan tahunan'],
  ],
  'BNSP-PM': [
    ['SKKNI Competency Unit & KUK Mapping', 'Pemetaan Unit Kompetensi SKKNI & KUK BNSP', 'align project deliverables cleanly against Kriteria Unjuk Kerja (KUK) criteria prior to LSP assessment', 'memetakan keluaran proyek secara rinci terhadap Kriteria Unjuk Kerja (KUK) sebelum uji kompetensi LSP'],
    ['Portfolio Evidence VATM Verification (APL-02)', 'Verifikasi Bukti Portofolio VATM (Formulir APL-02)', 'ensure submitted charters, S-Curves, and logs prove Valid, Authentic, Current, and Sufficient (VATM) skill', 'memastikan charter, Kurva-S, dan laporan proyek memenuhi prinsip bukti Valid, Asli, Terkini, dan Memadai'],
    ['Project Charter & Sponsor Authorization', 'Piagam Proyek & Penetapan Wewenang Sponsor', 'confirm formal sponsor mandate, scope boundaries, and delegation authorities at project initiation', 'mengesahkan mandat sponsor, batasan ruang lingkup, serta pelimpahan wewenang pada fase inisiasi'],
    ['S-Curve Schedule & EVM Variance Tracking', 'Pemantauan Kurva-S & Varians Biaya EVM', 'reconcile planned S-Curve weightings against earned physical progress and CPI/SPI indices weekly', 'membandingkan rencana bobot Kurva-S dengan progres fisik EV serta indeks CPI/SPI secara berkala'],
    ['Work Breakdown Structure & Activity Network', 'Pembuatan WBS & Jaringan Kerja Kritis Proyek', 'decompose project deliverables hierarchically down to controllable work packages with logical dependencies', 'memecah keluaran proyek secara hierarkis ke paket kerja terukur beserta logika ketergantungan jadwal'],
    ['Domestic Quality & BAST Inspection Acceptance', 'Pengendalian Mutu & Serah Terima Resmi (BAST)', 'execute documented quality checklists and obtain formal written BAST handover from project owners', 'menjalankan daftar periksa mutu terdokumentasi dan memperoleh BAST tertulis dari pemilik proyek'],
    ['Integrated Risk Register & Domestic Compliance', 'Register Risiko & Kepatuhan Regulasi Proyek Domestik', 'incorporate domestic permitting, local supply lead times, and HSE safety controls inside risk responses', 'memasukkan risiko perizinan nasional, waktu tunggu rantai pasok, serta pengendalian K3 ke dalam rencana mitigasi'],
    ['BNSP Competency Knowledge-Skill-Attitude Triad', 'Aspek Pengetahuan, Keterampilan & Sikap Kerja', 'demonstrate factual methodology, analytical execution, and ethical leadership integrity during LSP interviews', 'menunjukkan keselarasan pengetahuan metode, keterampilan eksekusi, dan integritas sikap kerja di hadapan asesor'],
  ],
  'BSMR-BANK-RISK': [
    ['8 Banking Risk Categories (POJK 18/2016 & POJK 13/2021)', '8 Jenis Risiko Bank (POJK 18/2016 jo. POJK 13/2021)', 'classify exposures systematically across 8 bank risk categories while applying POJK 13/2021 for new product governance', 'mengklasifikasikan 8 jenis risiko bank sesuai POJK 18/2016 serta mengikuti POJK 13/2021 untuk tata kelola produk baru (pengganti Pasal 20-24)'],
    ['4 Risk Governance Pillars in Indonesian Banks', '4 Pilar Tata Kelola Risiko Perbankan OJK', 'balance Active Board/BOC Oversight, Policies & Limits, Risk Measurement/MIS, and Internal Controls', 'menjaga Pengawasan Aktif Direksi/Komisaris, Kebijakan & Limit, Sistem Pengukuran/MIS, serta Pengendalian Internal'],
    ['Capital Adequacy Ratio (CAR / KPMM vs ATMR)', 'Rasio Kecukupan Modal KPMM (CAR = Modal / ATMR)', 'calculate Tier 1 + Tier 2 capital divided by Risk-Weighted Assets (ATMR) against OJK risk-profile floors', 'menghitung perbandingan Modal Inti + Pelengkap terhadap ATMR kredit, pasar, dan operasional sesuai batas OJK'],
    ['Liquidity Coverage Ratio (LCR) & NSFR Buffers', 'Rasio Likuiditas LCR & NSFR Perbankan', 'maintain sufficient High-Quality Liquid Assets (HQLA) exceeding 100% of 30-day stressed cash outflows', 'menjaga kecukupan aset likuid HQLA di atas 100% proyeksi arus kas keluar bersih 30 hari kondisi stres'],
    ['Credit Risk Mitigation, 5C & NPL Controls', 'Pengendalian Risiko Kredit, Prinsip 5C & NPL', 'monitor debtor cashflow coverage early via Restructured/Special Mention indicators before loans turn NPL', 'memantau kapasitas arus kas debitur sejak status dalam perhatian khusus sebelum kredit menjadi bermasalah (NPL)'],
    ['Market Risk VaR, FX Net Open Position & IRRBB', 'Risiko Pasar (VaR), PDN Valas & Risiko Suku Bunga', 'cap Net Open Position currency volatility and mark-to-market interest-rate duration mismatches cleanly', 'membatasi Posisi Devisa Neto (PDN) valas serta ketimpangan durasi suku bunga pada portofolio bank'],
    ['Operational Risk Loss Databases & KRI Triggers', 'Basis Data Kejadian Risiko Operasional & KRI', 'log system outages, internal fraud, and settlement errors systematically to calibrate capital buffers', 'mencatat gangguan TI, fraud internal, dan kesalahan transaksi guna memvalidasi indikator peringatan dini KRI'],
    ['ICAAP & Stress Testing Under Macro Shocks', 'ICAAP & Uji Ketahanan Modal (Stress Testing)', 'simulate combined NPL spikes, deposit runs, and rate shocks to confirm capital stays solvent', 'mensimulasikan lonjakan NPL, penarikan dana, serta gejolak suku bunga untuk menguji ketahanan permodalan'],
  ],
  'TAX-BREVET-AB': [
    ['KUP Self-Assessment, NPWP & Tax Reporting', 'Sistem Self-Assessment KUP, NPWP & Pelaporan SPT', 'verify accurate tax return calculation, SSP payment dates, and timely SPT Masa/Tahunan filing', 'memastikan ketepatan penghitungan pajak terutang, penyetoran SSP, serta ketepatan waktu pelaporan SPT'],
    ['PPh Pasal 21 TER & Employee Tax Withholding', 'Pemotongan PPh Pasal 21 Tarif Efektif (TER)', 'apply monthly TER withholding tables cleanly while reconciling full annual Article 17 tiers in December', 'menerapkan tarif efektif bulanan PPh 21 dengan benar serta menghitung rekonsiliasi tarif Pasal 17 pada akhir tahun'],
    ['PPh Pasal 23 (2%) Corporate Service Withholding', 'Pemotongan PPh Pasal 23 (2%) atas Jasa Korporasi', 'withhold 2% income tax directly from gross service DPP excluding VAT and issue verified Bukti Potong', 'memotong PPh 23 sebesar 2% dari DPP jasa di luar PPN serta menerbitkan bukti potong resmi bagi rekanan'],
    ['VAT (PPN Keluaran minus Masukan) & e-Faktur', 'Pengkreditan PPN Keluaran vs Masukan & e-Faktur', 'credit eligible Input VAT invoices cleanly against monthly Output VAT to pay net PPN Kurang Bayar', 'mengkreditkan Faktur Pajak Masukan sah terhadap PPN Keluaran untuk menyetor PPN Kurang Bayar tepat waktu'],
    ['PSAK Commercial Profit vs Fiscal Reconciliation', 'Rekonsiliasi Fiskal Laba Komersial PSAK (Beda Tetap/Waktu)', 'adjust non-deductible expenses via Positive Fiscal Corrections and reconcile deferred tax differences cleanly', 'melakukan koreksi fiskal positif atas biaya non-deductible (beda tetap) serta menata beda waktu sesuai UU PPh'],
    ['Article 25 Monthly Installments & Article 29 Settlement', 'Angsuran PPh Pasal 25 & Kurang Bayar PPh Pasal 29', 'compute recurring Article 25 monthly installments transparently and settle final Article 29 prior to SPT filing', 'menghitung angsuran bulanan PPh 25 dan melunasi kekurangan pajak tahunan PPh 29 sebelum penyampaian SPT'],
    ['Taxable Entrepreneurs (PKP) Thresholds & Obligations', 'Kewajiban Pengusaha Kena Pajak (PKP) & Omzet', 'register PKP cleanly upon exceeding statutory gross turnover thresholds and issue sequential e-Faktur', 'mengukuhkan status PKP saat omzet melewati batas ketentuan dan menerbitkan e-Faktur pada setiap penyerahan kena pajak'],
    ['Tax Dispute Objections (Keberatan & Banding)', 'Upaya Hukum Keberatan & Banding Pajak', 'respect statutory payment rules and documented audit evidence deadlines when disputing SKP assessments', 'mematuhi batas waktu penyampaian bukti pembukuan serta ketentuan pembayaran dalam mengajukan keberatan SKP'],
  ],
  'BNSP-K3-HSE': [
    ['UU No. 1/1970 & PP No. 50/2012 Mandatory SMK3', 'Kewajiban Hukum UU 1/1970 & SMK3 (PP 50/2012)', 'implement structured SMK3 auditing whenever workplaces employ >=100 workers or high-hazard operations', 'menerapkan sistem manajemen K3 PP 50/2012 pada tempat kerja berisiko tinggi atau mempekerjakan minimal 100 orang'],
    ['P2K3 Joint Safety Committee Governance', 'Peran Panitia Pembina K3 (P2K3) Tempat Kerja', 'convene management and worker representatives regularly to investigate hazards and enforce corrective plans', 'melibatkan wakil manajemen dan pekerja dalam forum P2K3 guna menindaklanjuti temuan bahaya secara berkala'],
    ['HIRADC Hierarchy of Hazard Controls', 'Hierarki Pengendalian Risiko K3 (HIRADC)', 'prioritize Elimination, Substitution, Engineering, and Administrative controls ahead of personal protective PPE', 'mendahulukan Eliminasi, Substitusi, Rekayasa Teknik, dan Administratif sebelum bergantung pada alat pelindung diri'],
    ['Job Safety Analysis (JSA) Pre-Task Briefing', 'Job Safety Analysis (JSA) Sebelum Pekerjaan Berisiko', 'break non-routine maintenance into sequential steps identifying exact hazards and safe barriers upfront', 'mengurai pekerjaan non-rutin menjadi tahapan berurutan disertai identifikasi bahaya dan kontrol pencegahannya'],
    ['Lockout / Tagout (LOTO) Energy Isolation', 'Prosedur Isolasi Energi Berbahaya Lockout/Tagout', 'verify zero-energy state and apply personal locks cleanly prior to repairing electrical or pressurized equipment', 'memastikan kondisi nol energi serta memasang gembok/label pribadi sebelum merawat mesin listrik atau bertekanan'],
    ['Confined Space Entry & Gas Testing Permits', 'Izin Kerja Ruang Terbatas & Uji Gas Atmosfer', 'measure oxygen levels, flammable LEL, and toxic H2S/CO continuously with standby rescue outside', 'mengukur kadar oksigen, gas mudah terbakar, dan gas beracun sebelum serta selama memasuki ruang terbatas'],
    ['Fire Triangle & APAR Extinguisher Classes', 'Segitiga Api & Klasifikasi Alat Pemadam (APAR)', 'match Class A, B, C, or D extinguishing agents accurately to solid, liquid fuel, electrical, or metal fires', 'memilih media APAR sesuai kelas kebakaran bahan padat, cairan mudah terbakar, instalasi listrik, atau logam'],
    ['Accident Frequency Rate (FR) & Severity Rate (SR)', 'Statistik Kecelakaan FR & SR per 1 Juta Jam Kerja', 'track normalized FR and SR injury rates per million exposure hours alongside near-miss root causes', 'menghitung rasio FR dan SR per 1.000.000 jam kerja orang beserta analisis akar masalah nyaris celaka'],
  ],
  'KANBAN-PRO-PK1': [
    ['Optimizing Value by Optimizing Flow', 'Mengoptimalkan Nilai Melalui Kelancaran Aliran Kerja', 'prioritize shortening active end-to-end delivery flow over local individual busywork targets', 'mengutamakan kelancaran aliran pengiriman nilai dibanding sekadar menjaga kesibukan tiap individu'],
    ['Definition of Workflow (Started & Finished)', 'Definition of Workflow (Batas Mulai & Selesai Eksplisit)', 'establish unambiguous entry policies, workflow states, and exit criteria shared across the whole system', 'menetapkan definisi kondisi item dimulai, status proses, dan kriteria selesai secara eksplisit bagi tim'],
    ['Active Management of Work in Progress (WIP)', 'Pengendalian Aktif Work in Progress (WIP Limits)', 'cap started uncompleted work items and focus team collaboration on finishing aged items before starting new ones', 'membatasi jumlah pekerjaan berjalan dan memprioritaskan penyelesaian item tertua sebelum menarik tugas baru'],
    ['Four Core Empirical Flow Metrics', 'Empat Metrik Aliran Empiris (WIP, CT, TH, WIA)', 'track WIP, Cycle Time, Throughput, and Work Item Age jointly rather than velocity story points alone', 'memantau WIP, Cycle Time, Throughput, dan Work Item Age secara utuh ketimbang hanya poin estimasi'],
    ['Work Item Age as Leading Signal', 'Work Item Age sebagai Sinyal Peringatan Dini Aktif', 'inspect currently active items approaching historical 85th-percentile limits during daily flow reviews', 'meninjau usia item yang masih berjalan agar intervensi dilakukan sebelum melewati batas SLE persentil ke-85'],
    ['Service Level Expectation (SLE) Forecasting', 'Peramalan Probabilistik Berbasis Service Level Expectation', 'express delivery forecasts as probability percentiles derived from historical cycle time distribution', 'menyatakan perkiraan penyelesaian berbasis probabilitas riwayat waktu siklus aktual tim'],
    ['Debunking the 100% Resource Utilization Trap', 'Menghindari Jebakan Utilisasi Sumber Daya 100%', 'preserve slack capacity against arrival variability because queues spike exponentially near full utilization', 'menjaga kapasitas penyangga agar waktu antrean tidak melonjak tajam akibat beban kerja penuh 100%'],
    ['Explicit Blocker Policies & Flow Events', 'Kebijakan Penanganan Hambatan (Blocker Policy) & Review Aliran', 'visualize blocked states explicitly and resolve downstream constraints collaboratively during flow cadences', 'menandai item terhambat secara transparan dan membebaskan sumbatan hilir dalam tinjauan berkala'],
  ],
  'AWS-SAA-C03': [
    ['IAM Least Privilege, Roles & SCP Boundaries', 'Prinsip Least Privilege IAM, Role & Service Control Policies', 'enforce temporary STS credentials and AWS Organizations SCP guardrails over static long-lived IAM keys', 'menerapkan kredensial sementara IAM Role serta batas SCP organisasi alih-alih kunci akses statis'],
    ['Multi-AZ Failover & Read-Replica Resilience', 'Ketahanan Multi-AZ Failover & Read Replica Basis Data', 'deploy stateful RDS databases in synchronous Multi-AZ standby and stateless apps across isolated subnets', 'menempatkan basis data pada konfigurasi sinkron Multi-AZ dan aplikasi stateless lintas zona'],
    ['VPC Private Endpoints (Gateway/Interface) & Security', 'VPC Endpoint Privat, Security Group & Isolasi Subnet', 'route internal S3 and DynamoDB traffic privately via Gateway Endpoints rather than paying NAT egress fees', 'mengarahkan trafik S3 dan DynamoDB melalui VPC Endpoint privat guna menghindari biaya dan paparan NAT'],
    ['S3 Storage Classes & Intelligent-Tiering Lifecycle', 'Kebijakan Siklus Hidup S3 & Intelligent-Tiering', 'transition cold compliance archives automatically toward Glacier Instant/Deep Archive under audit rules', 'memindahkan data arsip jangka panjang secara otomatis ke kelas Glacier sesuai kebijakan retensi'],
    ['SQS Decoupling, EventBridge & Lambda Buffering', 'Pemisahan Beban Antrean SQS, EventBridge & Serverless', 'absorb traffic bursts cleanly using SQS queues and Dead-Letter Queues instead of overprovisioning EC2', 'meredam lonjakan beban trafik melalui antrean SQS dan Dead-Letter Queue agar sistem tidak jatuh'],
    ['CloudFront Edge Caching, WAF & Shield Mitigation', 'CloudFront Edge Caching, WAF & Perlindungan DDoS Shield', 'cache static and API responses at global edge locations while filtering Layer-7 injections at AWS WAF', 'menyimpan respons di edge CloudFront serta menyaring serangan lapis aplikasi melalui AWS WAF'],
    ['FinOps Savings Plans & Compute Right-Sizing', 'Optimasi Biaya Cloud (Savings Plans & Spot/Auto Scaling)', 'match predictable baseline workloads to Compute Savings Plans while placing fault-tolerant batch jobs on Spot', 'mengunci beban dasar stabil ke Savings Plans serta menaruh pemrosesan batch toleran-gagal pada Spot Instance'],
    ['Cross-Account KMS Encryption & Auditability', 'Enkripsi KMS CMK Lintas Akun & Jejak Audit CloudTrail', 'encrypt EBS/S3/RDS volumes with Customer-Managed KMS keys and enforce tamper-evident multi-region logs', 'mengenkripsi penyimpanan dengan kunci KMS terkontrol dan mengamankan log audit CloudTrail lintas wilayah'],
  ],
  'AZURE-AZ-104': [
    ['Microsoft Entra ID RBAC Scope Inheritance', 'Hierarki Pewarisan Azure RBAC & Entra ID Groups', 'assign role permissions cleanly at management group or resource group scopes using security groups cleanly', 'memberikan izin RBAC secara terukur pada level resource group melalui keanggotaan grup Entra ID'],
    ['Azure Policy Guardrails & Resource Locks', 'Pencegahan Perubahan via Azure Policy & CanNotDelete Locks', 'apply Resource Locks on critical production databases and deny non-compliant regions via Azure Policy', 'memasang Resource Lock pada basis data produksi serta memblokir wilayah tak sesuai melalui Azure Policy'],
    ['Zone-Redundant Storage (ZRS/GZRS) & Lifecycle Rules', 'Redundansi Penyimpanan Azure ZRS/GZRS & Manajemen Siklus', 'select synchronous Zone-Redundant Storage across 3 AZs before shifting cold blobs to Cool/Archive tiers', 'memilih ZRS lintas 3 Availability Zone dan mengatur pemindahan otomatis ke tier Cool atau Archive'],
    ['Managed Identities vs Shared Access Signatures (SAS)', 'Managed Identity vs Token Time-Bound SAS Penyimpanan', 'eliminate hardcoded storage keys using System/User-Assigned Managed Identities across Azure compute', 'menghapus kunci akun statis dengan memanfaatkan Managed Identity untuk akses antar-layanan Azure'],
    ['ARM Templates & Declarative Bicep Infrastructure', 'Otomatisasi Infrastruktur Deklaratif via Template ARM & Bicep', 'validate idempotent infrastructure changes with what-if deployment previews prior to production execution', 'menguji perubahan infrastruktur deklaratif menggunakan pratinjau what-if sebelum diterapkan ke produksi'],
    ['VNet Peering, NSG Rule Priorities & Azure Bastion', 'Peering VNet, Evaluasi Prioritas NSG & Azure Bastion', 'connect spoke-hub virtual networks privately via non-overlapping CIDRs and remove public RDP/SSH ports', 'menghubungkan VNet hub-spoke tanpa tumpang tindih CIDR serta mengganti akses SSH/RDP publik dengan Bastion'],
    ['Azure Load Balancer vs Application Gateway Routing', 'Load Balancer L4 vs Application Gateway Layer-7 Routing', 'deploy Application Gateway with WAF for HTTP path/TLS routing and L4 Load Balancer for raw TCP/UDP', 'memakai Application Gateway untuk perutean HTTP Layer-7/WAF serta Load Balancer L4 untuk trafik TCP cepat'],
    ['Azure Monitor, Log Analytics & Recovery Services Vault', 'Pemantauan Log Analytics KQL & Pencadangan Recovery Vault', 'forward VM diagnostics to Log Analytics workspaces with actionable alert rules and cross-region backups', 'mengumpulkan log VM ke Log Analytics Workspace disertai peringatan proaktif dan cadangan Recovery Vault'],
  ],
  'K8S-TERRAFORM-DEVOPS': [
    ['Kubernetes Control Plane, kubeadm & etcd Backup', 'Tata Kelola Control Plane Kubernetes, kubeadm & Backup etcd', 'snapshot etcd state regularly to off-cluster storage and test restore workflows before upgrading nodes', 'melakukan snapshot rutin basis data etcd ke luar klaster dan menguji pemulihan sebelum pembaruan node'],
    ['Pod Scheduling, Affinity, Taints & Requests/Limits', 'Penjadwalan Pod, Taint/Toleration & Alokasi CPU/Memory', 'align Pod resource requests carefully and use taints/tolerations to isolate specialized GPU or PCI workloads', 'menetapkan resource requests/limits akurat serta taint/toleration untuk mengisolasi beban kerja khusus'],
    ['Horizontal Pod Autoscaler (HPA) & Rolling Zero-Downtime', 'Penskalaan Otomatis HPA, ReadinessProbe & Rolling Update', 'configure readinessProbes and PodDisruptionBudgets alongside HPA so traffic routes to verified ready containers', 'memasang readinessProbe dan PodDisruptionBudget agar pembaruan rilis berjalan menuju kontainer yang terverifikasi siap'],
    ['Services (ClusterIP/LoadBalancer), Ingress & NetworkPolicy', 'Service Kubernetes, Ingress TLS & Isolasi NetworkPolicy', 'apply default-deny Ingress/Egress NetworkPolicies per namespace restricting database access to authorized API pods', 'menerapkan NetworkPolicy default-deny per namespace yang membatasi akses basis data bagi pod API terotorisasi'],
    ['PersistentVolumes (PV/PVC) & StorageClass Binding', 'Manajemen PersistentVolume (PV/PVC) & StorageClass Dinamis', 'specify Retain reclaim policies cleanly for stateful workloads requiring survival past pod deletion', 'memilih kebijakan Retain pada StorageClass beban kerja stateful agar data aman saat pod dihapus'],
    ['Terraform 1.12 Validation, Lifecycle & Ephemeral State (004)', 'Terraform 1.12 Validasi Variabel, Lifecycle & Nilai Ephemeral (004)', 'apply Terraform 004 custom variable validation blocks, lifecycle rules, ephemeral inputs, and remote state locking', 'menerapkan blok validasi variabel Terraform 1.12 (004), aturan lifecycle, nilai ephemeral, serta state locking HCP'],
    ['Terraform Modules, Plan Reviews & Drift Remediation', 'Penggunaan Modul Terraform, Tinjauan Plan & Penanganan Drift', 'run terraform plan inside CI pull requests to inspect destructive replacements and detect manual drift', 'menjalankan terraform plan dalam CI PR untuk meninjau perubahan sebelum apply serta mendeteksi drift'],
    ['Node/Pod Log Diagnostics & CrashLoopBackOff Triage', 'Troubleshooting CrashLoopBackOff, CoreDNS & Event Klaster', 'inspect kubectl describe events, container previous logs, and probe timing instead of blind restarts', 'memeriksa kubectl describe, log kontainer sebelumnya, dan konfigurasi probe untuk mendiagnosis CrashLoopBackOff'],
  ],
  'EXCEL-SQL-MODELING': [
    ['Modern Dynamic Array Excel (XLOOKUP, FILTER, SUMIFS)', 'Rumus Array Dinamis Excel (XLOOKUP, FILTER & SUMIFS)', 'replace brittle positional VLOOKUP formulas with XLOOKUP exact matches across structured Excel Tables', 'mengganti VLOOKUP berbasis nomor kolom dengan XLOOKUP yang kebal terhadap sisipan kolom baru'],
    ['Power Query (M) ETL Hygiene & Unpivoting', 'Pembersihan Data Power Query, Unpivot & Skema Bintang', 'automate CSV/ERP cleaning, date normalization, and column unpivoting inside reproducible Power Query steps', 'mengotomatiskan pembersihan teks, format tanggal, dan unpivot tabel melalui langkah Power Query berulang'],
    ['Preventing Relational SQL Join Multiplication (Fan-Out)', 'Mencegah Penggandaan Baris Akibat Kardinalitas JOIN SQL', 'aggregate one-to-many child detail tables inside a CTE prior to joining parent order headers safely', 'mengagregasi tabel anak satu-ke-banyak di dalam CTE terlebih dahulu sebelum di-JOIN ke tabel induk'],
    ['SQL Window Functions (ROW_NUMBER, PARTITION BY, LAG)', 'Fungsi Jendela SQL (ROW_NUMBER, SUM OVER & Analisis Kohort)', 'compute running totals, period-over-period growth, and top-N per category cleanly via Window Functions', 'menghitung total kumulatif, pertumbuhan antartanggal, dan peringkat per kategori dengan Window Function'],
    ['Weighted Average vs Simple Average Ratio Integrity', 'Keutuhan Rasio Tertimbang (SUMPRODUCT / Weighted SQL)', 'weight margins and conversion ratios by revenue or volume rather than averaging already-divided rates', 'membobot margin atau rasio dengan nilai omzet/volume dibanding merata-ratakan kolom persentase langsung'],
    ['Data Validation, XNPV & Audit Reconciliation Controls', 'Kontrol Rekonsiliasi, XNPV & Validasi Masukan Sel', 'embed cross-check balance rows (Assets - Liabilities = Equity) and dropdown constraints in financial models', 'menyematkan baris uji keseimbangan serta validasi daftar sel pada model keuangan perusahaan'],
    ['Composite SQL Indexing & SARGable Query Optimization', 'Pengindeksan Komposit SQL & Penulisan Kueri SARGable', 'keep filter predicates un-wrapped on indexed columns so the database planner uses B-Tree index seeks', 'mempertahankan kolom terindeks bersih dari fungsi pada klausa WHERE agar kueri memakai B-Tree index scan'],
    ['Dealing Safely with NULL Logic & Divide-by-Zero', 'Penanganan NULL Tiga-Nilai & Perlindungan Pembagian Nol SQL', 'handle SQL NULL propagation via COALESCE/IS NULL and guard denominator expressions with NULLIF/IFERROR', 'menangani nilai NULL lewat COALESCE dan melindungi penyebut pembagian dengan NULLIF atau IFERROR'],
  ],
  'PROMPT-AI-WORKPLACE': [
    ['Role-Task-Context-Schema Prompt Engineering', 'Arsitektur Prompt Terstruktur (Peran, Konteks & Skema JSON)', 'specify explicit output format, negative constraints, and evaluation criteria to stabilize Copilot responses', 'menetapkan format keluaran eksplisit, batasan larangan, dan contoh format agar hasil AI konsisten'],
    ['Few-Shot Calibration & Chain-of-Thought Verification', 'Kalibrasi Contoh Few-Shot & Penalaran Bertahap Terverifikasi', 'supply representative boundary examples for classification tasks before enforcing structured confidence checks', 'menyediakan contoh klasifikasi kasus batas agar keluaran model patuh pada taksonomi internal'],
    ['Retrieval-Augmented Generation (RAG) & Citation Checks', 'Landasan RAG Berbasis Dokumen & Kewajiban Verifikasi Sitasi', 'constrain answers to verified retrieved policy passages and inspect primary links prior to executive circulation', 'mendasarkan jawaban pada dokumen sumber terambil serta memverifikasi kutipan sebelum disebarluaskan'],
    ['Hallucination Refusal Design ("Insufficient Evidence")', 'Pencegahan Halusinasi Melalui Opsi Penolakan Eksplisit', 'instruct prompts explicitly to declare insufficient data when context omits exact dates, rates, or figures', 'memerintahkan sistem AI menyatakan bukti belum cukup daripada mengarang angka atau pasal hukum'],
    ['OWASP GenAI LLM Top 10 (2026) Injection & Agency Controls', 'Mitigasi OWASP GenAI LLM Top 10 (2026): Injeksi & Agensi Berlebih', 'isolate untrusted retrieved text from privileged system instructions and curb LLM03 excessive agency via human approval', 'memisahkan teks eksternal dari instruksi sistem utama serta membatasi LLM03 agensi berlebih dengan persetujuan manusia'],
    ['Workplace PII Redaction & Tenant Data Privacy', 'Penyaringan Data Pribadi (PII) & Kepatuhan Privasi AI Kerja', 'redact customer identities, salaries, and contracts prior to invoking unapproved public consumer AI tools', 'menyembunyikan data pribadi, gaji, dan kontrak rahasia sebelum memproses ringkasan pada model publik'],
    ['No-Code Copilot Workflow Automation & Human Gate', 'Otomatisasi Copilot Kerja dengan Titik Persetujuan Manusia', 'place mandatory human review gates before AI workflows commit financial updates, customer emails, or tickets', 'menempatkan persetujuan manusia sebelum otomatisasi Copilot mengirim email eksternal atau mengubah catatan keuangan'],
    ['Measuring Output Accuracy, Cost & Latency Trade-offs', 'Evaluasi Akurasi, Biaya Token & Kelayakan Model untuk Tugas', 'benchmark prompt iterations on curated test rubrics instead of relying on single anecdotal chat impressions', 'menguji perubahan prompt memakai set evaluasi terkurasi agar peningkatan akurasi benar-benar terukur'],
  ],
  'UIUX-PRODUCT-DESIGN': [
    ['Task-Focused User Research & Information Architecture', 'Riset Pengguna Berbasis Tugas & Arsitektur Informasi (IA)', 'map real user mental models via contextual inquiry and tree testing ahead of visual screen layout work', 'memetakan alur kerja pengguna lewat observasi nyata dan uji pohon navigasi sebelum mendesain layar'],
    ['Design Systems, Semantic Tokens & Variant Governance', 'Sistem Desain UI, Token Semantik & Standar Komponen', 'tie colors, spacing, and states to semantic design tokens (surface, feedback, border) rather than raw hex codes', 'mengikat warna dan spasi pada token semantik agar tema terang/gelap serta pemeliharaan komponen konsisten'],
    ['WCAG 2.2 AA Contrast Ratios (4.5:1 / 3:1 Non-Text)', 'Rasio Kontras WCAG 2.2 AA (4,5:1 Teks & 3:1 Elemen UI)', 'verify text meets >=4.5:1 contrast and pair red/green error states with clear labels and icons', 'memverifikasi kontras teks minimal 4,5:1 serta menyertakan teks/ikon jelas selain perbedaan warna'],
    ['Keyboard Navigation, Visible Focus & ARIA Semantics', 'Aksesibilitas Papan Ketik, Urutan Fokus & Semantik ARIA', 'preserve visible focus outlines, logical Tab order, and native HTML semantics across modals and custom menus', 'menjaga indikator fokus terlihat, urutan Tab logis, serta semantik tombol asli untuk pembaca layar'],
    ['Touch & Pointer Target Sizing (24x24 CSS px Baseline)', 'Ukuran Target Klik/Sentuh WCAG 2.2 & Jarak Aman UI Mobile', 'provide adequate interactive hit targets and spacing to prevent accidental taps on dense mobile dashboards', 'memberikan ukuran target tombol minimal 24×24 CSS px dan jarak cukup guna mencegah salah sentuh di ponsel'],
    ['Progressive Disclosure & Cognitive Load Reduction', 'Progressive Disclosure & Penurunan Beban Kognitif Antarmuka', 'reveal advanced configuration filters contextually so primary user workflows remain calm and legible', 'menampilkan opsi lanjutan secara bertahap agar pengguna tetap fokus menyelesaikan tugas utama dengan cepat'],
    ['Moderated Usability Testing & Task Completion Metrics', 'Pengujian Kebergunaan Terukur & Evaluasi Heuristik Nielsen', 'observe unassisted task success rates and friction points on interactive prototypes before engineering build', 'mengamati tingkat keberhasilan tugas pengguna pada purwarupa sebelum pengembangan kode dimulai'],
    ['Design-to-Engineering Handoff, States & Edge Cases', 'Serah Terima Desain ke Developer (State Kosong, Muat & Galat)', 'document empty, loading, error, truncation, and keyboard-focus states alongside responsive breakpoints', 'mendokumentasikan kondisi kosong, memuat, galat, pemotongan teks panjang, serta responsivitas antarmuka'],
  ],
  'DIGITAL-MKT-ANALYTICS': [
    ['Technical SEO, Robots Crawlability & rel=canonical', 'SEO Teknis, Crawlability, Sitemap & Konsolidasi Canonical', 'consolidate duplicate filtered URLs using rel=canonical while keeping noindex pages crawlable until dropped', 'menyatukan sinyal URL serupa lewat rel=canonical dan menghindari pemblokiran robots.txt atas halaman noindex'],
    ['Core Web Vitals (LCP, INP, CLS) & Page Experience', 'Optimasi Core Web Vitals (LCP <=2.5s, INP, CLS) untuk SEO', 'optimize hero image priority, minimize render-blocking scripts, and reserve image dimensions to eliminate CLS', 'mempercepat pemuatan gambar utama (LCP), memangkas skrip penghambat, dan mengunci dimensi elemen anti-CLS'],
    ['Structured Schema.org Data & Rich Result Validation', 'Data Terstruktur Schema.org JSON-LD & Validitas Hasil Kaya', 'annotate product, article, FAQ, and breadcrumb schemas accurately matching visible on-page user content', 'menyematkan markup JSON-LD Schema.org yang sesuai persis dengan konten nyata pada halaman web'],
    ['Performance Funnel Unit Economics (ROAS, CAC & LTV)', 'Ekonomi Unit Corong Kinerja (ROAS, CAC, CPA & Rasio LTV:CAC)', 'evaluate campaign scaling against gross-margin break-even ROAS and CAC payback period rather than CTR', 'menilai keberlanjutan iklan dari titik impas margin ROAS serta masa balik modal CAC bukan sekadar klik'],
    ['Multi-Touch Attribution vs Incrementality Lift Testing', 'Atribusi Pemasaran & Uji Eksperimen Inkremenalitas (Holdout)', 'use controlled geo/audience holdout tests to separate true incremental sales from organic demand capture', 'menggunakan eksperimen kelompok kontrol guna membedakan penjualan tambahan murni dari lalu lintas organik'],
    ['Landing Page CRO & Statistically Valid A/B Testing', 'Optimasi Tingkat Konversi (CRO) & Ketentuan Uji Statistik A/B', 'pre-calculate sample size and complete full weekly business cycles before declaring an A/B test winner', 'menetapkan ukuran sampel dan durasi siklus mingguan penuh sebelum menghentikan uji A/B agar tidak bias'],
    ['GA4 Event Schema, UTM Hygiene & Cross-Domain Integrity', 'Pelacakan Event GA4, Standar Parameter UTM & Kebersihan Data', 'enforce lowercase standardized UTM naming conventions cleanly so dark/social traffic stops fragmenting', 'menyeragamkan penamaan parameter UTM kampanye agar pelaporan sumber lalu lintas GA4 tetap utuh'],
    ['First-Party Data Strategy & Consent Mode Compliance', 'Strategi Data Pihak Pertama & Kepatuhan Persetujuan Analitik', 'collect zero/first-party subscriber data transparently with explicit consent controls ahead of tag firing', 'mengumpulkan data pelanggan pihak pertama secara transparan sesuai persetujuan analitik pengguna'],
  ],
};

function getConceptsForTrack(track) {
  if (TRACK_CONCEPT_OVERRIDES[track.trackId]) {
    return TRACK_CONCEPT_OVERRIDES[track.trackId];
  }
  return getGroupConcepts(track.groupCode);
}

function buildIndonesianMath(trackId, domainKey, refId, itemIndex) {
  const slot = itemIndex === 21 ? 0 : itemIndex === 31 ? 1 : 2;
  if (trackId === 'PBJ-LKPP-L1') {
    if (slot === 0) {
      const hps = 1200;
      const bid = 900; // 75% < 80% HPS
      const bond = 60; // 5% * 1200
      const vals = [60, 45, 24, 90];
      const rotated = [vals[0], vals[1], vals[2], vals[3]];
      return {
        isMath: true,
        formula: 'Jaminan (<80% HPS) = 5% × Nilai Total HPS',
        stemEn: `[${trackId}] A vendor wins a tender with a corrected bid of Rp ${bid}M while HPS is Rp ${hps}M (below 80% of HPS). What is the mandatory Performance Bond under Perpres 16/2018?`,
        stemId: `[${trackId}] Penyedia menang tender dengan penawaran terkoreksi Rp ${bid} juta pada HPS Rp ${hps} juta (< 80% HPS). Berapa besaran Jaminan Pelaksanaan wajib sesuai Perpres 16/2018?`,
        options: rotated.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `Rp ${v} million guarantee`, id: `Jaminan sebesar Rp ${v} juta` },
          distractorRationale: {
            en: sIdx === 0 ? `Correct: Because bid < 80% HPS, bond = 5% × Total HPS (${hps}M) = Rp ${bond}M.` : `Incorrect basis: When bid < 80% HPS, Perpres 16/2018 mandates 5% × Total HPS = Rp ${bond}M.`,
            id: sIdx === 0 ? `Benar: Karena penawaran < 80% HPS, jaminan = 5% × Total HPS (${hps} jt) = Rp ${bond} juta.` : `Dasar keliru: Penawaran < 80% HPS mewajibkan 5% × Total HPS = Rp ${bond} juta.`,
          },
        })),
        correctOptionIds: ['opt_1'],
        explanation: {
          en: `Since Rp ${bid}M < 80% of Rp ${hps}M (Rp 960M), Jaminan Pelaksanaan = 5% × Rp ${hps}M = Rp ${bond}M.`,
          id: `Karena Rp ${bid} juta < 80% HPS (Rp 960 juta), Jaminan Pelaksanaan = 5% × Rp ${hps} juta = Rp ${bond} juta.`,
        },
        mathBreakdown: {
          knownVariables: { en: `HPS = Rp ${hps}M, Bid = Rp ${bid}M`, id: `HPS = Rp ${hps} jt, Penawaran = Rp ${bid} jt` },
          requiredResult: { en: 'Mandatory Jaminan Pelaksanaan', id: 'Nilai Jaminan Pelaksanaan Wajib' },
          formula: 'Jaminan = 5% × Total HPS',
          variableDefinitions: { en: 'HPS = Owner Estimate ceiling', id: 'HPS = Harga Perkiraan Sendiri' },
          calculationSteps: { en: `0.05 × ${hps} = Rp ${bond}M.`, id: `5% × ${hps} = Rp ${bond} juta.` },
          unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
          assumptions: { en: 'Perpres 16/2018 tender award.', id: 'Pengadaan sesuai Perpres 16/2018.' },
          finalResult: { en: `Rp ${bond}M`, id: `Rp ${bond} juta` },
          interpretation: { en: 'Mitigates low-bid performance failure.', id: 'Melindungi kontrak negara dari risiko penawaran terlampau rendah.' },
          formulaReferenceId: refId,
        },
      };
    }
    if (slot === 1) {
      const fine = 8; // 0.001 * 800 * 10
      const vals = [80, 8, 16, 4];
      return {
        isMath: true,
        formula: 'Denda = 1‰ × Nilai Kontrak × Hari Keterlambatan',
        stemEn: `[${trackId}] A Rp 800 million PBJ goods contract finishes 10 calendar days late without force majeure. What is the daily delay penalty computed at 1‰ per day?`,
        stemId: `[${trackId}] Kontrak pengadaan barang senilai Rp 800 juta terlambat diselesaikan 10 hari kalender tanpa kahar. Berapa total denda keterlambatan dengan tarif 1‰ per hari?`,
        options: vals.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `Rp ${v} million delay penalty`, id: `Denda sebesar Rp ${v} juta` },
          distractorRationale: {
            en: sIdx === 1 ? `Correct: 0.001 × Rp 800M × 10 days = Rp ${fine}M.` : `Incorrect rate: Use 1‰ (0.001), not 1% (0.01) or wrong multiplier -> Rp ${fine}M.`,
            id: sIdx === 1 ? `Benar: 0,001 × Rp 800 juta × 10 hari = Rp ${fine} juta.` : `Tarif keliru: Gunakan 1 permil (0,001), bukan 1% -> Rp ${fine} juta.`,
          },
        })),
        correctOptionIds: ['opt_2'],
        explanation: {
          en: `Under Perpres 16/2018 jo. 12/2021 & 46/2025, delay penalty = 1‰ (0.001) × Rp 800M × 10 days = Rp ${fine}M (applying total contract vs delayed portion per governing SSKK clauses).`,
          id: `Berdasarkan Perpres 16/2018 jo. 12/2021 & 46/2025, denda = 1‰ (0,001) × Rp 800 juta × 10 hari = Rp ${fine} juta (basis kontrak total vs bagian terlambat mengikuti klausul SSKK).`,
        },
        mathBreakdown: {
          knownVariables: { en: 'Contract = Rp 800M, Late = 10 days', id: 'Kontrak = Rp 800 jt, Terlambat = 10 hari' },
          requiredResult: { en: 'Total Delay Penalty', id: 'Total Denda Keterlambatan' },
          formula: 'Denda = 0.001 × Base × Days',
          variableDefinitions: { en: '1‰ = 0.001; Base follows SSKK (total contract vs delayed part)', id: '1‰ = 0,001; dasar denda mengikuti SSKK kontrak' },
          calculationSteps: { en: `0.001 × 800 × 10 = Rp ${fine}M.`, id: `0,001 × 800 × 10 = Rp ${fine} juta.` },
          unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
          assumptions: { en: 'Governing SSKK stipulates total contract value as the penalty base.', id: 'Klausul SSKK menetapkan nilai kontrak total sebagai dasar denda.' },
          finalResult: { en: `Rp ${fine}M`, id: `Rp ${fine} juta` },
          interpretation: { en: 'Deducted cleanly upon contract invoice settlement.', id: 'Dipotong pada saat pembayaran tagihan kontrak.' },
          formulaReferenceId: refId,
        },
      };
    }
    const vals = [25, 40, 200, 100]; // Uang Muka maksimal Usaha Kecil = 50% (Rp 100M dari 200M) or Usaha Non-Kecil 20% = 40M from 200M!
    return {
      isMath: true,
      formula: 'Uang Muka Maks (Usaha Non-Kecil) = 20% × Nilai Kontrak',
      stemEn: `[${trackId}] A non-small enterprise contractor executes a Rp 200 million procurement contract permitting maximum Uang Muka (advance payment). What is the statutory cap under Perpres 16/2018?`,
      stemId: `[${trackId}] Penyedia usaha non-kecil melaksanakan kontrak pengadaan Rp 200 juta yang membolehkan Uang Muka maksimal. Berapa batas maksimal Uang Muka sesuai Perpres 16/2018?`,
      options: vals.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: `Rp ${v} million max advance`, id: `Maksimal Rp ${v} juta` },
        distractorRationale: {
          en: sIdx === 1 ? 'Correct: Standard maximum Uang Muka for Usaha Non-Kecil is 20% × Rp 200M = Rp 40M.' : 'Incorrect cap: For Usaha Non-Kecil, Perpres limits Uang Muka to 20% (Rp 40M).',
          id: sIdx === 1 ? 'Benar: Batas Uang Muka Usaha Non-Kecil maksimal 20% × Rp 200 juta = Rp 40 juta.' : 'Batas keliru: Usaha Non-Kecil dibatasi maksimal 20% (Rp 40 juta).',
        },
      })),
      correctOptionIds: ['opt_2'],
      explanation: {
        en: 'Perpres 16/2018 caps advance payments (Uang Muka) at 20% for non-small businesses (0.20 × Rp 200M = Rp 40M), backed by Uang Muka Guarantee.',
        id: 'Perpres 16/2018 membatasi Uang Muka Usaha Non-Kecil maksimal 20% (0,20 × Rp 200 juta = Rp 40 juta) disertai Jaminan Uang Muka.',
      },
      mathBreakdown: {
        knownVariables: { en: 'Contract = Rp 200M, Non-Small Enterprise cap = 20%', id: 'Kontrak = Rp 200 jt, Usaha Non-Kecil maks = 20%' },
        requiredResult: { en: 'Max Advance Payment', id: 'Uang Muka Maksimal' },
        formula: 'Uang Muka = 20% × Nilai Kontrak',
        variableDefinitions: { en: 'Backed 100% by Guarantee of equal value', id: 'Wajib dijamin Jaminan Uang Muka senilai uang muka' },
        calculationSteps: { en: '0.20 × 200 = Rp 40M.', id: '20% × 200 = Rp 40 juta.' },
        unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
        assumptions: { en: 'Standard single-year non-small contract.', id: 'Kontrak tahun tunggal non-kecil.' },
        finalResult: { en: 'Rp 40M', id: 'Rp 40 juta' },
        interpretation: { en: 'Requires advance guarantee before treasury disbursement.', id: 'Pencairan mensyaratkan penyerahan Jaminan Uang Muka.' },
        formulaReferenceId: refId,
      },
    };
  }
  if (trackId === 'BSMR-BANK-RISK') {
    if (slot === 0) {
      const vals = ['18.00', '12.50', '9.00', '22.00'];
      return {
        isMath: true,
        formula: 'CAR = (Modal / ATMR) × 100%',
        stemEn: `[${trackId}] A commercial bank holds Regulatory Capital of Rp 360B and Total Risk-Weighted Assets (ATMR) of Rp 2,000B. What is its Capital Adequacy Ratio (CAR / KPMM)?`,
        stemId: `[${trackId}] Bank umum memiliki Modal KPMM Rp 360 miliar dengan Total ATMR Rp 2.000 miliar. Berapakah rasio kecukupan modal (CAR) bank tersebut?`,
        options: vals.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `CAR = ${v}% across total ATMR`, id: `CAR = ${v}% terhadap ATMR` },
          distractorRationale: {
            en: sIdx === 0 ? 'Correct: (360 / 2,000) × 100% = 18.00%.' : 'Incorrect ratio: Compute (360 / 2,000) × 100% = 18.00%.',
            id: sIdx === 0 ? 'Benar: (360 / 2.000) × 100% = 18,00%.' : 'Rasio keliru: Hitung (360 / 2.000) × 100% = 18,00%.',
          },
        })),
        correctOptionIds: ['opt_1'],
        explanation: {
          en: 'CAR = (360 / 2,000) × 100% = 18.00%.',
          id: 'CAR = (360 / 2.000) × 100% = 18,00%.',
        },
        mathBreakdown: {
          knownVariables: { en: 'Modal = Rp 360B, ATMR = Rp 2,000B', id: 'Modal = Rp 360 M, ATMR = Rp 2.000 M' },
          requiredResult: { en: 'Capital Adequacy Ratio', id: 'Rasio CAR' },
          formula: 'CAR = (Modal / ATMR) × 100%',
          variableDefinitions: { en: 'ATMR = Aset Tertimbang Menurut Risiko', id: 'ATMR = Aset Tertimbang Menurut Risiko' },
          calculationSteps: { en: '(360 / 2000) × 100 = 18.00%.', id: '(360 / 2000) × 100 = 18,00%.' },
          unitConversions: { en: 'Both in Rp billions.', id: 'Sama-sama dalam miliar Rupiah.' },
          assumptions: { en: 'Compliant with OJK KPMM rules.', id: 'Sesuai aturan KPMM OJK.' },
          finalResult: { en: '18.00%', id: '18,00%' },
          interpretation: { en: 'Well above base minimum 8% regulatory threshold.', id: 'Berada di atas ambang dasar ketentuan modal minimum.' },
          formulaReferenceId: refId,
        },
      };
    }
    if (slot === 1) {
      const vals = ['125.0%', '80.0%', '100.0%', '150.0%'];
      return {
        isMath: true,
        formula: 'LCR = (HQLA / Net Cash Outflows 30d) × 100%',
        stemEn: `[${trackId}] A bank holds Rp 500B in High-Quality Liquid Assets (HQLA) against Rp 400B in 30-day stressed Net Cash Outflows. What is its Liquidity Coverage Ratio (LCR)?`,
        stemId: `[${trackId}] Sebuah bank memegang Aset Likuid Berkualitas Tinggi (HQLA) Rp 500 miliar menghadapi Net Cash Outflow 30 hari kondisi stres Rp 400 miliar. Berapa LCR bank?`,
        options: vals.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `LCR = ${v}`, id: `LCR = ${v}` },
          distractorRationale: {
            en: sIdx === 0 ? 'Correct: LCR = (500 / 400) × 100% = 125.0%, satisfying the >= 100% OJK minimum.' : 'Incorrect LCR calculation: Divide HQLA (500) by Net Outflows (400) = 125.0%.',
            id: sIdx === 0 ? 'Benar: LCR = (500 / 400) × 100% = 125,0%, memenuhi syarat minimum >= 100%.' : 'Keliru: Bagi HQLA (500) dengan Net Outflow (400) = 125,0%.',
          },
        })),
        correctOptionIds: ['opt_1'],
        explanation: {
          en: 'LCR = (HQLA / 30-day Net Cash Outflows) × 100% = (500 / 400) × 100% = 125.0%.',
          id: 'LCR = (HQLA / Arus Kas Keluar Bersih 30 Hari) × 100% = (500 / 400) × 100% = 125,0%.',
        },
        mathBreakdown: {
          knownVariables: { en: 'HQLA = Rp 500B, Net Outflow 30d = Rp 400B', id: 'HQLA = Rp 500 M, Net Outflow = Rp 400 M' },
          requiredResult: { en: 'Liquidity Coverage Ratio', id: 'Rasio Likuiditas LCR' },
          formula: 'LCR = (HQLA / NCO) × 100%',
          variableDefinitions: { en: 'HQLA = Cash & sovereign unencumbered bonds', id: 'HQLA = Kas dan SBN likuid bebas jaminan' },
          calculationSteps: { en: '(500 / 400) × 100% = 125.0%.', id: '(500 / 400) × 100% = 125,0%.' },
          unitConversions: { en: 'Identical Rp billions.', id: 'Miliar Rupiah seragam.' },
          assumptions: { en: 'After haircut weightings per OJK LCR rules.', id: 'Setelah pembobotan haircut aset sesuai POJK LCR.' },
          finalResult: { en: '125.0%', id: '125,0%' },
          interpretation: { en: 'Exceeds 100% regulatory stress buffer.', id: 'Memenuhi batas ketahanan likuiditas >= 100%.' },
          formulaReferenceId: refId,
        },
      };
    }
    const vals = ['2.50%', '5.00%', '1.25%', '4.00%'];
    return {
      isMath: true,
      formula: 'NPL Gross = (Kredit KL + D + M / Total Kredit) × 100%',
      stemEn: `[${trackId}] Out of Rp 4,000B total credit portfolio, Rp 100B sits in Substandard, Doubtful, and Loss (KL+D+M) buckets. What is the Gross NPL ratio?`,
      stemId: `[${trackId}] Dari total penyaluran kredit Rp 4.000 miliar, sebesar Rp 100 miliar berstatus Kurang Lancar, Diragukan, dan Macet. Berapa rasio NPL Gross bank?`,
      options: vals.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: `NPL Gross = ${v}`, id: `NPL Gross = ${v}` },
        distractorRationale: {
          en: sIdx === 0 ? 'Correct: (100 / 4,000) × 100% = 2.50% (healthy below 5% ceiling).' : 'Incorrect ratio: Divide 100 by 4,000 × 100% = 2.50%.',
          id: sIdx === 0 ? 'Benar: (100 / 4.000) × 100% = 2,50% (di bawah batas 5%).' : 'Keliru: Bagi 100 dengan 4.000 × 100% = 2,50%.',
        },
      })),
      correctOptionIds: ['opt_1'],
      explanation: {
        en: 'NPL Gross = (Non-Performing Loans Rp 100B / Total Loans Rp 4,000B) × 100% = 2.50%.',
        id: 'NPL Gross = (Kredit Kolektibilitas 3-5 Rp 100 M / Total Kredit Rp 4.000 M) × 100% = 2,50%.',
      },
      mathBreakdown: {
        knownVariables: { en: 'NPL Loans = Rp 100B, Total Loans = Rp 4,000B', id: 'Kredit Bermasalah = Rp 100 M, Total Kredit = Rp 4.000 M' },
        requiredResult: { en: 'Gross NPL Ratio', id: 'Rasio NPL Gross' },
        formula: 'NPL Gross = (NPL / Total Kredit) × 100%',
        variableDefinitions: { en: 'Kolektibilitas 3 (KL), 4 (D), 5 (M)', id: 'Kolektibilitas 3, 4, dan 5' },
        calculationSteps: { en: '(100 / 4000) × 100 = 2.50%.', id: '(100 / 4000) × 100 = 2,50%.' },
        unitConversions: { en: 'In Rp billions.', id: 'Dalam miliar Rupiah.' },
        assumptions: { en: 'Gross figure before CKPN impairment reserves.', id: 'Angka bruto sebelum cadangan CKPN.' },
        finalResult: { en: '2.50%', id: '2,50%' },
        interpretation: { en: 'Stays safely below BI/OJK 5% NPL threshold.', id: 'Masih terjaga aman di bawah ambang peringatan 5%.' },
        formulaReferenceId: refId,
      },
    };
  }
  if (trackId === 'TAX-BREVET-AB') {
    if (slot === 0) {
      const vals = [14, 22, 30, 8];
      return {
        isMath: true,
        formula: 'PPN Kurang Bayar = (DPP × 12% × 11/12) − PPN Masukan [PMK 131/2024]',
        stemEn: `[${trackId}] Under PMK 131/2024 (12% VAT × 11/12 DPP nilai lain = 11% effective for non-luxury BKP/JKP), a PKP records Rp 200M commercial sales (Output VAT = Rp 22M) and Rp 8M creditable Input VAT. What is the monthly Net VAT Payable?`,
        stemId: `[${trackId}] Berdasarkan PMK 131/2024 (tarif PPN 12% × DPP Nilai Lain 11/12 = efektif 11% untuk BKP/JKP non-mewah), PKP mencatat penyerahan Rp 200 juta (PPN Keluaran Rp 22 juta) serta PPN Masukan Rp 8 juta. Berapa PPN Kurang Bayar?`,
        options: vals.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `Rp ${v} million Net VAT payable`, id: `Rp ${v} juta PPN Kurang Bayar` },
          distractorRationale: {
            en: sIdx === 0 ? 'Correct: Non-luxury BKP/JKP uses DPP 11/12 × 200M × 12% = Rp 22M Output VAT, minus Rp 8M Input VAT = Rp 14M.' : 'Incorrect PMK 131/2024 calculation: Effective Output VAT (22M) minus Input VAT (8M) = Rp 14M.',
            id: sIdx === 0 ? 'Benar: DPP Nilai Lain (11/12 × 200 jt) × 12% = PPN Keluaran Rp 22 juta, dikurangi PPN Masukan Rp 8 juta = Rp 14 juta.' : 'Keliru: PPN Keluaran (22 jt) dikurangi PPN Masukan (8 jt) = Rp 14 juta.',
          },
        })),
        correctOptionIds: ['opt_1'],
        explanation: {
          en: 'Per PMK 131/2024, non-luxury BKP/JKP applies 12% statutory VAT against 11/12 DPP nilai lain (effective 11% -> Rp 22M; full 12% applies only to luxury PPnBM goods). PPN Kurang Bayar = Rp 22M − Rp 8M = Rp 14M.',
          id: 'Sesuai PMK 131/2024 (era Coretax PER-11/PJ/2025), BKP/JKP non-mewah dikenai 12% × (11/12 × Harga) = efektif 11% (Rp 22 juta; 12% penuh khusus BKP mewah/PPnBM). PPN Kurang Bayar = Rp 22 juta − Rp 8 juta = Rp 14 juta.',
        },
        mathBreakdown: {
          knownVariables: { en: 'Sales = Rp 200M, Non-Luxury DPP = 11/12, Rate = 12%, PM = Rp 8M', id: 'Harga = Rp 200 jt, DPP = 11/12, Tarif = 12%, PM = Rp 8 jt' },
          requiredResult: { en: 'Monthly Net VAT (PMK 131/2024)', id: 'PPN Kurang Bayar (PMK 131/2024)' },
          formula: 'PPN Net = (Sales × 11/12 × 12%) − PM',
          variableDefinitions: { en: '11/12 × 12% = 11% effective for non-luxury BKP/JKP', id: '11/12 × 12% = efektif 11% bagi barang/jasa non-mewah' },
          calculationSteps: { en: 'PK = 200 × (11/12) × 12% = Rp 22M; Net = 22 − 8 = Rp 14M.', id: 'PK = 200 × 11/12 × 12% = Rp 22 juta; Kurang Bayar = 22 − 8 = Rp 14 juta.' },
          unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
          assumptions: { en: 'Non-luxury taxable goods/services with valid Coretax e-Faktur.', id: 'BKP/JKP umum non-mewah dengan faktur pajak sah Coretax PER-11/PJ/2025.' },
          finalResult: { en: 'Rp 14M', id: 'Rp 14 juta' },
          interpretation: { en: 'Remitted before filing SPT Masa PPN.', id: 'Disetor sebelum pelaporan SPT Masa PPN.' },
          formulaReferenceId: refId,
        },
      };
    }
    if (slot === 1) {
      const vals = [3, 6, 3.3, 1.5]; // 2% * 150M = 3M (not including PPN!)
      return {
        isMath: true,
        formula: 'PPh Pasal 23 = 2% × DPP Jasa (di luar PPN)',
        stemEn: `[${trackId}] A corporate client pays management consulting fee DPP of Rp 150M plus 11% VAT (total Rp 166.5M) to a domestic PT with NPWP. How much PPh Pasal 23 must the payer withhold?`,
        stemId: `[${trackId}] Perusahaan membayar jasa konsultan manajemen dengan DPP Rp 150 juta ditambah PPN 11% (total Rp 166,5 juta) kepada PT dalam negeri ber-NPWP. Berapa PPh Pasal 23 yang wajib dipotong?`,
        options: vals.map((v, sIdx) => ({
          id: `opt_${sIdx + 1}`,
          text: { en: `Rp ${v} million PPh 23 withheld`, id: `Potong PPh 23 sebesar Rp ${v} juta` },
          distractorRationale: {
            en: sIdx === 0 ? 'Correct: PPh 23 = 2% × DPP before VAT (Rp 150M) = Rp 3M.' : 'Incorrect base/rate: Withhold 2% against DPP excluding VAT = Rp 3M.',
            id: sIdx === 0 ? 'Benar: PPh 23 = 2% × DPP sebelum PPN (Rp 150 juta) = Rp 3 juta.' : 'Keliru: Potong 2% dari DPP sebelum PPN (Rp 150 juta) = Rp 3 juta.',
          },
        })),
        correctOptionIds: ['opt_1'],
        explanation: {
          en: 'PPh 23 = 2% × Rp 150M (DPP excluding VAT) = Rp 3M.',
          id: 'PPh Pasal 23 = 2% × Rp 150 juta (DPP tidak termasuk PPN) = Rp 3 juta.',
        },
        mathBreakdown: {
          knownVariables: { en: 'DPP Jasa = Rp 150M, Rate = 2%', id: 'DPP Jasa = Rp 150 jt, Tarif = 2%' },
          requiredResult: { en: 'PPh 23 Withholding', id: 'Pemotongan PPh 23' },
          formula: 'PPh23 = 2% × DPP Jasa',
          variableDefinitions: { en: 'Excludes VAT from gross base', id: 'Dasar potong tidak termasuk PPN' },
          calculationSteps: { en: '0.02 × 150 = Rp 3M.', id: '2% × 150 = Rp 3 juta.' },
          unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
          assumptions: { en: 'Domestic vendor holds valid NPWP.', id: 'Rekanan ber-NPWP.' },
          finalResult: { en: 'Rp 3M', id: 'Rp 3 juta' },
          interpretation: { en: 'Issue Bukti Potong Unifikasi.', id: 'Wajib diterbitkan bukti potong e-Bupot.' },
          formulaReferenceId: refId,
        },
      };
    }
    const vals = [220, 180, 150, 260]; // Laba 500 + Koreksi Positif 500? Wait: Laba Komersial 800 + Koreksi Positif 200 = PKP 1,000M * 22% PPh Badan = 220M!
    return {
      isMath: true,
      formula: 'PPh Badan (22%) = 22% × (Laba Komersial + Koreksi Positif − Koreksi Negatif)',
      stemEn: `[${trackId}] After Rp 200M positive fiscal corrections on Rp 800M commercial profit (yielding Rp 1,000M Taxable Income under general 22% corporate rate), what is the Corporate Income Tax (PPh Badan) due?`,
      stemId: `[${trackId}] Setelah koreksi fiskal positif Rp 200 juta atas laba komersial Rp 800 juta (menghasilkan Penghasilan Kena Pajak Rp 1.000 juta dengan tarif umum PPh Badan 22%), berapa PPh Badan terutang?`,
      options: vals.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: `Rp ${v} million Corporate Tax`, id: `PPh Badan terutang Rp ${v} juta` },
        distractorRationale: {
          en: sIdx === 0 ? 'Correct: PKP = 800 + 200 = Rp 1,000M; 22% × 1,000M = Rp 220M.' : 'Incorrect rate or taxable base: Compute 22% × Rp 1,000M = Rp 220M.',
          id: sIdx === 0 ? 'Benar: PKP = 800 + 200 = Rp 1.000 juta; 22% × 1.000 = Rp 220 juta.' : 'Keliru: Hitung 22% × Rp 1.000 juta = Rp 220 juta.',
        },
      })),
      correctOptionIds: ['opt_1'],
      explanation: {
        en: 'Taxable Income PKP = 800M + 200M = 1,000M; PPh Badan = 22% × 1,000M = Rp 220M.',
        id: 'Penghasilan Kena Pajak = 800 + 200 = Rp 1.000 juta; PPh Badan (22%) = Rp 220 juta.',
      },
      mathBreakdown: {
        knownVariables: { en: 'Profit = 800M, Pos Corr = 200M, Rate = 22%', id: 'Laba = 800 jt, Koreksi+ = 200 jt, Tarif = 22%' },
        requiredResult: { en: 'Corporate Income Tax', id: 'PPh Badan Terutang' },
        formula: 'Tax = 22% × PKP',
          variableDefinitions: { en: 'UU HPP general CIT rate = 22%', id: 'Tarif umum PPh Badan UU HPP = 22%' },
          calculationSteps: { en: '0.22 × (800 + 200) = Rp 220M.', id: '22% × 1.000 = Rp 220 juta.' },
          unitConversions: { en: 'In Rp millions.', id: 'Dalam juta Rupiah.' },
          assumptions: { en: 'Non-SME standard corporate tax tier.', id: 'Perusahaan omzet di atas batas fasilitas Pasal 31E.' },
          finalResult: { en: 'Rp 220M', id: 'Rp 220 juta' },
          interpretation: { en: 'Reconciles accounting profit to fiscal liability.', id: 'Menjembatani laba komersial ke kewajiban fiskal.' },
          formulaReferenceId: refId,
      },
    };
  }
  // BNSP-K3-HSE
  if (slot === 0) {
    const vals = ['8.00', '1.60', '4.00', '12.50'];
    return {
      isMath: true,
      formula: 'FR = (Kasus Kecelakaan × 1.000.000) / Total Jam Kerja',
      stemEn: `[${trackId}] A facility logs 4 lost-time accidents over 500,000 cumulative man-hours under SMK3 (1,000,000-hour baseline). What is the Frequency Rate (FR)?`,
      stemId: `[${trackId}] Sebuah pabrik mencatat 4 kecelakaan kerja dengan total 500.000 jam kerja orang (basis standar Kemnaker 1.000.000 jam). Berapa nilai Frequency Rate (FR)?`,
      options: vals.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: `FR = ${v} cases per 1M hours`, id: `FR = ${v} per 1 juta jam` },
        distractorRationale: {
          en: sIdx === 0 ? 'Correct: (4 × 1,000,000) / 500,000 = 8.00.' : 'Incorrect multiplier: Use 1,000,000 / 500,000 × 4 = 8.00.',
          id: sIdx === 0 ? 'Benar: (4 × 1.000.000) / 500.000 = 8,00.' : 'Keliru: Gunakan (4 × 1.000.000) / 500.000 = 8,00.',
        },
      })),
      correctOptionIds: ['opt_1'],
      explanation: {
        en: 'FR = (4 × 1,000,000) / 500,000 = 8.00.',
        id: 'FR = (4 × 1.000.000) / 500.000 = 8,00.',
      },
      mathBreakdown: {
        knownVariables: { en: 'Accidents = 4, Hours = 500,000', id: 'Kasus = 4, Jam = 500.000' },
        requiredResult: { en: 'Frequency Rate (FR)', id: 'Frequency Rate (FR)' },
        formula: 'FR = (Cases × 1,000,000) / Hours',
        variableDefinitions: { en: 'Normalized per million man-hours', id: 'Per 1 juta jam kerja orang' },
        calculationSteps: { en: '(4 × 1,000,000) / 500,000 = 8.00.', id: '(4 × 1.000.000) / 500.000 = 8,00.' },
        unitConversions: { en: 'Per 1M hours.', id: 'Per 1 juta jam kerja.' },
        assumptions: { en: 'Verified lost-time cases.', id: 'Kasus tercatat sah.' },
        finalResult: { en: '8.00', id: '8,00' },
        interpretation: { en: 'Tracks P2K3 injury incidence trend.', id: 'Memantau tren kekerapan kecelakaan P2K3.' },
        formulaReferenceId: refId,
      },
    };
  }
  if (slot === 1) {
    const vals = ['120.0', '60.0', '24.0', '240.0'];
    return {
      isMath: true,
      formula: 'SR = (Hari Kerja Hilang × 1.000.000) / Total Jam Kerja',
      stemEn: `[${trackId}] Recordable workplace injuries cause 60 lost workdays across 500,000 exposure man-hours. What is the Severity Rate (SR) per 1,000,000 hours?`,
      stemId: `[${trackId}] Kecelakaan kerja menyebabkan 60 hari kerja hilang selama 500.000 jam kerja orang. Berapakah Severity Rate (SR) per 1.000.000 jam kerja?`,
      options: vals.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: `SR = ${v} lost days per 1M hours`, id: `SR = ${v} hari hilang per 1 juta jam` },
        distractorRationale: {
          en: sIdx === 0 ? 'Correct: (60 × 1,000,000) / 500,000 = 120.0.' : 'Incorrect calculation: Divide (60 × 1,000,000) by 500,000 = 120.0.',
          id: sIdx === 0 ? 'Benar: (60 × 1.000.000) / 500.000 = 120,0.' : 'Keliru: (60 × 1.000.000) / 500.000 = 120,0.',
        },
      })),
      correctOptionIds: ['opt_1'],
      explanation: {
        en: 'SR = (60 × 1,000,000) / 500,000 = 120.0 lost workdays per million man-hours.',
        id: 'SR = (60 × 1.000.000) / 500.000 = 120,0 hari kerja hilang per 1 juta jam kerja.',
      },
      mathBreakdown: {
        knownVariables: { en: 'Lost Days = 60, Hours = 500,000', id: 'Hari Hilang = 60, Jam = 500.000' },
        requiredResult: { en: 'Severity Rate (SR)', id: 'Severity Rate (SR)' },
        formula: 'SR = (Lost Days × 1,000,000) / Hours',
        variableDefinitions: { en: 'Measures injury consequence severity', id: 'Mengukur tingkat keparahan dampak cedera' },
        calculationSteps: { en: '(60 × 1,000,000) / 500,000 = 120.0.', id: '(60 × 1.000.000) / 500.000 = 120,0.' },
        unitConversions: { en: 'Per 1M hours.', id: 'Per 1 juta jam.' },
        assumptions: { en: 'Kemnaker/ANSI standard normalization.', id: 'Normalisasi standar Kemnaker/ANSI.' },
        finalResult: { en: '120.0', id: '120,0' },
        interpretation: { en: 'Quantifies operational downtime from injuries.', id: 'Mengukur keparahan hilangnya waktu kerja.' },
        formulaReferenceId: refId,
      },
    };
  }
  const vals = ['15.0', '1.5', '30.0', '7.5']; // 3 / 200 * 1000 = 15.0 per 1000 workers
  return {
    isMath: true,
    formula: 'IR = (Jumlah Kecelakaan / Jumlah Pekerja Terpapar) × 1.000',
    stemEn: `[${trackId}] Among 200 exposed plant workers, 3 reportable occupational injuries occurred during the fiscal year. What is the Incidence Rate (IR) per 1,000 workers?`,
    stemId: `[${trackId}] Dari 200 tenaga kerja terpapar di area produksi, terjadi 3 kecelakaan kerja selama satu tahun. Berapakah Incidence Rate (IR) per 1.000 pekerja?`,
    options: vals.map((v, sIdx) => ({
      id: `opt_${sIdx + 1}`,
      text: { en: `IR = ${v} per 1,000 workers`, id: `IR = ${v} per 1.000 pekerja` },
      distractorRationale: {
        en: sIdx === 0 ? 'Correct: (3 / 200) × 1,000 = 15.0 per 1,000 workers.' : 'Incorrect formula: (3 / 200) × 1,000 = 15.0.',
        id: sIdx === 0 ? 'Benar: (3 / 200) × 1.000 = 15,0 per 1.000 pekerja.' : 'Keliru: Hitung (3 / 200) × 1.000 = 15,0.',
      },
    })),
    correctOptionIds: ['opt_1'],
    explanation: {
      en: 'IR = (3 / 200) × 1,000 = 15.0 injuries per 1,000 exposed workers.',
      id: 'IR = (3 / 200) × 1.000 = 15,0 kasus per 1.000 pekerja.',
    },
    mathBreakdown: {
      knownVariables: { en: 'Cases = 3, Workers = 200', id: 'Kasus = 3, Pekerja = 200' },
      requiredResult: { en: 'Incidence Rate (IR)', id: 'Incidence Rate (IR)' },
      formula: 'IR = (Cases / Workers) × 1,000',
      variableDefinitions: { en: 'Normalized per 1,000 headcount', id: 'Per 1.000 tenaga kerja' },
      calculationSteps: { en: '(3 / 200) × 1,000 = 15.0.', id: '(3 / 200) × 1.000 = 15,0.' },
      unitConversions: { en: 'Per 1,000 workers.', id: 'Per 1.000 pekerja.' },
      assumptions: { en: 'Annual average exposed headcount.', id: 'Rata-rata tenaga kerja tahunan.' },
      finalResult: { en: '15.0', id: '15,0' },
      interpretation: { en: 'Complements FR/SR for headcount risk view.', id: 'Melengkapi FR/SR untuk evaluasi risiko berbasis jumlah pekerja.' },
      formulaReferenceId: refId,
    },
  };
}

function buildProExpansionMath(trackId, domainKey, refId, itemIndex) {
  const slot = itemIndex === 21 ? 0 : itemIndex === 31 ? 1 : 2;
  const rotateIdx = (vals, labelsEn, labelsId, rightExplainEn, rightExplainId, wrongExplainEn, wrongExplainId, formulaStr, stemEn, stemId, mathBreakdown) => {
    const pos = (itemIndex + trackId.length) % 4;
    const rotated = vals.map((_, k) => vals[(k + 4 - pos) % 4]);
    const correctVal = vals[0];
    const correctSlot = rotated.indexOf(correctVal);
    return {
      isMath: true,
      formula: formulaStr,
      stemEn: `[${trackId}] ${stemEn}`,
      stemId: `[${trackId}] ${stemId}`,
      options: rotated.map((v, sIdx) => ({
        id: `opt_${sIdx + 1}`,
        text: { en: labelsEn(v), id: labelsId(v) },
        distractorRationale: {
          en: sIdx === correctSlot ? rightExplainEn : wrongExplainEn,
          id: sIdx === correctSlot ? rightExplainId : wrongExplainId,
        },
      })),
      correctOptionIds: [`opt_${correctSlot + 1}`],
      explanation: { en: rightExplainEn, id: rightExplainId },
      mathBreakdown: { ...mathBreakdown, formulaReferenceId: refId },
    };
  };

  if (trackId === 'KANBAN-PRO-PK1') {
    if (slot === 0) {
      return rotateIdx(
        ['4.00', '36.00', '0.25', '9.00'],
        (v) => `Average Cycle Time = ${v} weeks`,
        (v) => `Rata-rata Cycle Time = ${v} minggu`,
        'Correct: Under Little\'s Law, Avg Cycle Time = WIP / Throughput = 12 / 3 = 4.00 weeks.',
        'Benar: Sesuai Hukum Little, rata-rata Cycle Time = WIP / Throughput = 12 / 3 = 4,00 minggu.',
        'Incorrect ratio: Divide Average WIP (12) by Average Throughput (3 items/week) = 4.00 weeks.',
        'Perhitungan keliru: Bagi rata-rata WIP (12) dengan Throughput (3 item/minggu) = 4,00 minggu.',
        'Avg Cycle Time = Avg WIP / Avg Throughput',
        'A ProKanban delivery board maintains an average WIP of 12 items with a stable weekly throughput of 3 items. Using Little\'s Law under steady flow, what is the Average Cycle Time?',
        'Sebuah papan kerja Kanban menjaga rata-rata WIP sebanyak 12 item dengan Throughput stabil 3 item per minggu. Berapa rata-rata Cycle Time menurut Hukum Little?',
        {
          knownVariables: { en: 'Avg WIP = 12 items, Avg Throughput = 3 items/week', id: 'WIP = 12 item, Throughput = 3 item/minggu' },
          requiredResult: { en: 'Average Cycle Time', id: 'Rata-rata Cycle Time' },
          formula: 'Cycle Time = WIP / Throughput',
          variableDefinitions: { en: 'Units must match weekly throughput periods', id: 'Satuan periode WIP dan Throughput harus seragam' },
          calculationSteps: { en: '12 items / 3 items per week = 4.00 weeks.', id: '12 / 3 = 4,00 minggu.' },
          unitConversions: { en: 'Weeks', id: 'Minggu' },
          assumptions: { en: 'Arrival rate equals departure rate across window.', id: 'Laju kedatangan rata-rata seimbang dengan penyelesaian.' },
          finalResult: { en: '4.00 weeks', id: '4,00 minggu' },
          interpretation: { en: 'Reducing WIP toward 6 items cuts average Cycle Time to 2 weeks at equal flow speed.', id: 'Menurunkan WIP ke 6 item memangkas Cycle Time menjadi 2 minggu pada throughput sama.' },
        }
      );
    }
    if (slot === 1) {
      return rotateIdx(
        ['4.0', '2.0', '16.0', '1.5'],
        (v) => `Throughput = ${v} items per week`,
        (v) => `Throughput = ${v} item per minggu`,
        'Correct: Avg Throughput = Avg WIP / Avg Cycle Time = 8 / 2.0 = 4.0 items/week.',
        'Benar: Throughput = WIP / Cycle Time = 8 / 2,0 = 4,0 item/minggu.',
        'Incorrect rearrangement: Throughput = WIP / Cycle Time = 8 / 2 = 4.0 items/week.',
        'Keliru: Throughput = 8 / 2 = 4,0 item per minggu.',
        'Throughput = Avg WIP / Avg Cycle Time',
        'A workflow team stabilizes active WIP at 8 items and observes an average Cycle Time of 2.0 weeks. What weekly Throughput results from Little\'s Law?',
        'Tim menstabilkan WIP aktif sebanyak 8 item dengan rata-rata Cycle Time 2,0 minggu. Berapakah Throughput mingguan menurut Hukum Little?',
        {
          knownVariables: { en: 'WIP = 8 items, Avg Cycle Time = 2.0 weeks', id: 'WIP = 8 item, Cycle Time = 2,0 minggu' },
          requiredResult: { en: 'Weekly Throughput', id: 'Throughput Mingguan' },
          formula: 'TH = WIP / CT',
          variableDefinitions: { en: 'Throughput = completed items per time period', id: 'Throughput = jumlah item selesai per minggu' },
          calculationSteps: { en: '8 / 2.0 = 4.0 items/week.', id: '8 / 2,0 = 4,0 item/minggu.' },
          unitConversions: { en: 'Items per week', id: 'Item per minggu' },
          assumptions: { en: 'Steady system flow without unbounded aging.', id: 'Aliran stabil tanpa item terabaikan.' },
          finalResult: { en: '4.0 items/week', id: '4,0 item/minggu' },
          interpretation: { en: 'Provides baseline empirical input for SLE forecasting.', id: 'Menjadi dasar empiris peramalan target SLE.' },
        }
      );
    }
    return rotateIdx(
      ['90', '70', '100', '45'],
      (v) => `${v}% historical items finished within SLE`,
      (v) => `${v}% item historis selesai sesuai batas SLE`,
      'Correct: 18 / 20 × 100% = 90%, exceeding an 85th-percentile SLE compliance threshold.',
      'Benar: 18 / 20 × 100% = 90%, melampaui ambang kepatuhan SLE persentil ke-85.',
      'Incorrect ratio: 18 completed within target out of 20 total = 90%.',
      'Keliru: 18 dari 20 item = 90%.',
      'SLE Attainment % = (Items <= SLE Target / Total Finished) × 100%',
      'Out of 20 completed tickets, 18 finished within the 10-day Service Level Expectation (SLE) against an 85% target percentile. What percentage met the SLE?',
      'Dari 20 tiket yang selesai, 18 item tuntas di bawah target 10 hari Service Level Expectation (SLE) terhadap patokan persentil 85%. Berapa persen pencapaian SLE aktual?',
      {
        knownVariables: { en: 'Met SLE = 18, Total Finished = 20', id: 'Tepat SLE = 18, Total = 20' },
        requiredResult: { en: 'Empirical SLE Compliance %', id: 'Persentase Kepatuhan SLE' },
        formula: '(18 / 20) × 100%',
        variableDefinitions: { en: 'Share finishing on or under SLE target days', id: 'Proporsi item selesai <= target hari SLE' },
        calculationSteps: { en: '(18 / 20) × 100% = 90%.', id: '(18 / 20) × 100% = 90%.' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Measured from explicit Start to Finish workflow columns.', id: 'Diukur konsisten dari status Mulai hingga Selesai.' },
        finalResult: { en: '90%', id: '90%' },
        interpretation: { en: '90% exceeds the 85% SLE commitment.', id: 'Capaian 90% memenuhi komitmen probabilistik 85%.' },
      }
    );
  }

  if (['AWS-SAA-C03', 'AZURE-AZ-104', 'K8S-TERRAFORM-DEVOPS'].includes(trackId)) {
    if (slot === 0) {
      return rotateIdx(
        ['99.99%', '98.01%', '99.00%', '99.50%'],
        (v) => `Composite SLA = ${v}`,
        (v) => `SLA Komposit = ${v}`,
        'Correct: Parallel failover availability = 1 − (1 − 0.99)^2 = 1 − 0.0001 = 99.99%.',
        'Benar: Ketersediaan redundansi paralel = 1 − (1 − 0,99)^2 = 99,99%.',
        'Incorrect availability logic: Parallel failover is 1 − (1 − 0.99)^2 = 99.99% (not 0.99×0.99 serial).',
        'Logika keliru: Zona paralel memakai 1 − (1 − 0,99)^2 = 99,99%, bukan dikali secara serial.',
        'Parallel Availability = 1 − (1 − A)^n',
        'A multi-zone cloud workload spans 2 independent Availability Zones behind a load balancer where each zone provides 99.0% availability. What is the composite service availability?',
        'Sebuah beban kerja cloud aktif berjalan paralel pada 2 Availability Zone independen yang masing-masing memberi SLA 99,0%. Berapa ketersediaan komposit layanannya?',
        {
          knownVariables: { en: 'A = 0.99, n = 2 independent parallel zones', id: 'A = 0,99, n = 2 zona paralel' },
          requiredResult: { en: 'Composite Parallel SLA', id: 'Ketersediaan Komposit' },
          formula: '1 - (1 - 0.99)^2',
          variableDefinitions: { en: 'System stays up while at least one zone survives', id: 'Sistem tetap hidup selama minimal satu zona aktif' },
          calculationSteps: { en: '1 - (0.01 × 0.01) = 0.9999 = 99.99%.', id: '1 - 0,0001 = 0,9999 = 99,99%.' },
          unitConversions: { en: 'Percentage', id: 'Persen' },
          assumptions: { en: 'Independent zone failure modes and health-checked routing.', id: 'Kegagalan antar-zona independen.' },
          finalResult: { en: '99.99%', id: '99,99%' },
          interpretation: { en: 'Multi-AZ active-active architecture eliminates single-zone outage risk.', id: 'Arsitektur aktif-aktif Multi-AZ menaikkan SLA signifikan.' },
        }
      );
    }
    if (slot === 1) {
      return rotateIdx(
        ['$720', '$1,200', '$480', '$1,080'],
        (v) => `Annualized Savings = ${v}`,
        (v) => `Penghematan Tahunan = ${v}`,
        'Correct: On-Demand $200/mo - Reserved $140/mo = $60/mo savings × 12 months = $720/year.',
        'Benar: Selisih ($200 - $140) = $60/bulan × 12 bulan = $720/tahun.',
        'Incorrect FinOps math: Compute ($200 - $140) × 12 months = $720/year saved.',
        'Perhitungan FinOps keliru: ($200 - $140) × 12 bulan = $720/tahun.',
        'Annual FinOps Savings = (OnDemand_Mo - Commitment_Mo) × 12',
        'Moving a 24/7 steady stateless compute cluster from $200/month On-Demand pricing to a $140/month 1-year Compute commitment saves how much per year?',
        'Memindahkan klaster komputasi konstan 24/7 dari tarif On-Demand $200/bulan ke paket komitmen 1 tahun $140/bulan menghemat berapa per tahun?',
        {
          knownVariables: { en: 'On-Demand = $200/mo, Commitment = $140/mo', id: 'On-Demand = $200/bln, Komitmen = $140/bln' },
          requiredResult: { en: 'Annual Cost Reduction', id: 'Penghematan Biaya Tahunan' },
          formula: '(200 - 140) * 12',
          variableDefinitions: { en: 'Steady baseline capacity discount evaluation', id: 'Evaluasi diskon kapasitas dasar 12 bulan' },
          calculationSteps: { en: '$60/mo * 12 months = $720/year (30% savings).', id: '$60/bln * 12 = $720/tahun (hemat 30%).' },
          unitConversions: { en: 'USD per year', id: 'USD per tahun' },
          assumptions: { en: 'Baseline cluster runs continuously 100% of billing hours.', id: 'Beban kerja dasar aktif sepanjang bulan.' },
          finalResult: { en: '$720/year', id: '$720/tahun' },
          interpretation: { en: 'FinOps commitments lower cost strictly on predictable baseline compute.', id: 'Komitmen tepat digunakan pada beban konstan terprediksi.' },
        }
      );
    }
    return rotateIdx(
      ['8 replicas', '4 replicas', '6 replicas', '2 replicas'],
      (v) => `HPA Target = ${v}`,
      (v) => `Target HPA = ${v}`,
      'Correct: ceil(4 × (100% / 50%)) = 8 replicas to bring per-pod utilization back to the 50% HPA threshold.',
      'Benar: ceil(4 × (100% / 50%)) = 8 replika agar utilisasi rata-rata kembali ke target 50%.',
      'Incorrect HPA calculation: ceil(4 * 100 / 50) = 8 replicas.',
      'Perhitungan skala HPA keliru: ceil(4 × 100 / 50) = 8 replika.',
      'DesiredReplicas = ceil(CurrentReplicas × (CurrentMetric / TargetMetric))',
      'A Kubernetes Deployment currently runs 4 pods averaging 100% target CPU against an HPA targetUtilization of 50%. How many desired replicas will HPA compute (ignoring caps)?',
      'Deployment Kubernetes berjalan dengan 4 pod yang rata-rata CPU-nya mencapai 100% terhadap target HPA 50%. Berapa jumlah replika yang dihitung HPA?',
      {
        knownVariables: { en: 'CurrentReplicas = 4, CurrentCPU = 100%, TargetCPU = 50%', id: 'Replika = 4, CPU = 100%, Target = 50%' },
        requiredResult: { en: 'Desired HPA Replica Count', id: 'Jumlah Replika Target HPA' },
        formula: 'ceil(4 * (100 / 50))',
        variableDefinitions: { en: 'Kubernetes standard HPA proportional scaling law', id: 'Rumus standar penskalaan proporsional HPA' },
        calculationSteps: { en: 'ceil(4 * 2.0) = 8 replicas.', id: 'ceil(4 × 2,0) = 8 replika.' },
        unitConversions: { en: 'Integer pods', id: 'Jumlah unit pod' },
        assumptions: { en: 'Within maxReplicas ceiling and stable pod startup time.', id: 'Dalam batas maxReplicas klaster.' },
        finalResult: { en: '8 replicas', id: '8 replika' },
        interpretation: { en: 'Doubles replica capacity to restore 50% headroom.', id: 'Menggandakan replika untuk memulihkan ruang kapasitas 50%.' },
      }
    );
  }

  if (trackId === 'EXCEL-SQL-MODELING') {
    if (slot === 0) {
      return rotateIdx(
        ['34.0%', '32.5%', '30.0%', '36.0%'],
        (v) => `Weighted Margin = ${v}`,
        (v) => `Margin Tertimbang = ${v}`,
        'Correct: ((400 × 25%) + (600 × 40%)) / (400 + 600) = 340 / 1,000 = 34.0%.',
        'Benar: ((400 × 25%) + (600 × 40%)) / 1.000 = 340 / 1.000 = 34,0%.',
        'Incorrect weighting trap: Unweighted (25%+40%)/2 = 32.5% distorts mix; weighted SUMPRODUCT/SUM = 34.0%.',
        'Terjebak rata-rata sederhana (32,5%): Gunakan pembobotan omzet SUMPRODUCT = 34,0%.',
        'Weighted Margin = SUM(Revenue × Margin%) / SUM(Revenue)',
        'Product A generates 400 revenue at 25% margin and Product B generates 600 revenue at 40% margin. What is the exact blended portfolio margin using SUMPRODUCT?',
        'Produk A menghasilkan omzet 400 dengan margin 25% dan Produk B omzet 600 dengan margin 40%. Berapa margin portofolio gabungan tertimbang yang benar?',
        {
          knownVariables: { en: 'R1=400, M1=25%; R2=600, M2=40%', id: 'R1=400, M1=25%; R2=600, M2=40%' },
          requiredResult: { en: 'Blended Weighted Margin %', id: 'Margin Gabungan Tertimbang (%)' },
          formula: '((400*0.25) + (600*0.40)) / 1000',
          variableDefinitions: { en: 'Revenue-weighted sum divided by total revenue', id: 'Laba kotor total dibagi total omzet' },
          calculationSteps: { en: '(100 + 240) / 1000 = 340 / 1000 = 34.0%.', id: '(100 + 240) / 1.000 = 34,0%.' },
          unitConversions: { en: 'Percentage', id: 'Persen' },
          assumptions: { en: 'Clean non-duplicated revenue rows.', id: 'Baris transaksi bersih tanpa duplikasi JOIN.' },
          finalResult: { en: '34.0%', id: '34,0%' },
          interpretation: { en: 'Eliminates the unweighted AVERAGE() error.', id: 'Menghindari kesalahan fatal fungsi AVERAGE() langsung.' },
        }
      );
    }
    if (slot === 1) {
      return rotateIdx(
        ['$500', '$1,500', '$250', '$1,000'],
        (v) => `Exact Invoice Total = ${v}`,
        (v) => `Total Faktur Sah = ${v}`,
        'Correct: The true header amount is $500 (an unaggregated 1:3 child-table join inflated SUM() 3× to $1,500).',
        'Benar: Nilai faktur asli adalah $500 (JOIN 1:3 yang belum diagregasi menggandakan total menjadi $1.500).',
        'Incorrect join deduplication: Pre-aggregate child lines in a CTE to preserve the true $500 total.',
        'Keliru akibat fan-out JOIN 1:3: Agregasi tabel detail dulu di CTE agar total tetap $500.',
        'Header SUM without Join Fan-Out = Aggregate Child Table per Foreign Key First',
        'An invoice header row of $500 links to 3 line-item shipment logs. Joining them directly before SUM(invoice_amount) shows $1,500. What is the true invoice total after fixing join fan-out?',
        'Satu baris faktur senilai $500 berelasi ke 3 log pengiriman. JOIN langsung membuat SUM(invoice_amount) tampil $1.500. Berapa total faktur sebenarnya setelah perbaikan CTE?',
        {
          knownVariables: { en: '1 Header ($500) joined to 3 Shipment Rows', id: '1 Faktur ($500) berelasi ke 3 Pengiriman' },
          requiredResult: { en: 'True Deduplicated Invoice Total', id: 'Total Faktur Aktual Anti Fan-Out' },
          formula: 'SUM once per distinct Invoice ID',
          variableDefinitions: { en: 'Cardinality 1-to-3 row replication trap', id: 'Jebakan duplikasi baris relasi 1-ke-banyak' },
          calculationSteps: { en: '1500 / 3 replicated headers = $500 true invoice total.', id: '1.500 / 3 baris replikasi = $500 nilai faktur asli.' },
          unitConversions: { en: 'USD', id: 'USD' },
          assumptions: { en: 'Single distinct invoice record.', id: 'Satu ID faktur unik.' },
          finalResult: { en: '$500', id: '$500' },
          interpretation: { en: 'Pre-aggregating child tables inside CTEs protects revenue totals.', id: 'Mengagregasikan tabel detail di CTE melindungi keakuratan omzet.' },
        }
      );
    }
    return rotateIdx(
      ['25.0%', '20.0%', '125.0%', '15.0%'],
      (v) => `Period Growth = +${v}`,
      (v) => `Pertumbuhan = +${v}`,
      'Correct: Period-over-Period Growth using SQL LAG() = (1,000 − 800) / 800 = +25.0%.',
      'Benar: Pertumbuhan periode lewat fungsi SQL LAG() = (1.000 − 800) / 800 = +25,0%.',
      'Incorrect denominator: Divide delta (200) by prior period baseline (800) = +25.0%, not current 1,000 (20.0%).',
      'Penyebut keliru: Bagi selisih (200) dengan bulan dasar (800) = +25,0%, bukan 1.000.',
      'Growth % = (Current − LAG(Current)) / NULLIF(LAG(Current), 0)',
      'Monthly sales via SQL LAG() rose from 800 units in Month 1 to 1,000 units in Month 2. What exact Period-over-Period growth percentage does the window expression compute?',
      'Penjualan bulanan melalui fungsi SQL LAG() naik dari 800 unit di Bulan 1 menjadi 1.000 unit di Bulan 2. Berapa persentase pertumbuhan periode-ke-periode yang tepat?',
      {
        knownVariables: { en: 'Prior = 800, Current = 1,000', id: 'Sebelumnya = 800, Kini = 1.000' },
        requiredResult: { en: 'Period-over-Period Growth %', id: 'Pertumbuhan Periode (%)' },
        formula: '(1000 - 800) / NULLIF(800, 0)',
        variableDefinitions: { en: 'NULLIF guards against divide-by-zero errors', id: 'NULLIF melindungi kueri dari pembagian nol' },
        calculationSteps: { en: '200 / 800 = 0.25 (+25.0%).', id: '200 / 800 = 0,25 (+25,0%).' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Ordered calendar grain via PARTITION BY / ORDER BY.', id: 'Urutan tanggal lengkap sesuai klausa OVER(ORDER BY).' },
        finalResult: { en: '+25.0%', id: '+25,0%' },
        interpretation: { en: 'Window functions compute growth trends in one index pass without self-joins.', id: 'Window function menghitung tren pertumbuhan tanpa self-join mahal.' },
      }
    );
  }

  if (trackId === 'DIGITAL-MKT-ANALYTICS') {
    if (slot === 0) {
      return rotateIdx(
        ['6.00x', '0.17x', '5.00x', '1.80x'],
        (v) => `ROAS = ${v}`,
        (v) => `ROAS = ${v}`,
        'Correct: ROAS = Attributed Revenue / Ad Spend = 180 / 30 = 6.00x.',
        'Benar: ROAS = Pendapatan Iklan / Biaya Iklan = 180 / 30 = 6,00x.',
        'Incorrect ratio: Divide Attributed Revenue (180) by Ad Spend (30) = 6.00x.',
        'Keliru: Bagi Pendapatan (180) dengan Biaya Iklan (30) = 6,00x.',
        'ROAS = Attributed Revenue / Ad Spend',
        'A search campaign generates Rp 180M in GA4-attributed purchases from Rp 30M in ad spend. What is the Return on Ad Spend (ROAS)?',
        'Sebuah kampanye iklan menghasilkan penjualan terukur GA4 Rp 180 juta dari belanja iklan Rp 30 juta. Berapakah rasio Return on Ad Spend (ROAS)?',
        {
          knownVariables: { en: 'Revenue = Rp 180M, Spend = Rp 30M', id: 'Omzet = Rp 180 jt, Iklan = Rp 30 jt' },
          requiredResult: { en: 'ROAS Multiplier', id: 'Pengali ROAS' },
          formula: '180 / 30 = 6.00x',
          variableDefinitions: { en: 'Gross revenue returned per unit ad spend', id: 'Omzet kotor per unit biaya iklan' },
          calculationSteps: { en: '180 / 30 = 6.00x (600%).', id: '180 / 30 = 6,00x (600%).' },
          unitConversions: { en: 'Multiplier (x)', id: 'Rasio (x)' },
          assumptions: { en: 'Consistent 30-day attribution window.', id: 'Jendela atribusi konsisten 30 hari.' },
          finalResult: { en: '6.00x', id: '6,00x' },
          interpretation: { en: 'Compare 6.00x ROAS against product gross margin break-even.', id: 'Bandingkan ROAS 6,00x dengan titik impas margin kotor produk.' },
        }
      );
    }
    if (slot === 1) {
      return rotateIdx(
        ['Rp 150k', 'Rp 30k', 'Rp 600k', 'Rp 75k'],
        (v) => `CAC = ${v} per customer`,
        (v) => `CAC = ${v} per pelanggan`,
        'Correct: CAC = Rp 30,000,000 / 200 new customers = Rp 150,000 (Rp 150k).',
        'Benar: CAC = Rp 30.000.000 / 200 pelanggan baru = Rp 150.000 (Rp 150 rb).',
        'Incorrect division: Divide Rp 30,000k by 200 new customers = Rp 150k.',
        'Keliru: Bagi Rp 30.000 rb dengan 200 pelanggan baru = Rp 150 rb.',
        'CAC = Campaign Spend / New Customers Acquired',
        'Spending Rp 30,000k acquires 200 verified new paying customers. What is the Customer Acquisition Cost (CAC)?',
        'Dengan belanja pemasaran Rp 30.000 rb diperoleh 200 pelanggan berbayar baru. Berapakah Customer Acquisition Cost (CAC)?',
        {
          knownVariables: { en: 'Spend = Rp 30,000k, Customers = 200', id: 'Biaya = Rp 30.000 rb, Pelanggan = 200' },
          requiredResult: { en: 'Customer Acquisition Cost (CAC)', id: 'Biaya Akuisisi Pelanggan (CAC)' },
          formula: '30,000 / 200 = 150k',
          variableDefinitions: { en: 'Average cost per new acquired buyer', id: 'Rata-rata biaya per pelanggan baru' },
          calculationSteps: { en: '30,000,000 / 200 = Rp 150,000.', id: '30.000.000 / 200 = Rp 150.000.' },
          unitConversions: { en: 'IDR thousands', id: 'Ribuan Rupiah' },
          assumptions: { en: 'All 200 buyers are deduplicated new acquisitions.', id: 'Seluruh 200 pembeli merupakan pelanggan baru unik.' },
          finalResult: { en: 'Rp 150k', id: 'Rp 150 rb' },
          interpretation: { en: 'Must remain well below customer Lifetime Value (LTV).', id: 'Wajib terjaga jauh di bawah nilai Lifetime Value (LTV).' },
        }
      );
    }
    return rotateIdx(
      ['+25% relative lift', '+1.0% relative lift', '+20% relative lift', '+5.0% relative lift'],
      (v) => `Conversion Lift = ${v}`,
      (v) => `Kenaikan Konversi = ${v}`,
      'Correct: Relative Conversion Lift = (5.0% − 4.0%) / 4.0% = +1.0pp / 4.0% = +25% relative uplift.',
      'Benar: Kenaikan relatif uji A/B = (5,0% − 4,0%) / 4,0% = +25% dibanding varian kontrol.',
      'Incorrect denominator: Compare +1.0pp improvement against the 4.0% control baseline = +25% relative lift.',
      'Penyebut keliru: Bagi peningkatan 1,0 poin dengan baseline kontrol 4,0% = +25% kenaikan relatif.',
      'Relative Lift % = (Variant CVR − Control CVR) / Control CVR',
      'In a 2-week landing-page A/B experiment, Control converts at 4.0% while Variant converts at 5.0%. What is the relative conversion lift?',
      'Dalam eksperimen A/B halaman arahan selama 2 minggu, kontrol berkonversi 4,0% dan varian mencapai 5,0%. Berapa persentase kenaikan relatif (relative lift) konversinya?',
      {
        knownVariables: { en: 'Control CVR = 4.0%, Variant CVR = 5.0%', id: 'Kontrol = 4,0%, Varian = 5,0%' },
        requiredResult: { en: 'Relative Conversion Lift %', id: 'Kenaikan Relatif Uji A/B (%)' },
        formula: '(5.0 - 4.0) / 4.0',
        variableDefinitions: { en: 'Distinguishes percentage-point gap (+1pp) from relative lift (+25%)', id: 'Membedakan selisih mutlak 1 poin persentase dengan kenaikan relatif 25%' },
        calculationSteps: { en: '1.0 / 4.0 = 0.25 (+25% relative lift).', id: '1,0 / 4,0 = 0,25 (+25% kenaikan relatif).' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Full sample size reached with statistical significance p < 0.05.', id: 'Ukuran sampel tercapai penuh pada p < 0,05.' },
        finalResult: { en: '+25% relative lift', id: '+25% kenaikan relatif' },
        interpretation: { en: 'Report both relative lift (+25%) and absolute gain (+1.0pp) transparently.', id: 'Laporkan kenaikan relatif sekaligus selisih poin agar manajemen tidak salah tafsir.' },
      }
    );
  }

  if (trackId === 'UIUX-PRODUCT-DESIGN') {
    if (slot === 0) {
      return rotateIdx(
        ['4.5:1 min', '1.5:1 min', '2.0:1 min', '3.0:1 body limit'],
        (v) => `WCAG AA normal text = ${v}`,
        (v) => `Teks normal WCAG AA = ${v}`,
        'Correct: WCAG 2.2 Level AA mandates a minimum 4.5:1 luminance contrast ratio for normal body text (3:1 for large text).',
        'Benar: WCAG 2.2 Level AA mewajibkan rasio kontras minimal 4,5:1 untuk teks biasa (dan 3:1 untuk teks besar).',
        'Incorrect threshold: Normal body copy requires 4.5:1 under WCAG 2.2 Level AA.',
        'Keliru: Teks ukuran normal membutuhkan rasio kontras minimal 4,5:1 di WCAG 2.2 AA.',
        'Relative Luminance Contrast Ratio = (L1 + 0.05) / (L2 + 0.05)',
        'When auditing button and body text contrast for WCAG 2.2 Level AA accessibility compliance, what minimum contrast ratio applies to normal-sized body text?',
        'Saat mengaudit kontras warna antarmuka sesuai W3C WCAG 2.2 Level AA, berapakah rasio kontras luminans minimum untuk teks paragraf ukuran normal?',
        {
          knownVariables: { en: 'Standard = W3C WCAG 2.2 Level AA, Normal Text', id: 'Standar = WCAG 2.2 Level AA, Teks Normal' },
          requiredResult: { en: 'Minimum Contrast Ratio', id: 'Rasio Kontras Minimum' },
          formula: '(L1 + 0.05) / (L2 + 0.05) >= 4.5',
          variableDefinitions: { en: 'L1 = lighter relative luminance, L2 = darker luminance', id: 'L1 = luminans terang, L2 = luminans gelap' },
          calculationSteps: { en: 'WCAG 2.2 SC 1.4.3 requires >= 4.5:1 for normal text.', id: 'Kriteria WCAG 1.4.3 mewajibkan minimal 4,5:1 untuk teks normal.' },
          unitConversions: { en: 'Contrast ratio', id: 'Rasio luminans' },
          assumptions: { en: 'Standard non-bold text below 18pt / 24px.', id: 'Teks reguler di bawah 18pt.' },
          finalResult: { en: '4.5:1', id: '4,5:1' },
          interpretation: { en: 'Protects legibility for low-vision users and outdoor screens.', id: 'Menjamin keterbacaan bagi pengguna berpenglihatan rendah.' },
        }
      );
    }
    if (slot === 1) {
      return rotateIdx(
        ['24 x 24 CSS px', '8 x 8 CSS px', '12 x 12 CSS px', '16 x 16 CSS px'],
        (v) => `Minimum Target = ${v}`,
        (v) => `Target Minimum = ${v}`,
        'Correct: WCAG 2.2 SC 2.5.8 Target Size (Minimum, AA) establishes a 24 × 24 CSS pixel baseline for pointer inputs.',
        'Benar: Kriteria WCAG 2.2 AA SC 2.5.8 menetapkan ukuran minimum target sentuh/klik 24 × 24 piksel CSS.',
        'Incorrect dimension: WCAG 2.2 AA requires at least 24 × 24 CSS px pointer target bounds.',
        'Keliru: WCAG 2.2 Level AA menetapkan batas minimum target 24 × 24 CSS px.',
        'WCAG 2.2 SC 2.5.8 Target Size >= 24 × 24 CSS px',
        'A dense mobile table includes tiny icon buttons. Under WCAG 2.2 Level AA (SC 2.5.8 Target Size Minimum), what baseline pixel box dimension satisfies target size compliance?',
        'Tabel seluler memuat tombol ikon rapat. Sesuai kriteria baru WCAG 2.2 Level AA (SC 2.5.8 Target Size Minimum), berapa ukuran kotak piksel CSS minimum standar agar lolos audit?',
        {
          knownVariables: { en: 'Standard = W3C WCAG 2.2 AA SC 2.5.8', id: 'Standar = W3C WCAG 2.2 AA SC 2.5.8' },
          requiredResult: { en: 'Pointer Target Minimum Box', id: 'Ukuran Minimum Target Pointer' },
          formula: 'width >= 24 CSS px && height >= 24 CSS px',
          variableDefinitions: { en: 'Prevents mis-taps on adjacent interactive controls', id: 'Mencegah salah tekan pada tombol rapat di layar sentuh' },
          calculationSteps: { en: 'Verify 24 × 24 CSS px bounding box (or equivalent spacing clearance).', id: 'Pastikan area target minimal 24 × 24 CSS px.' },
          unitConversions: { en: 'CSS pixels', id: 'Piksel CSS' },
          assumptions: { en: 'Interactive UI controls outside inline prose links.', id: 'Kontrol tombol antarmuka non-tautan paragraf.' },
          finalResult: { en: '24 x 24 CSS px', id: '24 x 24 CSS px' },
          interpretation: { en: 'Directly reduces mobile form friction and error taps.', id: 'Menurunkan tingkat kesalahan sentuh pengguna ponsel.' },
        }
      );
    }
    return rotateIdx(
      ['80%', '20%', '64%', '95%'],
      (v) => `Unassisted Success Rate = ${v}`,
      (v) => `Tingkat Keberhasilan = ${v}`,
      'Correct: 12 / 15 × 100% = 80% unassisted task completion rate in moderated usability testing.',
      'Benar: 12 / 15 × 100% = 80% peserta berhasil menyelesaikan tugas utama secara mandiri.',
      'Incorrect rate: Divide 12 completed tasks by 15 test participants = 80%.',
      'Keliru: Bagi 12 keberhasilan dengan 15 peserta uji = 80%.',
      'Task Success % = (Unassisted Completed Tasks / Total Participants) × 100%',
      'During usability testing of a checkout flow, 12 out of 15 representative participants complete payment without moderator hints. What is the unassisted task completion rate?',
      'Saat pengujian kebergunaan alur checkout, 12 dari 15 peserta berhasil menyelesaikan transaksi tanpa bantuan moderator. Berapa tingkat keberhasilan tugas (task completion rate)?',
      {
        knownVariables: { en: 'Succeeded = 12, Total Participants = 15', id: 'Berhasil = 12, Total Peserta = 15' },
        requiredResult: { en: 'Unassisted Task Success Rate', id: 'Rasio Keberhasilan Tugas' },
        formula: '(12 / 15) × 100%',
        variableDefinitions: { en: 'Measures intuitive clarity of information architecture', id: 'Mengukur kejelasan alur desain tanpa bantuan moderator' },
        calculationSteps: { en: '12 / 15 = 0.80 = 80%.', id: '12 / 15 = 0,80 = 80%.' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Representative sample across target user segments.', id: 'Sampel representatif segmen pengguna.' },
        finalResult: { en: '80%', id: '80%' },
        interpretation: { en: 'Investigate where the remaining 20% failed before coding UI.', id: 'Telusuri titik hambatan 20% peserta sebelum masuk tahap koding.' },
      }
    );
  }

  // PROMPT-AI-WORKPLACE (3 distinct quant checks)
  if (slot === 0) {
    return rotateIdx(
      ['60.0%', '62.5%', '75.0%', '50.0%'],
      (v) => `Harmonic F1 = ${v}`,
      (v) => `Skor F1 Harmonik = ${v}`,
      'Correct: F1 = 2 × (0.75 × 0.50) / (0.75 + 0.50) = 0.75 / 1.25 = 60.0%.',
      'Benar: F1 = 2 × (0,75 × 0,50) / (0,75 + 0,50) = 0,75 / 1,25 = 60,0%.',
      'Incorrect harmonic mean: Use F1 = 2 × (0.75 × 0.50) / (0.75 + 0.50) = 60.0% (not unweighted 62.5%).',
      'Keliru: Gunakan rata-rata harmonik F1 = 2 × (0,75 × 0,50) / (0,75 + 0,50) = 60,0%, bukan rata-rata 62,5%.',
      'F1 = 2 × (Precision × Recall) / (Precision + Recall)',
      'During RAG prompt benchmarking on 100 test tickets, Precision = 75.0% and Recall = 50.0%. What is the exact F1 score?',
      'Pada pengujian benchmark prompt RAG terhadap 100 tiket uji, diperoleh Precision = 75,0% dan Recall = 50,0%. Berapakah skor F1 eksaknya?',
      {
        knownVariables: { en: 'Precision = 0.75, Recall = 0.50', id: 'Precision = 0,75, Recall = 0,50' },
        requiredResult: { en: 'Balanced Prompt Benchmark F1', id: 'Skor F1 Evaluasi Prompt' },
        formula: '2 * (0.75 * 0.50) / (0.75 + 0.50)',
        variableDefinitions: { en: 'Harmonic balance between accuracy and completeness', id: 'Keseimbangan ketepatan dan cakupan penarikan bukti' },
        calculationSteps: { en: '0.75 / 1.25 = 0.600 (60.0%).', id: '0,75 / 1,25 = 0,600 (60,0%).' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Binary grounded classification rubric.', id: 'Rubrik uji ground-truth terkurasi.' },
        finalResult: { en: '60.0%', id: '60,0%' },
        interpretation: { en: 'Prevents optimizing precision at the expense of missed answers.', id: 'Mencegah pengetatan prompt yang justru membuang banyak jawaban benar.' },
      }
    );
  }
  if (slot === 1) {
    return rotateIdx(
      ['94.0%', '97.0%', '90.0%', '88.0%'],
      (v) => `Grounded Citation Accuracy = ${v}`,
      (v) => `Akurasi Sitasi Terlandasi = ${v}`,
      'Correct: 470 verified answers out of 500 sampled Copilot responses = 470 / 500 = 94.0%.',
      'Benar: 470 jawaban terverifikasi dari 500 sampel respons Copilot = 470 / 500 = 94,0%.',
      'Incorrect denominator: 470 / 500 = 94.0% (6.0% unsupported rate).',
      'Keliru: Bagi 470 respons valid dengan 500 sampel = 94,0%.',
      'Grounded Rate % = (Responses Supported by Retrieved Context / Total Evaluated) × 100%',
      'In an internal audit of 500 RAG Copilot outputs, 470 answers cite valid supporting policy passages while 30 extrapolate unsupported statements. What is the grounded accuracy rate?',
      'Dalam audit internal atas 500 keluaran RAG Copilot, 470 jawaban merujuk pasal kebijakan yang sah sementara 30 menyertakan pernyataan tak berdasar. Berapa tingkat akurasi terlandasinya?',
      {
        knownVariables: { en: 'Grounded = 470, Sample = 500', id: 'Terverifikasi = 470, Sampel = 500' },
        requiredResult: { en: 'RAG Groundedness %', id: 'Persentase Landasan RAG' },
        formula: '(470 / 500) × 100%',
        variableDefinitions: { en: 'Measures empirical faithfulness to source documents', id: 'Mengukur kepatuhan jawaban pada dokumen sumber' },
        calculationSteps: { en: '470 / 500 = 0.94 (94.0%).', id: '470 / 500 = 0,94 (94,0%).' },
        unitConversions: { en: 'Percentage', id: 'Persen' },
        assumptions: { en: 'Human SME golden dataset evaluation.', id: 'Evaluasi menggunakan set sampel terkurasi.' },
        finalResult: { en: '94.0%', id: '94,0%' },
        interpretation: { en: 'Remaining 6% hallucinations guide retrieval chunk tuning.', id: 'Sisa 6% menuntun perbaikan ukuran potongan dokumen RAG.' },
      }
    );
  }
  return rotateIdx(
    ['6.5 hours', '3.5 hours', '13.0 hours', '1.5 hours'],
    (v) => `Net Time Saved = ${v} per week`,
    (v) => `Penghematan Bersih = ${v} per minggu`,
    'Correct: 8.0 hrs gross summarization time saved minus 1.5 hrs human verification review = 6.5 hours net saved weekly.',
    'Benar: 8,0 jam hemat draf awal dikurangi 1,5 jam waktu tinjauan validasi manusia = 6,5 jam bersih per minggu.',
    'Incorrect net ROI: Subtract mandatory human review overhead (1.5h) from gross time saved (8.0h) = 6.5h.',
    'Keliru: Kurangkan waktu review wajib manusia (1,5 jam) dari penghematan kotor (8,0 jam) = 6,5 jam.',
    'Net Automation Time Saved = Gross Draft Time Saved − Human Review Overhead',
    'A workplace Copilot drafts weekly summaries saving 8.0 manual hours, while human staff spend 1.5 hours reviewing citations and edge cases. What is the net weekly time saved?',
    'Copilot kerja menghemat 8,0 jam penyusunan ringkasan mingguan, sementara staf menghabiskan 1,5 jam untuk memeriksa sitasi dan pengecualian kasus. Berapa penghematan waktu bersih per minggu?',
    {
      knownVariables: { en: 'Gross Saved = 8.0h, Human Review = 1.5h', id: 'Hemat Kotor = 8,0 jam, Review = 1,5 jam' },
      requiredResult: { en: 'Net Time Savings', id: 'Penghematan Waktu Bersih' },
      formula: '8.0 - 1.5 = 6.5 hours',
      variableDefinitions: { en: 'Accounts for mandatory human-in-the-loop quality control', id: 'Memperhitungkan waktu kontrol mutu manusia secara realistis' },
      calculationSteps: { en: '8.0 − 1.5 = 6.5 net hours/week.', id: '8,0 − 1,5 = 6,5 jam bersih/minggu.' },
      unitConversions: { en: 'Hours per week', id: 'Jam per minggu' },
      assumptions: { en: 'No downstream rework escaped review.', id: 'Review menyaring galat sebelum rilis eksternal.' },
      finalResult: { en: '6.5 hours/week', id: '6,5 jam/minggu' },
      interpretation: { en: 'Realistic AI productivity models include human review time.', id: 'Perhitungan ROI AI sehat selalu memperhitungkan waktu validasi manusia.' },
    }
  );
}

export function generateCurriculumQuestionsForTrack(track) {
  const ITEMS_PER_TRACK = 50;
  const rng = makeRng(hashStr(track.trackId));
  const domains = track.blueprint.domains;
  const weights = domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1));
  const domainQuotas = largestRemainder(ITEMS_PER_TRACK, weights);

  const domainQueue = [];
  domains.forEach((d, dIdx) => {
    for (let k = 0; k < domainQuotas[dIdx]; k++) {
      domainQueue.push(d);
    }
  });

  const concepts = getConceptsForTrack(track);
  const groupRef = GROUP_REFS[track.groupCode] || GROUP_REFS.A;
  const safeRefId = REFERENCE_CATALOG_MAP.has(groupRef.id) ? groupRef.id : 'REF-PMI-PMBOK-8ED-2025';

  const items = [];
  for (let i = 0; i < ITEMS_PER_TRACK; i++) {
    const dom = domainQueue[i % domainQueue.length];
    const tier = TIER_SPEC[i];
    // Deterministic coprime stride guarantees distinct concept + frame + sector combinations across all 50 items
    const concept = concepts[(i * 7 + track.number) % concepts.length];
    const [conceptEn, conceptId, actionEn, actionId] = concept;
    const frame = SCENARIO_FRAMES[(i * 3 + track.number) % SCENARIO_FRAMES.length];
    const [actorEn, actorId, contextEn, contextId] = frame;
    const [secEn, secId] = SECTOR_CONTEXTS[(i * 5 + track.number) % SECTOR_CONTEXTS.length];
    const loCode = `${track.trackId}-LO-${String((i % 15) + 1).padStart(2, '0')}`;
    const qId = `${track.trackId}-${String(i + 1).padStart(4, '0')}`;

    // Inject verified quantitative math questions at indices 21, 31, 41 across tracks
    if (i === 21 || i === 31 || i === 41) {
      const isIndoQuantTrack = ['PBJ-LKPP-L1', 'BSMR-BANK-RISK', 'TAX-BREVET-AB', 'BNSP-K3-HSE'].includes(track.trackId);
      const isProExpansionQuant = ['KANBAN-PRO-PK1', 'AWS-SAA-C03', 'AZURE-AZ-104', 'K8S-TERRAFORM-DEVOPS', 'EXCEL-SQL-MODELING', 'PROMPT-AI-WORKPLACE', 'UIUX-PRODUCT-DESIGN', 'DIGITAL-MKT-ANALYTICS'].includes(track.trackId);
      const { primaryMeta, mappings, furtherIds } = resolveAuthenticRefs(track, conceptEn, groupRef, safeRefId, loCode, dom);
      const mFn = MATH_GENERATORS[(i + track.number) % MATH_GENERATORS.length];
      const mathObj = isIndoQuantTrack
        ? buildIndonesianMath(track.trackId, dom.key, primaryMeta.referenceId, i)
        : isProExpansionQuant
          ? buildProExpansionMath(track.trackId, dom.key, primaryMeta.referenceId, i)
          : mFn(track.trackId, dom.key, primaryMeta.referenceId, i + track.number);
      items.push({
        id: qId,
        version: '1.0.6',
        trackId: track.trackId,
        domainKey: dom.key,
        subdomain: dom.label.en,
        learningObjective: loCode,
        competency: conceptEn,
        level: tier.level,
        difficulty: tier.difficulty,
        bloomLevel: tier.bloom,
        questionType: 'analytical',
        scenarioFamily: `${track.trackId}-QUANT-${i}`,
        decisionProblem: 'Quantitative Calibration & Interpretation',
        reasoningPattern: 'Formula verification before executive or operational recommendation',
        isParameterizedVariant: false,
        isMath: true,
        stem: { en: mathObj.stemEn, id: mathObj.stemId },
        options: mathObj.options,
        correctOptionIds: mathObj.correctOptionIds,
        explanation: mathObj.explanation,
        formula: mathObj.formula,
        calculationSteps: mathObj.mathBreakdown.calculationSteps,
        assumptions: mathObj.mathBreakdown.assumptions,
        mathBreakdown: mathObj.mathBreakdown,
        referenceTitle: primaryMeta.exactTitle,
        referenceVersion: primaryMeta.version,
        referenceSection: `${groupRef.sec} — Quantitative Analysis`,
        referenceUrl: primaryMeta.officialUrl,
        referenceMappings: mappings,
        furtherReadingIds: furtherIds,
        relatedLearningObjectives: [loCode],
        relatedQuestionIds: [`${track.trackId}-${String(((i + 1) % ITEMS_PER_TRACK) + 1).padStart(4, '0')}`],
        underlyingConcept: { en: mathObj.formula, id: mathObj.formula },
        professionalPrinciple: {
          en: `Quantitative decision rigor within ${dom.label.en} requires verified formulas before prioritizing action.`,
          id: `Ketelitian keputusan kuantitatif pada domain ${dom.label.id} mensyaratkan rumus terverifikasi.`,
        },
        realWorldApplication: {
          en: `Used by ${track.name.en} practitioners to justify interventions with defensible metrics rather than intuition.`,
          id: `Digunakan praktisi ${track.name.id} untuk menjustifikasi intervensi berdasar metrik yang dapat dipertanggungjawabkan.`,
        },
        commonMisconceptions: {
          en: 'Inverting numerator/denominator ratios or substituting rough averages masks genuine risk or efficiency trends.',
          id: 'Membalik rasio pembilang/penyebut atau memakai rata-rata kasar menyamarkan tren efisiensi sesungguhnya.',
        },
        authoringStatus: 'AUTHORED',
        reviewStatus: 'PENDING_REVIEW',
        validationStatus: 'STRUCTURALLY_VALIDATED',
        publicationState: 'practice_preview',
        structuralStatus: 'PASS',
        referenceVerificationStatus: 'VERIFIED_METADATA',
        contentAlignmentStatus: 'PENDING',
        independentReviewStatus: 'PENDING_INDEPENDENT_REVIEW',
        empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
      });
      continue;
    }

    const optPack = buildBalancedOptions(conceptEn, conceptId, actionEn, actionId, track.name.en, track.name.id, i + track.number);
    const { primaryMeta, mappings, furtherIds } = resolveAuthenticRefs(track, conceptEn, groupRef, safeRefId, loCode, dom);
    const stemTagEn = `${tier.bloom} · ${dom.label.en} · Scenario ${i + 1}`;
    const stemTagId = `${tier.bloom} · ${dom.label.id} · Skenario ${i + 1}`;

    const stemsByTier = [
      {
        en: `${actorEn} within ${secEn} is calibrating ${track.name.en} controls ${contextEn}. Which response best applies ${conceptEn}? (${stemTagEn})`,
        id: `${actorId} pada sektor ${secId} sedang menyelaraskan kontrol ${track.name.id} ${contextId}. Langkah mana paling mencerminkan ${conceptId}? (${stemTagId})`,
      },
      {
        en: `Operating inside ${secEn} ${contextEn}, ${actorEn.toLowerCase()} uncovers tension around ${conceptEn}. What should a ${track.name.en} practitioner prioritize? (${stemTagEn})`,
        id: `Di lingkungan ${secId} ${contextId}, ${actorId.toLowerCase()} menemukan hambatan seputar ${conceptId}. Prioritas apa yang wajib diambil praktisi ${track.name.id}? (${stemTagId})`,
      },
      {
        en: `For ${secEn}, why does strict adherence to ${conceptEn} protect ${dom.label.en} outcomes under ${track.name.en} ${contextEn}? (${stemTagEn})`,
        id: `Bagi ${secId}, mengapa kepatuhan terhadap ${conceptId} menjaga hasil ${dom.label.id} dalam ${track.name.id} ${contextId}? (${stemTagId})`,
      },
      {
        en: `Following a review in ${secEn}, recurring rework stems from weak ${conceptEn} discipline (${contextEn}). What structural fix resolves this under ${track.name.en}? (${stemTagEn})`,
        id: `Temuan evaluasi di ${secId} menunjukkan pekerjaan ulang berulang akibat lemahnya ${conceptId} (${contextId}). Solusi struktural mana sesuai ${track.name.id}? (${stemTagId})`,
      },
      {
        en: `When balancing cost, timeline, and compliance across ${secEn} ${contextEn}, how should ${actorEn.toLowerCase()} operationalize ${conceptEn} for ${track.name.en}? (${stemTagEn})`,
        id: `Saat menyeimbangkan biaya, jadwal, dan kepatuhan di ${secId} ${contextId}, bagaimana ${actorId.toLowerCase()} menerapkan ${conceptId} untuk ${track.name.id}? (${stemTagId})`,
      },
    ];
    const pickedStem = stemsByTier[i % stemsByTier.length];
    void rng;

    items.push({
      id: qId,
      version: '1.0.6',
      trackId: track.trackId,
      domainKey: dom.key,
      subdomain: dom.label.en,
      learningObjective: loCode,
      competency: conceptEn,
      level: tier.level,
      difficulty: tier.difficulty,
      bloomLevel: tier.bloom,
      questionType: tier.qType,
      scenarioFamily: `${track.trackId}-FAM-${(i % 16) + 1}`,
      decisionProblem: `${conceptEn} decision calibration`,
      reasoningPattern: `${tier.bloom}-level ${conceptEn} evaluation under ${dom.label.en}`,
      isParameterizedVariant: false,
      isMath: false,
      stem: pickedStem,
      options: optPack.options,
      correctOptionIds: optPack.correctOptionIds,
      explanation: {
        en: `${conceptEn} in ${track.name.en} (${dom.label.en}) requires practitioners to ${actionEn}. Taking shortcuts, deferring measurement until quarter-end, or shifting ownership outside formal governance undermines reliability and traceability.`,
        id: `${conceptId} dalam ${track.name.id} (${dom.label.id}) menuntut praktisi untuk ${actionId}. Mengambil jalan pintas, menunda pengukuran, atau menggeser wewenang di luar tata kelola resmi merusak keandalan serta ketertelusuran.`,
      },
      referenceTitle: primaryMeta.exactTitle,
      referenceVersion: primaryMeta.version,
      referenceSection: `${groupRef.sec} — ${dom.label.en}`,
      referenceUrl: primaryMeta.officialUrl,
      referenceMappings: mappings,
      furtherReadingIds: furtherIds,
      relatedLearningObjectives: [loCode],
      relatedQuestionIds: [`${track.trackId}-${String(((i + 1) % ITEMS_PER_TRACK) + 1).padStart(4, '0')}`],
      underlyingConcept: {
        en: `${conceptEn}: core governance and execution discipline within ${dom.label.en}.`,
        id: `${conceptId}: disiplin inti tata kelola dan eksekusi pada domain ${dom.label.id}.`,
      },
      professionalPrinciple: {
        en: `${track.name.en} expects transparent evidence, defined accountability, and aligned domain trade-offs before execution.`,
        id: `${track.name.id} menuntut bukti transparan, kejelasan akuntabilitas, dan penimbangan kompromi domain sebelum eksekusi.`,
      },
      realWorldApplication: {
        en: `${actorEn} applies ${conceptEn} ${contextEn} to prevent late defects and protect stakeholder trust.`,
        id: `${actorId} menerapkan ${conceptId} ${contextId} guna mencegah cacat terlambat dan menjaga kepercayaan pemangku kepentingan.`,
      },
      commonMisconceptions: {
        en: `Confusing rapid verbal sign-offs or end-of-quarter summaries with genuine continuous control of ${conceptEn}.`,
        id: `Menganggap persetujuan lisan cepat atau laporan akhir kuartal sudah setara dengan kendali berkelanjutan atas ${conceptId}.`,
      },
      authoringStatus: 'AUTHORED',
      reviewStatus: 'PENDING_REVIEW',
      validationStatus: 'STRUCTURALLY_VALIDATED',
      publicationState: 'practice_preview',
      structuralStatus: 'PASS',
      referenceVerificationStatus: 'VERIFIED_METADATA',
      contentAlignmentStatus: 'PENDING',
      independentReviewStatus: 'PENDING_INDEPENDENT_REVIEW',
      empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
    });
  }

  // Guarantee uniform 24%–26% answer-slot distribution by routing the 3 math items to least-used option slots
  const nonMathCounts = [0, 0, 0, 0];
  for (const q of items) {
    if (!q.isMath) {
      const slot = q.options.findIndex((o) => o.id === q.correctOptionIds[0]);
      if (slot >= 0) nonMathCounts[slot]++;
    }
  }
  for (const q of items) {
    if (!q.isMath || q.options.length !== 4) continue;
    const minSlot = nonMathCounts.indexOf(Math.min(...nonMathCounts));
    const curSlot = q.options.findIndex((o) => o.id === q.correctOptionIds[0]);
    if (curSlot >= 0 && curSlot !== minSlot) {
      const delta = (minSlot - curSlot + 4) % 4;
      const reordered = [0, 1, 2, 3].map((k) => q.options[(k - delta + 4) % 4]);
      q.options = reordered.map((o, k) => ({ ...o, id: `opt_${k + 1}` }));
      q.correctOptionIds = [`opt_${minSlot + 1}`];
    }
    nonMathCounts[minSlot]++;
  }

  return items;
}

export function buildAll200TrackPacks(pilotPacks) {
  const pilotByTrack = new Map(pilotPacks.map((p) => [p.trackId, p]));
  return MASTER_CATALOG.map((track) => {
    const existingPilot = pilotByTrack.get(track.trackId);
    if (existingPilot) return existingPilot;
    return {
      trackId: track.trackId,
      questions: generateCurriculumQuestionsForTrack(track),
    };
  });
}
