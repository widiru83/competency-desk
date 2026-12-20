import type { BilingualText } from '../types/domain';

export type DecisionDimension =
  | 'businessValue'
  | 'cost'
  | 'schedule'
  | 'risk'
  | 'quality'
  | 'compliance'
  | 'stakeholderConfidence'
  | 'operationalContinuity'
  | 'security'
  | 'ethics'
  | 'strategicAlignment';

export const DIMENSION_LABELS: Record<DecisionDimension, BilingualText> = {
  businessValue: { en: 'Business Value', id: 'Nilai Bisnis' },
  cost: { en: 'Cost Discipline', id: 'Disiplin Biaya' },
  schedule: { en: 'Schedule Stability', id: 'Stabilitas Jadwal' },
  risk: { en: 'Risk Control', id: 'Pengendalian Risiko' },
  quality: { en: 'Quality Integrity', id: 'Integritas Kualitas' },
  compliance: { en: 'Regulatory Compliance', id: 'Kepatuhan Regulasi' },
  stakeholderConfidence: { en: 'Stakeholder Confidence', id: 'Kepercayaan Stakeholder' },
  operationalContinuity: { en: 'Operational Continuity', id: 'Kontinuitas Operasional' },
  security: { en: 'Security Posture', id: 'Postur Keamanan' },
  ethics: { en: 'Ethical Governance', id: 'Tata Kelola Etis' },
  strategicAlignment: { en: 'Strategic Alignment', id: 'Keselarasan Strategis' },
};

export interface CaseDecisionOption {
  id: string;
  label: BilingualText;
  rationale: BilingualText;
  nextStageId: string | null;
  dimensionImpacts: Partial<Record<DecisionDimension, number>>; // -20 .. +25
  isRecommended?: boolean;
}

export interface CaseStage {
  id: string;
  title: BilingualText;
  briefing: BilingualText;
  dataPoints: BilingualText[];
  options: CaseDecisionOption[];
}

export interface CaseStudyScenario {
  id: string;
  trackTags: string[];
  sector: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  authorityNote: BilingualText;
  financialContext: BilingualText;
  stages: Record<string, CaseStage>;
  initialStageId: string;
}

