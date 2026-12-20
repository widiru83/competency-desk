import type { BilingualText } from '../types/domain';

export interface AcademicSubjectNode {
  code: string;
  level: 'Bachelor IT' | 'Master IT' | 'Doctoral IT' | 'Bachelor Business' | 'Master Business' | 'Doctoral Business' | 'Doctoral Research';
  semester: number;
  name: BilingualText;
  credits: number;
  prerequisites: string[];
  linkedCatalogTrackIds: string[];
  moduleTopics: BilingualText;
  references: string;
}

export const ACADEMIC_CURRICULUM_MATRIX: AcademicSubjectNode[] = [
  {
    code: 'IT-101',
    level: 'Bachelor IT',
    semester: 1,
    name: { en: 'Discrete Mathematics & Formal Logic', id: 'Matematika Diskrit & Logika Formal' },
    credits: 3,
    prerequisites: [],
    linkedCatalogTrackIds: ['BSC-CS', 'BSC-SE'],
    moduleTopics: { en: 'Propositional logic, proofs, sets, relations, graph theory, combinatorics.', id: 'Logika proposisional, pembuktian, himpunan, relasi, teori graf, kombinatorika.' },
    references: 'ACM/IEEE CS2023 · KKNI Level 6',
  },
  {
    code: 'IT-204',
    level: 'Bachelor IT',
    semester: 3,
    name: { en: 'Algorithms, Data Structures & Complexity', id: 'Algoritma, Struktur Data & Kompleksitas' },
    credits: 4,
    prerequisites: ['IT-101'],
    linkedCatalogTrackIds: ['BSC-CS', 'BSC-SE', 'BSC-AI'],
    moduleTopics: { en: 'Asymptotic analysis, trees, heaps, dynamic programming, graph algorithms.', id: 'Analisis asimptotik, pohon, heap, pemrograman dinamis, algoritma graf.' },
    references: 'ACM/IEEE CS2023 · Computing Curricula 2020',
  },
  {
    code: 'IT-308',
    level: 'Bachelor IT',
    semester: 5,
    name: { en: 'Network Defense, Cryptography & IAM', id: 'Pertahanan Jaringan, Kriptografi & IAM' },
    credits: 3,
    prerequisites: ['IT-204'],
    linkedCatalogTrackIds: ['BSC-CYBER', 'CISSP'],
    moduleTopics: { en: 'AES/RSA/ECDSA, PKI, zero-trust segmentation, OAuth 2.0/OIDC, TLS 1.3.', id: 'AES/RSA/ECDSA, PKI, segmentasi zero-trust, OAuth 2.0/OIDC, TLS 1.3.' },
    references: 'ACM/IEEE CSEC · NIST SP 800-53',
  },
  {
    code: 'IT-512',
    level: 'Master IT',
    semester: 2,
    name: { en: 'Distributed Systems & Cloud Security Architecture', id: 'Sistem Terdistribusi & Arsitektur Keamanan Cloud' },
    credits: 3,
    prerequisites: ['IT-308'],
    linkedCatalogTrackIds: ['MSC-CYBER', 'MSC-SE', 'CISSP'],
    moduleTopics: { en: 'Consensus protocols, CAP trade-offs, threat modeling, supply-chain security.', id: 'Protokol konsensus, kompromi CAP, threat modeling, keamanan rantai pasok.' },
    references: 'ABET · ISO/IEC 27001 / 27017 · KKNI Level 8',
  },
  {
    code: 'BIZ-102',
    level: 'Bachelor Business',
    semester: 2,
    name: { en: 'Microeconomics, Macroeconomics & Accounting', id: 'Ekonomi Mikro, Makro & Akuntansi' },
    credits: 3,
    prerequisites: [],
    linkedCatalogTrackIds: ['BBA-ACC', 'BBA-FIN', 'BBA-MGMT'],
    moduleTopics: { en: 'Marginal utility, elasticity, monetary policy, financial statements, GAAP/IFRS.', id: 'Utilitas marjinal, elastisitas, kebijakan moneter, laporan keuangan, PSAK/IFRS.' },
    references: 'AACSB · KKNI Level 6',
  },
  {
    code: 'BIZ-505',
    level: 'Master Business',
    semester: 2,
    name: { en: 'Corporate Finance, Strategy & Enterprise Risk', id: 'Keuangan Korporat, Strategi & Risiko Perusahaan' },
    credits: 3,
    prerequisites: ['BIZ-102'],
    linkedCatalogTrackIds: ['MBA', 'EXEC-MBA', 'MSC-STRAT', 'PMP'],
    moduleTopics: { en: 'WACC, capital budgeting (NPV/IRR), competitive positioning, COSO ERM, ISO 31000.', id: 'WACC, penganggaran modal (NPV/IRR), strategi bersaing, COSO ERM, ISO 31000.' },
    references: 'AACSB · EQUIS · AMBA',
  },
  {
    code: 'RES-701',
    level: 'Doctoral Research',
    semester: 1,
    name: { en: 'Philosophy of Science, Epistemology & Research Design', id: 'Filsafat Ilmu, Epistemologi & Desain Penelitian' },
    credits: 3,
    prerequisites: [],
    linkedCatalogTrackIds: ['PHD-CS', 'DBA', 'PHD-STRAT'],
    moduleTopics: { en: 'Positivism vs. interpretivism vs. pragmatism, ontology, theory building, research gaps.', id: 'Positivisme vs. interpretivisme vs. pragmatisme, ontologi, penyusunan teori.' },
    references: 'KKNI Level 9 · Doctoral Research Standards',
  },
  {
    code: 'RES-704',
    level: 'Doctoral Research',
    semester: 2,
    name: { en: 'Quantitative Causal Inference, SEM & Systematic Review', id: 'Inferensi Kausal Kuantitatif, SEM & Tinjauan Sistematis' },
    credits: 3,
    prerequisites: ['RES-701'],
    linkedCatalogTrackIds: ['DBA', 'PHD-AI-DS', 'PHD-MGMT-SCI'],
    moduleTopics: { en: 'Econometrics, structural equation modeling, meta-analysis, PRISMA protocol, validity.', id: 'Ekonometrika, SEM, meta-analisis, protokol PRISMA, validitas konstruk & reliabilitas.' },
    references: 'AERA/APA/NCME · Doctoral Viva Governance',
  },
];
