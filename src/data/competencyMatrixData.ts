import type { BilingualText, CompetencyLevel } from '../types/domain';

export interface CompetencyDimensionSpec {
  id: string;
  label: BilingualText;
  linkedTracks: string[];
}

export interface CareerRoleProfile {
  id: string;
  title: BilingualText;
  category: BilingualText;
  summary: BilingualText;
  recommendedTracks: string[];
  requiredProficiency: Record<string, CompetencyLevel>;
}

export const PROFICIENCY_LEVEL_LABELS: Record<number, BilingualText> = {
  0: { en: 'Level 0 — Not Assessed', id: 'Level 0 — Belum Diases' },
  1: { en: 'Level 1 — Awareness / Foundation', id: 'Level 1 — Fondasi / Pemahaman Awal' },
  2: { en: 'Level 2 — Practitioner', id: 'Level 2 — Praktisi' },
  3: { en: 'Level 3 — Advanced', id: 'Level 3 — Lanjut (Advanced)' },
  4: { en: 'Level 4 — Professional', id: 'Level 4 — Profesional' },
  5: { en: 'Level 5 — Mastery', id: 'Level 5 — Penguasaan Strategis' },
};

export const COMPETENCY_DIMENSIONS: CompetencyDimensionSpec[] = [
  { id: 'delivery', label: { en: 'Project & Agile Delivery', id: 'Eksekusi Proyek & Agile' }, linkedTracks: ['PMP', 'PSM-II', 'CAPM', 'PRINCE2-PRAC'] },
  { id: 'product_ba', label: { en: 'Business Analysis & Value', id: 'Analisis Bisnis & Nilai' }, linkedTracks: ['SENIOR-BA', 'IIBA-CBAP', 'PSPO-I'] },
  { id: 'security_risk', label: { en: 'Cybersecurity & Risk', id: 'Keamanan Siber & Risiko' }, linkedTracks: ['CISSP', 'SEC-PLUS', 'ERM'] },
  { id: 'communication', label: { en: 'Strategic Communication', id: 'Komunikasi Strategis' }, linkedTracks: ['STRATEGIC-COMM', 'GCCC-SCMP', 'CORP-COMM-MGR'] },
  { id: 'data_ai', label: { en: 'Data & AI Governance', id: 'Tata Kelola Data & AI' }, linkedTracks: ['AI-GOV', 'DATA-GOV', 'PMI-CPMAI'] },
  { id: 'leadership', label: { en: 'Executive Governance', id: 'Tata Kelola Eksekutif' }, linkedTracks: ['EXEC-LEADERSHIP', 'ENT-ARCH', 'HEAD-PMO'] },
];

