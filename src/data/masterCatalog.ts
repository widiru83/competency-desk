import type {
  BilingualText,
  BlueprintDomain,
  CatalogTrack,
  ExamBlueprint,
  TrackCategory,
  TrackDevelopmentStatus,
  VerificationStatus,
} from '../types/domain';

interface RawTrackSeed {
  number: number;
  trackId: string;
  groupCode: string;
  groupName: BilingualText;
  nameEn: string;
  nameId?: string;
  provider: string;
  category: TrackCategory;
  status?: TrackDevelopmentStatus;
  retirementNote?: BilingualText;
  isPilot?: boolean;
  blueprint?: Partial<ExamBlueprint> & {
    domains?: BlueprintDomain[];
  };
}

function makeDomains(
  items: Array<[string, string, string, number, boolean?]>
): BlueprintDomain[] {
  return items.map(([key, en, id, weightPct, officialWeightPublished = true]) => ({
    key,
    label: { en, id },
    weightPct,
    officialWeightPublished,
  }));
}

function defaultDomainsForGroup(groupCode: string): BlueprintDomain[] {
  switch (groupCode) {
    case 'D':
      return makeDomains([
        ['empiricism', 'Empiricism & Scrum Theory', 'Empirisme & Teori Scrum', 0, false],
        ['accountabilities', 'Accountabilities & Self-Management', 'Akuntabilitas & Pengelolaan Mandiri', 0, false],
        ['value_delivery', 'Value, Flow & Product Delivery', 'Nilai, Alur & Penyampaian Produk', 0, false],
      ]);
    case 'G':
      return makeDomains([
        ['governance_risk', 'Governance, Risk & Compliance', 'Tata Kelola, Risiko & Kepatuhan', 25, false],
        ['architecture_eng', 'Security Architecture & Engineering', 'Arsitektur & Rekayasa Keamanan', 25, false],
        ['iam_network', 'Network, IAM & Asset Protection', 'Jaringan, IAM & Perlindungan Aset', 25, false],
        ['secops_testing', 'Security Operations & Assessment', 'Operasi & Pengujian Keamanan', 25, false],
      ]);
    case 'H':
      return makeDomains([
        ['strategy_needs', 'Strategy & Needs Assessment', 'Strategi & Penilaian Kebutuhan', 25, false],
        ['elicitation', 'Elicitation & Stakeholder Collaboration', 'Elisitas & Kolaborasi Pemangku Kepentingan', 20, false],
        ['analysis_design', 'Requirements Analysis & Design', 'Analisis Kebutuhan & Desain Solusi', 35, false],
        ['evaluation', 'Traceability & Solution Evaluation', 'Ketertelusuran & Evaluasi Solusi', 20, false],
      ]);
    case 'I':
      return makeDomains([
        ['strategy', 'Communication Strategy & Planning', 'Strategi & Perencanaan Komunikasi', 25, false],
        ['stakeholders', 'Stakeholder & Executive Advisory', 'Pemangku Kepentingan & Penasihatan Eksekutif', 25, false],
        ['reputation', 'Reputation, Crisis & Ethics', 'Reputasi, Krisis & Etika', 25, false],
        ['measurement', 'Research, Channels & Measurement', 'Riset, Saluran & Pengukuran', 25, false],
      ]);
    case 'J':
      return makeDomains([
        ['risk_gov', 'Risk Governance & Framework', 'Tata Kelola & Kerangka Risiko', 25, false],
        ['risk_id_analysis', 'Risk Identification & Quantitative Analysis', 'Identifikasi & Analisis Kuantitatif Risiko', 30, false],
        ['risk_treatment', 'Risk Response & Controls', 'Respons & Pengendalian Risiko', 25, false],
        ['resilience', 'Resilience, Monitoring & Reporting', 'Ketahanan, Pemantauan & Pelaporan', 20, false],
      ]);
    case 'K':
      return makeDomains([
        ['sourcing', 'Category & Strategic Sourcing', 'Kategori & Pengadaan Strategis', 25, false],
        ['contracts', 'Contracting & Commercial Management', 'Kontrak & Manajemen Komersial', 30, false],
        ['supplier_ops', 'Supplier Performance & Supply Chain', 'Kinerja Pemasok & Rantai Pasok', 25, false],
        ['compliance', 'Procurement Governance & Ethics', 'Tata Kelola & Etika Pengadaan', 20, false],
      ]);
    case 'L':
      return makeDomains([
        ['mapping', 'Stakeholder Identification & Alignment', 'Identifikasi & Penyelarasan Pemangku Kepentingan', 25, false],
        ['negotiation', 'Negotiation & Conflict Resolution', 'Negosiasi & Resolusi Konflik', 25, false],
        ['change', 'Organizational Change & Adoption', 'Perubahan Organisasi & Adopsi', 25, false],
        ['influence', 'Executive Leadership & Public Affairs', 'Kepemimpinan Eksekutif & Hubungan Publik', 25, false],
      ]);
    case 'M':
      return makeDomains([
        ['governance', 'Data Governance & Quality', 'Tata Kelola & Kualitas Data', 25, false],
        ['architecture', 'Data Architecture & Modeling', 'Arsitektur & Pemodelan Data', 25, false],
        ['engineering', 'Data Engineering, Analytics & BI', 'Rekayasa Data, Analitik & BI', 30, false],
        ['privacy', 'Data Privacy, Security & Strategy', 'Privasi, Keamanan & Strategi Data', 20, false],
      ]);
    case 'N':
      return makeDomains([
        ['foundations', 'AI & ML Foundations & Modeling', 'Fondasi & Pemodelan AI/ML', 30, false],
        ['engineering', 'LLM, Generative AI & MLOps', 'LLM, AI Generatif & MLOps', 25, false],
        ['governance', 'AI Governance, Ethics & Risk (NIST/ISO 42001)', 'Tata Kelola, Etika & Risiko AI', 25, false],
        ['strategy', 'AI Product, Delivery & Transformation', 'Produk, Penyampaian & Transformasi AI', 20, false],
      ]);
    case 'O':
    case 'P':
    case 'Q':
      return makeDomains([
        ['theory', 'Foundations & Formal Methods', 'Fondasi & Metode Formal', 25, false],
        ['systems', 'Systems, Architecture & Engineering', 'Sistem, Arsitektur & Rekayasa', 30, false],
        ['data_ai', 'Data, Security & Intelligent Systems', 'Data, Keamanan & Sistem Cerdas', 25, false],
        ['research_gov', 'Research Methodology & IT Governance', 'Metodologi Riset & Tata Kelola TI', 20, false],
      ]);
    case 'R':
    case 'S':
    case 'T':
      return makeDomains([
        ['economics_fin', 'Economics, Accounting & Finance', 'Ekonomi, Akuntansi & Keuangan', 25, false],
        ['strategy_ops', 'Strategy, Operations & Supply Chain', 'Strategi, Operasi & Rantai Pasok', 30, false],
        ['org_mkt', 'Organization, Marketing & Human Capital', 'Organisasi, Pemasaran & SDM', 25, false],
        ['governance_res', 'Governance, Ethics & Research Methods', 'Tata Kelola, Etika & Metode Riset', 20, false],
      ]);
    case 'U':
      return makeDomains([
        ['strategy_gov', 'Enterprise Strategy & Corporate Governance', 'Strategi Perusahaan & Tata Kelola Korporat', 30, false],
        ['value_fin', 'Financial Stewardship & Value Creation', 'Pengelolaan Keuangan & Penciptaan Nilai', 25, false],
        ['tech_risk', 'Technology, Digital Transformation & Risk', 'Teknologi, Transformasi Digital & Risiko', 25, false],
        ['leadership', 'Executive Leadership & Decision Intelligence', 'Kepemimpinan Eksekutif & Kecerdasan Keputusan', 20, false],
      ]);
    default:
      return makeDomains([
        ['core', 'Core Principles & Governance', 'Prinsip Inti & Tata Kelola', 35, false],
        ['execution', 'Execution & Delivery Management', 'Eksekusi & Manajemen Penyampaian', 40, false],
        ['value', 'Stakeholder Alignment & Value', 'Penyelarasan Pemangku Kepentingan & Nilai', 25, false],
      ]);
  }
}

const GROUPS: Record<string, BilingualText> = {
  A: { en: 'Group A — PMI Core', id: 'Grup A — PMI Inti' },
  B: { en: 'Group B — PMI Specialized', id: 'Grup B — PMI Spesialisasi' },
  C: { en: 'Group C — Disciplined Agile (Legacy)', id: 'Grup C — Disciplined Agile (Lama)' },
  D: { en: 'Group D — Scrum.org', id: 'Grup D — Scrum.org' },
  E: { en: 'Group E — PRINCE2', id: 'Grup E — PRINCE2' },
  F: { en: 'Group F — PMO Professional', id: 'Grup F — Profesional PMO' },
  G: { en: 'Group G — Information Security & Cybersecurity', id: 'Grup G — Keamanan Informasi & Siber' },
  H: { en: 'Group H — Business Analysis', id: 'Grup H — Analisis Bisnis' },
  I: { en: 'Group I — Communication Management', id: 'Grup I — Manajemen Komunikasi' },
  J: { en: 'Group J — Risk Management', id: 'Grup J — Manajemen Risiko' },
  K: { en: 'Group K — Procurement & Commercial Management', id: 'Grup K — Pengadaan & Komersial' },
  L: { en: 'Group L — Stakeholder Management', id: 'Grup L — Manajemen Pemangku Kepentingan' },
  M: { en: 'Group M — Data Management', id: 'Grup M — Manajemen Data' },
  N: { en: 'Group N — Artificial Intelligence', id: 'Grup N — Kecerdasan Buatan (AI)' },
  O: { en: 'Group O — Bachelor of Information Technology', id: 'Grup O — Sarjana Teknologi Informasi' },
  P: { en: 'Group P — Master of Information Technology', id: 'Grup P — Magister Teknologi Informasi' },
  Q: { en: 'Group Q — Doctoral Information Technology', id: 'Grup Q — Doktoral Teknologi Informasi' },
  R: { en: 'Group R — Bachelor of Business Management', id: 'Grup R — Sarjana Manajemen Bisnis' },
  S: { en: 'Group S — Master of Business Management', id: 'Grup S — Magister Manajemen Bisnis' },
  T: { en: 'Group T — Doctoral Business Management', id: 'Grup T — Doktoral Manajemen Bisnis' },
  U: { en: 'Group U — Executive & Cross-Domain Mastery', id: 'Grup U — Penguasaan Eksekutif & Lintas Domain' },
};

