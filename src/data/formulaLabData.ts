import type { BilingualText } from '../types/domain';

export type FormulaDomain =
  | 'project_management'
  | 'finance'
  | 'risk'
  | 'operations'
  | 'data_ai'
  | 'communication';

export interface FormulaVariable {
  key: string;
  symbol: string;
  label: BilingualText;
  unit?: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface FormulaItem {
  id: string;
  domain: FormulaDomain;
  name: BilingualText;
  equation: string;
  definition: BilingualText;
  applicability: BilingualText;
  assumptions: BilingualText;
  commonMistakes: BilingualText;
  variables: FormulaVariable[];
  compute: (inputs: Record<string, number>) => {
    value: number;
    formatted: string;
    interpretation: BilingualText;
    steps: BilingualText;
  };
  workedExample: {
    scenario: BilingualText;
    inputs: Record<string, number>;
    expectedOutput: string;
  };
}

export const FORMULA_DOMAIN_LABELS: Record<FormulaDomain, BilingualText> = {
  project_management: { en: 'Project Management', id: 'Manajemen Proyek' },
  finance: { en: 'Finance & Valuation', id: 'Keuangan & Valuasi' },
  risk: { en: 'Risk & Security Economics', id: 'Risiko & Ekonomi Keamanan' },
  operations: { en: 'Operations & Flow', id: 'Operasi & Aliran Kerja' },
  data_ai: { en: 'Data & AI Metrics', id: 'Metrik Data & AI' },
  communication: { en: 'Communication Analytics', id: 'Analitik Komunikasi' },
};

export const FORMULA_LAB_ITEMS: FormulaItem[] = [
  {
    id: 'pm-cpi',
    domain: 'project_management',
    name: { en: 'Cost Performance Index (CPI)', id: 'Cost Performance Index (CPI)' },
    equation: 'CPI = EV / AC',
    definition: {
      en: 'Measures financial value earned per unit of actual cost spent on the project.',
      id: 'Mengukur nilai pekerjaan terselesaikan per satuan biaya aktual yang dikeluarkan proyek.',
    },
    applicability: {
      en: 'Earned Value Management (EVM) cost tracking during project execution.',
      id: 'Pelacakan efisiensi biaya Earned Value Management (EVM) selama eksekusi proyek.',
    },
    assumptions: {
      en: 'Actual Cost (AC) reflects complete accrued invoices/effort and Earned Value (EV) uses verified completion criteria.',
      id: 'Actual Cost (AC) mencatat seluruh biaya aktual termasuk akrual dan EV diukur dari kriteria selesai yang terverifikasi.',
    },
    commonMistakes: {
      en: 'Using Planned Value (PV) instead of Earned Value (EV) in the numerator, or dividing AC / EV.',
      id: 'Keliru memakai Planned Value (PV) sebagai pembilang alih-alih EV, atau membalik menjadi AC / EV.',
    },
    variables: [
      { key: 'ev', symbol: 'EV', label: { en: 'Earned Value ($)', id: 'Earned Value ($)' }, defaultValue: 180000, min: 0, step: 1000 },
      { key: 'ac', symbol: 'AC', label: { en: 'Actual Cost ($)', id: 'Actual Cost ($)' }, defaultValue: 200000, min: 1, step: 1000 },
    ],
    compute: ({ ev = 0, ac = 1 }) => {
      const safeAc = ac === 0 ? 1 : ac;
      const val = ev / safeAc;
      const statusEn = val >= 1 ? 'Under/On budget (favorable cost efficiency)' : 'Over budget (adverse cost variance)';
      const statusId = val >= 1 ? 'Sesuai/hemat anggaran (efisiensi biaya baik)' : 'Melebihi anggaran (varians biaya negatif)';
      return {
        value: val,
        formatted: val.toFixed(3),
        interpretation: { en: `${statusEn}: earning $${val.toFixed(2)} per $1 spent.`, id: `${statusId}: menghasilkan $${val.toFixed(2)} per $1 biaya.` },
        steps: { en: `CPI = ${ev} / ${safeAc} = ${val.toFixed(4)}`, id: `CPI = ${ev} / ${safeAc} = ${val.toFixed(4)}` },
      };
    },
    workedExample: {
      scenario: { en: 'Mid-sprint EVM review reports EV = $180,000 and AC = $200,000.', id: 'Tinjauan EVM mencatat EV = $180.000 dan AC = $200.000.' },
      inputs: { ev: 180000, ac: 200000 },
      expectedOutput: '0.900',
    },
  },
  {
    id: 'pm-spi',
    domain: 'project_management',
    name: { en: 'Schedule Performance Index (SPI)', id: 'Schedule Performance Index (SPI)' },
    equation: 'SPI = EV / PV',
    definition: {
      en: 'Measures schedule progress efficiency by comparing completed work value to baseline planned work value.',
      id: 'Mengukur efisiensi kemajuan jadwal dengan membandingkan EV terhadap nilai rencana baseline (PV).',
    },
    applicability: {
      en: 'Monitoring overall schedule adherence alongside critical-path float analysis.',
      id: 'Memantau kepatuhan jadwal bersama analisis critical path dan float.',
    },
    assumptions: {
      en: 'Note that SPI converges toward 1.00 as a project finishes even if late; pair with Earned Schedule.',
      id: 'Perhatikan bahwa SPI menuju 1,00 saat proyek selesai meski terlambat; padukan dengan Earned Schedule.',
    },
    commonMistakes: {
      en: 'Concluding the critical path is on time solely from SPI > 1.0 when non-critical tasks ran ahead.',
      id: 'Menyimpulkan critical path aman hanya dari SPI > 1,0 padahal aktivitas non-kritis yang maju lebih dulu.',
    },
    variables: [
      { key: 'ev', symbol: 'EV', label: { en: 'Earned Value ($)', id: 'Earned Value ($)' }, defaultValue: 220000, min: 0, step: 1000 },
      { key: 'pv', symbol: 'PV', label: { en: 'Planned Value ($)', id: 'Planned Value ($)' }, defaultValue: 250000, min: 1, step: 1000 },
    ],
    compute: ({ ev = 0, pv = 1 }) => {
      const safePv = pv === 0 ? 1 : pv;
      const val = ev / safePv;
      return {
        value: val,
        formatted: val.toFixed(3),
        interpretation: {
          en: val >= 1 ? 'Ahead of or on schedule.' : 'Behind schedule: check critical path impacts.',
          id: val >= 1 ? 'Sesuai atau lebih cepat dari jadwal.' : 'Terlambat dari jadwal: periksa dampak jalur kritis.',
        },
        steps: { en: `SPI = ${ev} / ${safePv} = ${val.toFixed(4)}`, id: `SPI = ${ev} / ${safePv} = ${val.toFixed(4)}` },
      };
    },
    workedExample: {
      scenario: { en: 'At Month 4, PV = $250,000 while completed EV = $220,000.', id: 'Pada Bulan 4, PV = $250.000 sedangkan EV = $220.000.' },
      inputs: { ev: 220000, pv: 250000 },
      expectedOutput: '0.880',
    },
  },
  {
    id: 'pm-eac-typical',
    domain: 'project_management',
    name: { en: 'Estimate at Completion (EAC — Typical Variance)', id: 'Estimate at Completion (EAC — Varians Berlanjut)' },
    equation: 'EAC = BAC / CPI',
    definition: {
      en: 'Forecasts total final project cost assuming current CPI cost efficiency continues for remaining work.',
      id: 'Memproyeksikan total biaya akhir proyek jika efisiensi biaya (CPI) saat ini berlanjut sampai selesai.',
    },
    applicability: {
      en: 'Cost re-forecasting when cost drivers are systemic rather than one-off anomalies.',
      id: 'Proyeksi ulang anggaran ketika penyimpangan biaya bersifat sistemik.',
    },
    assumptions: {
      en: 'Current cumulative CPI stays stable through completion.',
      id: 'CPI kumulatif saat ini tetap stabil hingga penyelesaian proyek.',
    },
    commonMistakes: {
      en: 'Using EAC = AC + (BAC - EV) when cost overruns are structural rather than one-time.',
      id: 'Memakai rumus one-time EAC = AC + (BAC - EV) saat pembengkakan biaya bersifat struktural.',
    },
    variables: [
      { key: 'bac', symbol: 'BAC', label: { en: 'Budget at Completion ($)', id: 'Budget at Completion ($)' }, defaultValue: 600000, min: 1, step: 5000 },
      { key: 'ev', symbol: 'EV', label: { en: 'Earned Value ($)', id: 'Earned Value ($)' }, defaultValue: 240000, min: 1, step: 5000 },
      { key: 'ac', symbol: 'AC', label: { en: 'Actual Cost ($)', id: 'Actual Cost ($)' }, defaultValue: 300000, min: 1, step: 5000 },
    ],
    compute: ({ bac = 0, ev = 0, ac = 1 }) => {
      const cpi = ev / (ac === 0 ? 1 : ac);
      const eac = bac / (cpi === 0 ? 0.0001 : cpi);
      const vac = bac - eac;
      return {
        value: eac,
        formatted: `$${Math.round(eac).toLocaleString()}`,
        interpretation: {
          en: `Projected final cost $${Math.round(eac).toLocaleString()} (VAC = $${Math.round(vac).toLocaleString()}).`,
          id: `Proyeksi total biaya akhir $${Math.round(eac).toLocaleString()} (VAC = $${Math.round(vac).toLocaleString()}).`,
        },
        steps: {
          en: `CPI = ${ev} / ${ac} = ${cpi.toFixed(4)}; EAC = ${bac} / ${cpi.toFixed(4)} = $${eac.toFixed(2)}`,
          id: `CPI = ${ev} / ${ac} = ${cpi.toFixed(4)}; EAC = ${bac} / ${cpi.toFixed(4)} = $${eac.toFixed(2)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'BAC = $600,000, EV = $240,000, AC = $300,000 (CPI = 0.80).', id: 'BAC = $600.000, EV = $240.000, AC = $300.000 (CPI = 0,80).' },
      inputs: { bac: 600000, ev: 240000, ac: 300000 },
      expectedOutput: '$750,000',
    },
  },
  {
    id: 'pm-tcpi',
    domain: 'project_management',
    name: { en: 'To-Complete Performance Index (TCPI to BAC)', id: 'To-Complete Performance Index (TCPI thd BAC)' },
    equation: 'TCPI = (BAC - EV) / (BAC - AC)',
    definition: {
      en: 'Cost efficiency required on remaining funds to still finish within original BAC.',
      id: 'Efisiensi biaya yang wajib dicapai pada sisa dana agar proyek tetap sesuai BAC awal.',
    },
    applicability: {
      en: 'Evaluating whether recovery to original budget is realistically feasible.',
      id: 'Menilai kelayakan pemulihan agar tetap berada di dalam anggaran BAC semula.',
    },
    assumptions: {
      en: 'AC < BAC; once AC >= BAC, finishing within original BAC is mathematically impossible.',
      id: 'AC < BAC; bila AC >= BAC maka penyelesaian dalam BAC awal tidak mungkin secara matematis.',
    },
    commonMistakes: {
      en: 'Confusing TCPI > 1.0 (harder/tighter required efficiency) with CPI > 1.0 (favorable past performance).',
      id: 'Menyamakan TCPI > 1,0 (target efisiensi lebih berat ke depan) dengan CPI > 1,0 (kinerja hemat masa lalu).',
    },
    variables: [
      { key: 'bac', symbol: 'BAC', label: { en: 'Budget at Completion ($)', id: 'BAC ($)' }, defaultValue: 500000, min: 1, step: 5000 },
      { key: 'ev', symbol: 'EV', label: { en: 'Earned Value ($)', id: 'EV ($)' }, defaultValue: 200000, min: 0, step: 5000 },
      { key: 'ac', symbol: 'AC', label: { en: 'Actual Cost ($)', id: 'AC ($)' }, defaultValue: 250000, min: 0, step: 5000 },
    ],
    compute: ({ bac = 0, ev = 0, ac = 0 }) => {
      const denom = bac - ac;
      if (denom <= 0) {
        return {
          value: Infinity,
          formatted: 'Unachievable (AC >= BAC)',
          interpretation: { en: 'Original BAC already exhausted; switch target to EAC.', id: 'BAC awal sudah habis; gunakan target EAC.' },
          steps: { en: `BAC - AC = ${denom} <= 0`, id: `BAC - AC = ${denom} <= 0` },
        };
      }
      const tcpi = (bac - ev) / denom;
      return {
        value: tcpi,
        formatted: tcpi.toFixed(3),
        interpretation: {
          en: tcpi > 1.1 ? 'High stretch required: re-baseline or evaluate EAC.' : 'Manageable required remaining cost efficiency.',
          id: tcpi > 1.1 ? 'Target efisiensi sisa sangat berat: evaluasi ulang ke EAC.' : 'Target efisiensi sisa masih realistis.',
        },
        steps: {
          en: `TCPI = (${bac} - ${ev}) / (${bac} - ${ac}) = ${bac - ev} / ${denom} = ${tcpi.toFixed(4)}`,
          id: `TCPI = (${bac} - ${ev}) / (${bac} - ${ac}) = ${bac - ev} / ${denom} = ${tcpi.toFixed(4)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'BAC = $500,000, EV = $200,000, AC = $250,000.', id: 'BAC = $500.000, EV = $200.000, AC = $250.000.' },
      inputs: { bac: 500000, ev: 200000, ac: 250000 },
      expectedOutput: '1.200',
    },
  },
  {
    id: 'pm-pert',
    domain: 'project_management',
    name: { en: 'PERT Three-Point Estimate & Standard Deviation', id: 'Estimasi Tiga Titik PERT & Deviasi Standar' },
    equation: 'TE = (O + 4M + P) / 6 ; SD = (P - O) / 6',
    definition: {
      en: 'Beta-weighted expected duration accounting for optimistic, most likely, and pessimistic uncertainty.',
      id: 'Durasi ekspektasi berbobot Beta dengan mempertimbangkan estimasi optimis, paling mungkin, dan pesimis.',
    },
    applicability: {
      en: 'Schedule and cost estimation under high technical uncertainty.',
      id: 'Estimasi durasi atau biaya aktivitas berketidakpastian tinggi.',
    },
    assumptions: {
      en: 'Activity duration approximates a beta probability distribution.',
      id: 'Durasi aktivitas mendekati distribusi probabilitas Beta.',
    },
    commonMistakes: {
      en: 'Using triangular average (O+M+P)/3 instead of Beta PERT (O+4M+P)/6 when asked for PERT.',
      id: 'Menggunakan rata-rata triangular (O+M+P)/3 padahal konteks soal memakai PERT.',
    },
    variables: [
      { key: 'o', symbol: 'O', label: { en: 'Optimistic (days)', id: 'Optimis (hari)' }, defaultValue: 6, min: 0, step: 1 },
      { key: 'm', symbol: 'M', label: { en: 'Most Likely (days)', id: 'Paling Mungkin (hari)' }, defaultValue: 9, min: 0, step: 1 },
      { key: 'p', symbol: 'P', label: { en: 'Pessimistic (days)', id: 'Pesimis (hari)' }, defaultValue: 24, min: 0, step: 1 },
    ],
    compute: ({ o = 0, m = 0, p = 0 }) => {
      const te = (o + 4 * m + p) / 6;
      const sd = (p - o) / 6;
      return {
        value: te,
        formatted: `${te.toFixed(2)} (±${sd.toFixed(2)})`,
        interpretation: {
          en: `Expected duration ${te.toFixed(2)} days; 68% confidence interval ≈ [${(te - sd).toFixed(2)}, ${(te + sd).toFixed(2)}].`,
          id: `Durasi ekspektasi ${te.toFixed(2)} hari; rentang 1-sigma ≈ [${(te - sd).toFixed(2)}, ${(te + sd).toFixed(2)}].`,
        },
        steps: {
          en: `TE = (${o} + 4×${m} + ${p}) / 6 = ${te.toFixed(2)}; SD = (${p} - ${o}) / 6 = ${sd.toFixed(2)}`,
          id: `TE = (${o} + 4×${m} + ${p}) / 6 = ${te.toFixed(2)}; SD = (${p} - ${o}) / 6 = ${sd.toFixed(2)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'O = 6 days, M = 9 days, P = 24 days.', id: 'O = 6 hari, M = 9 hari, P = 24 hari.' },
      inputs: { o: 6, m: 9, p: 24 },
      expectedOutput: '11.00 (±3.00)',
    },
  },
  {
    id: 'pm-comm-channels',
    domain: 'project_management',
    name: { en: 'Communication Channels', id: 'Jalur Komunikasi Tim' },
    equation: 'Channels = N × (N - 1) / 2',
    definition: {
      en: 'Counts total bidirectional pairwise communication paths among N stakeholders.',
      id: 'Menghitung total jalur komunikasi dua arah antar N pemangku kepentingan.',
    },
    applicability: {
      en: 'Assessing coordination complexity overhead when adding team members or stakeholders.',
      id: 'Menilai lonjakan kompleksitas koordinasi saat anggota tim atau pemangku kepentingan bertambah.',
    },
    assumptions: {
      en: 'Includes all active stakeholders interacting directly; remember to include the PM in N if not already counted.',
      id: 'Mencakup seluruh peserta aktif; pastikan manajer proyek sudah masuk dalam total N.',
    },
    commonMistakes: {
      en: 'Forgetting to include the project manager in N or forgetting the delta calculation after growth.',
      id: 'Lupa menghitung manajer proyek ke dalam N atau hanya menghitung total baru bukan selisih tambahan.',
    },
    variables: [{ key: 'n', symbol: 'N', label: { en: 'Total Stakeholders (N)', id: 'Jumlah Stakeholder (N)' }, defaultValue: 10, min: 1, step: 1 }],
    compute: ({ n = 1 }) => {
      const channels = (n * (n - 1)) / 2;
      return {
        value: channels,
        formatted: `${channels} channels`,
        interpretation: { en: `${channels} bidirectional pathways for N = ${n}.`, id: `${channels} jalur komunikasi dua arah untuk N = ${n}.` },
        steps: { en: `${n} × (${n} - 1) / 2 = ${channels}`, id: `${n} × (${n} - 1) / 2 = ${channels}` },
      };
    },
    workedExample: {
      scenario: { en: 'A team of N = 10 total participants.', id: 'Tim berisi total N = 10 peserta.' },
      inputs: { n: 10 },
      expectedOutput: '45 channels',
    },
  },
  {
    id: 'fin-roi',
    domain: 'finance',
    name: { en: 'Return on Investment (ROI)', id: 'Return on Investment (ROI)' },
    equation: 'ROI = ((Net Benefit) / Investment Cost) × 100%',
    definition: {
      en: 'Measures percentage financial return generated relative to total investment outlay.',
      id: 'Mengukur persentase imbal hasil finansial bersih relatif terhadap biaya investasi.',
    },
    applicability: {
      en: 'Comparing business case returns for short-to-medium horizon investments.',
      id: 'Membandingkan kelayakan bisnis jangka pendek hingga menengah.',
    },
    assumptions: {
      en: 'Simple ROI does not discount multi-year cash flows; use NPV/IRR for multi-year capital budgeting.',
      id: 'ROI sederhana tidak mendiskontokan arus kas multi-tahun; gunakan NPV/IRR untuk investasi jangka panjang.',
    },
    commonMistakes: {
      en: 'Dividing gross benefit instead of net benefit (Gain - Cost) by Cost.',
      id: 'Membagi manfaat kotor alih-alih manfaat bersih (Gain - Biaya) dengan total biaya.',
    },
    variables: [
      { key: 'gain', symbol: 'Gain', label: { en: 'Total Gross Return ($)', id: 'Total Pendapatan Kotor ($)' }, defaultValue: 325000, min: 0, step: 5000 },
      { key: 'cost', symbol: 'Cost', label: { en: 'Total Investment ($)', id: 'Total Biaya Investasi ($)' }, defaultValue: 250000, min: 1, step: 5000 },
    ],
    compute: ({ gain = 0, cost = 1 }) => {
      const safeCost = cost === 0 ? 1 : cost;
      const net = gain - safeCost;
      const roi = (net / safeCost) * 100;
      return {
        value: roi,
        formatted: `${roi.toFixed(1)}%`,
        interpretation: { en: `Net gain $${net.toLocaleString()} represents a ${roi.toFixed(1)}% ROI.`, id: `Keuntungan bersih $${net.toLocaleString()} setara ROI ${roi.toFixed(1)}%.` },
        steps: { en: `((${gain} - ${safeCost}) / ${safeCost}) × 100 = ${roi.toFixed(2)}%`, id: `((${gain} - ${safeCost}) / ${safeCost}) × 100 = ${roi.toFixed(2)}%` },
      };
    },
    workedExample: {
      scenario: { en: 'Investment = $250,000 yields $325,000 cumulative gross benefit.', id: 'Investasi $250.000 menghasilkan manfaat kotor $325.000.' },
      inputs: { gain: 325000, cost: 250000 },
      expectedOutput: '30.0%',
    },
  },
  {
    id: 'fin-npv-3yr',
    domain: 'finance',
    name: { en: 'Net Present Value (3-Period NPV)', id: 'Net Present Value (NPV 3 Periode)' },
    equation: 'NPV = -C0 + Σ CF_t / (1 + r)^t',
    definition: {
      en: 'Sum of discounted future net cash inflows minus initial investment outlay.',
      id: 'Jumlah nilai kini arus kas bersih masa depan dikurangi investasi awal.',
    },
    applicability: {
      en: 'Mutually exclusive capital project selection and corporate valuation.',
      id: 'Pemilihan proyek investasi modal dan analisis nilai tambah bersih.',
    },
    assumptions: {
      en: 'Discount rate r reflects opportunity cost/WACC and cash flows occur at period ends.',
      id: 'Tingkat diskonto r mencerminkan biaya modal/WACC dan arus kas masuk di akhir periode.',
    },
    commonMistakes: {
      en: 'Summing undiscounted cash flows or selecting higher IRR with much lower total NPV.',
      id: 'Menjumlahkan arus kas tanpa diskonto atau memilih IRR tertinggi yang bernilai NPV lebih kecil.',
    },
    variables: [
      { key: 'c0', symbol: 'C0', label: { en: 'Initial Cost ($)', id: 'Investasi Awal ($)' }, defaultValue: 100000, min: 0, step: 1000 },
      { key: 'cf1', symbol: 'CF1', label: { en: 'Year 1 Cash Flow ($)', id: 'Arus Kas Tahun 1 ($)' }, defaultValue: 45000, step: 1000 },
      { key: 'cf2', symbol: 'CF2', label: { en: 'Year 2 Cash Flow ($)', id: 'Arus Kas Tahun 2 ($)' }, defaultValue: 50000, step: 1000 },
      { key: 'cf3', symbol: 'CF3', label: { en: 'Year 3 Cash Flow ($)', id: 'Arus Kas Tahun 3 ($)' }, defaultValue: 55000, step: 1000 },
      { key: 'r', symbol: 'r (%)', label: { en: 'Discount Rate (%)', id: 'Tingkat Diskonto (%)' }, defaultValue: 10, min: 0, max: 100, step: 0.5 },
    ],
    compute: ({ c0 = 0, cf1 = 0, cf2 = 0, cf3 = 0, r = 10 }) => {
      const rate = r / 100;
      const pv1 = cf1 / Math.pow(1 + rate, 1);
      const pv2 = cf2 / Math.pow(1 + rate, 2);
      const pv3 = cf3 / Math.pow(1 + rate, 3);
      const npv = -c0 + pv1 + pv2 + pv3;
      return {
        value: npv,
        formatted: `$${Math.round(npv).toLocaleString()}`,
        interpretation: {
          en: npv > 0 ? 'Positive NPV: creates economic value above the hurdle rate.' : 'Non-positive NPV: fails to meet hurdle rate.',
          id: npv > 0 ? 'NPV positif: menciptakan nilai tambah di atas tingkat diskonto.' : 'NPV negatif/nol: belum memenuhi hurdle rate.',
        },
        steps: {
          en: `-${c0} + ${pv1.toFixed(0)} + ${pv2.toFixed(0)} + ${pv3.toFixed(0)} = $${npv.toFixed(2)}`,
          id: `-${c0} + ${pv1.toFixed(0)} + ${pv2.toFixed(0)} + ${pv3.toFixed(0)} = $${npv.toFixed(2)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Cost $100,000; Year 1-3 cash flows $45k, $50k, $55k at r = 10%.', id: 'Biaya $100.000; arus kas Tahun 1-3 $45rb, $50rb, $55rb pada r = 10%.' },
      inputs: { c0: 100000, cf1: 45000, cf2: 50000, cf3: 55000, r: 10 },
      expectedOutput: '$23,554',
    },
  },
  {
    id: 'fin-bcr',
    domain: 'finance',
    name: { en: 'Benefit-Cost Ratio (BCR)', id: 'Benefit-Cost Ratio (BCR)' },
    equation: 'BCR = Present Value of Benefits / Present Value of Costs',
    definition: {
      en: 'Ratio comparing discounted total project benefits to discounted total project costs.',
      id: 'Rasio yang membandingkan nilai kini total manfaat terhadap nilai kini total biaya.',
    },
    applicability: {
      en: 'Public-sector, compliance, and business case screening.',
      id: 'Evaluasi proyek sektor publik dan analisis kelayakan investasi.',
    },
    assumptions: {
      en: 'Benefits and costs are discounted at the same cost-of-capital rate.',
      id: 'Manfaat dan biaya didiskontokan menggunakan tingkat diskonto yang konsisten.',
    },
    commonMistakes: {
      en: 'Treating BCR < 1.0 as financially positive or comparing BCR to ROI % directly.',
      id: 'Menganggap BCR < 1,0 layak secara finansial atau menyamakan angka BCR langsung dengan persentase ROI.',
    },
    variables: [
      { key: 'benefits', symbol: 'PV(B)', label: { en: 'PV of Benefits ($)', id: 'Nilai Kini Manfaat ($)' }, defaultValue: 420000, min: 0, step: 5000 },
      { key: 'costs', symbol: 'PV(C)', label: { en: 'PV of Costs ($)', id: 'Nilai Kini Biaya ($)' }, defaultValue: 300000, min: 1, step: 5000 },
    ],
    compute: ({ benefits = 0, costs = 1 }) => {
      const safeCosts = costs === 0 ? 1 : costs;
      const bcr = benefits / safeCosts;
      return {
        value: bcr,
        formatted: `${bcr.toFixed(2)} : 1`,
        interpretation: {
          en: bcr > 1 ? `Favorable: generates $${bcr.toFixed(2)} in benefits per $1 cost.` : 'Unfavorable: benefits do not recover costs.',
          id: bcr > 1 ? `Layak: menghasilkan manfaat $${bcr.toFixed(2)} per $1 biaya.` : 'Kurang layak: manfaat belum menutup biaya.',
        },
        steps: { en: `BCR = ${benefits} / ${safeCosts} = ${bcr.toFixed(3)}`, id: `BCR = ${benefits} / ${safeCosts} = ${bcr.toFixed(3)}` },
      };
    },
    workedExample: {
      scenario: { en: 'Discounted benefits $420,000 against discounted costs $300,000.', id: 'Nilai kini manfaat $420.000 dibanding biaya $300.000.' },
      inputs: { benefits: 420000, costs: 300000 },
      expectedOutput: '1.40 : 1',
    },
  },
  {
    id: 'fin-wacc',
    domain: 'finance',
    name: { en: 'Weighted Average Cost of Capital (WACC)', id: 'Weighted Average Cost of Capital (WACC)' },
    equation: 'WACC = (E/V × Re) + (D/V × Rd × (1 - Tc))',
    definition: {
      en: 'Blended after-tax cost of equity and debt financing used as the corporate hurdle discount rate.',
      id: 'Rata-rata tertimbang biaya ekuitas dan utang setelah pajak sebagai tingkat diskonto perusahaan.',
    },
    applicability: {
      en: 'Capital budgeting discount rates and enterprise valuation.',
      id: 'Menentukan tingkat diskonto kelayakan investasi dan valuasi bisnis.',
    },
    assumptions: {
      en: 'Uses market-value weights of equity (E) and debt (D) plus corporate marginal tax rate Tc.',
      id: 'Menggunakan bobot nilai pasar ekuitas (E) dan utang (D) serta tarif pajak marjinal Tc.',
    },
    commonMistakes: {
      en: 'Omitting the (1 - Tax Rate) interest tax shield on debt cost.',
      id: 'Lupa mengalikan biaya utang dengan penghematan pajak (1 - Tc).',
    },
    variables: [
      { key: 'e', symbol: 'E', label: { en: 'Market Equity ($)', id: 'Nilai Ekuitas ($)' }, defaultValue: 600000, min: 0, step: 10000 },
      { key: 'd', symbol: 'D', label: { en: 'Market Debt ($)', id: 'Nilai Utang ($)' }, defaultValue: 400000, min: 0, step: 10000 },
      { key: 're', symbol: 'Re (%)', label: { en: 'Cost of Equity (%)', id: 'Biaya Ekuitas (%)' }, defaultValue: 12, min: 0, step: 0.5 },
      { key: 'rd', symbol: 'Rd (%)', label: { en: 'Pre-Tax Cost of Debt (%)', id: 'Biaya Utang Pra-Pajak (%)' }, defaultValue: 6, min: 0, step: 0.5 },
      { key: 'tc', symbol: 'Tc (%)', label: { en: 'Corporate Tax Rate (%)', id: 'Tarif Pajak Badan (%)' }, defaultValue: 22, min: 0, max: 99, step: 1 },
    ],
    compute: ({ e = 0, d = 0, re = 0, rd = 0, tc = 0 }) => {
      const v = e + d === 0 ? 1 : e + d;
      const wacc = (e / v) * re + (d / v) * rd * (1 - tc / 100);
      return {
        value: wacc,
        formatted: `${wacc.toFixed(2)}%`,
        interpretation: { en: `Projects must exceed ${wacc.toFixed(2)}% return at matching risk to add firm value.`, id: `Proyek perlu imbal hasil > ${wacc.toFixed(2)}% pada risiko setara untuk menambah nilai.` },
        steps: {
          en: `WACC = (${(e / v).toFixed(2)} × ${re}%) + (${(d / v).toFixed(2)} × ${rd}% × ${(1 - tc / 100).toFixed(2)}) = ${wacc.toFixed(2)}%`,
          id: `WACC = (${(e / v).toFixed(2)} × ${re}%) + (${(d / v).toFixed(2)} × ${rd}% × ${(1 - tc / 100).toFixed(2)}) = ${wacc.toFixed(2)}%`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Equity $600k (Re=12%), Debt $400k (Rd=6%), Tax 22%.', id: 'Ekuitas $600rb (Re=12%), Utang $400rb (Rd=6%), Pajak 22%.' },
      inputs: { e: 600000, d: 400000, re: 12, rd: 6, tc: 22 },
      expectedOutput: '9.07%',
    },
  },
  {
    id: 'risk-ale',
    domain: 'risk',
    name: { en: 'Annualized Loss Expectancy (ALE = SLE × ARO)', id: 'Annualized Loss Expectancy (ALE = SLE × ARO)' },
    equation: 'SLE = AV × EF ; ALE = SLE × ARO',
    definition: {
      en: 'Expected annual monetary loss from a threat acting upon an asset, used to justify security controls.',
      id: 'Ekspektasi kerugian tahunan akibat suatu ancaman terhadap aset, digunakan untuk menjustifikasi kontrol keamanan.',
    },
    applicability: {
      en: 'CISSP/CRISC quantitative risk analysis and safeguard cost-benefit justification.',
      id: 'Analisis risiko kuantitatif CISSP/CRISC dan justifikasi investasi kontrol keamanan.',
    },
    assumptions: {
      en: 'Asset Value (AV), Exposure Factor (EF in 0-100%), and Annualized Rate of Occurrence (ARO) are empirically calibrated.',
      id: 'Nilai Aset (AV), Exposure Factor (EF 0-100%), dan frekuensi tahunan (ARO) dikalibrasi secara realistis.',
    },
    commonMistakes: {
      en: 'Forgetting to multiply AV by EF to obtain SLE before multiplying by ARO.',
      id: 'Lupa mengalikan Nilai Aset dengan Exposure Factor untuk memperoleh SLE sebelum dikalikan ARO.',
    },
    variables: [
      { key: 'av', symbol: 'AV', label: { en: 'Asset Value ($)', id: 'Nilai Aset ($)' }, defaultValue: 500000, min: 0, step: 5000 },
      { key: 'ef', symbol: 'EF (%)', label: { en: 'Exposure Factor (%)', id: 'Exposure Factor (%)' }, defaultValue: 40, min: 0, max: 100, step: 1 },
      { key: 'aro', symbol: 'ARO', label: { en: 'Annualized Rate of Occurrence', id: 'Frekuensi Kejadian / Tahun (ARO)' }, defaultValue: 0.25, min: 0, step: 0.05 },
    ],
    compute: ({ av = 0, ef = 0, aro = 0 }) => {
      const sle = av * (ef / 100);
      const ale = sle * aro;
      return {
        value: ale,
        formatted: `$${Math.round(ale).toLocaleString()} / yr`,
        interpretation: {
          en: `Single Loss Expectancy = $${Math.round(sle).toLocaleString()}; Annualized Loss Expectancy = $${Math.round(ale).toLocaleString()}.`,
          id: `SLE = $${Math.round(sle).toLocaleString()}; ALE tahunan = $${Math.round(ale).toLocaleString()}.`,
        },
        steps: {
          en: `SLE = ${av} × ${ef / 100} = $${sle.toFixed(0)}; ALE = $${sle.toFixed(0)} × ${aro} = $${ale.toFixed(2)}`,
          id: `SLE = ${av} × ${ef / 100} = $${sle.toFixed(0)}; ALE = $${sle.toFixed(0)} × ${aro} = $${ale.toFixed(2)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'AV = $500,000, EF = 40%, ARO = 0.25 (once every 4 years).', id: 'AV = $500.000, EF = 40%, ARO = 0,25 (sekali per 4 tahun).' },
      inputs: { av: 500000, ef: 40, aro: 0.25 },
      expectedOutput: '$50,000 / yr',
    },
  },
  {
    id: 'ops-littles-law',
    domain: 'operations',
    name: { en: "Little's Law & Flow Efficiency", id: "Hukum Little & Efisiensi Aliran" },
    equation: 'Avg Cycle Time = WIP / Throughput ; Flow Eff = Active Work / Cycle Time',
    definition: {
      en: 'Relates Work in Progress (WIP), delivery throughput rate, and average item cycle time in stable queues.',
      id: 'Menghubungkan Work in Progress (WIP), laju throughput, dan waktu siklus rata-rata pada antrean stabil.',
    },
    applicability: {
      en: 'Kanban flow engineering, service operations, and queue latency reduction.',
      id: 'Rekayasa aliran Kanban, manajemen operasi layanan, dan penurunan waktu tunggu.',
    },
    assumptions: {
      en: 'Average arrival rate equals average departure rate over the observation window (stationary flow).',
      id: 'Laju masuk dan laju keluar rata-rata stabil selama periode pengukuran.',
    },
    commonMistakes: {
      en: 'Adding staff when WIP limits are missing — increasing WIP inflates cycle time without faster delivery.',
      id: 'Menambah beban kerja tanpa batas WIP sehingga memperpanjang waktu siklus.',
    },
    variables: [
      { key: 'wip', symbol: 'WIP', label: { en: 'Average WIP (items)', id: 'Rata-rata WIP (item)' }, defaultValue: 18, min: 0, step: 1 },
      { key: 'throughput', symbol: 'TH', label: { en: 'Throughput (items / day)', id: 'Throughput (item / hari)' }, defaultValue: 3, min: 0.1, step: 0.5 },
      { key: 'touchDays', symbol: 'Touch', label: { en: 'Active Touch Time (days)', id: 'Waktu Kerja Aktif (hari)' }, defaultValue: 1.5, min: 0, step: 0.25 },
    ],
    compute: ({ wip = 0, throughput = 1, touchDays = 0 }) => {
      const safeTh = throughput <= 0 ? 0.1 : throughput;
      const cycleTime = wip / safeTh;
      const flowEff = cycleTime > 0 ? Math.min(100, (touchDays / cycleTime) * 100) : 0;
      return {
        value: cycleTime,
        formatted: `${cycleTime.toFixed(1)} d (${flowEff.toFixed(1)}% flow eff.)`,
        interpretation: {
          en: `Average cycle time is ${cycleTime.toFixed(1)} days; flow efficiency = ${flowEff.toFixed(1)}%.`,
          id: `Rata-rata cycle time ${cycleTime.toFixed(1)} hari; efisiensi aliran = ${flowEff.toFixed(1)}%.`,
        },
        steps: {
          en: `Cycle Time = ${wip} / ${safeTh} = ${cycleTime.toFixed(2)} d; Flow Eff = (${touchDays} / ${cycleTime.toFixed(2)}) × 100 = ${flowEff.toFixed(1)}%`,
          id: `Cycle Time = ${wip} / ${safeTh} = ${cycleTime.toFixed(2)} hari; Flow Eff = (${touchDays} / ${cycleTime.toFixed(2)}) × 100 = ${flowEff.toFixed(1)}%`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'WIP = 18 items, Throughput = 3 items/day, Active Touch Time = 1.5 days.', id: 'WIP = 18 item, Throughput = 3 item/hari, Waktu Aktif = 1,5 hari.' },
      inputs: { wip: 18, throughput: 3, touchDays: 1.5 },
      expectedOutput: '6.0 d (25.0% flow eff.)',
    },
  },
  {
    id: 'data-f1',
    domain: 'data_ai',
    name: { en: 'Classification Precision, Recall & F1 Score', id: 'Precision, Recall & Skor F1 Klasifikasi' },
    equation: 'P = TP/(TP+FP) ; R = TP/(TP+FN) ; F1 = 2PR / (P + R)',
    definition: {
      en: 'Harmonic mean of precision and recall for evaluating imbalanced binary classifiers.',
      id: 'Rata-rata harmonis precision dan recall untuk mengevaluasi model klasifikasi pada data tidak seimbang.',
    },
    applicability: {
      en: 'AI fraud detection, security anomaly detection, and medical/defect classification.',
      id: 'Deteksi penipuan berbasis AI, anomali keamanan, dan klasifikasi medis/cacat produk.',
    },
    assumptions: {
      en: 'Confusion matrix counts (TP, FP, FN) measured on an unseen holdout test set.',
      id: 'Angka confusion matrix (TP, FP, FN) berasal dari himpunan uji independen (holdout).',
    },
    commonMistakes: {
      en: 'Relying on raw Accuracy when the positive class represents <5% of samples.',
      id: 'Mengandalkan Accuracy mentah pada dataset dengan kelas positif langka (<5%).',
    },
    variables: [
      { key: 'tp', symbol: 'TP', label: { en: 'True Positives', id: 'True Positives' }, defaultValue: 80, min: 0, step: 1 },
      { key: 'fp', symbol: 'FP', label: { en: 'False Positives', id: 'False Positives' }, defaultValue: 20, min: 0, step: 1 },
      { key: 'fn', symbol: 'FN', label: { en: 'False Negatives', id: 'False Negatives' }, defaultValue: 10, min: 0, step: 1 },
    ],
    compute: ({ tp = 0, fp = 0, fn = 0 }) => {
      const p = tp + fp > 0 ? tp / (tp + fp) : 0;
      const r = tp + fn > 0 ? tp / (tp + fn) : 0;
      const f1 = p + r > 0 ? (2 * p * r) / (p + r) : 0;
      return {
        value: f1,
        formatted: `F1 ${(f1 * 100).toFixed(1)}% (P ${(p * 100).toFixed(1)}%, R ${(r * 100).toFixed(1)}%)`,
        interpretation: { en: `Precision ${(p * 100).toFixed(1)}% and Recall ${(r * 100).toFixed(1)}% yield F1 = ${f1.toFixed(3)}.`, id: `Precision ${(p * 100).toFixed(1)}% dan Recall ${(r * 100).toFixed(1)}% menghasilkan F1 = ${f1.toFixed(3)}.` },
        steps: {
          en: `P = ${tp}/(${tp}+${fp}) = ${p.toFixed(4)}; R = ${tp}/(${tp}+${fn}) = ${r.toFixed(4)}; F1 = 2×P×R/(P+R) = ${f1.toFixed(4)}`,
          id: `P = ${tp}/(${tp}+${fp}) = ${p.toFixed(4)}; R = ${tp}/(${tp}+${fn}) = ${r.toFixed(4)}; F1 = 2×P×R/(P+R) = ${f1.toFixed(4)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'TP = 80, FP = 20, FN = 10.', id: 'TP = 80, FP = 20, FN = 10.' },
      inputs: { tp: 80, fp: 20, fn: 10 },
      expectedOutput: 'F1 84.2% (P 80.0%, R 88.9%)',
    },
  },
  {
    id: 'comm-engagement',
    domain: 'communication',
    name: { en: 'Engagement Rate & Share of Voice (AMEC)', id: 'Engagement Rate & Share of Voice (AMEC)' },
    equation: 'ER = (Interactions / Reach) × 100% ; SoV = (Brand Mentions / Category Mentions) × 100%',
    definition: {
      en: 'Measures active stakeholder resonance per reached audience member alongside earned market visibility.',
      id: 'Mengukur keterlibatan aktif audiens per jangkauan sekaligus porsi percakapan dibanding kompetitor.',
    },
    applicability: {
      en: 'Barcelona Principles & AMEC Integrated Evaluation Framework outtake reporting.',
      id: 'Pelaporan outtake komunikasi sesuai Barcelona Principles dan kerangka AMEC.',
    },
    assumptions: {
      en: 'Pair outtake engagement metrics with downstream behavior/reputation outcome KPIs rather than vanity impressions alone.',
      id: 'Padukan metrik outtake dengan outcome reputasi/perilaku, bukan sekadar impresi.',
    },
    commonMistakes: {
      en: 'Conflating raw media reach or AVEs (Advertising Value Equivalency) with communication outcomes.',
      id: 'Menyamakan jangkauan mentah atau AVE (Advertising Value Equivalency) sebagai hasil komunikasi strategis.',
    },
    variables: [
      { key: 'interactions', symbol: 'Int', label: { en: 'Meaningful Interactions', id: 'Interaksi Bermakna' }, defaultValue: 4500, min: 0, step: 100 },
      { key: 'reach', symbol: 'Reach', label: { en: 'Unique Audience Reached', id: 'Jangkauan Unik' }, defaultValue: 90000, min: 1, step: 1000 },
      { key: 'brandMentions', symbol: 'BM', label: { en: 'Brand Earned Mentions', id: 'Sebutan Merek Earned' }, defaultValue: 640, min: 0, step: 10 },
      { key: 'totalMentions', symbol: 'TM', label: { en: 'Total Category Mentions', id: 'Total Sebutan Kategori' }, defaultValue: 2000, min: 1, step: 50 },
    ],
    compute: ({ interactions = 0, reach = 1, brandMentions = 0, totalMentions = 1 }) => {
      const er = (interactions / (reach || 1)) * 100;
      const sov = (brandMentions / (totalMentions || 1)) * 100;
      return {
        value: er,
        formatted: `ER ${er.toFixed(2)}% | SoV ${sov.toFixed(1)}%`,
        interpretation: { en: `Engagement Rate = ${er.toFixed(2)}% across reach; Share of Voice = ${sov.toFixed(1)}%.`, id: `Engagement Rate = ${er.toFixed(2)}%; Share of Voice = ${sov.toFixed(1)}%.` },
        steps: {
          en: `ER = (${interactions}/${reach})×100 = ${er.toFixed(2)}%; SoV = (${brandMentions}/${totalMentions})×100 = ${sov.toFixed(2)}%`,
          id: `ER = (${interactions}/${reach})×100 = ${er.toFixed(2)}%; SoV = (${brandMentions}/${totalMentions})×100 = ${sov.toFixed(2)}%`,
        },
      };
    },
    workedExample: {
      scenario: { en: '4,500 meaningful interactions over 90,000 reach; 640 of 2,000 mentions.', id: '4.500 interaksi bermakna dari 90.000 jangkauan; 640 dari 2.000 sebutan.' },
      inputs: { interactions: 4500, reach: 90000, brandMentions: 640, totalMentions: 2000 },
      expectedOutput: 'ER 5.00% | SoV 32.0%',
    },
  },
  {
    id: 'pbj-lkpp-bond-fine',
    domain: 'operations',
    name: { en: 'PBJ LKPP Performance Bond (5%) & Delay Fine (1‰/day)', id: 'Jaminan Pelaksanaan (5%) & Denda Keterlambatan PBJ (1‰/hari)' },
    equation: 'Jaminan = 5% × Nilai Dasar ; Denda = 1‰ × Nilai Kontrak/Bagian × Hari Keterlambatan',
    definition: {
      en: 'Computes mandatory Indonesian government procurement performance guarantee (5%) and daily delay penalty (1‰/day) under Perpres 16/2018 jo. Perpres 12/2021 & Perpres 46/2025.',
      id: 'Menghitung Jaminan Pelaksanaan 5% dan denda keterlambatan harian 1 permil sesuai Perpres 16/2018 jo. Perpres 12/2021 & Perpres No. 46 Tahun 2025 (LKPP).',
    },
    applicability: {
      en: 'PPK contract administration, bid-below-80% HPS verification, and delay settlement (note: whether 1‰ applies to delayed part or total contract value follows specific contract clauses / SSKK).',
      id: 'Pengendalian kontrak oleh PPK (catatan: bila penawaran < 80% HPS jaminan = 5% total HPS; pengenaan dasar denda 1‰ atas bagian terlambat vs total nilai kontrak wajib mengacu pada klausul kontrak / SSKK).',
    },
    assumptions: {
      en: 'Uses base value >= 80% HPS for 5% bond, and assumes the specific contract clauses (SSKK) stipulate total contract value as the 1‰ delay base in this example.',
      id: 'Mengasumsikan penawaran >= 80% HPS untuk dasar jaminan, serta mengasumsikan klausul SSKK pada kontrak ini menetapkan total kontrak sebagai dasar denda 1‰.',
    },
    commonMistakes: {
      en: 'Applying 1% (0.01) per day instead of 1 per-mille (0.001 = 1/1000) per day, or forgetting 5% of HPS when bid < 80% HPS.',
      id: 'Salah menghitung 1% (0,01) per hari padahal aturan resmi adalah 1 permil (1/1000 = 0,001) per hari.',
    },
    variables: [
      { key: 'contractValue', symbol: 'Nilai', label: { en: 'Contract Value (Rp Millions)', id: 'Nilai Kontrak (Rp Juta)' }, defaultValue: 1000, min: 1, step: 50 },
      { key: 'lateDays', symbol: 'Hari', label: { en: 'Late Delivery Days', id: 'Hari Keterlambatan' }, defaultValue: 10, min: 0, step: 1 },
    ],
    compute: ({ contractValue = 0, lateDays = 0 }) => {
      const bond = contractValue * 0.05;
      const fine = contractValue * 0.001 * lateDays;
      return {
        value: fine,
        formatted: `Bond Rp ${bond.toFixed(1)}M | Fine Rp ${fine.toFixed(1)}M`,
        interpretation: {
          en: `5% performance bond = Rp ${bond.toFixed(1)}M; ${lateDays}-day delay at 1‰/day = Rp ${fine.toFixed(1)}M penalty.`,
          id: `Jaminan 5% = Rp ${bond.toFixed(1)} Juta; denda ${lateDays} hari (1‰/hari) = Rp ${fine.toFixed(1)} Juta.`,
        },
        steps: {
          en: `Bond = 0.05 × ${contractValue} = ${bond.toFixed(2)}M; Fine = 0.001 × ${contractValue} × ${lateDays} = ${fine.toFixed(2)}M`,
          id: `Jaminan = 5% × ${contractValue} = ${bond.toFixed(2)} Juta; Denda = 0,001 × ${contractValue} × ${lateDays} = ${fine.toFixed(2)} Juta`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Contract Rp 1,000M delayed by 10 calendar days.', id: 'Kontrak Rp 1.000 Juta terlambat 10 hari kalender.' },
      inputs: { contractValue: 1000, lateDays: 10 },
      expectedOutput: 'Bond Rp 50.0M | Fine Rp 10.0M',
    },
  },
  {
    id: 'bank-car-ojk',
    domain: 'risk',
    name: { en: 'Banking Capital Adequacy Ratio (CAR / KPMM OJK)', id: 'Rasio Kecukupan Modal Perbankan (CAR / KPMM OJK)' },
    equation: 'CAR = (Total Modal / ATMR) × 100%',
    definition: {
      en: 'Measures commercial bank capital buffer against Risk-Weighted Assets (ATMR) across credit, market, and operational exposures.',
      id: 'Mengukur kecukupan modal bank umum (KPMM) terhadap Aset Tertimbang Menurut Risiko (ATMR) kredit, pasar, dan operasional sesuai POJK.',
    },
    applicability: {
      en: 'Indonesian Banking Risk Management (BSMR/LSPP) & Basel III capital adequacy assessment.',
      id: 'Sertifikasi Manajemen Risiko Perbankan Indonesia (BSMR/OJK) dan pemantauan ketahanan permodalan bank.',
    },
    assumptions: {
      en: 'Uses verified Tier 1 + Tier 2 regulatory capital and total ATMR over the reporting period.',
      id: 'Menggunakan modal inti + modal pelengkap bersih sesuai standar akuntansi & ketentuan OJK.',
    },
    commonMistakes: {
      en: 'Dividing capital by unweighted total assets instead of risk-weighted assets (ATMR).',
      id: 'Membagi modal dengan total aset mentah tanpa pembobotan risiko (ATMR).',
    },
    variables: [
      { key: 'modal', symbol: 'Modal', label: { en: 'Regulatory Capital (Rp Billions)', id: 'Modal Bank (Rp Miliar)' }, defaultValue: 360, min: 0, step: 10 },
      { key: 'atmr', symbol: 'ATMR', label: { en: 'Risk-Weighted Assets ATMR (Rp Billions)', id: 'Total ATMR (Rp Miliar)' }, defaultValue: 2000, min: 1, step: 50 },
    ],
    compute: ({ modal = 0, atmr = 1 }) => {
      const car = (modal / (atmr || 1)) * 100;
      return {
        value: car,
        formatted: `CAR ${car.toFixed(2)}%`,
        interpretation: {
          en: car >= 8 ? `CAR ${car.toFixed(2)}% satisfies minimum 8% base regulatory floor.` : `CAR ${car.toFixed(2)}% sits below 8% floor — urgent capital injection required.`,
          id: car >= 8 ? `CAR ${car.toFixed(2)}% memenuhi ambang minimum dasar 8% (sesuai profil risiko OJK).` : `CAR ${car.toFixed(2)}% di bawah ambang dasar 8% — butuh penguatan modal segera.`,
        },
        steps: {
          en: `CAR = (${modal} / ${atmr}) × 100% = ${car.toFixed(2)}%`,
          id: `CAR = (${modal} / ${atmr}) × 100% = ${car.toFixed(2)}%`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Bank capital Rp 360B vs ATMR Rp 2,000B.', id: 'Modal Rp 360 Miliar dengan ATMR Rp 2.000 Miliar.' },
      inputs: { modal: 360, atmr: 2000 },
      expectedOutput: 'CAR 18.00%',
    },
  },
  {
    id: 'tax-ppn-pph23',
    domain: 'finance',
    name: { en: 'Indonesian VAT Net Payable (PPN) & PPh Pasal 23 Withholding', id: 'PPN Kurang/Lebih Bayar & PPh Pasal 23 (2%) Indonesia' },
    equation: 'PPN Net = (DPP × Tarif PPN) - PPN Masukan ; PPh23 = DPP Jasa × 2%',
    definition: {
      en: 'Calculates net monthly VAT payable (Pajak Keluaran minus Pajak Masukan) under PMK 131/2024 (12% × 11/12 DPP nilai lain = 11% effective for non-luxury BKP/JKP; 12% luxury PPnBM), PMK 11/2025, PMK 50/2025 & PMK 53/2025 (crypto asset delivery likened to securities VAT-exempt / Final PPh 22 while PPMSE & miner verification services remain VAT-taxable), and Coretax PER-11/PJ/2025 amended by PER-12/PJ/2026.',
      id: 'Menghitung PPN kurang/lebih bayar bulanan sesuai PMK 131/2024 (12% × DPP Nilai Lain 11/12 = efektif 11% non-mewah; 12% PPnBM), PMK 11/2025, PMK 50/2025 jo. PMK 53/2025 (penyerahan aset kripto bebas PPN & dikenai PPh 22 Final; jasa platform PPMSE & verifikasi miner tetap dikenai PPN), serta pemotongan PPh 23 (2%) pada era Coretax PER-11/PJ/2025 jo. PER-12/PJ/2026.',
    },
    applicability: {
      en: 'Indonesian Brevet A & B tax compliance, PMK 131/2024 / PMK 11/2025 non-luxury 11/12 DPP vs 12% luxury PPnBM, PMK 50/53 2025 crypto VAT boundary, and Coretax SPT Masa reporting (PER-12/PJ/2026 full-replace amendments eff. Oct 1, 2026).',
      id: 'Kepatuhan SPT Masa PPN (PMK 131/2024, PMK 11/2025, PMK 50/53 2025 batasan PPN kripto, PER-11/PJ/2025 jo. PER-12/PJ/2026 skema penggantian penuh Coretax mulai 1 Okt 2026) serta pemotongan PPh Pasal 23 jasa.',
    },
    assumptions: {
      en: 'Default 11% represents effective non-luxury BKP/JKP (12% × 11/12 DPP nilai lain); adjust rate to 12% directly for luxury PPnBM goods. Supplier holds valid NPWP (2% PPh 23).',
      id: 'Tarif default 11% merepresentasikan BKP/JKP non-mewah (12% × DPP Nilai Lain 11/12); ubah menjadi 12% untuk barang mewah (PPnBM). Rekanan ber-NPWP.',
    },
    commonMistakes: {
      en: 'Charging flat 12% directly on non-luxury BKP/JKP without 11/12 DPP nilai lain (PMK 131/2024), or deducting PPh 23 from VAT-inclusive invoices.',
      id: 'Mengalikan langsung 12% pada BKP/JKP non-mewah tanpa DPP Nilai Lain 11/12 (PMK 131/2024), atau memotong PPh 23 dari total bruto termasuk PPN.',
    },
    variables: [
      { key: 'dpp', symbol: 'DPP', label: { en: 'Tax Base Sales DPP (Rp Millions)', id: 'DPP Penyerahan (Rp Juta)' }, defaultValue: 100, min: 0, step: 10 },
      { key: 'ppnRatePct', symbol: 'Tarif%', label: { en: 'VAT Rate (%)', id: 'Tarif PPN (%)' }, defaultValue: 11, min: 0, step: 1 },
      { key: 'ppnMasukan', symbol: 'PM', label: { en: 'Creditable Input VAT (Rp Millions)', id: 'PPN Masukan (Rp Juta)' }, defaultValue: 4, min: 0, step: 1 },
      { key: 'jasaDpp', symbol: 'DPP-Jasa', label: { en: 'Service DPP for PPh 23 (Rp Millions)', id: 'DPP Jasa PPh 23 (Rp Juta)' }, defaultValue: 50, min: 0, step: 5 },
    ],
    compute: ({ dpp = 0, ppnRatePct = 11, ppnMasukan = 0, jasaDpp = 0 }) => {
      const pk = dpp * (ppnRatePct / 100);
      const netVat = pk - ppnMasukan;
      const pph23 = jasaDpp * 0.02;
      return {
        value: netVat,
        formatted: `PPN Net Rp ${netVat.toFixed(2)}M | PPh23 Rp ${pph23.toFixed(2)}M`,
        interpretation: {
          en: `${netVat >= 0 ? 'PPN Kurang Bayar' : 'PPN Lebih Bayar'} = Rp ${Math.abs(netVat).toFixed(2)}M; PPh 23 (2% of DPP) = Rp ${pph23.toFixed(2)}M.`,
          id: `${netVat >= 0 ? 'PPN Kurang Bayar' : 'PPN Lebih Bayar'} = Rp ${Math.abs(netVat).toFixed(2)} Juta; PPh 23 (2%) = Rp ${pph23.toFixed(2)} Juta.`,
        },
        steps: {
          en: `PK = ${dpp}×${ppnRatePct}% = ${pk.toFixed(2)}; PPN Net = ${pk.toFixed(2)} - ${ppnMasukan} = ${netVat.toFixed(2)}; PPh23 = ${jasaDpp}×2% = ${pph23.toFixed(2)}`,
          id: `PK = ${dpp}×${ppnRatePct}% = ${pk.toFixed(2)}; PPN Net = ${pk.toFixed(2)} - ${ppnMasukan} = ${netVat.toFixed(2)}; PPh23 = ${jasaDpp}×2% = ${pph23.toFixed(2)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Sales DPP Rp 100M at 11% VAT, Input VAT Rp 4M, Service DPP Rp 50M.', id: 'DPP Rp 100 Juta (PPN 11%), PM Rp 4 Juta, DPP Jasa Rp 50 Juta.' },
      inputs: { dpp: 100, ppnRatePct: 11, ppnMasukan: 4, jasaDpp: 50 },
      expectedOutput: 'PPN Net Rp 7.00M | PPh23 Rp 1.00M',
    },
  },
  {
    id: 'k3-fr-sr-rate',
    domain: 'operations',
    name: { en: 'K3 / HSE Accident Frequency (FR) & Severity Rate (SR)', id: 'Frequency Rate (FR) & Severity Rate (SR) K3 Kemnaker' },
    equation: 'FR = (Recordable Cases × 1,000,000) / Work Hours ; SR = (Lost Days × 1,000,000) / Work Hours',
    definition: {
      en: 'Standardizes workplace injury incidence and severity normalized per 1,000,000 exposure man-hours (SMK3 PP 50/2012).',
      id: 'Menstandardisasi frekuensi kejadian dan tingkat keparahan hari hilang akibat kecelakaan kerja per 1.000.000 jam kerja orang (SMK3 Kemnaker).',
    },
    applicability: {
      en: 'P2K3 quarterly reporting, BNSP Ahli K3 safety performance audits, and industrial contractor HSE scorecards.',
      id: 'Pelaporan triwulanan P2K3 dan audit kinerja keselamatan kerja sesuai PP No. 50/2012 SMK3.',
    },
    assumptions: {
      en: 'Uses cumulative verified man-hours exposed across the facility reporting period.',
      id: 'Menggunakan akumulasi jam kerja efektif nyata seluruh pekerja pada periode laporan.',
    },
    commonMistakes: {
      en: 'Using 200,000 hours (US OSHA factor) interchangeably without labeling versus 1,000,000 hours (Kemnaker/ANSI standard).',
      id: 'Mencampur faktor pengali 200.000 (OSHA) dan 1.000.000 (standar pelaporan K3 Kemnaker/ISO) tanpa konversi.',
    },
    variables: [
      { key: 'accidents', symbol: 'Kasus', label: { en: 'Lost-Time / Recordable Accidents', id: 'Jumlah Kasus Kecelakaan' }, defaultValue: 3, min: 0, step: 1 },
      { key: 'lostDays', symbol: 'Hari Hilang', label: { en: 'Total Lost Workdays', id: 'Total Hari Kerja Hilang' }, defaultValue: 45, min: 0, step: 1 },
      { key: 'workHours', symbol: 'Jam Kerja', label: { en: 'Cumulative Exposure Man-Hours', id: 'Total Jam Kerja Orang' }, defaultValue: 500000, min: 1, step: 10000 },
    ],
    compute: ({ accidents = 0, lostDays = 0, workHours = 1 }) => {
      const fr = (accidents * 1_000_000) / (workHours || 1);
      const sr = (lostDays * 1_000_000) / (workHours || 1);
      return {
        value: fr,
        formatted: `FR ${fr.toFixed(2)} | SR ${sr.toFixed(1)}`,
        interpretation: {
          en: `Frequency Rate = ${fr.toFixed(2)} cases per million man-hours; Severity Rate = ${sr.toFixed(1)} lost days per million man-hours.`,
          id: `FR = ${fr.toFixed(2)} kasus per 1 juta jam kerja; SR = ${sr.toFixed(1)} hari hilang per 1 juta jam kerja.`,
        },
        steps: {
          en: `FR = (${accidents}×1,000,000)/${workHours} = ${fr.toFixed(2)}; SR = (${lostDays}×1,000,000)/${workHours} = ${sr.toFixed(1)}`,
          id: `FR = (${accidents}×1.000.000)/${workHours} = ${fr.toFixed(2)}; SR = (${lostDays}×1.000.000)/${workHours} = ${sr.toFixed(1)}`,
        },
      };
    },
    workedExample: {
      scenario: { en: '3 recordable accidents causing 45 lost days across 500,000 man-hours.', id: '3 kecelakaan dengan 45 hari kerja hilang selama 500.000 jam kerja.' },
      inputs: { accidents: 3, lostDays: 45, workHours: 500000 },
      expectedOutput: 'FR 6.00 | SR 90.0',
    },
  },
  {
    id: 'kanban-littles-law',
    domain: 'operations',
    name: { en: "Kanban Flow Metrics & Little's Law", id: 'Metrik Aliran Kanban Pro & Hukum Little' },
    equation: 'Average Cycle Time = Avg WIP / Avg Throughput',
    definition: {
      en: "Relates average Work in Progress (WIP), Throughput, and Cycle Time in stable Kanban systems under The Kanban Guide.",
      id: 'Menghubungkan rata-rata Work in Progress (WIP), Throughput, dan Cycle Time pada sistem Kanban stabil sesuai The Kanban Guide (ProKanban).',
    },
    applicability: {
      en: 'ProKanban PK I workflow calibration, WIP limit tuning, and delivery forecasting.',
      id: 'Kalibrasi aliran Kanban PK I, penentuan batas WIP, serta evaluasi Service Level Expectation (SLE).',
    },
    assumptions: {
      en: 'Average arrival rate equals departure rate over the measurement window with conserved units.',
      id: 'Laju kedatangan item rata-rata seimbang dengan laju penyelesaian pada jendela ukur yang sama.',
    },
    commonMistakes: {
      en: 'Assuming Little’s Law predicts single-item completion dates or applying it with mismatched time units (days vs weeks).',
      id: 'Mengira Hukum Little memprediksi tanggal selesai satu item tunggal atau mencampur satuan hari dan minggu.',
    },
    variables: [
      { key: 'wip', symbol: 'WIP', label: { en: 'Average WIP (items)', id: 'Rata-rata WIP (item)' }, defaultValue: 12, min: 0, step: 1 },
      { key: 'throughput', symbol: 'TH', label: { en: 'Throughput (items / period)', id: 'Throughput (item / periode)' }, defaultValue: 3, min: 0.1, step: 0.5 },
    ],
    compute: ({ wip = 0, throughput = 1 }) => {
      const ct = wip / (throughput || 1);
      return {
        value: ct,
        formatted: `${ct.toFixed(2)} periods`,
        interpretation: {
          en: `Average Cycle Time = ${ct.toFixed(2)} periods. Cutting active WIP in half at equal throughput cuts average Cycle Time in half.`,
          id: `Rata-rata Cycle Time = ${ct.toFixed(2)} periode. Menurunkan WIP aktif secara terkontrol memangkas waktu tunggu rata-rata.`,
        },
        steps: {
          en: `Cycle Time = ${wip} / ${throughput} = ${ct.toFixed(2)} periods`,
          id: `Cycle Time = ${wip} / ${throughput} = ${ct.toFixed(2)} periode`,
        },
      };
    },
    workedExample: {
      scenario: { en: '12 items in active WIP with steady throughput of 3 items per week.', id: '12 item aktif dalam WIP dengan throughput stabil 3 item per minggu.' },
      inputs: { wip: 12, throughput: 3 },
      expectedOutput: '4.00 periods',
    },
  },
  {
    id: 'cloud-composite-sla',
    domain: 'operations',
    name: { en: 'Cloud Parallel Redundancy Composite Availability SLA', id: 'Ketersediaan Komposit Redundansi Cloud Paralel (Multi-AZ)' },
    equation: 'Parallel Availability = 1 − (1 − A)^n',
    definition: {
      en: 'Calculates effective availability across n independent failover zones or replicas (AWS SAA-C03 / Azure AZ-104 Resilience).',
      id: 'Menghitung ketersediaan sistem komposit dari n zona atau replika failover paralel yang independen (AWS SAA-C03 / Azure AZ-104).',
    },
    applicability: {
      en: 'Multi-AZ active-active load balancing, multi-zone cluster architectures, and SLA governance.',
      id: 'Perancangan beban kerja aktif-aktif Multi-AZ dan perhitungan target SLA infrastruktur cloud.',
    },
    assumptions: {
      en: 'Each replica/AZ fails independently with identical individual availability ratio A.',
      id: 'Setiap zona/replika memiliki tingkat kegagalan independen dengan rasio ketersediaan tunggal A.',
    },
    commonMistakes: {
      en: 'Multiplying single-tier availabilities (serial dependency) instead of parallel failover complement 1 − (1 − A)^n.',
      id: 'Mengalikan rasio seperti arsitektur serial padahal node paralel tetap berjalan selama minimal satu zona hidup.',
    },
    variables: [
      { key: 'singlePct', symbol: 'A%', label: { en: 'Single-Zone Availability (%)', id: 'Ketersediaan 1 Zona (%)' }, defaultValue: 99, min: 1, max: 99.999, step: 0.1 },
      { key: 'zones', symbol: 'n', label: { en: 'Independent Active Zones (n)', id: 'Jumlah Zona Independen (n)' }, defaultValue: 2, min: 1, max: 5, step: 1 },
    ],
    compute: ({ singlePct = 99, zones = 2 }) => {
      const a = Math.min(0.999999, Math.max(0, singlePct / 100));
      const n = Math.max(1, Math.round(zones));
      const comp = (1 - Math.pow(1 - a, n)) * 100;
      return {
        value: comp,
        formatted: `${comp.toFixed(2)}%`,
        interpretation: {
          en: `${n} independent zones at ${singlePct}% achieve ${comp.toFixed(2)}% composite SLA.`,
          id: `${n} zona independen pada ${singlePct}% menghasilkan SLA komposit ${comp.toFixed(2)}%.`,
        },
        steps: {
          en: `1 - (1 - ${a.toFixed(4)})^${n} = ${(comp / 100).toFixed(6)} (${comp.toFixed(2)}%)`,
          id: `1 - (1 - ${a.toFixed(4)})^${n} = ${(comp / 100).toFixed(6)} (${comp.toFixed(2)}%)`,
        },
      };
    },
    workedExample: {
      scenario: { en: '2 independent active zones each providing 99% availability behind a resilient load balancer.', id: '2 zona independen aktif masing-masing bersertifikat 99% SLA di balik load balancer.' },
      inputs: { singlePct: 99, zones: 2 },
      expectedOutput: '99.99%',
    },
  },
  {
    id: 'marketing-roas-cac',
    domain: 'communication',
    name: { en: 'Return on Ad Spend (ROAS) & Customer Acquisition Cost (CAC)', id: 'Return on Ad Spend (ROAS) & Biaya Akuisisi Pelanggan (CAC)' },
    equation: 'ROAS = Attributed Revenue / Ad Spend; CAC = Total Spend / Customers',
    definition: {
      en: 'Measures paid digital acquisition efficiency by comparing gross attributed sales return against marketing spend and new customer volume.',
      id: 'Mengukur efektivitas belanja iklan digital dari rasio pendapatan terhadap biaya kampanye serta biaya akuisisi per pelanggan baru.',
    },
    applicability: {
      en: 'Performance marketing budget allocation, funnel attribution auditing, and e-commerce unit economics.',
      id: 'Alokasi anggaran kampanye berbayar, audit atribusi corong penjualan, dan ekonomi unit e-commerce.',
    },
    assumptions: {
      en: 'Attributed revenue and customer count share consistent GA4 attribution windows.',
      id: 'Pendapatan terukur dan jumlah pelanggan baru berasal dari jendela atribusi yang konsisten.',
    },
    commonMistakes: {
      en: 'Confusing gross revenue ROAS with net contribution profit after COGS (gross margin deduction).',
      id: 'Menyamakan ROAS omzet kotor dengan profitabilitas bersih tanpa menghitung HPP produk.',
    },
    variables: [
      { key: 'revenue', symbol: 'Rev', label: { en: 'Attributed Revenue (M)', id: 'Pendapatan Iklan (jt)' }, defaultValue: 180, min: 0, step: 10 },
      { key: 'spend', symbol: 'Spend', label: { en: 'Campaign Ad Spend (M)', id: 'Biaya Iklan (jt)' }, defaultValue: 30, min: 0.1, step: 5 },
    ],
    compute: ({ revenue = 0, spend = 1 }) => {
      const roas = revenue / (spend || 1);
      return {
        value: roas,
        formatted: `${roas.toFixed(2)}x`,
        interpretation: {
          en: `ROAS = ${roas.toFixed(2)}x (${(roas * 100).toFixed(0)}% gross return on campaign investment).`,
          id: `ROAS = ${roas.toFixed(2)}x (menghasilkan Rp ${(roas).toFixed(2)} per Rp 1 biaya iklan).`,
        },
        steps: {
          en: `ROAS = ${revenue} / ${spend} = ${roas.toFixed(2)}x`,
          id: `ROAS = ${revenue} / ${spend} = ${roas.toFixed(2)}x`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Attributed campaign revenue of 180 from 30 ad spend.', id: 'Pendapatan terukur Rp 180 juta dari belanja iklan Rp 30 juta.' },
      inputs: { revenue: 180, spend: 30 },
      expectedOutput: '6.00x',
    },
  },
  {
    id: 'excel-weighted-margin',
    domain: 'finance',
    name: { en: 'Weighted Portfolio Margin (Excel SUMPRODUCT / SQL)', id: 'Margin Portofolio Tertimbang (Excel SUMPRODUCT / SQL)' },
    equation: 'Weighted Margin % = ((R1 × M1) + (R2 × M2)) / (R1 + R2)',
    definition: {
      en: 'Computes revenue-weighted blended gross margin without falling into the unweighted simple-average distortion trap.',
      id: 'Menghitung margin gabungan tertimbang pendapatan agar analisis keuangan Excel/SQL bebas dari bias rata-rata sederhana.',
    },
    applicability: {
      en: 'Spreadsheet variance modeling, SQL KPI aggregations, and multi-product margin reviews.',
      id: 'Pemodelan varian Excel, agregasi KPI kueri SQL, dan evaluasi margin multi-lini produk.',
    },
    assumptions: {
      en: 'Segment margins are expressed in percentages on net revenue.',
      id: 'Margin tiap segmen dinyatakan dalam persentase terhadap pendapatan bersih.',
    },
    commonMistakes: {
      en: 'Taking AVG(margin_pct) directly instead of SUM(revenue * margin_pct) / SUM(revenue).',
      id: 'Memakai AVERAGE() atau AVG() langsung atas kolom persentase tanpa pembobotan nilai transaksi.',
    },
    variables: [
      { key: 'revA', symbol: 'R1', label: { en: 'Segment A Revenue', id: 'Pendapatan Segmen A' }, defaultValue: 400, min: 0, step: 50 },
      { key: 'mA', symbol: 'M1%', label: { en: 'Segment A Margin (%)', id: 'Margin Segmen A (%)' }, defaultValue: 25, min: 0, max: 100, step: 1 },
      { key: 'revB', symbol: 'R2', label: { en: 'Segment B Revenue', id: 'Pendapatan Segmen B' }, defaultValue: 600, min: 0, step: 50 },
      { key: 'mB', symbol: 'M2%', label: { en: 'Segment B Margin (%)', id: 'Margin Segmen B (%)' }, defaultValue: 40, min: 0, max: 100, step: 1 },
    ],
    compute: ({ revA = 0, mA = 0, revB = 0, mB = 0 }) => {
      const totalRev = revA + revB || 1;
      const weighted = (revA * mA + revB * mB) / totalRev;
      return {
        value: weighted,
        formatted: `${weighted.toFixed(2)}%`,
        interpretation: {
          en: `Revenue-weighted blended margin is ${weighted.toFixed(2)}% across total revenue ${totalRev.toFixed(0)}.`,
          id: `Margin gabungan tertimbang pendapatan sebesar ${weighted.toFixed(2)}% dari total pendapatan ${totalRev.toFixed(0)}.`,
        },
        steps: {
          en: `((${revA}×${mA}%) + (${revB}×${mB}%)) / (${revA}+${revB}) = ${weighted.toFixed(2)}%`,
          id: `((${revA}×${mA}%) + (${revB}×${mB}%)) / (${revA}+${revB}) = ${weighted.toFixed(2)}%`,
        },
      };
    },
    workedExample: {
      scenario: { en: 'Segment A has 400 revenue at 25% margin; Segment B has 600 revenue at 40% margin.', id: 'Segmen A pendapatan 400 margin 25%; Segmen B pendapatan 600 margin 40%.' },
      inputs: { revA: 400, mA: 25, revB: 600, mB: 40 },
      expectedOutput: '34.00%',
    },
  },
];