export const CAREER_ROLES: CareerRoleProfile[] = [
  {
    id: 'junior-pm',
    title: { en: 'Junior Project Manager', id: 'Manajer Proyek Yunior' },
    category: { en: 'Delivery & PMO', id: 'Eksekusi & PMO' },
    summary: { en: 'Coordinates project schedules, RAID logs, and team ceremonies under guidance.', id: 'Mengelola jadwal, log RAID, dan koordinasi tim dengan pendampingan.' },
    recommendedTracks: ['CAPM', 'PMP', 'PSM-II'],
    requiredProficiency: { delivery: 2, product_ba: 2, security_risk: 1, communication: 2, data_ai: 1, leadership: 1 },
  },
  {
    id: 'project-manager',
    title: { en: 'Project Manager', id: 'Manajer Proyek' },
    category: { en: 'Delivery & PMO', id: 'Eksekusi & PMO' },
    summary: { en: 'Owns end-to-end delivery scope, cost, risk, quality, and stakeholder alignment.', id: 'Bertanggung jawab penuh atas ruang lingkup, biaya, risiko, kualitas, dan stakeholder.' },
    recommendedTracks: ['PMP', 'PSM-II', 'SENIOR-BA'],
    requiredProficiency: { delivery: 4, product_ba: 3, security_risk: 2, communication: 3, data_ai: 2, leadership: 2 },
  },
  {
    id: 'scrum-master',
    title: { en: 'Scrum Master / Agile Coach', id: 'Scrum Master / Agile Coach' },
    category: { en: 'Agile Delivery', id: 'Pengiriman Agile' },
    summary: { en: 'Cultivates empiricism, self-managing teams, and organizational agility barriers removal.', id: 'Menguatkan empirisme, tim swakelola, dan penghapusan hambatan organisasi.' },
    recommendedTracks: ['PSM-II', 'PMP', 'STRATEGIC-COMM'],
    requiredProficiency: { delivery: 4, product_ba: 3, security_risk: 2, communication: 4, data_ai: 2, leadership: 3 },
  },
  {
    id: 'senior-ba',
    title: { en: 'Senior Business Analyst', id: 'Analis Bisnis Senior' },
    category: { en: 'Business & Data', id: 'Bisnis & Data' },
    summary: { en: 'Shapes enterprise strategy, requirements architecture, decision modeling, and value tracking.', id: 'Merumuskan analisis strategi, arsitektur kebutuhan, pemodelan keputusan, dan realisasi nilai.' },
    recommendedTracks: ['SENIOR-BA', 'PMP', 'PSM-II'],
    requiredProficiency: { delivery: 3, product_ba: 5, security_risk: 2, communication: 4, data_ai: 3, leadership: 3 },
  },
  {
    id: 'security-manager',
    title: { en: 'Information Security Manager / CISO Track', id: 'Manajer Keamanan Informasi / Jalur CISO' },
    category: { en: 'Cybersecurity & GRC', id: 'Keamanan Siber & GRC' },
    summary: { en: 'Leads enterprise security architecture, defensive operations, IAM, and cyber risk.', id: 'Memimpin arsitektur keamanan, operasi pertahanan, IAM, dan manajemen risiko siber.' },
    recommendedTracks: ['CISSP', 'STRATEGIC-COMM', 'PMP'],
    requiredProficiency: { delivery: 3, product_ba: 2, security_risk: 5, communication: 4, data_ai: 3, leadership: 4 },
  },
  {
    id: 'comm-manager',
    title: { en: 'Strategic Communication Manager', id: 'Manajer Komunikasi Strategis' },
    category: { en: 'Communication & Reputation', id: 'Komunikasi & Reputasi' },
    summary: { en: 'Designs board-level narratives, AMEC measurement, and crisis communication strategy.', id: 'Merancang narasi strategis dewan, pengukuran AMEC, dan respons komunikasi krisis.' },
    recommendedTracks: ['STRATEGIC-COMM', 'SENIOR-BA', 'CISSP'],
    requiredProficiency: { delivery: 2, product_ba: 3, security_risk: 2, communication: 5, data_ai: 2, leadership: 4 },
  },
  {
    id: 'head-pmo',
    title: { en: 'Head of PMO / Program Director', id: 'Kepala PMO / Direktur Program' },
    category: { en: 'Executive & Governance', id: 'Eksekutif & Tata Kelola' },
    summary: { en: 'Governs enterprise portfolio alignment, investment gates, and organizational delivery maturity.', id: 'Mengelola penyelarasan portofolio, gerbang investasi, dan kematangan organisasi proyek.' },
    recommendedTracks: ['PMP', 'SENIOR-BA', 'STRATEGIC-COMM', 'CISSP'],
    requiredProficiency: { delivery: 5, product_ba: 4, security_risk: 3, communication: 4, data_ai: 3, leadership: 5 },
  },
  {
    id: 'cio-cto',
    title: { en: 'CIO / CTO / Chief Transformation Officer', id: 'CIO / CTO / Direktur Transformasi' },
    category: { en: 'Executive & Cross-Domain', id: 'Eksekutif & Lintas Domain' },
    summary: { en: 'Drives enterprise architecture, secure AI adoption, value realization, and board accountability.', id: 'Mengarahkan arsitektur perusahaan, adopsi AI aman, realisasi nilai, dan akuntabilitas dewan.' },
    recommendedTracks: ['CISSP', 'PMP', 'SENIOR-BA', 'STRATEGIC-COMM'],
    requiredProficiency: { delivery: 4, product_ba: 4, security_risk: 4, communication: 5, data_ai: 5, leadership: 5 },
  },
];