export const CASE_STUDIES: CaseStudyScenario[] = [
  {
    id: 'case-digital-banking-migration',
    trackTags: ['PMP', 'CISSP', 'SENIOR-BA', 'PSM-II'],
    sector: { en: 'Digital Banking & Financial Regulation', id: 'Perbankan Digital & Regulasi Keuangan' },
    title: {
      en: 'Nusantara Retail Bank: Core Ledger & Real-Time Payments Cutover',
      id: 'Bank Ritel Nusantara: Migrasi Buku Besar Inti & Pembayaran Real-Time',
    },
    summary: {
      en: 'Manage an executive go/no-go weekend cutover after late reconciliation discrepancies and a vendor API latency spike emerge 48 hours before launch.',
      id: 'Kelola keputusan go/no-go akhir pekan setelah selisih rekonsiliasi terlambat ditemukan dan latensi API vendor melonjak 48 jam sebelum peluncuran.',
    },
    authorityNote: {
      en: 'Role: Program Lead (must gain Joint Steering Committee approval for baseline shifts or deferral).',
      id: 'Peran: Pemimpin Program (wajib persetujuan Komite Pengarah untuk perubahan baseline/penundaan).',
    },
    financialContext: {
      en: 'Budget $4.2M · CPI 0.94 · Regulatory reporting mandate active next Monday morning.',
      id: 'Anggaran $4,2 Juta · CPI 0,94 · Kewajiban pelaporan regulator aktif Senin pagi.',
    },
    initialStageId: 'stage-1',
    stages: {
      'stage-1': {
        id: 'stage-1',
        title: { en: 'Stage 1: T-48 Hours Reconciliation Drift', id: 'Tahap 1: Selisih Rekonsiliasi T-48 Jam' },
        briefing: {
          en: 'Dress rehearsal #3 completed with 0.04% unposted micro-settlement drift between old batch ledger and new real-time ledger under 1,200 TPS peak load. Marketing refuses to slip Monday press campaign.',
          id: 'Uji coba ke-3 selesai dengan 0,04% selisih mikro-settlement yang belum terposting antara buku besar lama dan real-time pada beban puncak 1.200 TPS. Pemasaran menolak penundaan kampanye Senin.',
        },
        dataPoints: [
          { en: 'CPI: 0.94 | SPI: 0.98 | Open Defect: 1 Sev-1 Ledger Rounding Drift', id: 'CPI: 0,94 | SPI: 0,98 | Cacat Terbuka: 1 Sev-1 Selisih Pembulatan' },
          { en: 'Penalty for corrupted regulatory balance report: $500k+ & audit directive.', id: 'Denda laporan saldo regulasi cacat: >$500rb & teguran audit.' },
        ],
        options: [
          {
            id: 'opt-1a',
            label: { en: 'Force weekend cutover and patch rounding drift live in Week 1.', id: 'Paksakan cutover akhir pekan dan tambal selisih pembulatan secara live di Minggu 1.' },
            rationale: {
              en: 'Prioritizing publicity timing over ledger accuracy endangers financial integrity, audit compliance, and customer balances.',
              id: 'Mengutamakan jadwal publikasi di atas akurasi buku besar membahayakan integritas finansial dan kepatuhan audit.',
            },
            nextStageId: 'stage-2-crisis',
            dimensionImpacts: { schedule: 10, stakeholderConfidence: -15, quality: -20, compliance: -20, operationalContinuity: -15, risk: -20 },
          },
          {
            id: 'opt-1b',
            label: { en: 'Convene emergency Go/No-Go gate, quantify financial drift impact, and recommend staged canary switch or 1-week deferral.', id: 'Selenggarakan gerbang Go/No-Go darurat, ukur dampak selisih, dan rekomendasikan switch bertahap atau tunda 1 minggu.' },
            rationale: {
              en: 'Upholds governance authority, isolates Sev-1 defect root cause, and protects customer and regulatory trust.',
              id: 'Menegakkan tata kelola, membatasi risiko Sev-1, dan melindungi integritas nasabah serta regulator.',
            },
            nextStageId: 'stage-2-controlled',
            isRecommended: true,
            dimensionImpacts: { compliance: 20, quality: 20, risk: 20, stakeholderConfidence: 15, ethics: 15, businessValue: 10 },
          },
          {
            id: 'opt-1c',
            label: { en: 'Ask developers to work 36 hours straight while hiding the defect from Steering.', id: 'Minta pengembang lembur 36 jam tanpa melaporkan cacat ke Komite Pengarah.' },
            rationale: {
              en: 'Concealing Sev-1 integrity risk breaches governance transparency and causes severe burnout/error amplification.',
              id: 'Menyembunyikan risiko Sev-1 melanggar transparansi tata kelola dan memicu kelelahan ekstrem.',
            },
            nextStageId: 'stage-2-crisis',
            dimensionImpacts: { ethics: -20, risk: -15, quality: -15, stakeholderConfidence: -15 },
          },
        ],
      },
      'stage-2-controlled': {
        id: 'stage-2-controlled',
        title: { en: 'Stage 2: Dual-Run Stabilization & Vendor SLA', id: 'Tahap 2: Stabilisasi Dual-Run & SLA Vendor' },
        briefing: {
          en: 'Steering Committee approved a 7-day canary cutover starting with 5% internal accounts. Meanwhile, your KYC API vendor demands $85,000 extra for throughput tuning despite contracted SLA commitments.',
          id: 'Komite Pengarah menyetujui cutover canary 7 hari mulai 5% akun internal. Sementara vendor API KYC menagih $85.000 tambahan untuk tuning throughput meski sudah ada komitmen SLA kontrak.',
        },
        dataPoints: [
          { en: 'Canary 5% reconciliation delta: 0.00% after Decimal128 precision fix.', id: 'Selisih rekonsiliasi Canary 5%: 0,00% usai perbaikan presisi Decimal128.' },
          { en: 'Contract Section 8.3 guarantees 1,500 TPS at zero extra optimization fee.', id: 'Pasal Kontrak 8.3 menjamin 1.500 TPS tanpa biaya optimasi tambahan.' },
        ],
        options: [
          {
            id: 'opt-2a',
            label: { en: 'Invoke contractual SLA remediation notice with Procurement while executing parallel load validation.', id: 'Aktifkan notis pemulihan SLA kontrak bersama Pengadaan sembari validasi beban paralel.' },
            rationale: {
              en: 'Enforces commercial contract rights, maintains cost discipline, and verifies technical SLA compliance objectively.',
              id: 'Menegakkan hak kontrak komersial, menjaga disiplin biaya, dan memverifikasi pemenuhan SLA secara objektif.',
            },
            nextStageId: null,
            isRecommended: true,
            dimensionImpacts: { cost: 20, compliance: 15, operationalContinuity: 15, strategicAlignment: 15, stakeholderConfidence: 15 },
          },
          {
            id: 'opt-2b',
            label: { en: 'Approve the $85,000 change order unilaterally out of Management Reserve to save time.', id: 'Setujui change order $85.000 sepihak dari Management Reserve demi menghemat waktu.' },
            rationale: {
              en: 'Exceeds PM authority on Management Reserve and forfeits enforceable contractual SLA protections.',
              id: 'Melampaui kewenangan atas Management Reserve dan melepas perlindungan SLA kontrak yang sah.',
            },
            nextStageId: null,
            dimensionImpacts: { cost: -15, compliance: -10, risk: -5 },
          },
        ],
      },
      'stage-2-crisis': {
        id: 'stage-2-crisis',
        title: { en: 'Stage 2: Live Reconciliation Incident Recovery', id: 'Tahap 2: Pemulihan Insiden Rekonsiliasi Live' },
        briefing: {
          en: 'Monday morning traffic triggered 1,420 duplicate settlement entries totaling $640k discrepancy. Regulators demand an incident briefing within 4 hours.',
          id: 'Lalu lintas Senin pagi memicu 1.420 entri settlement ganda senilai selisih $640rb. Regulator meminta laporan insiden dalam 4 jam.',
        },
        dataPoints: [
          { en: 'Automated rollback circuit breaker available; takes 45 min maintenance window.', id: 'Circuit breaker rollback tersedia; butuh jendela pemeliharaan 45 menit.' },
        ],
        options: [
          {
            id: 'opt-2c',
            label: { en: 'Activate deterministic circuit-breaker rollback, freeze settlements briefly, reconcile, and issue factual regulatory disclosure.', id: 'Aktifkan circuit-breaker rollback deterministik, bekukan settlement sejenak, rekonsiliasi, dan lapor faktual ke regulator.' },
            rationale: {
              en: 'Contains ongoing financial distortion immediately and restores regulatory & ethical accountability.',
              id: 'Menghentikan distorsi keuangan segera dan memulihkan akuntabilitas etis serta kepatuhan regulator.',
            },
            nextStageId: null,
            isRecommended: true,
            dimensionImpacts: { operationalContinuity: 15, compliance: 20, ethics: 20, security: 15, stakeholderConfidence: 10 },
          },
          {
            id: 'opt-2d',
            label: { en: 'Keep transactions running while manually editing database rows in production.', id: 'Biarkan transaksi berjalan sembari mengedit baris basis data produksi secara manual.' },
            rationale: {
              en: 'Uncontrolled live production SQL edits violate financial audit controls and compound race conditions.',
              id: 'Pengeditan SQL produksi langsung melanggar kontrol audit keuangan dan memperburuk race condition.',
            },
            nextStageId: null,
            dimensionImpacts: { security: -25, compliance: -25, quality: -20, ethics: -15 },
          },
        ],
      },
    },
  },
  {
    id: 'case-ai-credit-governance',
    trackTags: ['CISSP', 'SENIOR-BA', 'STRATEGIC-COMM', 'PMP'],
    sector: { en: 'AI Governance, Risk & Public Communication', id: 'Tata Kelola AI, Risiko & Komunikasi Publik' },
    title: {
      en: 'FinAssist AI: Algorithmic Underwriting Bias & Crisis Containment',
      id: 'FinAssist AI: Bias Underwriting Algoritmik & Manajemen Krisis',
    },
    summary: {
      en: 'Address internal audit evidence of disparate credit-scoring rejection rates across rural zip codes just as investigative journalists request comment.',
      id: 'Tangani temuan audit internal mengenai disparitas penolakan skor kredit wilayah pedesaan saat jurnalis meminta konfirmasi resmi.',
    },
    authorityNote: {
      en: 'Role: Cross-Functional AI Risk & Transformation Lead partnering with CISO, Chief Compliance Officer, and Corporate Comms.',
      id: 'Peran: Pemimpin Risiko & Transformasi AI lintas fungsi bersama CISO, Kepatuhan, dan Komunikasi Korporat.',
    },
    financialContext: {
      en: 'Portfolio exposure $28M · Model AUC 0.89 · Regulatory AI Audit Review Active.',
      id: 'Eksposur portofolio $28 Juta · Model AUC 0,89 · Tinjauan Audit AI Regulator Aktif.',
    },
    initialStageId: 'ai-stage-1',
    stages: {
      'ai-stage-1': {
        id: 'ai-stage-1',
        title: { en: 'Stage 1: Disparate Impact Evidence & Media Inquiry', id: 'Tahap 1: Bukti Dampak Berbeda & Permintaan Media' },
        briefing: {
          en: 'Pre-deployment drift monitoring shows proxy feature "telecom tower density" creates a 14% approval gap despite equal income/repayment history. Press deadline is in 6 hours.',
          id: 'Pemantauan drift menunjukkan fitur proksi kepadatan menara telekomunikasi menimbulkan selisih persetujuan 14% meski pendapatan dan riwayat bayar setara. Batas waktu pers 6 jam.',
        },
        dataPoints: [
          { en: 'Disparate Impact Ratio: 0.74 (below internal 0.80 fairness policy guardrail).', id: 'Rasio Disparate Impact: 0,74 (di bawah ambang batas keadilan internal 0,80).' },
          { en: 'Human-in-the-loop manual fallback queue capacity: 450 cases/day.', id: 'Kapasitas antrean tinjauan manual human-in-the-loop: 450 kasus/hari.' },
        ],
        options: [
          {
            id: 'ai-1a',
            label: { en: 'Suspend automated rejections on flagged segments, shift to human-in-the-loop review, verify audit root cause, and provide transparent holding response.', id: 'Tangguhkan penolakan otomatis di segmen terkait, alihkan ke tinjauan manusia, verifikasi akar bias, dan beri pernyataan awal transparan.' },
            rationale: {
              en: 'Protects affected applicants immediately, adheres to NIST AI RMF & ISO/IEC 42001 governance, and establishes factual communication.',
              id: 'Melindungi pemohon terdampak segera, mematuhi NIST AI RMF & ISO/IEC 42001, dan menjaga kredibilitas komunikasi.',
            },
            nextStageId: null,
            isRecommended: true,
            dimensionImpacts: { ethics: 25, compliance: 25, stakeholderConfidence: 20, risk: 20, quality: 15, strategicAlignment: 15 },
          },
          {
            id: 'ai-1b',
            label: { en: 'Tell media "our proprietary AI has zero bias because no explicit demographic field was entered" without pausing the model.', id: 'Sampaikan ke media bahwa AI bebas bias karena tidak memakai kolom demografis eksplisit tanpa menghentikan model.' },
            rationale: {
              en: 'Proxy variables still cause discriminatory harm; issuing unverified denials creates severe legal and reputational crisis.',
              id: 'Variabel proksi tetap menghasilkan diskriminasi; bantahan tanpa bukti memicu krisis hukum dan reputasi serius.',
            },
            nextStageId: null,
            dimensionImpacts: { ethics: -25, compliance: -25, stakeholderConfidence: -25, risk: -20 },
          },
        ],
      },
    },
  },
];
