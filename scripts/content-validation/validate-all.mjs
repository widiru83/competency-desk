import { remediateTrackQuestions } from '../../content/question-sources/remediate-item.mjs';
import { buildAll200TrackPacks } from '../../content/question-sources/catalog-pack-builder.mjs';
import { PMP_QUESTIONS } from '../../content/question-sources/pmp.mjs';
import { PSM2_QUESTIONS } from '../../content/question-sources/psm-ii.mjs';
import { CISSP_QUESTIONS } from '../../content/question-sources/cissp.mjs';
import { SENIOR_BA_QUESTIONS } from '../../content/question-sources/senior-ba.mjs';
import { STRATEGIC_COMM_QUESTIONS } from '../../content/question-sources/strategic-comm.mjs';
import { PBJ_LKPP_L1_QUESTIONS } from '../../content/question-sources/pbj-lkpp-l1.mjs';
import { UU_PDP_DPO_QUESTIONS } from '../../content/question-sources/uu-pdp-dpo.mjs';
import { TAX_BREVET_AB_QUESTIONS } from '../../content/question-sources/tax-brevet-ab.mjs';
import { KANBAN_PRO_PK1_QUESTIONS } from '../../content/question-sources/kanban-pro-pk1.mjs';
import { PSM_I_QUESTIONS } from '../../content/question-sources/psm-i.mjs';
import { CAPM_QUESTIONS } from '../../content/question-sources/capm.mjs';
import { PMI_ACP_QUESTIONS } from '../../content/question-sources/pmi-acp.mjs';
import { BNSP_PM_QUESTIONS } from '../../content/question-sources/bnsp-pm.mjs';
import { BSMR_BANK_RISK_QUESTIONS } from '../../content/question-sources/bsmr-bank-risk.mjs';
import { BNSP_K3_HSE_QUESTIONS } from '../../content/question-sources/bnsp-k3-hse.mjs';
import { PROMPT_AI_WORKPLACE_QUESTIONS } from '../../content/question-sources/prompt-ai-workplace.mjs';
import { AWS_SAA_C03_QUESTIONS } from '../../content/question-sources/aws-saa-c03.mjs';
import { K8S_TERRAFORM_DEVOPS_QUESTIONS } from '../../content/question-sources/k8s-terraform-devops.mjs';
import { COMPTIA_SEC_PLUS_QUESTIONS } from '../../content/question-sources/comptia-sec-plus.mjs';
import { MS_PL_300_QUESTIONS } from '../../content/question-sources/ms-pl-300.mjs';
import { AZURE_AZ_104_QUESTIONS } from '../../content/question-sources/azure-az-104.mjs';
import { EXCEL_SQL_MODELING_QUESTIONS } from '../../content/question-sources/excel-sql-modeling.mjs';
import { PSPO_I_QUESTIONS } from '../../content/question-sources/pspo-i.mjs';
import { PRINCE2_FOUNDATION_QUESTIONS } from '../../content/question-sources/prince2-foundation.mjs';
import { ISACA_CISM_QUESTIONS } from '../../content/question-sources/isaca-cism.mjs';
import { ISC2_CC_QUESTIONS } from '../../content/question-sources/isc2-cc.mjs';
import { IIBA_CBAP_QUESTIONS } from '../../content/question-sources/iiba-cbap.mjs';
import { GOOGLE_DA_QUESTIONS } from '../../content/question-sources/google-da.mjs';
import { UIUX_PRODUCT_DESIGN_QUESTIONS } from '../../content/question-sources/uiux-product-design.mjs';
import { DIGITAL_MKT_ANALYTICS_QUESTIONS } from '../../content/question-sources/digital-mkt-analytics.mjs';
import { BASIC_CHIP_QUESTIONS } from '../../content/question-sources/basic-chip.mjs';
import { ANTIVIRUS_EDR_QUESTIONS } from '../../content/question-sources/antivirus-edr.mjs';
import { BLOCKCHAIN_QUESTIONS } from '../../content/question-sources/blockchain.mjs';
import { CRYPTOGRAPHY_QUESTIONS } from '../../content/question-sources/cryptography.mjs';
import { AI_ENG_QUESTIONS } from '../../content/question-sources/ai-eng.mjs';
import { AGENTIC_AI_QUESTIONS } from '../../content/question-sources/agentic-ai.mjs';
import { ISACA_CISA_QUESTIONS } from '../../content/question-sources/isaca-cisa.mjs';
import { ISO_27001_LA_QUESTIONS } from '../../content/question-sources/iso-27001-la.mjs';
import { PSPO_II_QUESTIONS } from '../../content/question-sources/pspo-ii.mjs';
import { PSM_III_QUESTIONS } from '../../content/question-sources/psm-iii.mjs';
import { PMI_RMP_QUESTIONS } from '../../content/question-sources/pmi-rmp.mjs';
import { PRINCE2_PRACTITIONER_QUESTIONS } from '../../content/question-sources/prince2-practitioner.mjs';
import { DAMA_CDMP_QUESTIONS } from '../../content/question-sources/dama-cdmp.mjs';
import { ISC2_CCSP_QUESTIONS } from '../../content/question-sources/isc2-ccsp.mjs';
import { PGMP_QUESTIONS } from '../../content/question-sources/pgmp.mjs';
import { PFMP_QUESTIONS } from '../../content/question-sources/pfmp.mjs';
import { PMI_SP_QUESTIONS } from '../../content/question-sources/pmi-sp.mjs';
import { PMI_PBA_QUESTIONS } from '../../content/question-sources/pmi-pba.mjs';
import { ISACA_CRISC_QUESTIONS } from '../../content/question-sources/isaca-crisc.mjs';
import { COMPTIA_CYSA_PLUS_QUESTIONS } from '../../content/question-sources/comptia-cysa-plus.mjs';
import { GOOGLE_CYBERSEC_QUESTIONS } from '../../content/question-sources/google-cybersec.mjs';
import { MS_SC_900_QUESTIONS } from '../../content/question-sources/ms-sc-900.mjs';
import { DATA_ENG_QUESTIONS } from '../../content/question-sources/data-eng.mjs';
import { MLOPS_LLMOPS_QUESTIONS } from '../../content/question-sources/mlops-llmops.mjs';
import { SCM_QUESTIONS } from '../../content/question-sources/scm.mjs';
import { ORG_CHANGE_MGMT_QUESTIONS } from '../../content/question-sources/org-change-mgmt.mjs';
import { PMI_CP_QUESTIONS } from '../../content/question-sources/pmi-cp.mjs';
import { PMI_PMOCP_QUESTIONS } from '../../content/question-sources/pmi-pmocp.mjs';
import { PMI_CPMAI_QUESTIONS } from '../../content/question-sources/pmi-cpmai.mjs';
import { ISC2_SSCP_QUESTIONS } from '../../content/question-sources/isc2-sscp.mjs';
import { ISO_27001_FOUND_QUESTIONS } from '../../content/question-sources/iso-27001-found.mjs';
import { ISO_27001_LI_QUESTIONS } from '../../content/question-sources/iso-27001-li.mjs';
import { CYBERSEC_MGR_QUESTIONS } from '../../content/question-sources/cybersec-mgr.mjs';
import { IIBA_ECBA_QUESTIONS } from '../../content/question-sources/iiba-ecba.mjs';
import { IIBA_CCBA_QUESTIONS } from '../../content/question-sources/iiba-ccba.mjs';
import { PMO_PRACTITIONER_QUESTIONS } from '../../content/question-sources/pmo-practitioner.mjs';
import { ERM_QUESTIONS } from '../../content/question-sources/erm.mjs';
import { GRC_QUESTIONS } from '../../content/question-sources/grc.mjs';
import { PROC_FUND_QUESTIONS } from '../../content/question-sources/proc-fund.mjs';
import { STRAT_PROC_QUESTIONS } from '../../content/question-sources/strat-proc.mjs';
import { CONTRACT_MGMT_QUESTIONS } from '../../content/question-sources/contract-mgmt.mjs';
import { ENT_INFOSEC_QUESTIONS } from '../../content/question-sources/ent-infosec.mjs';
import { IIBA_AAC_QUESTIONS } from '../../content/question-sources/iiba-aac.mjs';
import { MS_BA_CERT_QUESTIONS } from '../../content/question-sources/ms-ba-cert.mjs';