const SEEDS: RawTrackSeed[] = [
  // GROUP A — PMI CORE (001-004)
  {
    number: 1,
    trackId: 'PMP',
    groupCode: 'A',
    groupName: GROUPS.A!,
    nameEn: 'PMP — Project Management Professional',
    nameId: 'PMP — Project Management Professional (Persiapan)',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    status: 'AVAILABLE',
    isPilot: true,
    blueprint: {
      blueprintVersion: 'ECO-2026-07',
      effectiveDate: '2026-07-01',
      officialQuestionCount: 180,
      scoredQuestionCount: 170,
      pretestQuestionCount: 10,
      officialDurationMinutes: 240,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      officialPassNote: {
        en: 'PMI uses psychometric scaled scoring (no fixed percentage published). Practice benchmark is separate from official pass/fail.',
        id: 'PMI menggunakan skor skala psikometrik (tanpa persentase kelulusan resmi tetap). Tolok ukur latihan terpisah dari kelulusan resmi.',
      },
      sourceTitle: 'PMI PMP Examination Content Outline (July 2026) & PMBOK® Guide — Eighth Edition',
      sourceUrl: 'https://www.pmi.org/certifications/project-management-pmp',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['People', 'People', 'People (Kepemimpinan & Tim)', 33],
        ['Process', 'Process', 'Process (Proses & Eksekusi)', 41],
        ['Business Environment', 'Business Environment', 'Business Environment (Lingkungan Bisnis)', 26],
      ]),
    },
  },
  {
    number: 2,
    trackId: 'CAPM',
    groupCode: 'A',
    groupName: GROUPS.A!,
    nameEn: 'CAPM — Certified Associate in Project Management',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-2023',
      effectiveDate: '2023-07-25',
      officialQuestionCount: 150,
      scoredQuestionCount: 135,
      pretestQuestionCount: 15,
      officialDurationMinutes: 180,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI CAPM Examination Content Outline & PMBOK® Guide — Eighth Edition',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['PM Fundamentals', 'Project Management Fundamentals and Core Concepts', 'Konsep Inti & Dasar Manajemen Proyek', 36],
        ['Predictive', 'Predictive, Plan-Based Methodologies', 'Metodologi Prediktif Berbasis Rencana', 17],
        ['Agile', 'Agile Frameworks/Methodologies', 'Kerangka Kerja / Metodologi Agile', 20],
        ['Business Analysis', 'Business Analysis Frameworks', 'Kerangka Analisis Bisnis', 27],
      ]),
    },
  },
  {
    number: 3,
    trackId: 'PgMP',
    groupCode: 'A',
    groupName: GROUPS.A!,
    nameEn: 'PgMP — Program Management Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-PgMP',
      officialQuestionCount: 170,
      scoredQuestionCount: 150,
      pretestQuestionCount: 20,
      officialDurationMinutes: 240,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI PgMP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Strategic Program Management', 'Strategic Program Management', 'Manajemen Program Strategis', 15],
        ['Program Life Cycle', 'Program Life Cycle', 'Siklus Hidup Program', 44],
        ['Benefits Management', 'Benefits Management', 'Manajemen Manfaat', 11],
        ['Stakeholder Engagement', 'Stakeholder Engagement', 'Keterlibatan Pemangku Kepentingan', 16],
        ['Governance', 'Governance', 'Tata Kelola', 14],
      ]),
    },
  },
  {
    number: 4,
    trackId: 'PfMP',
    groupCode: 'A',
    groupName: GROUPS.A!,
    nameEn: 'PfMP — Portfolio Management Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-PfMP',
      officialQuestionCount: 170,
      scoredQuestionCount: 150,
      pretestQuestionCount: 20,
      officialDurationMinutes: 240,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI PfMP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Strategic Alignment', 'Strategic Alignment', 'Penyelarasan Strategis', 25],
        ['Governance', 'Governance', 'Tata Kelola', 20],
        ['Portfolio Performance', 'Portfolio Performance', 'Kinerja Portofolio', 25],
        ['Portfolio Risk Management', 'Portfolio Risk Management', 'Manajemen Risiko Portofolio', 15],
        ['Communications Management', 'Communications Management', 'Manajemen Komunikasi', 15],
      ]),
    },
  },

  // GROUP B — PMI SPECIALIZED (005-011)
  {
    number: 5,
    trackId: 'PMI-ACP',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-ACP — Agile Certified Practitioner',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-2024-ACP',
      officialQuestionCount: 120,
      scoredQuestionCount: 100,
      pretestQuestionCount: 20,
      officialDurationMinutes: 180,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-ACP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Mindset', 'Mindset', 'Pola Pikir Agile', 28],
        ['Leadership', 'Leadership', 'Kepemimpinan', 25],
        ['Product', 'Product', 'Produk', 19],
        ['Delivery', 'Delivery', 'Penyampaian Nilai', 28],
      ]),
    },
  },
  {
    number: 6,
    trackId: 'PMI-RMP',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-RMP — Risk Management Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      officialQuestionCount: 115,
      scoredQuestionCount: 100,
      pretestQuestionCount: 15,
      officialDurationMinutes: 150,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-RMP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Risk Strategy', 'Risk Strategy and Planning', 'Strategi & Perencanaan Risiko', 22],
        ['Risk Identification', 'Risk Identification', 'Identifikasi Risiko', 23],
        ['Risk Analysis', 'Risk Analysis', 'Analisis Risiko', 23],
        ['Risk Response', 'Risk Response', 'Respons Risiko', 13],
        ['Monitor and Close', 'Monitor and Close Risks', 'Pemantauan & Penutupan Risiko', 19],
      ]),
    },
  },
  {
    number: 7,
    trackId: 'PMI-SP',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-SP — Scheduling Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      officialQuestionCount: 170,
      scoredQuestionCount: 150,
      pretestQuestionCount: 20,
      officialDurationMinutes: 210,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-SP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Schedule Strategy', 'Schedule Strategy', 'Strategi Jadwal', 14],
        ['Schedule Planning', 'Schedule Planning and Development', 'Perencanaan & Pengembangan Jadwal', 31],
        ['Schedule Monitoring', 'Schedule Monitoring and Controlling', 'Pemantauan & Pengendalian Jadwal', 35],
        ['Schedule Closeout', 'Schedule Closeout', 'Penutupan Jadwal', 6],
        ['Stakeholder Comms', 'Stakeholder Communications Management', 'Manajemen Komunikasi Pemangku Kepentingan', 14],
      ]),
    },
  },
  {
    number: 8,
    trackId: 'PMI-PBA',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-PBA — Professional in Business Analysis',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      officialQuestionCount: 200,
      scoredQuestionCount: 175,
      pretestQuestionCount: 25,
      officialDurationMinutes: 240,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-PBA Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Needs Assessment', 'Needs Assessment', 'Penilaian Kebutuhan', 18],
        ['Planning', 'Planning', 'Perencanaan', 22],
        ['Analysis', 'Analysis', 'Analisis', 35],
        ['Traceability', 'Traceability and Monitoring', 'Ketertelusuran & Pemantauan', 15],
        ['Evaluation', 'Evaluation', 'Evaluasi', 10],
      ]),
    },
  },
  {
    number: 9,
    trackId: 'PMI-CP',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-CP — Construction Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      officialQuestionCount: 120,
      scoredQuestionCount: 100,
      pretestQuestionCount: 20,
      officialDurationMinutes: 230,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-CP Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Contracts Management', 'Contracts Management', 'Manajemen Kontrak', 50],
        ['Strategy and Scope', 'Strategy and Scope Management', 'Manajemen Strategi & Ruang Lingkup', 30],
        ['Stakeholder Engagement', 'Stakeholder Engagement', 'Keterlibatan Pemangku Kepentingan', 15],
        ['Project Governance', 'Project Governance', 'Tata Kelola Proyek', 5],
      ]),
    },
  },
  {
    number: 10,
    trackId: 'PMI-PMOCP',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-PMOCP — PMO Certified Professional',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-2025-PMOCP',
      officialQuestionCount: 120,
      scoredQuestionCount: 100,
      pretestQuestionCount: 20,
      officialDurationMinutes: 165,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-PMOCP Exam Content Outline (2025)',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Org Alignment', 'Organizational Development and Alignment', 'Pengembangan & Penyelarasan Organisasi', 16],
        ['PMO Strategy', 'PMO Strategic Elements', 'Elemen Strategis PMO', 18],
        ['PMO Design', 'PMO Design and Structuring', 'Desain & Penstrukturan PMO', 18],
        ['PMO Operation', 'PMO Operation and Performance', 'Operasi & Kinerja PMO', 15],
        ['PMO Enhancement', 'PMO Enhancement and Effectiveness', 'Peningkatan & Efektivitas PMO', 18],
        ['People', 'People', 'SDM PMO', 15],
      ]),
    },
  },
  {
    number: 11,
    trackId: 'PMI-CPMAI',
    groupCode: 'B',
    groupName: GROUPS.B!,
    nameEn: 'PMI-CPMAI — Cognitive Project Management for AI',
    provider: 'PMI',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'ECO-CPMAI',
      officialQuestionCount: 120,
      scoredQuestionCount: 100,
      pretestQuestionCount: 20,
      officialDurationMinutes: 160,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      sourceTitle: 'PMI-CPMAI Examination Content Outline',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Responsible AI', 'Support Responsible and Trustworthy AI Efforts', 'Mendukung AI yang Bertanggung Jawab & Tepercaya', 15],
        ['Business Needs', 'Identify Business Needs and Solutions', 'Identifikasi Kebutuhan & Solusi Bisnis', 26],
        ['Data Needs', 'Identify Data Needs', 'Identifikasi Kebutuhan Data', 26],
        ['Model Dev', 'Manage AI Model Development and Evaluation', 'Pengembangan & Evaluasi Model AI', 16],
        ['Operationalize AI', 'Operationalize AI Solution', 'Operasionalisasi Solusi AI', 17],
      ]),
    },
  },

  // GROUP C — DISCIPLINED AGILE (LEGACY RETIRED, 012-015)
  ...[
    [12, 'DASM', 'DASM — Disciplined Agile Scrum Master (Legacy Retired)'],
    [13, 'DASSM', 'DASSM — Disciplined Agile Senior Scrum Master (Legacy Retired)'],
    [14, 'DAC', 'DAC — Disciplined Agile Coach (Legacy Retired)'],
    [15, 'DAVSC', 'DAVSC — Disciplined Agile Value Stream Consultant (Legacy Retired)'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'C',
    groupName: GROUPS.C!,
    nameEn: name as string,
    provider: 'PMI (Retired Credential)',
    category: 'Legacy Certification Learning' as TrackCategory,
    status: 'LEGACY_RETIRED' as TrackDevelopmentStatus,
    retirementNote: {
      en: 'PMI retired standalone DASM/DASSM/DAC/DAVSC exams in 2025, transitioning to non-exam Disciplined Agile courses and PMI-ACP.',
      id: 'PMI mempensiunkan ujian mandiri DASM/DASSM/DAC/DAVSC pada 2025, beralih ke kursus Disciplined Agile dan PMI-ACP.',
    },
    blueprint: {
      verificationStatus: 'Retired' as VerificationStatus,
      sourceTitle: 'PMI Disciplined Agile Historical Curriculum',
      officialQuestionCount: 50,
      scoredQuestionCount: 50,
      pretestQuestionCount: 0,
      officialDurationMinutes: 90,
      passingRuleType: 'INTERNAL_ASSESSMENT' as const,
    },
  })),

  // GROUP D — SCRUM.ORG (016-027)
  ...[
    [16, 'PSM-I', 'PSM I — Professional Scrum Master I', 80, 60],
    [17, 'PSM-II', 'PSM II — Professional Scrum Master II', 30, 90],
    [18, 'PSM-III', 'PSM III — Professional Scrum Master III', 24, 150],
    [19, 'PSPO-I', 'PSPO I — Professional Scrum Product Owner I', 80, 60],
    [20, 'PSPO-II', 'PSPO II — Professional Scrum Product Owner II', 40, 60],
    [21, 'PSPO-III', 'PSPO III — Professional Scrum Product Owner III', 24, 150],
    [22, 'PSD', 'PSD — Professional Scrum Developer', 80, 60],
    [23, 'SPS', 'SPS — Scaled Professional Scrum (Nexus)', 40, 60],
    [24, 'PSK', 'PSK — Professional Scrum with Kanban', 45, 60],
    [25, 'PAL-I', 'PAL I — Professional Agile Leadership', 36, 60],
    [26, 'PAL-EBM', 'PAL-EBM — Evidence-Based Management', 40, 60],
    [27, 'PSU', 'PSU — Professional Scrum with UX', 60, 60],
  ].map(([num, id, name, qCount, mins]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'D',
    groupName: GROUPS.D!,
    nameEn: name as string,
    provider: 'Scrum.org',
    category: 'Official Certification Preparation' as TrackCategory,
    status: (id === 'PSM-II' ? 'AVAILABLE' : 'IN_DEVELOPMENT') as TrackDevelopmentStatus,
    isPilot: id === 'PSM-II',
    blueprint: {
      blueprintVersion: 'ScrumGuide-2020',
      officialQuestionCount: qCount as number,
      scoredQuestionCount: qCount as number,
      pretestQuestionCount: 0,
      officialDurationMinutes: mins as number,
      passingRuleType: 'OFFICIAL_THRESHOLD' as const,
      officialPassPct: 85,
      officialPassNote: {
        en: 'Scrum.org passing score is 85% (PSM III/PSPO III use essay grading). Scrum.org does not publish fixed domain percentages.',
        id: 'Ambang lulus Scrum.org adalah 85% (PSM III/PSPO III menggunakan esai). Scrum.org tidak memublikasikan bobot persentase domain tetap.',
      },
      sourceTitle: 'Scrum Guide 2020 & Scrum.org Professional Scrum Competencies',
      sourceUrl: 'https://www.scrum.org/assessments',
      verificationStatus: 'Officially Verified' as VerificationStatus,
      domains: defaultDomainsForGroup('D'),
    },
  })),

  // GROUP E — PRINCE2 (028-029)
  {
    number: 28,
    trackId: 'PRINCE2-FOUNDATION',
    groupCode: 'E',
    groupName: GROUPS.E!,
    nameEn: 'PRINCE2 Foundation (Version 7)',
    provider: 'PeopleCert',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'PRINCE2-v7',
      officialQuestionCount: 60,
      scoredQuestionCount: 60,
      pretestQuestionCount: 0,
      officialDurationMinutes: 60,
      passingRuleType: 'OFFICIAL_THRESHOLD',
      officialPassPct: 60,
      sourceTitle: 'PeopleCert PRINCE2 7 Foundation Syllabus',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Key Concepts', 'Key Concepts', 'Konsep Kunci', 3],
        ['Principles', 'Principles', '7 Prinsip', 8],
        ['People', 'People', 'Aspek Manusia (People)', 14],
        ['Practices', 'Practices', '7 Praktik (Practices)', 60],
        ['Processes', 'Processes', '7 Proses', 15],
      ]),
    },
  },
  {
    number: 29,
    trackId: 'PRINCE2-PRACTITIONER',
    groupCode: 'E',
    groupName: GROUPS.E!,
    nameEn: 'PRINCE2 Practitioner (Version 7)',
    provider: 'PeopleCert',
    category: 'Official Certification Preparation',
    blueprint: {
      blueprintVersion: 'PRINCE2-v7',
      officialQuestionCount: 70,
      scoredQuestionCount: 70,
      pretestQuestionCount: 0,
      officialDurationMinutes: 150,
      passingRuleType: 'OFFICIAL_THRESHOLD',
      officialPassPct: 60,
      sourceTitle: 'PeopleCert PRINCE2 7 Practitioner Syllabus',
      verificationStatus: 'Officially Verified',
      domains: makeDomains([
        ['Principles', 'Applying Principles', 'Penerapan 7 Prinsip', 10],
        ['People', 'Applying People', 'Penerapan Aspek People', 9],
        ['Practices', 'Applying Practices', 'Penerapan 7 Praktik', 51],
        ['Processes', 'Applying Processes', 'Penerapan 7 Proses', 30],
      ]),
    },
  },

  // GROUP F — PMO PROFESSIONAL (030-032)
  ...[
    [30, 'PMO-PRACTITIONER', 'PMO Practitioner'],
    [31, 'PMO-CONSULTANT', 'PMO Consultant'],
    [32, 'PMO-STRATEGIST', 'PMO Strategist'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'F',
    groupName: GROUPS.F!,
    nameEn: name as string,
    provider: 'Competency Desk / PMO Frameworks',
    category: 'Independent Professional Assessment' as TrackCategory,
  })),

  // GROUP G — INFORMATION SECURITY AND CYBERSECURITY (033-048)
  ...[
    [33, 'ISC2-CC', 'ISC2 Certified in Cybersecurity', 'ISC2', 'Official Certification Preparation'],
    [34, 'COMPTIA-SEC-PLUS', 'CompTIA Security+', 'CompTIA', 'Official Certification Preparation'],
    [35, 'ISC2-SSCP', 'ISC2 SSCP', 'ISC2', 'Official Certification Preparation'],
    [36, 'CISSP', 'ISC2 CISSP', 'ISC2', 'Official Certification Preparation'],
    [37, 'ISC2-CCSP', 'ISC2 CCSP', 'ISC2', 'Official Certification Preparation'],
    [38, 'ISACA-CISM', 'ISACA CISM', 'ISACA', 'Official Certification Preparation'],
    [39, 'ISACA-CISA', 'ISACA CISA', 'ISACA', 'Official Certification Preparation'],
    [40, 'ISACA-CRISC', 'ISACA CRISC', 'ISACA', 'Official Certification Preparation'],
    [41, 'COMPTIA-CYSA-PLUS', 'CompTIA CySA+', 'CompTIA', 'Official Certification Preparation'],
    [42, 'GOOGLE-CYBERSEC', 'Google Cybersecurity Professional Certificate', 'Google Career Certificates', 'Professional Certificate Curriculum'],
    [43, 'MS-SC-900', 'Microsoft Security Fundamentals SC-900', 'Microsoft', 'Official Certification Preparation'],
    [44, 'ISO-27001-FOUND', 'ISO/IEC 27001 Foundation', 'ISO/IEC Standards Curriculum', 'Independent Professional Assessment'],
    [45, 'ISO-27001-LI', 'ISO/IEC 27001 Lead Implementer', 'ISO/IEC Standards Curriculum', 'Independent Professional Assessment'],
    [46, 'ISO-27001-LA', 'ISO/IEC 27001 Lead Auditor', 'ISO/IEC Standards Curriculum', 'Independent Professional Assessment'],
    [47, 'CYBERSEC-MGR', 'Cybersecurity Manager', 'Competency Desk', 'Independent Professional Assessment'],
    [48, 'ENT-INFOSEC', 'Enterprise Information Security', 'Competency Desk', 'Independent Professional Assessment'],
  ].map(([num, id, name, prov, cat]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'G',
    groupName: GROUPS.G!,
    nameEn: name as string,
    provider: prov as string,
    category: cat as TrackCategory,
    status: (id === 'CISSP' ? 'AVAILABLE' : 'IN_DEVELOPMENT') as TrackDevelopmentStatus,
    isPilot: id === 'CISSP',
    blueprint:
      id === 'CISSP'
        ? {
            blueprintVersion: 'CISSP-2024-04',
            effectiveDate: '2024-04-15',
            officialQuestionCount: 125,
            scoredQuestionCount: 100,
            pretestQuestionCount: 25,
            officialDurationMinutes: 180,
            passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE' as const,
            officialPassNote: {
              en: 'ISC2 CISSP uses Computerized Adaptive Testing (100–150 items, 180 min, 700/1000 scaled passing score).',
              id: 'ISC2 CISSP menggunakan CAT (100–150 soal, 180 menit, skor skala kelulusan 700/1000).',
            },
            sourceTitle: 'ISC2 CISSP Exam Outline (April 15, 2024)',
            sourceUrl: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
            verificationStatus: 'Officially Verified' as VerificationStatus,
            domains: makeDomains([
              ['Security & Risk Mgmt', '1. Security and Risk Management', '1. Manajemen Keamanan & Risiko', 16],
              ['Asset Security', '2. Asset Security', '2. Keamanan Aset', 10],
              ['Security Arch & Eng', '3. Security Architecture and Engineering', '3. Arsitektur & Rekayasa Keamanan', 13],
              ['Comm & Network Sec', '4. Communication and Network Security', '4. Keamanan Komunikasi & Jaringan', 13],
              ['IAM', '5. Identity and Access Management (IAM)', '5. Manajemen Identitas & Akses (IAM)', 13],
              ['Security Assessment', '6. Security Assessment and Testing', '6. Penilaian & Pengujian Keamanan', 12],
              ['Security Operations', '7. Security Operations', '7. Operasi Keamanan', 13],
              ['Software Dev Sec', '8. Software Development Security', '8. Keamanan Pengembangan Perangkat Lunak', 10],
            ]),
          }
        : undefined,
  })),

  // GROUP H — BUSINESS ANALYSIS (049-060)
  ...[
    [49, 'IIBA-ECBA', 'IIBA ECBA', 'IIBA', 'Official Certification Preparation'],
    [50, 'IIBA-CCBA', 'IIBA CCBA', 'IIBA', 'Official Certification Preparation'],
    [51, 'IIBA-CBAP', 'IIBA CBAP', 'IIBA', 'Official Certification Preparation'],
    [52, 'IIBA-AAC', 'IIBA Agile Analysis Certification', 'IIBA', 'Official Certification Preparation'],
    [53, 'MS-BA-CERT', 'Microsoft Business Analyst Professional Certificate', 'Microsoft', 'Professional Certificate Curriculum'],
    [54, 'MS-PL-300', 'Microsoft Power BI Data Analyst PL-300', 'Microsoft', 'Official Certification Preparation'],
    [55, 'GOOGLE-DA', 'Google Data Analytics', 'Google Career Certificates', 'Professional Certificate Curriculum'],
    [56, 'GOOGLE-BI', 'Google Business Intelligence', 'Google Career Certificates', 'Professional Certificate Curriculum'],
    [57, 'GOOGLE-ADA', 'Google Advanced Data Analytics', 'Google Career Certificates', 'Professional Certificate Curriculum'],
    [58, 'ENT-BA', 'Enterprise Business Analyst', 'Competency Desk', 'Independent Professional Assessment'],
    [59, 'IT-BA', 'IT Business Analyst', 'Competency Desk', 'Independent Professional Assessment'],
    [60, 'SENIOR-BA', 'Senior Business Analyst', 'Competency Desk (BABOK v3 Aligned)', 'Independent Professional Assessment'],
  ].map(([num, id, name, prov, cat]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'H',
    groupName: GROUPS.H!,
    nameEn: name as string,
    provider: prov as string,
    category: cat as TrackCategory,
    status: (id === 'SENIOR-BA' ? 'AVAILABLE' : 'IN_DEVELOPMENT') as TrackDevelopmentStatus,
    isPilot: id === 'SENIOR-BA',
    blueprint:
      id === 'SENIOR-BA'
        ? {
            blueprintVersion: 'BABOK-v3-Aligned',
            officialQuestionCount: 120,
            scoredQuestionCount: 120,
            pretestQuestionCount: 0,
            officialDurationMinutes: 210,
            passingRuleType: 'INTERNAL_ASSESSMENT' as const,
            sourceTitle: 'IIBA BABOK Guide v3 & ISO/IEC/IEEE 29148',
            verificationStatus: 'Academically Supported' as VerificationStatus,
            domains: makeDomains([
              ['BA Planning & Monitoring', 'Business Analysis Planning & Monitoring', 'Perencanaan & Pemantauan Analisis Bisnis', 14, false],
              ['Elicitation & Collab', 'Elicitation & Collaboration', 'Elisitas & Kolaborasi', 12, false],
              ['Req Lifecycle Mgmt', 'Requirements Life Cycle Management', 'Manajemen Siklus Hidup Kebutuhan', 15, false],
              ['Strategy Analysis', 'Strategy Analysis', 'Analisis Strategi', 15, false],
              ['RADD', 'Requirements Analysis & Design Definition', 'Analisis Kebutuhan & Definisi Desain', 30, false],
              ['Solution Evaluation', 'Solution Evaluation', 'Evaluasi Solusi', 14, false],
            ]),
          }
        : undefined,
  })),

  // GROUP I — COMMUNICATION MANAGEMENT (061-068)
  ...[
    [61, 'GCCC-CMP', 'GCCC Communication Management Professional', 'GCCC / IABC', 'Official Certification Preparation'],
    [62, 'GCCC-SCMP', 'GCCC Strategic Communication Management Professional', 'GCCC / IABC', 'Official Certification Preparation'],
    [63, 'CORP-COMM-MGR', 'Corporate Communication Manager', 'Competency Desk', 'Independent Professional Assessment'],
    [64, 'STRATEGIC-COMM', 'Strategic Communication Manager', 'Competency Desk (GCCC/IABC Aligned)', 'Independent Professional Assessment'],
    [65, 'PROJ-PROG-COMM', 'Project and Program Communication Manager', 'Competency Desk', 'Independent Professional Assessment'],
    [66, 'GOV-COMM-MGR', 'Government and Public Sector Communication Manager', 'Competency Desk', 'Independent Professional Assessment'],
    [67, 'CRISIS-COMM-MGR', 'Crisis and Reputation Communication Manager', 'Competency Desk', 'Independent Professional Assessment'],
    [68, 'EXEC-STAKE-COMM', 'Executive and Stakeholder Communication Manager', 'Competency Desk', 'Independent Professional Assessment'],
  ].map(([num, id, name, prov, cat]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'I',
    groupName: GROUPS.I!,
    nameEn: name as string,
    provider: prov as string,
    category: cat as TrackCategory,
    status: (id === 'STRATEGIC-COMM' ? 'AVAILABLE' : 'IN_DEVELOPMENT') as TrackDevelopmentStatus,
    isPilot: id === 'STRATEGIC-COMM',
    blueprint:
      id === 'STRATEGIC-COMM'
        ? {
            blueprintVersion: 'IABC-GCCC-Aligned',
            officialQuestionCount: 100,
            scoredQuestionCount: 100,
            pretestQuestionCount: 0,
            officialDurationMinutes: 150,
            passingRuleType: 'INTERNAL_ASSESSMENT' as const,
            sourceTitle: 'IABC Global Standard, GCCC SCMP/CMP Specification & AMEC Barcelona Principles',
            verificationStatus: 'Academically Supported' as VerificationStatus,
            domains: makeDomains([
              ['Advising & Leading', 'Advising, Leading & Change Communication', 'Penasihatan, Kepemimpinan & Komunikasi Perubahan', 23, false],
              ['Comm Management', 'Communication Function Management', 'Manajemen Fungsi Komunikasi', 20, false],
              ['Strategy Dev', 'Strategic Communication Development', 'Pengembangan Strategi Komunikasi', 19, false],
              ['Reputation & Crisis', 'Reputation & Crisis Management', 'Manajemen Reputasi & Krisis', 18, false],
              ['Innovation & Measurement', 'Innovation, Research & AMEC Measurement', 'Inovasi, Riset & Pengukuran AMEC', 10, false],
              ['Comm Ethics', 'Communication Ethics & Governance', 'Etika & Tata Kelola Komunikasi', 10, false],
            ]),
          }
        : undefined,
  })),

  // GROUP J — RISK MANAGEMENT (069-080)
  ...[
    [69, 'ERM', 'Enterprise Risk Management'],
    [70, 'ORM', 'Operational Risk Management'],
    [71, 'FRM-GEN', 'Financial Risk Management'],
    [72, 'SRM', 'Strategic Risk Management'],
    [73, 'PRRM', 'Project and Program Risk Management'],
    [74, 'ITRM', 'IT Risk Management'],
    [75, 'CSRM', 'Cybersecurity Risk Management'],
    [76, 'TPRM', 'Third-Party and Vendor Risk Management'],
    [77, 'BCOR', 'Business Continuity and Operational Resilience'],
    [78, 'GRC', 'Governance, Risk and Compliance'],
    [79, 'CRO', 'Chief Risk Officer'],
    [80, 'GARP-FRM-PREP', 'Financial Risk Manager Preparation'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'J',
    groupName: GROUPS.J!,
    nameEn: name as string,
    provider: id === 'GARP-FRM-PREP' ? 'GARP (Prep)' : 'Competency Desk',
    category: (id === 'GARP-FRM-PREP'
      ? 'Official Certification Preparation'
      : id === 'CRO'
        ? 'Executive Competency Assessment'
        : 'Independent Professional Assessment') as TrackCategory,
  })),

  // GROUP K — PROCUREMENT AND COMMERCIAL MANAGEMENT (081-092)
  ...[
    [81, 'PROC-FUND', 'Procurement Management Fundamentals'],
    [82, 'STRAT-PROC', 'Strategic Procurement Management'],
    [83, 'CONTRACT-MGMT', 'Contract Management'],
    [84, 'COMMERCIAL-MGMT', 'Commercial Management'],
    [85, 'VENDOR-SUPPLIER', 'Vendor and Supplier Management'],
    [86, 'IT-PROCUREMENT', 'IT and Technology Procurement'],
    [87, 'SCM', 'Supply Chain Management'],
    [88, 'PUBLIC-PROC', 'Public Procurement Management'],
    [89, 'PROC-RISK-COMP', 'Procurement Risk and Compliance'],
    [90, 'PROC-MGR', 'Procurement Manager'],
    [91, 'CIPS-PREP', 'CIPS Qualification Preparation'],
    [92, 'CPO', 'Chief Procurement Officer'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'K',
    groupName: GROUPS.K!,
    nameEn: name as string,
    provider: id === 'CIPS-PREP' ? 'CIPS (Prep)' : 'Competency Desk',
    category: (id === 'CIPS-PREP'
      ? 'Official Certification Preparation'
      : id === 'CPO'
        ? 'Executive Competency Assessment'
        : 'Independent Professional Assessment') as TrackCategory,
  })),

  // GROUP L — STAKEHOLDER MANAGEMENT (093-100)
  ...[
    [93, 'STAKE-FUND', 'Stakeholder Management Fundamentals'],
    [94, 'ADV-STAKE-ENG', 'Advanced Stakeholder Engagement'],
    [95, 'STRAT-NEGOT', 'Strategic Negotiation'],
    [96, 'CONFLICT-MED', 'Conflict Resolution and Mediation'],
    [97, 'ORG-CHANGE-MGMT', 'Organizational Change Management'],
    [98, 'EXEC-STAKE-MGMT', 'Executive Stakeholder Management'],
    [99, 'GOV-RELATIONS', 'Government Relations and Public Affairs'],
    [100, 'ORG-LEAD-INF', 'Organizational Leadership and Influence'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'L',
    groupName: GROUPS.L!,
    nameEn: name as string,
    provider: 'Competency Desk',
    category: 'Independent Professional Assessment' as TrackCategory,
  })),

  // GROUP M — DATA MANAGEMENT (101-114)
  ...[
    [101, 'DATA-LITERACY', 'Data Literacy Fundamentals'],
    [102, 'DATA-MGMT-PRO', 'Data Management Professional'],
    [103, 'DAMA-CDMP', 'DAMA CDMP Preparation'],
    [104, 'DATA-GOV', 'Data Governance'],
    [105, 'DATA-ARCH', 'Data Architecture'],
    [106, 'DATA-ENG', 'Data Engineering'],
    [107, 'DATA-ANALYTICS', 'Data Analytics'],
    [108, 'BUS-INTEL', 'Business Intelligence'],
    [109, 'DATA-SCIENCE-PRO', 'Data Science'],
    [110, 'DB-MGMT', 'Database Management'],
    [111, 'BIG-DATA', 'Big Data and Distributed Data Systems'],
    [112, 'DATA-PRIVACY', 'Data Privacy and Data Protection'],
    [113, 'CDO', 'Chief Data Officer'],
    [114, 'ENT-DATA-STRAT', 'Enterprise Data Strategy'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'M',
    groupName: GROUPS.M!,
    nameEn: name as string,
    provider: id === 'DAMA-CDMP' ? 'DAMA International (Prep)' : 'Competency Desk',
    category: (id === 'DAMA-CDMP'
      ? 'Official Certification Preparation'
      : id === 'CDO'
        ? 'Executive Competency Assessment'
        : 'Independent Professional Assessment') as TrackCategory,
  })),

  // GROUP N — ARTIFICIAL INTELLIGENCE (115-132)
  ...[
    [115, 'AI-FUND', 'Artificial Intelligence Fundamentals'],
    [116, 'ML-FUND', 'Machine Learning Fundamentals'],
    [117, 'ADV-ML', 'Advanced Machine Learning'],
    [118, 'DEEP-LEARNING', 'Deep Learning'],
    [119, 'GEN-AI', 'Generative Artificial Intelligence'],
    [120, 'LLM', 'Large Language Models'],
    [121, 'NLP', 'Natural Language Processing'],
    [122, 'COMP-VISION', 'Computer Vision'],
    [123, 'AI-ENG', 'AI Engineering'],
    [124, 'MLOPS-LLMOPS', 'MLOps and LLMOps'],
    [125, 'AI-PRODUCT', 'AI Product Management'],
    [126, 'AI-PROJECT', 'AI Project Management'],
    [127, 'AI-GOV', 'AI Governance'],
    [128, 'ETHICAL-AI', 'Responsible and Ethical AI'],
    [129, 'AI-RISK', 'AI Risk Management'],
    [130, 'ENT-AI-TRANS', 'Enterprise AI Transformation'],
    [131, 'AGENTIC-AI', 'AI Agents and Agentic Systems'],
    [132, 'CAIO', 'Chief AI Officer'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'N',
    groupName: GROUPS.N!,
    nameEn: name as string,
    provider: 'Competency Desk',
    category: (id === 'CAIO'
      ? 'Executive Competency Assessment'
      : 'Independent Professional Assessment') as TrackCategory,
  })),

  // GROUP O — BACHELOR OF INFORMATION TECHNOLOGY (133-140)
  ...[
    [133, 'BIT-CS', 'Bachelor of IT — Computer Science'],
    [134, 'BIT-IT', 'Bachelor of IT — Information Technology'],
    [135, 'BIT-IS', 'Bachelor of IT — Information Systems'],
    [136, 'BIT-SE', 'Bachelor of IT — Software Engineering'],
    [137, 'BIT-CE', 'Bachelor of IT — Computer Engineering'],
    [138, 'BIT-CYBER', 'Bachelor of IT — Cybersecurity'],
    [139, 'BIT-DS', 'Bachelor of IT — Data Science'],
    [140, 'BIT-AI', 'Bachelor of IT — Artificial Intelligence'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: name as string,
    provider: 'ACM / IEEE / ABET / KKNI Curriculum',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP P — MASTER OF INFORMATION TECHNOLOGY (141-148)
  ...[
    [141, 'MIT-CS', 'Master of IT — Computer Science'],
    [142, 'MIT-IT', 'Master of IT — Information Technology'],
    [143, 'MIT-IS', 'Master of IT — Information Systems'],
    [144, 'MIT-SE', 'Master of IT — Software Engineering'],
    [145, 'MIT-CYBER', 'Master of IT — Cybersecurity'],
    [146, 'MIT-DS', 'Master of IT — Data Science'],
    [147, 'MIT-AI', 'Master of IT — Artificial Intelligence'],
    [148, 'MIT-DT-ITM', 'Master of IT — Digital Transformation and IT Management'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'P',
    groupName: GROUPS.P!,
    nameEn: name as string,
    provider: 'ACM / IEEE / KKNI Graduate Curriculum',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP Q — DOCTORAL INFORMATION TECHNOLOGY (149-153)
  ...[
    [149, 'DIT-CS', 'Doctoral IT — Computer Science'],
    [150, 'DIT-IT', 'Doctoral IT — Information Technology'],
    [151, 'DIT-IS', 'Doctoral IT — Information Systems'],
    [152, 'DIT-AIDS', 'Doctoral IT — Artificial Intelligence and Data Science'],
    [153, 'DIT-DITM', 'Doctoral IT — Digital Innovation and Technology Management'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'Q',
    groupName: GROUPS.Q!,
    nameEn: name as string,
    provider: 'Doctoral Research Standards / KKNI Level 9',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP R — BACHELOR OF BUSINESS MANAGEMENT (154-163)
  ...[
    [154, 'BBM-MGMT', 'Bachelor of Business — Management'],
    [155, 'BBM-BA', 'Bachelor of Business — Business Administration'],
    [156, 'BBM-ACC', 'Bachelor of Business — Accounting'],
    [157, 'BBM-FIN', 'Bachelor of Business — Finance'],
    [158, 'BBM-MKT', 'Bachelor of Business — Marketing Management'],
    [159, 'BBM-HRM', 'Bachelor of Business — Human Resource Management'],
    [160, 'BBM-OSCM', 'Bachelor of Business — Operations and Supply Chain Management'],
    [161, 'BBM-DB', 'Bachelor of Business — Digital Business'],
    [162, 'BBM-IB', 'Bachelor of Business — International Business'],
    [163, 'BBM-ENT', 'Bachelor of Business — Entrepreneurship'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'R',
    groupName: GROUPS.R!,
    nameEn: name as string,
    provider: 'AACSB / KKNI Business Curriculum',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP S — MASTER OF BUSINESS MANAGEMENT (164-173)
  ...[
    [164, 'MBM-MM', 'Master of Management'],
    [165, 'MBM-MBA', 'Master of Business Administration'],
    [166, 'MBM-STRAT', 'Master of Business — Strategic Management'],
    [167, 'MBM-FIN', 'Master of Business — Financial Management'],
    [168, 'MBM-MKT', 'Master of Business — Marketing Management'],
    [169, 'MBM-HCM', 'Master of Business — Human Capital Management'],
    [170, 'MBM-OSCM', 'Master of Business — Operations and Supply Chain Management'],
    [171, 'MBM-RISK', 'Master of Business — Risk Management'],
    [172, 'MBM-DB', 'Master of Business — Digital Business'],
    [173, 'MBM-EMBA', 'Executive MBA'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'S',
    groupName: GROUPS.S!,
    nameEn: name as string,
    provider: 'AACSB / EQUIS / AMBA / KKNI Curriculum',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP T — DOCTORAL BUSINESS MANAGEMENT (174-179)
  ...[
    [174, 'DBM-MS', 'Doctoral Business — Management Science'],
    [175, 'DBM-DBA', 'Doctor of Business Administration'],
    [176, 'DBM-STRAT', 'Doctoral Business — Strategic Management'],
    [177, 'DBM-OB', 'Doctoral Business — Organizational Behavior'],
    [178, 'DBM-FBE', 'Doctoral Business — Finance and Business Economics'],
    [179, 'DBM-IDT', 'Doctoral Business — Innovation and Digital Transformation'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'T',
    groupName: GROUPS.T!,
    nameEn: name as string,
    provider: 'Doctoral Research Standards / AACSB',
    category: 'Academic Curriculum Assessment' as TrackCategory,
  })),

  // GROUP U — EXECUTIVE AND CROSS-DOMAIN MASTERY (180-200)
  ...[
    [180, 'EXEC-CEO', 'Chief Executive Officer'],
    [181, 'EXEC-CIO', 'Chief Information Officer'],
    [182, 'EXEC-CTO', 'Chief Technology Officer'],
    [183, 'EXEC-CISO', 'Chief Information Security Officer'],
    [184, 'EXEC-CFO', 'Chief Financial Officer'],
    [185, 'EXEC-COO', 'Chief Operating Officer'],
    [186, 'EXEC-CTO-TRANS', 'Chief Transformation Officer'],
    [187, 'EXEC-CSO', 'Chief Strategy Officer'],
    [188, 'EXEC-HEAD-PMO', 'Head of Project Management Office'],
    [189, 'EXEC-PROG-DIR', 'Program Director'],
    [190, 'EXEC-EA', 'Enterprise Architect'],
    [191, 'EXEC-TECH-BIZ-CONS', 'Technology and Business Consultant'],
    [192, 'EXEC-DT-DIR', 'Digital Transformation Director'],
    [193, 'EXEC-SBP', 'Strategic Business Partner'],
    [194, 'EXEC-CORP-GOV', 'Corporate Governance Executive'],
    [195, 'EXEC-PUB-TRANS', 'Public Sector Transformation Leader'],
    [196, 'EXEC-TECH-PROD-DIR', 'Technology Product Director'],
    [197, 'EXEC-BTI', 'Business and Technology Integration'],
    [198, 'EXEC-EDI', 'Enterprise Decision Intelligence'],
    [199, 'EXEC-CDSM', 'Cross-Domain Strategic Management'],
    [200, 'EXEC-ELGM', 'Executive Leadership and General Management'],
  ].map(([num, id, name]) => ({
    number: num as number,
    trackId: id as string,
    groupCode: 'U',
    groupName: GROUPS.U!,
    nameEn: name as string,
    provider: 'Widiru Studio Executive Curriculum',
    category: (['EXEC-BTI', 'EXEC-EDI', 'EXEC-CDSM'].includes(id as string)
      ? 'Cross-Domain Assessment'
      : 'Executive Competency Assessment') as TrackCategory,
  })),
  // 201–204 Dedicated Foundational & Emerging Security/Hardware Tracks
  {
    number: 201,
    trackId: 'BASIC-CHIP',
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: 'Basic Chip & Semiconductor Architecture',
    nameId: 'Dasar Chip, Semikonduktor & Arsitektur Mikroprosesor',
    provider: 'ACM/IEEE CS2023 & Semiconductor Core',
    category: 'Academic Curriculum Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['semiconductor_cmos', 'CMOS Transistors & Silicon Wafer Physics', 'Transistor CMOS & Fisika Wafer Silikon', 25, false],
        ['digital_logic', 'Boolean Logic Gates & Clock Timing', 'Gerbang Logika Boolean & Sinkronisasi Clock', 25, false],
        ['cpu_pipeline', 'CPU Pipelining, Cache Hierarchy & Memory', 'Pipelining CPU, Hierarki Cache & Memori', 25, false],
        ['soc_tpm', 'SoC Interfaces, Power TDP & Hardware TPM', 'Antarmuka SoC, Daya TDP & Chip Keamanan TPM', 25, false],
      ]),
      sourceTitle: 'ACM/IEEE CS2023 Architecture & Digital Logic Core',
      sourceUrl: 'https://csed.acm.org/',
      verificationStatus: 'Academically Supported',
    },
  },
  {
    number: 202,
    trackId: 'BLOCKCHAIN',
    groupCode: 'M',
    groupName: GROUPS.M!,
    nameEn: 'Blockchain & Distributed Ledger Systems',
    nameId: 'Blockchain, Distributed Ledger & Smart Contract',
    provider: 'NISTIR 8202 & Distributed Systems Curriculum',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['ledger_crypto', 'Hash Chains, Merkle Trees & Signatures', 'Rantai Hash, Pohon Merkle & Tanda Tangan', 25, false],
        ['consensus', 'Consensus Mechanisms (PoW, PoS, PBFT)', 'Mekanisme Konsensus (PoW, PoS, PBFT)', 25, false],
        ['smart_contracts', 'Smart Contracts, Oracles & Reentrancy', 'Smart Contract, Oracle & Celah Reentrancy', 25, false],
        ['enterprise_fit', 'Permissioned vs Public Ledger Architecture', 'Arsitektur Ledger Permissioned vs Publik', 25, false],
      ]),
      sourceTitle: 'NISTIR 8202: Blockchain Technology Overview',
      sourceUrl: 'https://csrc.nist.gov/publications/detail/nistir/8202/final',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 203,
    trackId: 'CRYPTOGRAPHY',
    groupCode: 'G',
    groupName: GROUPS.G!,
    nameEn: 'Kripto: Applied Cryptography & Crypto-Asset Security',
    nameId: 'Kripto: Kriptografi Terapan & Keamanan Aset Kripto',
    provider: 'NIST FIPS Cryptographic Standards',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['symmetric_aead', 'Symmetric Ciphers & AEAD (AES-256-GCM)', 'Sandi Simetris & AEAD (AES-256-GCM)', 25, false],
        ['asymmetric_pki', 'Asymmetric Signatures (ECDSA/Ed25519) & PKI', 'Tanda Tangan Asimetris (ECDSA) & PKI', 25, false],
        ['hashing_kdf', 'SHA-256, Merkle Integrity & Argon2id KDF', 'Fungsi Hash SHA-256 & Derivasi Kunci Argon2id', 25, false],
        ['crypto_custody', 'MPC Key Governance, HSM & Crypto Custody Risk', 'Tata Kelola Kunci MPC, HSM & Kustodi Aset Kripto', 25, false],
      ]),
      sourceTitle: 'NIST FIPS 197, FIPS 180-4, FIPS 186-5 & SP 800-57',
      sourceUrl: 'https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 204,
    trackId: 'ANTIVIRUS-EDR',
    groupCode: 'G',
    groupName: GROUPS.G!,
    nameEn: 'Antivirus, Endpoint Detection (EDR) & Malware Defense',
    nameId: 'Antivirus, Deteksi Endpoint (EDR) & Pertahanan Malware',
    provider: 'NIST SP 800-83 Rev. 1 & CIS Control 10',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['av_detection', 'Signatures, Heuristics & Behavioral EDR/XDR', 'Signature, Heuristik & Deteksi Perilaku EDR/XDR', 25, false],
        ['sandbox_analysis', 'AMSI Script Scanning & Malware Sandboxing', 'Inspeksi Skrip AMSI & Sandbox Detonasi Malware', 25, false],
        ['prevention_hardening', 'Application Allowlisting & Anti-Tamper Controls', 'Allowlisting Aplikasi & Proteksi Anti-Tamper', 25, false],
        ['ransomware_ir', 'Endpoint Containment & Immutable Backup Recovery', 'Kontainmen Titik Akhir & Pemulihan Ransomware', 25, false],
      ]),
      sourceTitle: 'NIST SP 800-83 Rev. 1 & CIS Critical Security Control 10',
      sourceUrl: 'https://csrc.nist.gov/publications/detail/sp/800-83/rev-1/final',
      verificationStatus: 'Officially Verified',
    },
  },
  // 205–210 Indonesian National Competency, Statutory & Domestic Industry Tracks
  {
    number: 205,
    trackId: 'PBJ-LKPP-L1',
    groupCode: 'K',
    groupName: GROUPS.K!,
    nameEn: 'Government Procurement Level-1 (PBJ LKPP Indonesia)',
    nameId: 'Pengadaan Barang/Jasa Pemerintah (PBJ LKPP Level-1 Indonesia)',
    provider: 'LKPP / Perpres No. 16 Tahun 2018 & Perpres 12/2021',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['pbj_planning', 'Procurement Planning, RUP & HPS Estimation', 'Perencanaan Pengadaan, RUP & Penyusunan HPS', 25, false],
        ['pbj_selection', 'Supplier Selection, Tender, SPSE & e-Katalog', 'Pemilihan Penyedia, Tender, SPSE & e-Katalog', 30, false],
        ['pbj_contracts', 'Contract Execution, Bonds & Delay Penalties', 'Pengendalian Kontrak, Jaminan 5% & Denda 1‰', 25, false],
        ['pbj_gov', 'PA/KPA/PPK/Pokja Ethics, TKDN & Protests', 'Etika PA/KPA/PPK/Pokja, TKDN & Sanggah', 20, false],
      ]),
      sourceTitle: 'Perpres No. 16/2018 jo. Perpres No. 12/2021 (JDIH LKPP)',
      sourceUrl: 'https://jdih.lkpp.go.id/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 206,
    trackId: 'UU-PDP-DPO',
    groupCode: 'M',
    groupName: GROUPS.M!,
    nameEn: 'Indonesia Personal Data Protection (UU PDP) & DPO',
    nameId: 'Pelindungan Data Pribadi (UU No. 27/2022) & Petugas DPO',
    provider: 'UU No. 27 Tahun 2022 (Republik Indonesia)',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['pdp_principles', 'General vs Specific Data & 6 Lawful Bases', 'Data Umum vs Spesifik & 6 Dasar Pemrosesan', 25, false],
        ['pdp_rights', 'Data Subject Rights, Consent & RoPA Registry', 'Hak Subjek Data, Persetujuan & Catatan Pemrosesan', 25, false],
        ['pdp_breach', 'Security Safeguards, DPIA & 3x24h Breach Notice', 'Pengamanan, DPIA & Notifikasi Kebocoran 3x24 Jam', 25, false],
        ['pdp_dpo', 'DPO (PPDP) Role, Cross-Border Transfer & Sanctions', 'Peran DPO, Transfer Lintas Batas & Sanksi UU PDP', 25, false],
      ]),
      sourceTitle: 'Undang-Undang Republik Indonesia No. 27 Tahun 2022 (UU PDP)',
      sourceUrl: 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 207,
    trackId: 'BNSP-PM',
    groupCode: 'A',
    groupName: GROUPS.A!,
    nameEn: 'National Project Management Competency (SKKNI & BNSP RI)',
    nameId: 'Sertifikasi Manajemen Proyek Nasional (SKKNI & BNSP RI)',
    provider: 'BNSP & SKKNI Kemnaker Republik Indonesia',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['bnsp_initiation', 'SKKNI Scope, Charter & Stakeholder Governance', 'Unit Kompetensi Inisiasi, Ruang Lingkup & Pemangku Kepentingan', 25, false],
        ['bnsp_schedule_cost', 'WBS, Network Schedule, EVM Cost & Quality', 'WBS, Jadwal Jaringan, Biaya EVM & Pengendalian Mutu', 30, false],
        ['bnsp_risk_proc', 'Project Risk, Domestic Procurement & K3 HSE', 'Risiko Proyek, Pengadaan Domestik & Keselamatan Kerja', 25, false],
        ['bnsp_assessment', 'LSP Evidence Portfolio, MUK & Competency Closure', 'Portofolio Bukti LSP, MUK & Penutupan Proyek Nasional', 20, false],
      ]),
      sourceTitle: 'SKKNI Kemnaker RI & Pedoman Uji Kompetensi BNSP',
      sourceUrl: 'https://bnsp.go.id/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 208,
    trackId: 'BSMR-BANK-RISK',
    groupCode: 'J',
    groupName: GROUPS.J!,
    nameEn: 'Indonesia Banking Risk Management (POJK OJK / BSMR)',
    nameId: 'Manajemen Risiko Perbankan Indonesia (POJK OJK / BSMR)',
    provider: 'OJK POJK No. 18/POJK.03/2016 & BSMR/LSPP',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['bank_credit_market', 'Credit Risk (NPL), Market Risk (VaR) & Treasury', 'Risiko Kredit (NPL), Risiko Pasar (VaR) & Treasuri', 30, false],
        ['bank_liq_capital', 'Capital Adequacy (CAR/ATMR), LCR & NSFR Liquidity', 'Kecukupan Modal (CAR/ATMR) & Likuiditas LCR/NSFR', 30, false],
        ['bank_ops_gov', 'Operational Risk, Fraud & 4 Risk Governance Pillars', 'Risiko Operasional, Fraud & 4 Pilar Tata Kelola', 20, false],
        ['bank_comp_rep', 'Legal, Reputational, Strategic & OJK Compliance Risk', 'Risiko Hukum, Reputasi, Stratejik & Kepatuhan OJK', 20, false],
      ]),
      sourceTitle: 'POJK No. 18/POJK.03/2016 tentang Manajemen Risiko Bank Umum',
      sourceUrl: 'https://www.ojk.go.id/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 209,
    trackId: 'TAX-BREVET-AB',
    groupCode: 'R',
    groupName: GROUPS.R!,
    nameEn: 'Indonesian Taxation (Brevet A & B) & PSAK Accounting',
    nameId: 'Perpajakan Indonesia (Brevet A & B) & Akuntansi PSAK',
    provider: 'DJP Kementerian Keuangan RI (UU HPP No. 7/2021)',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['tax_kup', 'General Tax Provisions (KUP), NPWP, SPT & Sanctions', 'Ketentuan Umum Perpajakan (KUP), SPT & Sanksi', 25, false],
        ['tax_pph', 'Withholding Income Tax (PPh 21 TER, PPh 23 & PPh 25)', 'Pemotongan PPh 21 TER, PPh 23 (2%) & Angsuran PPh 25', 30, false],
        ['tax_ppn', 'VAT (PPN Keluaran vs Masukan) & e-Faktur Governance', 'PPN Keluaran vs Masukan, PKP & Tata Kelola e-Faktur', 25, false],
        ['tax_fiscal_recon', 'PSAK Commercial Profit vs Fiscal Reconciliation', 'Akuntansi PSAK vs Rekonsiliasi Fiskal Beda Tetap/Waktu', 20, false],
      ]),
      sourceTitle: 'UU KUP, PPh, PPN & UU Harmonisasi Peraturan Perpajakan (DJP)',
      sourceUrl: 'https://www.pajak.go.id/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 210,
    trackId: 'BNSP-K3-HSE',
    groupCode: 'J',
    groupName: GROUPS.J!,
    nameEn: 'Indonesia Occupational Safety & Health (SMK3 & BNSP K3)',
    nameId: 'Ahli K3 Umum, SMK3 (PP 50/2012) & Sertifikasi K3 BNSP',
    provider: 'Kemnaker RI (UU 1/1970, PP 50/2012) & BNSP',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['k3_law', 'UU No. 1/1970, PP 50/2012 SMK3 & P2K3 Structure', 'UU No. 1/1970, SMK3 PP 50/2012 & Organisasi P2K3', 25, false],
        ['k3_hazard', 'HIRADC Hazard Control Hierarchy & JSA Analysis', 'Hierarki Pengendalian HIRADC & Job Safety Analysis', 30, false],
        ['k3_ops', 'LOTO Isolation, Confined Space, PPE & Fire Safety', 'Isolasi LOTO, Ruang Terbatas, APD & Proteksi Kebakaran', 25, false],
        ['k3_metrics', 'Accident Statistics (FR, SR), Investigation & Audit', 'Statistik Kecelakaan Kerja (FR, SR), Investigasi & Audit', 20, false],
      ]),
      sourceTitle: 'UU No. 1/1970 & PP No. 50/2012 tentang SMK3 (Kemnaker/BNSP)',
      sourceUrl: 'https://skkni.kemnaker.go.id/',
      verificationStatus: 'Officially Verified',
    },
  },
  // 211–218 Kanban Pro & High-Demand Global Market Competencies (Safe Open-Standard Curricula)
  {
    number: 211,
    trackId: 'KANBAN-PRO-PK1',
    groupCode: 'D',
    groupName: GROUPS.D!,
    nameEn: 'ProKanban.org Professional Kanban I (PK I) & Flow Metrics',
    nameId: 'Kanban Pro (PK I — ProKanban.org) & Metrik Aliran Empiris',
    provider: 'ProKanban.org / The Kanban Guide',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      blueprintVersion: 'KanbanGuide-2020',
      effectiveDate: '2020-12-01',
      officialQuestionCount: 80,
      scoredQuestionCount: 80,
      pretestQuestionCount: 0,
      officialDurationMinutes: 60,
      passingRuleType: 'OFFICIAL_THRESHOLD',
      officialPassPct: 85,
      officialPassNote: {
        en: 'ProKanban.org PK I assesses The Kanban Guide (80 questions, 60 minutes, 85% score; fixed topic weights are not published).',
        id: 'Ujian PK I ProKanban.org menguji The Kanban Guide (80 soal, 60 menit, ambang 85%; bobot per topik bersifat internal latihan).',
      },
      domains: makeDomains([
        ['pk_principles', 'Understanding Kanban & Optimization of Flow', 'Pemahaman Kanban & Optimalisasi Aliran Nilai', 30, false],
        ['pk_system_design', 'Designing & Operating a Kanban System (WIP & Policies)', 'Desain & Operasi Sistem Kanban (Batas WIP & Kebijakan)', 40, false],
        ['pk_flow_metrics', 'Predictability, Little\'s Law, SLE & Flow Metrics', 'Prediktabilitas, Hukum Little, SLE & 4 Metrik Aliran', 30, false],
      ]),
      sourceTitle: 'The Kanban Guide (ProKanban.org / KanbanGuides.org)',
      sourceUrl: 'https://kanbanguides.org/the-kanban-guide/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 212,
    trackId: 'AWS-SAA-C03',
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    nameId: 'Arsitek Solusi Cloud AWS (Persiapan SAA-C03)',
    provider: 'Amazon Web Services (AWS)',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      blueprintVersion: 'SAA-C03-2025',
      effectiveDate: '2025-01-01',
      officialQuestionCount: 65,
      scoredQuestionCount: 50,
      pretestQuestionCount: 15,
      officialDurationMinutes: 130,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      officialPassNote: {
        en: 'Verified AWS SAA-C03 weights (30/26/24/20%). Official exam uses scaled scoring (720/1000). Independent preparation only.',
        id: 'Bobot domain resmi SAA-C03 (30/26/24/20%). Skor ujian resmi menggunakan skala 720/1000; modul ini hanya untuk latihan mandiri.',
      },
      domains: makeDomains([
        ['aws_secure', 'Domain 1: Design Secure Architectures', 'Domain 1: Desain Arsitektur Aman (IAM, KMS, VPC)', 30, false],
        ['aws_resilient', 'Domain 2: Design Resilient Architectures', 'Domain 2: Desain Arsitektur Tangguh & Multi-AZ', 26, false],
        ['aws_perf', 'Domain 3: Design High-Performing Architectures', 'Domain 3: Desain Arsitektur Kinerja Tinggi', 24, false],
        ['aws_cost', 'Domain 4: Design Cost-Optimized Architectures', 'Domain 4: Desain Arsitektur Hemat Biaya (FinOps)', 20, false],
      ]),
      sourceTitle: 'AWS Certified Solutions Architect – Associate (SAA-C03) Official Exam Guide',
      sourceUrl: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 213,
    trackId: 'AZURE-AZ-104',
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: 'Microsoft Azure Administrator (AZ-104) & Cloud Governance',
    nameId: 'Administrator Cloud Microsoft Azure (Persiapan AZ-104)',
    provider: 'Microsoft Learn',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      blueprintVersion: 'AZ-104-2025',
      effectiveDate: '2025-01-01',
      officialQuestionCount: 60,
      scoredQuestionCount: 60,
      pretestQuestionCount: 0,
      officialDurationMinutes: 120,
      passingRuleType: 'SCALED_PSYCHOMETRIC_PRACTICE',
      officialPassNote: {
        en: 'Derived from Microsoft Learn AZ-104 published ranges (20-25 / 15-20 / 20-25 / 15-20 / 10-15%). Scaled passing score 700/1000.',
        id: 'Mengacu rentang bobot resmi Microsoft Learn AZ-104 (skor skala resmi 700/1000); simulasi latihan independen.',
      },
      domains: makeDomains([
        ['az_identity_gov', 'Manage Azure Identities & Governance (Entra ID / RBAC)', 'Kelola Identitas & Tata Kelola Azure (Entra ID / RBAC)', 22, false],
        ['az_storage', 'Implement & Manage Azure Storage (Blob / Files / SAS)', 'Implementasi & Kelola Penyimpanan Azure', 18, false],
        ['az_compute', 'Deploy & Manage Compute (VMs, Bicep & Containers)', 'Kelola Komputasi, Bicep/ARM & Kontainer', 23, false],
        ['az_networking', 'Implement & Manage Virtual Networking (VNet / NSG / LB)', 'Jaringan Virtual (VNet, NSG, Peering & Load Balancer)', 20, false],
        ['az_monitoring', 'Monitor & Back Up Azure Resources', 'Pemantauan Azure Monitor & Pemulihan Cadangan', 17, false],
      ]),
      sourceTitle: 'Microsoft Learn Study Guide for Exam AZ-104',
      sourceUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 214,
    trackId: 'K8S-TERRAFORM-DEVOPS',
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: 'Cloud-Native Kubernetes (CKA) & Terraform IaC DevOps',
    nameId: 'Kubernetes Cloud-Native (CKA) & Terraform Infrastructure-as-Code',
    provider: 'CNCF Curriculum & HashiCorp Developer Docs',
    category: 'Official Certification Preparation' as TrackCategory,
    blueprint: {
      blueprintVersion: 'CKA-TF-2025',
      effectiveDate: '2025-01-01',
      officialQuestionCount: 60,
      scoredQuestionCount: 60,
      pretestQuestionCount: 0,
      officialDurationMinutes: 120,
      domains: makeDomains([
        ['k8s_arch_iac', 'Cluster Architecture, Installation & Terraform IaC State', 'Arsitektur Klaster, Kubeadm & Manajemen State Terraform', 25, false],
        ['k8s_workloads', 'Workloads, Scheduling, HPA & Rolling Deployments', 'Beban Kerja Pod, HPA & Strategi Rilis', 15, false],
        ['k8s_network', 'Services, Ingress, CoreDNS & NetworkPolicies', 'Layanan Jaringan, Ingress & NetworkPolicy', 20, false],
        ['k8s_storage_tf', 'Persistent Storage (PV/PVC) & Remote State Locking', 'Penyimpanan Persisten & Penguncian State IaC', 10, false],
        ['k8s_troubleshoot', 'Node/Pod Troubleshooting, Logging & Drift Remediation', 'Troubleshooting Klaster, Log & Perbaikan Drift IaC', 30, false],
      ]),
      sourceTitle: 'Kubernetes CNCF CKA Curriculum & HashiCorp Terraform Associate 004 (Terraform 1.12)',
      sourceUrl: 'https://kubernetes.io/docs/home/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 215,
    trackId: 'EXCEL-SQL-MODELING',
    groupCode: 'M',
    groupName: GROUPS.M!,
    nameEn: 'Business Excel Modeling, Power Query & Practical SQL Analytics',
    nameId: 'Pemodelan Excel Bisnis, Power Query & Analitik SQL Praktis',
    provider: 'ISO/IEC 9075 SQL & Modern Business Analytics Standards',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['ex_formulas', 'Dynamic Array Excel Formulas (XLOOKUP, SUMIFS, IFERROR)', 'Fungsi Excel Modern & Pengolahan Array Dinamis', 25, false],
        ['ex_powerquery', 'Power Query ETL, Star Schema & Data Hygiene', 'ETL Power Query, Skema Bintang & Kebersihan Data', 20, false],
        ['sql_joins_cte', 'Relational SQL Joins, CTEs & Window Functions', 'Kueri Relasional SQL (JOIN, CTE & Window Function)', 30, false],
        ['bi_recon_perf', 'Pivot Sensitivity Modeling, Reconciliation & Indexing', 'Pemodelan Sensitivitas, Rekonsiliasi & Indeks SQL', 25, false],
      ]),
      sourceTitle: 'PostgreSQL ISO/IEC 9075 SQL Standard & Microsoft Excel Documentation',
      sourceUrl: 'https://www.postgresql.org/docs/current/sql.html',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 216,
    trackId: 'PROMPT-AI-WORKPLACE',
    groupCode: 'N',
    groupName: GROUPS.N!,
    nameEn: 'Applied Prompt Engineering & Workplace Copilot Automation',
    nameId: 'Prompt Engineering Terapan & Otomatisasi AI di Tempat Kerja',
    provider: 'NIST AI RMF & OWASP GenAI Security Standards',
    category: 'Professional Certificate Curriculum' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['ai_prompt_design', 'Structured Prompt Architecture, Few-Shot & Schemas', 'Struktur Prompt Terarah, Few-Shot & Keluaran JSON', 30, false],
        ['ai_rag_grounding', 'RAG Context Grounding, Citations & Hallucination Control', 'Landasan RAG, Sitasi Bukti & Pengendalian Halusinasi', 25, false],
        ['ai_no_code_auto', 'Copilot Productivity & Human-in-the-Loop Automation', 'Produktivitas Copilot & Otomatisasi Alur Kerja Manusia', 25, false],
        ['ai_safety_owasp', 'Prompt Injection Defense, PII Redaction & AI Policy', 'Pertahanan Prompt Injection, Privasi PII & Kepatuhan', 20, false],
      ]),
      sourceTitle: 'NIST AI RMF Playbook & OWASP GenAI LLM Top 10 (2026 Release)',
      sourceUrl: 'https://genai.owasp.org/llm-top-10/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 217,
    trackId: 'UIUX-PRODUCT-DESIGN',
    groupCode: 'O',
    groupName: GROUPS.O!,
    nameEn: 'UI/UX Product Design, Figma Design Systems & WCAG 2.2 Accessibility',
    nameId: 'Desain Produk UI/UX, Sistem Desain & Aksesibilitas WCAG 2.2',
    provider: 'W3C WAI WCAG 2.2 & Product Design Standards',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['ux_research_ia', 'User Research, Information Architecture & User Flows', 'Riset Pengguna, Arsitektur Informasi & Alur Tugas', 25, false],
        ['ui_design_sys', 'Design Systems, Tokens, Components & Responsive Grids', 'Sistem Desain, Token, Komponen & Tata Letak Responsif', 25, false],
        ['ux_a11y_wcag', 'WCAG 2.2 AA Contrast, Focus Order & Assistive Semantics', 'Standar Aksesibilitas WCAG 2.2 AA & Navigasi Papan Ketik', 25, false],
        ['ux_validation', 'Usability Testing, Heuristic Evaluation & Handoff QA', 'Uji Kebergunaan, Evaluasi Heuristik & Serah Terima Dev', 25, false],
      ]),
      sourceTitle: 'W3C Web Content Accessibility Guidelines (WCAG) 2.2',
      sourceUrl: 'https://www.w3.org/TR/WCAG22/',
      verificationStatus: 'Officially Verified',
    },
  },
  {
    number: 218,
    trackId: 'DIGITAL-MKT-ANALYTICS',
    groupCode: 'R',
    groupName: GROUPS.R!,
    nameEn: 'Performance Digital Marketing, Technical SEO & Web Analytics (GA4)',
    nameId: 'Pemasaran Digital Berbasis Kinerja, SEO Teknis & Analitik Web',
    provider: 'Google Search Central & Digital Analytics Standards',
    category: 'Independent Professional Assessment' as TrackCategory,
    blueprint: {
      domains: makeDomains([
        ['mkt_tech_seo', 'Technical SEO, Crawling, Structured Data & Core Web Vitals', 'SEO Teknis, Indeks Pencarian, Schema & Core Web Vitals', 30, false],
        ['mkt_funnel_roas', 'Performance Funnels, ROAS, CAC & Paid Attribution', 'Corong Konversi, Perhitungan ROAS/CAC & Atribusi', 30, false],
        ['mkt_cro_ab', 'Landing Page CRO, Experiment Design & Statistical Lift', 'Optimasi Konversi CRO & Uji Eksperimen A/B', 20, false],
        ['mkt_ga4_privacy', 'Event Analytics, Consent Governance & Data Privacy', 'Pelacakan Event Analitik & Tata Kelola Persetujuan Privasi', 20, false],
      ]),
      sourceTitle: 'Google Search Central Documentation & Digital Analytics Metrics',
      sourceUrl: 'https://developers.google.com/search/docs',
      verificationStatus: 'Officially Verified',
    },
  },
];

