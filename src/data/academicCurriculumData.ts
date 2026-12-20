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
    code: 'IT-110',
    level: 'Bachelor IT',
    semester: 2,
    name: { en: 'Basic Chip, Semiconductors & Digital Logic Systems', id: 'Dasar Chip, Semikonduktor & Sistem Logika Digital' },
    credits: 3,
    prerequisites: ['IT-101'],
    linkedCatalogTrackIds: ['BIT-CE', 'BIT-CS', 'BIT-IT'],
    moduleTopics: {
      en: 'CMOS transistors, combinational/sequential gates, silicon lithography, CPU pipeline, L1/L2/L3 cache, SoC & TPM.',
      id: 'Transistor CMOS, gerbang logika kombinasional/sekuensial, litografi silikon, pipeline CPU, cache L1-L3, SoC & TPM.',
    },
    references: 'ACM/IEEE CS2023 Architecture Core · KKNI Level 6',
  },
  {
    code: 'IT-204',
    level: 'Bachelor IT',
    semester: 3,
    name: { en: 'Algorithms, Data Structures & Complexity', id: 'Algoritma, Struktur Data & Kompleksitas' },
    credits: 4,
    prerequisites: ['IT-101'],
    linkedCatalogTrackIds: ['BIT-CS', 'BIT-SE', 'BIT-AI'],
    moduleTopics: { en: 'Asymptotic analysis, trees, heaps, dynamic programming, graph algorithms.', id: 'Analisis asimptotik, pohon, heap, pemrograman dinamis, algoritma graf.' },
    references: 'ACM/IEEE CS2023 · Computing Curricula 2020',
  },
  {
    code: 'IT-308',
    level: 'Bachelor IT',
    semester: 5,
    name: { en: 'Cryptography, Crypto-Asset Security & Network Defense', id: 'Kriptografi, Keamanan Aset Kripto & Pertahanan Jaringan' },
    credits: 3,
    prerequisites: ['IT-204'],
    linkedCatalogTrackIds: ['BIT-CYBER', 'CISSP', 'BBM-FIN'],
    moduleTopics: {
      en: 'AES-GCM, SHA-256, ECDSA signatures, PKI certificates, MPC wallet custody, zero-trust & TLS 1.3.',
      id: 'AES-GCM, SHA-256, tanda tangan ECDSA, sertifikat PKI, kustodi kunci MPC kripto, zero-trust & TLS 1.3.',
    },
    references: 'NIST FIPS 197/180-4/186-5 · SP 800-57 · ACM/IEEE CSEC',
  },
  {
    code: 'IT-315',
    level: 'Bachelor IT',
    semester: 6,
    name: { en: 'Antivirus Engines, EDR & Malware Defense', id: 'Mesin Antivirus, EDR & Pertahanan Malware' },
    credits: 3,
    prerequisites: ['IT-308'],
    linkedCatalogTrackIds: ['BIT-CYBER', 'COMPTIA-SEC-PLUS', 'CISSP'],
    moduleTopics: {
      en: 'Signature vs heuristic/behavioral EDR, AMSI script scanning, sandbox analysis, ransomware containment.',
      id: 'Deteksi signature vs perilaku EDR/XDR, inspeksi skrip, analisis sandbox, kontainmen & pemulihan ransomware.',
    },
    references: 'NIST SP 800-83 Rev. 1 · CIS Control 10',
  },
  {
    code: 'IT-415',
    level: 'Master IT',
    semester: 1,
    name: { en: 'Blockchain, Distributed Ledgers & Smart Contract Governance', id: 'Blockchain, Distributed Ledger & Tata Kelola Smart Contract' },
    credits: 3,
    prerequisites: ['IT-308'],
    linkedCatalogTrackIds: ['MIT-CS', 'BIG-DATA', 'BBM-DB', 'MBM-DB'],
    moduleTopics: {
      en: 'Merkle trees, consensus protocols (PoW/PoS/PBFT), permissioned ledgers, oracle & reentrancy defense.',
      id: 'Merkle tree, mekanisme konsensus PoW/PoS/PBFT, ledger permissioned, keamanan oracle & smart contract.',
    },
    references: 'NISTIR 8202 · IEEE/ACM CS2023 Distributed Systems',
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