export const PILOT_PACKS = [
  { trackId: 'PMP', questions: remediateTrackQuestions(PMP_QUESTIONS) },
  { trackId: 'PSM-II', questions: remediateTrackQuestions(PSM2_QUESTIONS) },
  { trackId: 'CISSP', questions: remediateTrackQuestions(CISSP_QUESTIONS) },
  { trackId: 'SENIOR-BA', questions: remediateTrackQuestions(SENIOR_BA_QUESTIONS) },
  { trackId: 'STRATEGIC-COMM', questions: remediateTrackQuestions(STRATEGIC_COMM_QUESTIONS) },
];

export const HAND_AUTHORED_PACKS = [
  ...PILOT_PACKS,
  { trackId: 'PBJ-LKPP-L1', questions: remediateTrackQuestions(PBJ_LKPP_L1_QUESTIONS) },
  { trackId: 'UU-PDP-DPO', questions: remediateTrackQuestions(UU_PDP_DPO_QUESTIONS) },
  { trackId: 'TAX-BREVET-AB', questions: remediateTrackQuestions(TAX_BREVET_AB_QUESTIONS) },
  { trackId: 'KANBAN-PRO-PK1', questions: remediateTrackQuestions(KANBAN_PRO_PK1_QUESTIONS) },
  { trackId: 'PSM-I', questions: remediateTrackQuestions(PSM_I_QUESTIONS) },
  { trackId: 'CAPM', questions: remediateTrackQuestions(CAPM_QUESTIONS) },
  { trackId: 'PMI-ACP', questions: remediateTrackQuestions(PMI_ACP_QUESTIONS) },
  { trackId: 'BNSP-PM', questions: remediateTrackQuestions(BNSP_PM_QUESTIONS) },
  { trackId: 'BSMR-BANK-RISK', questions: remediateTrackQuestions(BSMR_BANK_RISK_QUESTIONS) },
  { trackId: 'BNSP-K3-HSE', questions: remediateTrackQuestions(BNSP_K3_HSE_QUESTIONS) },
  { trackId: 'PROMPT-AI-WORKPLACE', questions: remediateTrackQuestions(PROMPT_AI_WORKPLACE_QUESTIONS) },
  { trackId: 'AWS-SAA-C03', questions: remediateTrackQuestions(AWS_SAA_C03_QUESTIONS) },
  { trackId: 'K8S-TERRAFORM-DEVOPS', questions: remediateTrackQuestions(K8S_TERRAFORM_DEVOPS_QUESTIONS) },
  { trackId: 'COMPTIA-SEC-PLUS', questions: remediateTrackQuestions(COMPTIA_SEC_PLUS_QUESTIONS) },
  { trackId: 'MS-PL-300', questions: remediateTrackQuestions(MS_PL_300_QUESTIONS) },
  { trackId: 'AZURE-AZ-104', questions: remediateTrackQuestions(AZURE_AZ_104_QUESTIONS) },
  { trackId: 'EXCEL-SQL-MODELING', questions: remediateTrackQuestions(EXCEL_SQL_MODELING_QUESTIONS) },
  { trackId: 'PSPO-I', questions: remediateTrackQuestions(PSPO_I_QUESTIONS) },
  { trackId: 'PRINCE2-FOUNDATION', questions: remediateTrackQuestions(PRINCE2_FOUNDATION_QUESTIONS) },
  { trackId: 'ISACA-CISM', questions: remediateTrackQuestions(ISACA_CISM_QUESTIONS) },
  { trackId: 'ISC2-CC', questions: remediateTrackQuestions(ISC2_CC_QUESTIONS) },
  { trackId: 'IIBA-CBAP', questions: remediateTrackQuestions(IIBA_CBAP_QUESTIONS) },
  { trackId: 'GOOGLE-DA', questions: remediateTrackQuestions(GOOGLE_DA_QUESTIONS) },
  { trackId: 'UIUX-PRODUCT-DESIGN', questions: remediateTrackQuestions(UIUX_PRODUCT_DESIGN_QUESTIONS) },
  { trackId: 'DIGITAL-MKT-ANALYTICS', questions: remediateTrackQuestions(DIGITAL_MKT_ANALYTICS_QUESTIONS) },
  { trackId: 'BASIC-CHIP', questions: remediateTrackQuestions(BASIC_CHIP_QUESTIONS) },
  { trackId: 'ANTIVIRUS-EDR', questions: remediateTrackQuestions(ANTIVIRUS_EDR_QUESTIONS) },
  { trackId: 'BLOCKCHAIN', questions: remediateTrackQuestions(BLOCKCHAIN_QUESTIONS) },
  { trackId: 'CRYPTOGRAPHY', questions: remediateTrackQuestions(CRYPTOGRAPHY_QUESTIONS) },
  { trackId: 'AI-ENG', questions: remediateTrackQuestions(AI_ENG_QUESTIONS) },
  { trackId: 'AGENTIC-AI', questions: remediateTrackQuestions(AGENTIC_AI_QUESTIONS) },
  { trackId: 'ISACA-CISA', questions: remediateTrackQuestions(ISACA_CISA_QUESTIONS) },
  { trackId: 'ISO-27001-LA', questions: remediateTrackQuestions(ISO_27001_LA_QUESTIONS) },
  { trackId: 'PSPO-II', questions: remediateTrackQuestions(PSPO_II_QUESTIONS) },
  { trackId: 'PSM-III', questions: remediateTrackQuestions(PSM_III_QUESTIONS) },
  { trackId: 'PMI-RMP', questions: remediateTrackQuestions(PMI_RMP_QUESTIONS) },
  { trackId: 'PRINCE2-PRACTITIONER', questions: remediateTrackQuestions(PRINCE2_PRACTITIONER_QUESTIONS) },
  { trackId: 'DAMA-CDMP', questions: remediateTrackQuestions(DAMA_CDMP_QUESTIONS) },
  { trackId: 'ISC2-CCSP', questions: remediateTrackQuestions(ISC2_CCSP_QUESTIONS) },
  { trackId: 'PgMP', questions: remediateTrackQuestions(PGMP_QUESTIONS) },
  { trackId: 'PfMP', questions: remediateTrackQuestions(PFMP_QUESTIONS) },
  { trackId: 'PMI-SP', questions: remediateTrackQuestions(PMI_SP_QUESTIONS) },
  { trackId: 'PMI-PBA', questions: remediateTrackQuestions(PMI_PBA_QUESTIONS) },
  { trackId: 'ISACA-CRISC', questions: remediateTrackQuestions(ISACA_CRISC_QUESTIONS) },
  { trackId: 'COMPTIA-CYSA-PLUS', questions: remediateTrackQuestions(COMPTIA_CYSA_PLUS_QUESTIONS) },
  { trackId: 'GOOGLE-CYBERSEC', questions: remediateTrackQuestions(GOOGLE_CYBERSEC_QUESTIONS) },
  { trackId: 'MS-SC-900', questions: remediateTrackQuestions(MS_SC_900_QUESTIONS) },
  { trackId: 'DATA-ENG', questions: remediateTrackQuestions(DATA_ENG_QUESTIONS) },
  { trackId: 'MLOPS-LLMOPS', questions: remediateTrackQuestions(MLOPS_LLMOPS_QUESTIONS) },
  { trackId: 'SCM', questions: remediateTrackQuestions(SCM_QUESTIONS) },
  { trackId: 'ORG-CHANGE-MGMT', questions: remediateTrackQuestions(ORG_CHANGE_MGMT_QUESTIONS) },
  { trackId: 'PMI-CP', questions: remediateTrackQuestions(PMI_CP_QUESTIONS) },
  { trackId: 'PMI-PMOCP', questions: remediateTrackQuestions(PMI_PMOCP_QUESTIONS) },
  { trackId: 'PMI-CPMAI', questions: remediateTrackQuestions(PMI_CPMAI_QUESTIONS) },
  { trackId: 'ISC2-SSCP', questions: remediateTrackQuestions(ISC2_SSCP_QUESTIONS) },
  { trackId: 'ISO-27001-FOUND', questions: remediateTrackQuestions(ISO_27001_FOUND_QUESTIONS) },
  { trackId: 'ISO-27001-LI', questions: remediateTrackQuestions(ISO_27001_LI_QUESTIONS) },
  { trackId: 'CYBERSEC-MGR', questions: remediateTrackQuestions(CYBERSEC_MGR_QUESTIONS) },
  { trackId: 'IIBA-ECBA', questions: remediateTrackQuestions(IIBA_ECBA_QUESTIONS) },
  { trackId: 'IIBA-CCBA', questions: remediateTrackQuestions(IIBA_CCBA_QUESTIONS) },
  { trackId: 'PMO-PRACTITIONER', questions: remediateTrackQuestions(PMO_PRACTITIONER_QUESTIONS) },
  { trackId: 'ERM', questions: remediateTrackQuestions(ERM_QUESTIONS) },
  { trackId: 'GRC', questions: remediateTrackQuestions(GRC_QUESTIONS) },
  { trackId: 'PROC-FUND', questions: remediateTrackQuestions(PROC_FUND_QUESTIONS) },
  { trackId: 'STRAT-PROC', questions: remediateTrackQuestions(STRAT_PROC_QUESTIONS) },
  { trackId: 'CONTRACT-MGMT', questions: remediateTrackQuestions(CONTRACT_MGMT_QUESTIONS) },
  { trackId: 'ENT-INFOSEC', questions: remediateTrackQuestions(ENT_INFOSEC_QUESTIONS) },
  { trackId: 'IIBA-AAC', questions: remediateTrackQuestions(IIBA_AAC_QUESTIONS) },
  { trackId: 'MS-BA-CERT', questions: remediateTrackQuestions(MS_BA_CERT_QUESTIONS) },
];