export const MASTER_CATALOG: CatalogTrack[] = SEEDS.map((seed) => {
  const defaultBlueprint: ExamBlueprint = {
    trackId: seed.trackId,
    blueprintVersion: seed.blueprint?.blueprintVersion ?? 'CD-BP-1.0',
    effectiveDate: seed.blueprint?.effectiveDate ?? '2026-01-01',
    officialQuestionCount: seed.blueprint?.officialQuestionCount ?? 100,
    scoredQuestionCount: seed.blueprint?.scoredQuestionCount ?? 100,
    pretestQuestionCount: seed.blueprint?.pretestQuestionCount ?? 0,
    officialDurationMinutes: seed.blueprint?.officialDurationMinutes ?? 150,
    officialPassNote: seed.blueprint?.officialPassNote ?? {
      en: 'Internal Competency Desk level thresholds apply (L1 70% to L5 90%). Not an official external certification score.',
      id: 'Menggunakan ambang kelulusan internal Competency Desk (L1 70% hingga L5 90%). Bukan skor sertifikasi resmi eksternal.',
    },
    passingRuleType: seed.blueprint?.passingRuleType ?? 'INTERNAL_ASSESSMENT',
    officialPassPct: seed.blueprint?.officialPassPct,
    domains: seed.blueprint?.domains ?? defaultDomainsForGroup(seed.groupCode),
    sourceTitle: seed.blueprint?.sourceTitle ?? `${seed.nameEn} Instructional Blueprint`,
    sourceUrl: seed.blueprint?.sourceUrl,
    verificationStatus: seed.blueprint?.verificationStatus ?? 'Pending Verification',
  };

const PACK_QUESTION_COUNTS: Record<string, number> = {
  PMP: 72,
  'PSM-II': 62,
  CISSP: 50,
  'SENIOR-BA': 50,
  'STRATEGIC-COMM': 50,
};

  const packCount = PACK_QUESTION_COUNTS[seed.trackId] ?? 50;

  return {
    number: seed.number,
    trackId: seed.trackId,
    groupCode: seed.groupCode,
    groupName: seed.groupName,
    name: {
      en: seed.nameEn,
      id: seed.nameId ?? seed.nameEn,
    },
    provider: seed.provider,
    category: seed.category,
    status: seed.status ?? 'AVAILABLE',
    retirementNote: seed.retirementNote,
    isPilot: Boolean(seed.isPilot),
    blueprint: defaultBlueprint,
    questionCountAvailable: packCount,
    questionCountValidated: packCount,
    reviewStatus: 'STRUCTURALLY_VERIFIED',
    empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION',
    packageId: `pkg-${seed.trackId.toLowerCase()}`,
    packageVersion: '1.0.10',
  };
});

export const MASTER_CATALOG_MAP = new Map<string, CatalogTrack>(
  MASTER_CATALOG.map((t) => [t.trackId, t])
);

export function getCatalogTrack(trackId: string): CatalogTrack | undefined {
  return MASTER_CATALOG_MAP.get(trackId);
}