export const ALL_PACKS = buildAll200TrackPacks(HAND_AUTHORED_PACKS);

function normalizeText(text) {
  return String(text || '')
    .replace(/^\[[A-Z0-9-]+\]\s*/i, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ngrams(norm, n = 3) {
  const words = norm.split(' ').filter(Boolean);
  const set = new Set();
  if (words.length < n) {
    set.add(norm);
    return set;
  }
  for (let i = 0; i <= words.length - n; i++) {
    set.add(words.slice(i, i + n).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

export function validatePack(trackId, items) {
  const errors = [];
  const ids = new Set();
  const enStems = new Map();
  const idStems = new Map();
  const enGramList = [];
  const idGramList = [];

  for (const q of items) {
    if (!q.id || ids.has(q.id)) errors.push(`${trackId}: duplicate/missing id ${q.id}`);
    ids.add(q.id);
    if (!q.stem?.en?.trim() || !q.stem?.id?.trim()) errors.push(`${q.id}: missing bilingual stem`);
    if (!q.explanation?.en?.trim() || !q.explanation?.id?.trim()) errors.push(`${q.id}: missing bilingual explanation`);
    if (!q.referenceTitle?.trim() || !q.referenceSection?.trim()) errors.push(`${q.id}: missing reference`);
    if (!Array.isArray(q.options) || q.options.length < 4) {
      errors.push(`${q.id}: < 4 options`);
      continue;
    }
    const optIds = new Set(q.options.map((o) => o.id));
    for (const cid of q.correctOptionIds || []) {
      if (!optIds.has(cid)) errors.push(`${q.id}: missing correct option ${cid}`);
    }
    for (const o of q.options) {
      if (!o.text?.en?.trim() || !o.text?.id?.trim()) errors.push(`${q.id}/${o.id}: incomplete option text`);
      if (!o.distractorRationale?.en?.trim() || !o.distractorRationale?.id?.trim()) {
        errors.push(`${q.id}/${o.id}: missing distractorRationale`);
      }
    }

    const nEn = normalizeText(q.stem.en);
    const nId = normalizeText(q.stem.id);
    if (enStems.has(nEn)) errors.push(`${q.id}: duplicate EN stem with ${enStems.get(nEn)}`);
    else enStems.set(nEn, q.id);
    if (idStems.has(nId)) errors.push(`${q.id}: duplicate ID stem with ${idStems.get(nId)}`);
    else idStems.set(nId, q.id);

    enGramList.push({ id: q.id, g: ngrams(nEn) });
    idGramList.push({ id: q.id, g: ngrams(nId) });
  }

  const nearDuplicates = [];
  for (let i = 0; i < enGramList.length; i++) {
    for (let j = i + 1; j < enGramList.length; j++) {
      const simEn = jaccard(enGramList[i].g, enGramList[j].g);
      if (simEn >= 0.78) nearDuplicates.push(`${enGramList[i].id} ~ ${enGramList[j].id} (EN ${simEn.toFixed(2)})`);
      const simId = jaccard(idGramList[i].g, idGramList[j].g);
      if (simId >= 0.78) nearDuplicates.push(`${idGramList[i].id} ~ ${idGramList[j].id} (ID ${simId.toFixed(2)})`);
    }
  }

  // Answer bias suite on 4-option single choice
  const single4 = items.filter((q) => q.options.length === 4 && q.correctOptionIds.length === 1);
  const strategies = [
    ['Always A', () => 0],
    ['Always B', () => 1],
    ['Always C', () => 2],
    ['Always D', () => 3],
    ['Longest EN', (q) => q.options.reduce((b, o, idx, a) => (o.text.en.length > a[b].text.en.length ? idx : b), 0)],
    ['Longest ID', (q) => q.options.reduce((b, o, idx, a) => (o.text.id.length > a[b].text.id.length ? idx : b), 0)],
    ['Shortest EN', (q) => q.options.reduce((b, o, idx, a) => (o.text.en.length < a[b].text.en.length ? idx : b), 0)],
    ['Kw: Escalate', (q) => Math.max(0, q.options.findIndex((o) => /escalat|eskalasi/i.test(o.text.en + o.text.id)))],
    ['Kw: Stakeholder', (q) => Math.max(0, q.options.findIndex((o) => /stakeholder|pemangku kepentingan/i.test(o.text.en + o.text.id)))],
    ['Kw: Governance', (q) => Math.max(0, q.options.findIndex((o) => /governance|tata kelola/i.test(o.text.en + o.text.id)))],
    ['Kw: Impact Analysis', (q) => Math.max(0, q.options.findIndex((o) => /impact analysis|analisis dampak/i.test(o.text.en + o.text.id)))],
    ['Kw: Absolute Wording', (q) => Math.max(0, q.options.findIndex((o) => /\b(always|never|only|exclusively|selalu|tidak pernah)\b/i.test(o.text.en + o.text.id)))],
  ];

  const biasReport = strategies.map(([name, fn]) => {
    let hits = 0;
    for (const q of single4) {
      const idx = fn(q);
      if (q.options[idx]?.id === q.correctOptionIds[0]) hits++;
    }
    const pct = single4.length > 0 ? Number(((hits / single4.length) * 100).toFixed(2)) : 0;
    return { name, hits, total: single4.length, pct, warn: single4.length >= 20 && pct > 35 };
  });

  return { trackId, count: items.length, errors, nearDuplicates, biasReport };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let failed = false;
  let totalItems = 0;
  let worstBias = 0;
  for (const pack of ALL_PACKS) {
    const res = validatePack(pack.trackId, pack.questions);
    totalItems += res.count;
    const maxBias = Math.max(...res.biasReport.map((b) => b.pct));
    if (maxBias > worstBias) worstBias = maxBias;
    for (const b of res.biasReport) {
      if (b.warn) {
        console.warn(`  [${pack.trackId}] WARN BIAS: ${b.name} = ${b.pct}% (${b.hits}/${b.total})`);
        failed = true;
      }
    }
    if (res.errors.length > 0) {
      console.error(`  [${pack.trackId}] STRUCTURAL ERRORS:`, res.errors.slice(0, 5));
      failed = true;
    }
    if (res.nearDuplicates.length > 0) {
      console.error(`  [${pack.trackId}] NEAR DUPLICATES:`, res.nearDuplicates.slice(0, 5));
      failed = true;
    }
  }
  if (failed) process.exit(1);
  console.log(
    `ALL ${ALL_PACKS.length} TRACK PACKS (${totalItems} bilingual items, worst bias ${worstBias}%) PASSED STRUCTURAL, DUPLICATE & BIAS GATES.`
  );
}
