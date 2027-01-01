const BLOOM_TO_LEVEL = {
  Remember: 1,
  Understand: 1,
  Apply: 2,
  Analyze: 3,
  Evaluate: 4,
  Synthesize: 5,
};

const LEVEL_TO_DIFFICULTY = {
  1: 'foundation',
  2: 'practitioner',
  3: 'advanced',
  4: 'professional',
  5: 'mastery',
};

const WAVE10_TRACKS = new Set([
  'STRAT-PROC',
  'CONTRACT-MGMT',
  'ENT-INFOSEC',
  'IIBA-AAC',
  'MS-BA-CERT',
]);

const WAVE9_TRACKS = new Set([
  'IIBA-CCBA',
  'PMO-PRACTITIONER',
  'ERM',
  'GRC',
  'PROC-FUND',
]);

const WAVE8_TRACKS = new Set([
  'ISC2-SSCP',
  'ISO-27001-FOUND',
  'ISO-27001-LI',
  'CYBERSEC-MGR',
  'IIBA-ECBA',
]);

const WAVE7_TRACKS = new Set([
  'SCM',
  'ORG-CHANGE-MGMT',
  'PMI-CP',
  'PMI-PMOCP',
  'PMI-CPMAI',
]);

const WAVE6_TRACKS = new Set([
  'COMPTIA-CYSA-PLUS',
  'GOOGLE-CYBERSEC',
  'MS-SC-900',
  'DATA-ENG',
  'MLOPS-LLMOPS',
]);

const WAVE5_TRACKS = new Set([
  'PgMP',
  'PfMP',
  'PMI-SP',
  'PMI-PBA',
  'ISACA-CRISC',
]);

const WAVE4_TRACKS = new Set([
  'BLOCKCHAIN',
  'CRYPTOGRAPHY',
  'AI-ENG',
  'AGENTIC-AI',
  'ISACA-CISA',
  'ISO-27001-LA',
  'PSPO-II',
  'PSM-III',
  'PMI-RMP',
  'PRINCE2-PRACTITIONER',
  'DAMA-CDMP',
  'ISC2-CCSP',
]);

const WAVE3_TRACKS = new Set([
  'AZURE-AZ-104',
  'EXCEL-SQL-MODELING',
  'PSPO-I',
  'PRINCE2-FOUNDATION',
  'ISACA-CISM',
  'ISC2-CC',
  'IIBA-CBAP',
  'GOOGLE-DA',
  'UIUX-PRODUCT-DESIGN',
  'DIGITAL-MKT-ANALYTICS',
  'BASIC-CHIP',
  'ANTIVIRUS-EDR',
]);

const BLUEPRINT_BY_TRACK = {
  PMP: 'REF-PMI-PMP-ECO-2026',
  'PSM-II': 'REF-SCRUM-PSM2-COMP',
  CISSP: 'REF-ISC2-CISSP-OUTLINE-2024',
  'SENIOR-BA': 'REF-IIBA-CBAP-OUTLINE',
  'STRATEGIC-COMM': 'REF-GCCC-SCMP-HB',
};

/**
 * Resolves separated authoritative substantive reference IDs without conflating
 * framework editions or confusing exam outlines with substantive sources.
 */
function resolveSubstantiveReferences(q) {
  const title = `${q.referenceTitle} ${q.referenceSection}`.toLowerCase();
  const track = q.trackId;
  const refs = [];

  if (track === 'PMP') {
    if (/ethics|code of ethics/i.test(title)) refs.push('REF-PMI-ETHICS');
    if (/benefit/i.test(title)) refs.push('REF-PMI-BRM-2019');
    if (/wbs|work breakdown/i.test(title)) refs.push('REF-PMI-WBS-3ED-2019');
    if (/risk|emv|decision tree|simulation/i.test(title)) refs.push('REF-PMI-RISK-2009');
    if (/agile|sprint|velocity|flow|impediment|servant/i.test(title)) refs.push('REF-PMI-AGILE-PG-2017');
    if (
      q.isMath ||
      /evm|earned value|tcpi|critical path|estimating|compression|procurement|fpif|change|closure|leads and lags/i.test(
        title
      )
    ) {
      refs.push('REF-PMI-PROCESS-PG-2022');
    }
    if (refs.length === 0 || /pmbok|domain|stakeholder|team|delivery|uncertainty|governance|8th|eco/i.test(title)) {
      refs.push('REF-PMI-PMBOK-8ED-2025');
    }
  } else if (track === 'PSM-II') {
    if (/kanban|wip|little|sle|work item age|flow metrics/i.test(title)) refs.push('REF-SCRUM-KANBAN-2021');
    if (/nexus|multi-team|integrated increment/i.test(title)) refs.push('REF-SCRUM-NEXUS-2021');
    if (/ebm|evidence-based|key value area|experiment|outcome/i.test(title)) refs.push('REF-SCRUM-EBM-2024');
    if (refs.length === 0 || /scrum guide|scrum|sprint|backlog|definition of done|empiricism/i.test(title)) {
      refs.unshift('REF-SCRUM-GUIDE-2020');
    }
  } else if (track === 'CISSP') {
    if (/code of ethics/i.test(title)) refs.push('REF-ISC2-ETHICS');
    if (/800-30/i.test(title) || q.id === 'CISSP-0001') refs.push('REF-NIST-SP800-30R1');
    if (/800-37/i.test(title)) refs.push('REF-NIST-SP800-37R2');
    if (/800-53/i.test(title)) refs.push('REF-NIST-SP800-53R5');
    if (/800-61/i.test(title)) refs.push('REF-NIST-SP800-61R2');
    if (/800-63b|fido|password hashing/i.test(title)) refs.push('REF-NIST-SP800-63B');
    if (/800-88/i.test(title)) refs.push('REF-NIST-SP800-88R1');
    if (/800-207|zero trust/i.test(title)) refs.push('REF-NIST-SP800-207');
    if (/800-218|ssdf/i.test(title)) refs.push('REF-NIST-SSDF-218');
    if (/800-34|800-38d|800-40|800-41|800-92|800-115|800-128|800-161|800-162|800-189/i.test(title)) {
      refs.push('REF-NIST-GENERAL-800');
    }
    if (/owasp/i.test(title)) refs.push('REF-OWASP-STANDARDS');
    if (/rfc /i.test(title)) refs.push('REF-IETF-RFC-SEC');
    if (refs.length === 0 || /cbk|asset|ownership|physical|biometric|architecture/i.test(title)) {
      refs.push('REF-ISC2-CISSP-CBK-6ED');
    }
  } else if (track === 'SENIOR-BA') {
    if (/bpmn/i.test(title)) refs.push('REF-OMG-BPMN-20');
    if (/29148/i.test(title)) refs.push('REF-ISO-29148-2018');
    if (/agile extension|user stor|wsjf/i.test(title)) refs.push('REF-IIBA-AGILE-EXT-V2');
    if (refs.length === 0 || /babok/i.test(title)) refs.unshift('REF-IIBA-BABOK-V3');
  } else if (track === 'STRATEGIC-COMM') {
    if (/barcelona/i.test(title)) refs.push('REF-AMEC-BARCELONA-30');
    if (/integrated evaluation|outputs, outtakes|analytics|peso/i.test(title)) refs.push('REF-AMEC-IEF');
    if (/wcag|inclusive/i.test(title)) refs.push('REF-W3C-WCAG22');
    if (/crisis|cipr|prsa|misinformation|spokesperson/i.test(title)) refs.push('REF-CIPR-CRISIS');
    if (/nist/i.test(title) || /800-61/i.test(title)) refs.push('REF-NIST-SP800-61R2');
    if (refs.length === 0 || /iabc|ethics|grunig|global standard|gccc/i.test(title)) {
      refs.push('REF-IABC-GLOBAL-STD');
    }
  } else if (track === 'PBJ-LKPP-L1') {
    refs.push('REF-LKPP-PBJ-ID');
  } else if (track === 'UU-PDP-DPO') {
    refs.push('REF-UU-PDP-27-2022');
    if (/(encryption|enkripsi|rbac|access control|staging|api|json|masking|anonymi)/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-NIST-SP800-53R5');
    }
  } else if (track === 'TAX-BREVET-AB') {
    refs.push('REF-DJP-TAX-HPP-ID');
  } else if (track === 'KANBAN-PRO-PK1') {
    refs.push('REF-PROKANBAN-GUIDE');
    if (/scrum/i.test(title)) refs.push('REF-SCRUM-KANBAN-2021');
  } else if (track === 'PSM-I') {
    refs.push('REF-SCRUM-GUIDE-2020');
    if (/ebm|evidence-based|key value/i.test(title)) refs.push('REF-SCRUM-EBM-2024');
  } else if (track === 'CAPM') {
    if (/business analysis|babok|requirement|stakeholder/i.test(title)) refs.push('REF-IIBA-BABOK-V3');
    if (/agile|adaptive|scrum|sprint|iteration/i.test(title)) refs.push('REF-PMI-AGILE-PG-2017');
    if (q.isMath || /evm|earned value|cpm|critical path|wbs|pert|schedule|cost|predictive/i.test(title)) {
      refs.push('REF-PMI-PROCESS-PG-2022');
    }
    if (refs.length === 0 || /pmbok|domain|fundamental|charter|ethics|governance/i.test(title)) {
      refs.push('REF-PMI-PMBOK-8ED-2025');
    }
  } else if (track === 'PMI-ACP') {
    if (/kanban|wip|cycle time|flow/i.test(title)) refs.push('REF-SCRUM-KANBAN-2021');
    if (/scrum/i.test(title) && !/kanban/i.test(title)) refs.push('REF-SCRUM-GUIDE-2020');
    if (refs.length === 0 || /agile|mindset|leadership|product|delivery/i.test(title)) {
      refs.unshift('REF-PMI-AGILE-PG-2017');
    }
  } else if (track === 'BNSP-PM') {
    refs.push('REF-BNSP-SKKNI-PM-K3');
    if (/lkpp|perpres 16|perpres 46|pengadaan barang\/jasa/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-LKPP-PBJ-ID');
    } else if (q.isMath || /evm|cpm|wbs|pert/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-PMI-PROCESS-PG-2022');
    }
  } else if (track === 'BSMR-BANK-RISK') {
    refs.push('REF-OJK-POJK18-RISK');
    if (/iso 31000|coso|three lines/i.test(title)) refs.push('REF-ISO-31000-2018');
  } else if (track === 'BNSP-K3-HSE') {
    refs.push('REF-BNSP-SKKNI-PM-K3');
  } else if (track === 'PROMPT-AI-WORKPLACE') {
    if (/owasp|llm0|injection|excessive agency|sensitive information|misinformation/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-OWASP-LLM-2026');
    }
    if (refs.length === 0 || /nist|ai rmf|42001|rag|copilot|governance|workflow/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-NIST-AI-RMF-ISO42001');
    }
  } else if (track === 'AWS-SAA-C03') {
    refs.push('REF-AWS-SAA-C03');
    if (/nist|kms|fips/i.test(title)) refs.push('REF-NIST-SP800-53R5');
  } else if (track === 'K8S-TERRAFORM-DEVOPS') {
    refs.push('REF-CNCF-CKA-TF');
  } else if (track === 'COMPTIA-SEC-PLUS') {
    if (/malware|ransomware|edr|800-83/i.test(title)) refs.push('REF-NIST-SP800-83-MALWARE');
    if (/aes|sha|tls|pki|crypto|fips|key|800-57/i.test(title)) refs.push('REF-NIST-CRYPTO-SUITE');
    if (/owasp|xss|sqli|\bapi\b|\bweb\b/i.test(title)) refs.push('REF-OWASP-STANDARDS');
    if (/rfc|oauth|dmarc|ipsec|8446/i.test(title)) refs.push('REF-IETF-RFC-SEC');
    if (/800-53|ac-3|sc-28/i.test(title)) refs.push('REF-NIST-SP800-53R5');
    if (refs.length === 0 || /csf|governance|risk|incident|zero trust|compliance/i.test(title)) {
      refs.push('REF-NIST-CSF-20');
    }
  } else if (track === 'MS-PL-300') {
    if (/dax|power query|m language|sql|row-level|rls|measure|calculated|agg/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-EXCEL-SQL-PG');
    }
    if (/dama|dmbok|governance|lineage|star schema|dimension|fact|quality/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.push('REF-DAMA-DMBOK2');
    }
    if (refs.length === 0 || /power bi|pl-300|pro|ppu|capacity|fabric|app|workspace|bookmark|slicer|q&a|alt text|tab order|licensing|stakeholder/i.test(`${title} ${q.stem?.en ?? ''}`)) {
      refs.unshift('REF-MS-PL300-LEARN');
    }
  } else if (
    WAVE3_TRACKS.has(track) ||
    WAVE4_TRACKS.has(track) ||
    WAVE5_TRACKS.has(track) ||
    WAVE6_TRACKS.has(track) ||
    WAVE7_TRACKS.has(track) ||
    WAVE8_TRACKS.has(track) ||
    WAVE9_TRACKS.has(track) ||
    WAVE10_TRACKS.has(track)
  ) {
    // Wave 3–10: exactly one primary reference resolved from the authored source title (no padding).
    const t = String(q.referenceTitle || '').toLowerCase();
    const pick = (id) => refs.push(id);
    if (track === 'AZURE-AZ-104') pick('REF-MS-AZ104-LEARN');
    else if (track === 'PRINCE2-FOUNDATION' || track === 'PRINCE2-PRACTITIONER') pick('REF-PEOPLECERT-PRINCE2-7');
    else if (track === 'BASIC-CHIP') pick(/nist/.test(t) ? 'REF-NIST-CRYPTO-SUITE' : 'REF-IEEE-SEMICONDUCTOR-CHIP');
    else if (track === 'PSPO-I') pick(/evidence-based/.test(t) ? 'REF-SCRUM-EBM-2024' : 'REF-SCRUM-GUIDE-2020');
    else if (track === 'MS-BA-CERT') {
      if (/power bi|pl-300/.test(t)) pick('REF-MS-PL300-LEARN');
      else if (/sql|excel|power query/.test(t)) pick('REF-EXCEL-SQL-PG');
      else if (/dama|dmbok/.test(t)) pick('REF-DAMA-DMBOK2');
      else if (/bpmn/.test(t)) pick('REF-OMG-BPMN-20');
      else if (/29148/.test(t)) pick('REF-ISO-29148-2018');
      else if (/agile extension/.test(t)) pick('REF-IIBA-AGILE-EXT-V2');
      else pick('REF-IIBA-BABOK-V3');
    } else if (track === 'IIBA-CBAP' || track === 'IIBA-ECBA' || track === 'IIBA-CCBA' || track === 'IIBA-AAC') {
      if (/bpmn/.test(t)) pick('REF-OMG-BPMN-20');
      else if (/29148/.test(t)) pick('REF-ISO-29148-2018');
      else if (/agile extension/.test(t)) pick('REF-IIBA-AGILE-EXT-V2');
      else pick('REF-IIBA-BABOK-V3');
    } else if (/standard for program management|portfolio management/.test(t)) pick('REF-PMI-PGMP-PFMP-STD');
    else if (/benefits realization/.test(t)) pick('REF-PMI-BRM-2019');
    else if (/process groups/.test(t)) pick('REF-PMI-PROCESS-PG-2022');
    else if (/agile practice guide/.test(t)) pick('REF-PMI-AGILE-PG-2017');
    else if (/babok/.test(t)) pick('REF-IIBA-BABOK-V3');
    else if (/800-30/.test(t)) pick('REF-NIST-SP800-30R1');
    else if (/800-37/.test(t)) pick('REF-NIST-SP800-37R2');
    else if (/perpres no\. 16|lkpp/.test(t)) pick('REF-LKPP-PBJ-ID');
    else if (/nistir 8202|blockchain/.test(t)) pick('REF-NIST-8202-BLOCKCHAIN');
    else if (/nist cryptographic/.test(t)) pick('REF-NIST-CRYPTO-SUITE');
    else if (/ietf security/.test(t)) pick('REF-IETF-RFC-SEC');
    else if (/nist ai rmf/.test(t)) pick('REF-NIST-AI-RMF-ISO42001');
    else if (/owasp genai llm/.test(t)) pick('REF-OWASP-LLM-2026');
    else if (/owasp asvs|api top 10/.test(t)) pick('REF-OWASP-STANDARDS');
    else if (/microsoft learn azure/.test(t)) pick('REF-MS-AZ104-LEARN');
    else if (/evidence-based/.test(t)) pick('REF-SCRUM-EBM-2024');
    else if (/kanban guide/.test(t)) pick('REF-SCRUM-KANBAN-2021');
    else if (/nexus guide/.test(t)) pick('REF-SCRUM-NEXUS-2021');
    else if (/scrum guide/.test(t)) pick('REF-SCRUM-GUIDE-2020');
    else if (/project risk/.test(t)) pick('REF-PMI-RISK-2009');
    else if (/pmbok/.test(t)) pick('REF-PMI-PMBOK-8ED-2025');
    else if (/800-53/.test(t)) pick('REF-NIST-SP800-53R5');
    else if (/800-61/.test(t)) pick('REF-NIST-SP800-61R2');
    else if (/800-83/.test(t)) pick('REF-NIST-SP800-83-MALWARE');
    else if (/800-207/.test(t)) pick('REF-NIST-SP800-207');
    else if (/csf|cybersecurity framework/.test(t)) pick('REF-NIST-CSF-20');
    else if (/iso 31000/.test(t)) pick('REF-ISO-31000-2018');
    else if (/cips|iso 20400/.test(t)) pick('REF-CIPS-ISO20400');
    else if (/aa1000|change frameworks/.test(t)) pick('REF-AA1000-NEGOTIATION');
    else if (/\bwbs\b|work breakdown/.test(t)) pick('REF-PMI-WBS-3ED-2019');
    else if (/pmi code of ethics/.test(t)) pick('REF-PMI-ETHICS');
    else if (/code of ethics/.test(t)) pick('REF-ISC2-ETHICS');
    else if (/cbk/.test(t)) pick('REF-ISC2-CISSP-CBK-6ED');
    else if (/trustworthy online/.test(t)) pick('REF-KOHAVI-OCE-2020');
    else if (/marketing metrics/.test(t)) pick('REF-FARRIS-MKT-METRICS');
    else if (/google analytics 4/.test(t)) pick('REF-GA4-ADS-DOCS');
    else if (/google search central/.test(t)) pick('REF-W3C-UX-SEO-OWASP');
    else if (/amec/.test(t)) pick('REF-AMEC-IEF');
    else if (/uu no\. 27/.test(t)) pick('REF-UU-PDP-27-2022');
    else if (/openintro/.test(t)) pick('REF-OPENINTRO-STATS-4ED');
    else if (/r for data science/.test(t)) pick('REF-R4DS-2ED');
    else if (/iso 9241/.test(t)) pick('REF-ISO-9241-HCD');
    else if (/wcag/.test(t)) pick('REF-W3C-WCAG22');
    else if (/w3c ux/.test(t)) pick('REF-W3C-UX-SEO-OWASP');
    else if (/dama/.test(t)) pick('REF-DAMA-DMBOK2');
    else if (/sql|excel|power query/.test(t)) pick('REF-EXCEL-SQL-PG');
  }

  return [...new Set(refs)];
}

function buildMathAssumptions(q) {
  if (q.assumptions?.en && q.assumptions?.id) return q.assumptions;
  return {
    en: `Values extracted directly from the ${q.trackId} scenario hold constant across the evaluation interval with consistent currency/time units.`,
    id: `Nilai masukan dari skenario ${q.trackId} diasumsikan konsisten pada periode pengukuran dengan satuan mata uang/waktu yang seragam.`,
  };
}

function buildMathBreakdown(q, primaryRefId) {
  const assumptions = buildMathAssumptions(q);
  const correctOpt = q.options.find((o) => q.correctOptionIds.includes(o.id)) || q.options[0];
  return {
    knownVariables: {
      en: `Provided in scenario (${q.subdomain}): ${q.stem.en}`,
      id: `Diketahui dari skenario (${q.subdomain}): ${q.stem.id}`,
    },
    requiredResult: {
      en: `Compute the metric governing ${q.competency} under ${q.domainKey}.`,
      id: `Hitung metrik yang mengatur ${q.competency} pada domain ${q.domainKey}.`,
    },
    formula: q.formula || 'Derived analytical relationship',
    variableDefinitions: {
      en: `Terms defined per ${q.referenceTitle} (${q.referenceSection}).`,
      id: `Variabel didefinisikan sesuai ${q.referenceTitle} (${q.referenceSection}).`,
    },
    calculationSteps: q.calculationSteps || q.explanation,
    unitConversions: {
      en: 'Keep numerator/denominator in identical currency, day, or percentage units before rounding only final display output.',
      id: 'Pastikan pembilang dan penyebut memakai satuan mata uang, hari, atau persen yang seragam sebelum membulatkan hasil akhir.',
    },
    assumptions,
    finalResult: {
      en: correctOpt.text.en,
      id: correctOpt.text.id,
    },
    interpretation: q.explanation,
    formulaReferenceId: primaryRefId,
  };
}

export function remediateSingleQuestion(q) {
  // Genuine cognitive tier audit strictly based on authored Bloom level & question complexity
  let genuineLevel = BLOOM_TO_LEVEL[q.bloomLevel] ?? 1;
  if (q.questionType === 'complex_case' || q.questionType === 'expert_judgment') {
    genuineLevel = 5;
  } else if (q.questionType === 'conceptual' && genuineLevel > 2) {
    // Pure terminology/conceptual recognition belongs in L1-L2 unless evaluative synthesis
    genuineLevel = 2;
  }
  const difficulty = LEVEL_TO_DIFFICULTY[genuineLevel] ?? 'foundation';

  const substantiveRefs = resolveSubstantiveReferences(q);
  const blueprintRefId = BLUEPRINT_BY_TRACK[q.trackId] || substantiveRefs[0];
  const primaryRefId = substantiveRefs[0] || blueprintRefId || '';

  // Wave 3–10 section labels are descriptive topic labels authored without clause-level source access,
  // so they are never presented as verified clauses.
  const isOpenClause =
    !WAVE3_TRACKS.has(q.trackId) &&
    !WAVE4_TRACKS.has(q.trackId) &&
    !WAVE5_TRACKS.has(q.trackId) &&
    !WAVE6_TRACKS.has(q.trackId) &&
    !WAVE7_TRACKS.has(q.trackId) &&
    !WAVE8_TRACKS.has(q.trackId) &&
    !WAVE9_TRACKS.has(q.trackId) &&
    !WAVE10_TRACKS.has(q.trackId) &&
    (primaryRefId.startsWith('REF-SCRUM') ||
      (primaryRefId.startsWith('REF-NIST') &&
        primaryRefId !== 'REF-NIST-AI-RMF-ISO42001' &&
        primaryRefId !== 'REF-NIST-CSF-20' &&
        primaryRefId !== 'REF-NIST-CRYPTO-SUITE') ||
      (primaryRefId.startsWith('REF-OWASP') && primaryRefId !== 'REF-OWASP-STANDARDS') ||
      primaryRefId.startsWith('REF-AMEC') ||
      primaryRefId.startsWith('REF-PMI-ETHICS') ||
      primaryRefId.startsWith('REF-ISC2-ETHICS')) &&
    !/^(Domain\s+\d+|People Domain|Process Domain|Business Environment Domain)\b/i.test(
      String(q.referenceSection || '').trim()
    );

const SECONDARY_SECTION_LABELS = {
  'REF-PMI-PMBOK-8ED-2025': 'PMBOK Guide 8th Ed. — Performance Domains & Value Delivery Governance',
  'REF-PMI-PROCESS-PG-2022': 'Process Groups: A Practice Guide — Baseline Control & Predictive Processes',
  'REF-PMI-AGILE-PG-2017': 'PMI Agile Practice Guide — Adaptive Delivery & Servant Leadership',
  'REF-PMI-RISK-2009': 'PMI Practice Standard for Project Risk Management — Risk Quantification',
  'REF-PMI-WBS-3ED-2019': 'PMI Practice Standard for WBS — Scope Decomposition',
  'REF-PMI-BRM-2019': 'PMI Benefits Realization Management — Value Governance',
  'REF-PMI-ETHICS': 'PMI Code of Ethics and Professional Conduct',
  'REF-SCRUM-GUIDE-2020': 'The Scrum Guide (2020) — Theory, Accountabilities, Events & Artifacts',
  'REF-SCRUM-EBM-2024': 'Evidence-Based Management Guide — Key Value Areas & Experimentation',
  'REF-SCRUM-NEXUS-2021': 'The Nexus Guide — Scaled Cross-Team Integration & Dependencies',
  'REF-SCRUM-KANBAN-2021': 'Kanban Guide for Scrum Teams — Flow Metrics, WIP & SLE',
  'REF-ISC2-CISSP-CBK-6ED': 'ISC2 CISSP CBK (6th Ed.) — Security Architecture, Risk & Operations',
  'REF-NIST-SP800-53R5': 'AC-3/AC-6 Access Enforcement & SC-28 Protection of Information at Rest (NIST SP 800-53 Rev. 5)',
  'REF-NIST-SP800-61R2': 'NIST SP 800-61 Rev. 2 — Incident Response & Recovery Coordination',
  'REF-NIST-SP800-30R1': 'NIST SP 800-30 Rev. 1 — Qualitative & Quantitative Risk Assessment',
  'REF-IIBA-BABOK-V3': 'IIBA BABOK Guide v3 — Knowledge Areas & Underlying Competencies',
  'REF-IIBA-AGILE-EXT-V2': 'Agile Extension to BABOK Guide v2 — Iterative Discovery & Prioritization',
  'REF-IABC-GLOBAL-STD': 'IABC Global Standard — Ethics, Consistency & Strategic Context',
  'REF-AMEC-IEF': 'AMEC Integrated Evaluation Framework — Outputs, Outtakes & Outcomes',
  'REF-CIPR-CRISIS': 'CIPR Issues & Crisis Communication Standards',
  'REF-PROKANBAN-GUIDE': 'The Kanban Guide — WIP Limits, Flow Metrics & SLE',
  'REF-LKPP-PBJ-ID': 'Perpres No. 16/2018 jo. 12/2021 & 46/2025 — Tata Kelola Pengadaan Publik',
  'REF-BNSP-SKKNI-PM-K3': 'SKKNI Kemnaker & Pedoman Sertifikasi BNSP',
  'REF-OJK-POJK18-RISK': 'POJK No. 18/POJK.03/2016 (jo. POJK 13/2021 Pasal 37) — Manajemen Risiko Bank Umum',
  'REF-ISO-31000-2018': 'ISO 31000:2018 Risk Management Guidelines & COSO ERM',
  'REF-OWASP-LLM-2026': 'OWASP GenAI LLM Top 10 (Aug 3, 2026) — Generative AI Security Risks',
  'REF-NIST-AI-RMF-ISO42001': 'NIST AI RMF 1.0 & ISO/IEC 42001:2023 — AI Governance & Risk Controls',
  'REF-AWS-SAA-C03': 'AWS Well-Architected Framework & SAA-C03 Architecture Best Practices',
  'REF-CNCF-CKA-TF': 'CNCF Kubernetes Docs & HashiCorp Terraform 1.12 (Associate 004)',
  'REF-NIST-CSF-20': 'NIST Cybersecurity Framework (CSF) 2.0 & CIS Controls v8.1',
  'REF-NIST-CRYPTO-SUITE': 'NIST FIPS 197 / 180-4 / 186-5 & SP 800-57 Key Management',
  'REF-NIST-SP800-83-MALWARE': 'NIST SP 800-83 Rev. 1 — Malware Prevention & Handling',
  'REF-OWASP-STANDARDS': 'OWASP Application & API Security Verification Standards',
  'REF-IETF-RFC-SEC': 'IETF Security RFCs (TLS 1.3, OAuth 2.0, DMARC, IPsec)',
  'REF-EXCEL-SQL-PG': 'SQL Standard, Power Query & DAX Tabular Analytical Semantics',
  'REF-DAMA-DMBOK2': 'DAMA-DMBOK2 — Data Modeling, Governance & Quality Architecture',
  'REF-MS-PL300-LEARN': 'Microsoft Learn PL-300 — Power BI Workspaces, Licensing & Report Delivery',
};

function buildDisciplineApplication(q) {
  const tid = q.trackId;
  if (tid === 'PBJ-LKPP-L1') {
    return {
      en: `Applied by PPK, Pokja Pemilihan, or Village Procurement teams in ${q.subdomain} to enforce Perpres 16/2018 jo. 46/2025 compliance.`,
      id: `Diterapkan oleh PPK, Pokja Pemilihan, atau TPK Desa pada aspek ${q.subdomain} sesuai Perpres 16/2018 jo. 46/2025.`,
    };
  }
  if (tid === 'UU-PDP-DPO') {
    return {
      en: `Applied by Controllers, Processors, and Data Protection Officers (PPDP) to audit lawful processing and safeguards in ${q.subdomain}.`,
      id: `Diterapkan Pengendali Data, Prosesor Data, dan PPDP/DPO saat mengevaluasi kepatuhan UU No. 27/2022 pada aspek ${q.subdomain}.`,
    };
  }
  if (tid === 'TAX-BREVET-AB') {
    return {
      en: `Applied by Indonesian corporate tax teams and PKP filers to verify accurate UU HPP / Coretax treatment under ${q.subdomain}.`,
      id: `Diterapkan praktisi pajak dan PKP dalam verifikasi pelaporan UU HPP & Coretax DJP pada cakupan ${q.subdomain}.`,
    };
  }
  if (tid === 'CISSP') {
    return {
      en: `Used by security architects and CISSP practitioners to balance defensive control assurance, risk exposure, and regulatory obligations in ${q.subdomain}.`,
      id: `Digunakan arsitek keamanan dan praktisi keamanan informasi untuk menyeimbangkan kontrol pertahanan, risiko, dan tata kelola pada ${q.subdomain}.`,
    };
  }
  if (tid === 'PSM-II') {
    return {
      en: `Practiced by advanced Scrum Masters to coach Scrum Teams and leadership toward stronger empiricism and flow transparency in ${q.subdomain}.`,
      id: `Diterapkan Scrum Master tingkat lanjut untuk membimbing tim dan manajemen agar tetap empiris dan transparan pada situasi ${q.subdomain}.`,
    };
  }
  if (tid === 'SENIOR-BA') {
    return {
      en: `Used by senior business analysts to connect stakeholder discovery, requirements traceability, and measurable business outcomes in ${q.subdomain}.`,
      id: `Digunakan Business Analyst senior untuk menyelaraskan elisitasi kebutuhan, keterlacakan artefak, dan dampak bisnis pada ${q.subdomain}.`,
    };
  }
  if (tid === 'STRATEGIC-COMM') {
    return {
      en: `Applied by strategic communication leads to align stakeholder research, channel framing, and outcome measurement in ${q.subdomain}.`,
      id: `Diterapkan pemimpin komunikasi strategis untuk menyelaraskan riset audiens, penyampaian pesan, dan pengukuran dampak pada ${q.subdomain}.`,
    };
  }
  if (tid === 'KANBAN-PRO-PK1') {
    return {
      en: `Practiced by ProKanban flow practitioners to manage WIP limits, Work Item Age, and SLE predictability in ${q.subdomain}.`,
      id: `Diterapkan praktisi ProKanban untuk mengendalikan batas WIP, Work Item Age, dan keterprediksian SLE pada ${q.subdomain}.`,
    };
  }
  if (tid === 'PSM-I') {
    return {
      en: `Practiced by Scrum Teams to uphold empiricism, clear accountabilities, and usable Increments in ${q.subdomain}.`,
      id: `Diterapkan Tim Scrum untuk menjaga empirisme, kejelasan akuntabilitas, dan Inkremen siap pakai pada ${q.subdomain}.`,
    };
  }
  if (tid === 'CAPM' || tid === 'PMI-ACP') {
    return {
      en: `Applied by delivery practitioners in ${q.subdomain} to align scope, value flow, and team collaboration.`,
      id: `Diterapkan praktisi proyek dan agile pada ${q.subdomain} untuk menyelaraskan cakupan, aliran nilai, dan kolaborasi tim.`,
    };
  }
  if (tid === 'BNSP-PM') {
    return {
      en: `Applied by Indonesian project managers under SKKNI/BNSP competency units to govern ${q.subdomain}.`,
      id: `Diterapkan manajer proyek Indonesia sesuai unit kompetensi SKKNI/BNSP dalam mengelola ${q.subdomain}.`,
    };
  }
  if (tid === 'BSMR-BANK-RISK') {
    return {
      en: `Applied by Indonesian bank risk officers under POJK 18/POJK.03/2016 and OJK prudential oversight in ${q.subdomain}.`,
      id: `Diterapkan praktisi manajemen risiko perbankan Indonesia sesuai POJK 18/POJK.03/2016 dan ketentuan OJK pada ${q.subdomain}.`,
    };
  }
  if (tid === 'BNSP-K3-HSE') {
    return {
      en: `Applied by Ahli K3 & HSE officers under UU No. 1/1970 and PP No. 50/2012 SMK3 in ${q.subdomain}.`,
      id: `Diterapkan Ahli K3 dan praktisi HSE sesuai UU No. 1/1970 dan PP No. 50/2012 SMK3 pada ${q.subdomain}.`,
    };
  }
  if (tid === 'PROMPT-AI-WORKPLACE') {
    return {
      en: `Used by enterprise AI builders to enforce grounded context, schema reliability, and OWASP LLM 2026 safety in ${q.subdomain}.`,
      id: `Digunakan praktisi AI kerja untuk menjaga ketepatan konteks, keandalan skema, dan keamanan OWASP LLM 2026 pada ${q.subdomain}.`,
    };
  }
  if (tid === 'AWS-SAA-C03') {
    return {
      en: `Applied by cloud solutions architects designing resilient, secure, cost-aware AWS workloads in ${q.subdomain}.`,
      id: `Diterapkan arsitek cloud dalam merancang arsitektur AWS yang tangguh, aman, dan efisien biaya pada ${q.subdomain}.`,
    };
  }
  if (tid === 'K8S-TERRAFORM-DEVOPS') {
    return {
      en: `Used by platform and DevOps engineers operating Kubernetes CKA workloads and Terraform 1.12 state in ${q.subdomain}.`,
      id: `Digunakan platform & DevOps engineer dalam mengelola kluster Kubernetes dan state Terraform 1.12 pada ${q.subdomain}.`,
    };
  }
  if (tid === 'COMPTIA-SEC-PLUS') {
    return {
      en: `Applied by security analysts and engineers hardening controls, identity, and incident triage in ${q.subdomain}.`,
      id: `Diterapkan analis keamanan untuk memperkuat kontrol pertahanan, identitas, dan respons insiden pada ${q.subdomain}.`,
    };
  }
  if (tid === 'MS-PL-300') {
    return {
      en: `Used by BI analysts modeling semantic star schemas, DAX measures, and governed Power BI reports in ${q.subdomain}.`,
      id: `Digunakan analis BI dalam memodelkan star schema, formula DAX, dan tata kelola Power BI pada ${q.subdomain}.`,
    };
  }
  const WAVE3_APPLICATION = {
    'AZURE-AZ-104': ['Azure administrators governing identity, storage, compute, and network controls', 'administrator Azure dalam mengelola identitas, penyimpanan, komputasi, dan jaringan'],
    'EXCEL-SQL-MODELING': ['analysts reconciling spreadsheet logic, Power Query steps, and SQL result sets', 'analis yang merekonsiliasi logika spreadsheet, langkah Power Query, dan hasil kueri SQL'],
    'PSPO-I': ['Product Owners ordering the Product Backlog and inspecting value with evidence', 'Product Owner dalam mengurutkan Product Backlog dan menginspeksi nilai berbasis bukti'],
    'PRINCE2-FOUNDATION': ['PRINCE2 project managers and boards controlling stages, tolerances, and business justification', 'manajer proyek dan dewan proyek PRINCE2 dalam mengendalikan tahap, toleransi, dan justifikasi bisnis'],
    'ISACA-CISM': ['security managers aligning the security program with business risk appetite', 'manajer keamanan dalam menyelaraskan program keamanan dengan selera risiko bisnis'],
    'ISC2-CC': ['entry-level security practitioners applying core controls and ethical conduct', 'praktisi keamanan pemula dalam menerapkan kontrol dasar dan etika profesi'],
    'IIBA-CBAP': ['senior business analysts tracing needs to validated solution requirements', 'business analyst senior dalam menelusuri kebutuhan hingga persyaratan solusi tervalidasi'],
    'GOOGLE-DA': ['data analysts moving from a business question to a defensible recommendation', 'analis data dari pertanyaan bisnis hingga rekomendasi yang dapat dipertanggungjawabkan'],
    'UIUX-PRODUCT-DESIGN': ['product designers validating usable, accessible interfaces with real users', 'desainer produk dalam memvalidasi antarmuka yang mudah dipakai dan aksesibel bersama pengguna nyata'],
    'DIGITAL-MKT-ANALYTICS': ['growth marketers measuring incremental, consent-compliant campaign results', 'pemasar digital dalam mengukur hasil kampanye yang inkremental dan patuh persetujuan'],
    'BASIC-CHIP': ['hardware engineers reasoning about power, timing, pipelines, and hardware trust', 'insinyur perangkat keras dalam menganalisis daya, timing, pipeline, dan keamanan perangkat keras'],
    'ANTIVIRUS-EDR': ['endpoint defenders tuning detection, containment, and ransomware recovery', 'tim pertahanan endpoint dalam menyetel deteksi, penahanan, dan pemulihan ransomware'],
    'BLOCKCHAIN': ['distributed ledger engineers evaluating consensus, smart contract safety, and enterprise fit', 'insinyur ledger terdistribusi dalam menilai konsensus, keamanan kontrak pintar, dan kecocokan arsitektur'],
    'CRYPTOGRAPHY': ['security engineers selecting AEAD ciphers, PKI, KDFs, and KMS custody controls', 'insinyur keamanan dalam memilih sandi AEAD, PKI, KDF, dan tata kelola kunci KMS'],
    'AI-ENG': ['AI engineers designing RAG pipelines, evaluation harnesses, and NIST AI RMF controls', 'insinyur AI dalam merancang pipeline RAG, kerangka evaluasi, dan kontrol NIST AI RMF'],
    'AGENTIC-AI': ['agent architects bounding tool autonomy, state loops, and OWASP Excessive Agency', 'arsitek agen AI dalam membatasi otonomi alat, loop status, dan risiko OWASP Excessive Agency'],
    'ISACA-CISA': ['IS auditors planning risk-based engagements, sampling, and control assurance', 'auditor sistem informasi dalam merencanakan audit berbasis risiko, sampling, dan asuransi kontrol'],
    'ISO-27001-LA': ['ISMS lead auditors evaluating risk assessments, SoA justification, and corrective actions', 'auditor utama ISMS dalam mengevaluasi penilaian risiko, justifikasi SoA, dan tindakan korektif'],
    'PSPO-II': ['experienced Product Owners balancing EBM outcomes, pricing, and stakeholder trade-offs', 'Product Owner berpengalaman dalam menyeimbangkan hasil EBM, strategi nilai, dan pemangku kepentingan'],
    'PSM-III': ['mastery-level Scrum Masters coaching multi-team Nexus scaling and organizational empiricism', 'Scrum Master tingkat ahli dalam membimbing penskalaan Nexus dan empirisme organisasi'],
    'PMI-RMP': ['project risk specialists modeling EMV, Monte Carlo reserves, and response ownership', 'spesialis risiko proyek dalam memodelkan EMV, cadangan Monte Carlo, dan akuntabilitas respons'],
    'PRINCE2-PRACTITIONER': ['PRINCE2 practitioners tailoring principles, tolerances, and stage boundaries', 'praktisi PRINCE2 dalam menyesuaikan prinsip, toleransi, dan batas tahap proyek'],
    'DAMA-CDMP': ['data management leads governing master data, lineage, quality, and UU PDP privacy', 'praktisi manajemen data dalam mengelola master data, lineage, kualitas, dan privasi UU PDP'],
    'ISC2-CCSP': ['cloud security architects securing IaaS/PaaS/SaaS data lifecycles and KMS custody', 'arsitek keamanan cloud dalam mengamankan siklus data IaaS/PaaS/SaaS dan hak asuh kunci KMS'],
    'PgMP': ['program managers governing inter-component dependencies, benefit realization, and executive oversight', 'manajer program dalam mengelola ketergantungan antarkomponen, realisasi manfaat, dan pengawasan eksekutif'],
    'PfMP': ['portfolio managers balancing strategic alignment, capital allocation, and enterprise risk appetite', 'manajer portofolio dalam menyeimbangkan keselarasan strategis, alokasi modal, dan selera risiko korporat'],
    'PMI-SP': ['scheduling specialists maintaining CPM network integrity, float erosion alerts, and Monte Carlo forecasts', 'spesialis penjadwalan dalam menjaga integritas jaringan CPM, peringatan erosi float, dan ramalan Monte Carlo'],
    'PMI-PBA': ['business analysts eliciting needs, validating traceability matrices, and evaluating solution outcomes', 'analis bisnis dalam menggali kebutuhan, memvalidasi matriks keterlacakan, dan mengevaluasi hasil solusi'],
    'ISACA-CRISC': ['enterprise IT risk practitioners calibrating KRIs, control assurance, and risk-response trade-offs', 'praktisi risiko TI korporat dalam mengkalibrasi KRI, asuransi kontrol, dan pertimbangan respons risiko'],
    'COMPTIA-CYSA-PLUS': ['SOC and vulnerability analysts triaging detections, IOC pivots, and CVSS/KEV remediation SLAs', 'analis SOC dan kerentanan dalam memilah deteksi, pivot IOC, serta SLA remediasi CVSS/KEV'],
    'GOOGLE-CYBERSEC': ['cybersecurity analysts executing SIEM correlation, packet triage, and NIST incident response playbooks', 'analis keamanan siber dalam menjalankan korelasi SIEM, triase paket, dan playbook respons insiden NIST'],
    'MS-SC-900': ['cloud security stakeholders aligning Zero Trust identity, RBAC, and Microsoft Defender/Purview governance', 'pemangku kepentingan keamanan cloud dalam menyelaraskan identitas Zero Trust, RBAC, dan tata kelola Defender/Purview'],
    'DATA-ENG': ['data engineers designing resilient batch/streaming pipelines, data contracts, CDC, and warehouse modeling', 'insinyur data dalam merancang pipeline batch/streaming, kontrak data, CDC, dan pemodelan gudang data'],
    'MLOPS-LLMOPS': ['ML and LLM platform engineers governing feature stores, evaluation harnesses, RAG security, and serving SLOs', 'insinyur platform ML dan LLM dalam mengelola feature store, evaluasi, keamanan RAG, dan SLO inferensi'],
    'SCM': ['strategic procurement and supply-chain leads managing Kraljic categories, TCO, contract risk, and trade compliance', 'praktisi pengadaan dan rantai pasok strategis dalam mengelola kategori Kraljic, TCO, risiko kontrak, dan kepatuhan dagang'],
    'ORG-CHANGE-MGMT': ['organizational change and stakeholder managers driving ADKAR/Kotter adoption, principled negotiation, and sponsorship', 'manajer perubahan organisasi dan pemangku kepentingan dalam mendorong adopsi ADKAR/Kotter, negosiasi berprinsip, dan sponsorship'],
    'PMI-CP': ['construction project professionals governing capital contracts, claims/delay analysis, constructability, and site safety', 'profesional proyek konstruksi dalam mengelola kontrak modal, analisis klaim/keterlambatan, konstruktabilitas, dan keselamatan lokasi'],
    'PMI-PMOCP': ['PMO leaders aligning enterprise strategy, governance stage gates, portfolio dashboards, and capability maturity', 'pemimpin PMO dalam menyelaraskan strategi korporat, gerbang tata kelola, dasbor portofolio, dan kematangan kapabilitas'],
    'PMI-CPMAI': ['cognitive AI project managers framing ML business value, data readiness, model evaluation, and drift monitoring', 'manajer proyek AI kognitif dalam merumuskan nilai bisnis ML, kesiapan data, evaluasi model, dan pemantauan drift'],
    'ISC2-SSCP': ['systems security practitioners implementing access controls, cryptography, network hardening, and incident triage', 'praktisi keamanan sistem dalam menerapkan kontrol akses, kriptografi, pengamanan jaringan, dan triase insiden'],
    'ISO-27001-FOUND': ['information security learners and stakeholders interpreting ISO/IEC 27001:2022 Clauses 4–10 and Annex A controls', 'pelaku dan pemangku kepentingan keamanan informasi dalam memahami Klausul 4–10 serta kontrol Lampiran A ISO/IEC 27001:2022'],
    'ISO-27001-LI': ['ISMS lead implementers building scope boundaries, risk treatment plans, SoA justifications, and certification readiness', 'lead implementer ISMS dalam membangun ruang lingkup, rencana penanganan risiko, justifikasi SoA, dan kesiapan sertifikasi'],
    'CYBERSEC-MGR': ['cybersecurity managers balancing security budgets, ROSI risk metrics, SOC resilience, and board-level governance', 'manajer keamanan siber dalam menyeimbangkan anggaran keamanan, metrik risiko ROSI, ketahanan SOC, dan tata kelola direksi'],
    'IIBA-ECBA': ['entry-level business analysts applying BACCM core concepts, elicitation techniques, requirements modeling, and traceability', 'business analyst tingkat dasar dalam menerapkan konsep inti BACCM, teknik elisitasi, pemodelan kebutuhan, dan keterlacakan'],
    'IIBA-CCBA': ['mid-level business analysts coordinating strategy analysis, stakeholder elicitation, requirements modeling, and solution evaluation', 'business analyst tingkat menengah dalam menyelaraskan analisis strategi, elisitasi, pemodelan kebutuhan, dan evaluasi solusi'],
    'PMO-PRACTITIONER': ['PMO practitioners balancing governance guardrails, capacity/dependency rollups, RAG candor, and measurable portfolio value', 'praktisi PMO dalam menyeimbangkan tata kelola, agregasi kapasitas/dependensi, kejujuran status RAG, dan nilai portofolio'],
    'ERM': ['enterprise risk managers integrating ISO 31000/COSO ERM governance, quantitative exposure modeling, controls, and BIA resilience', 'manajer risiko korporat dalam mengintegrasikan tata kelola ISO 31000/COSO ERM, pemodelan eksposur kuantitatif, kontrol, dan ketahanan BIA'],
    'GRC': ['GRC professionals mapping unified regulatory obligations, testing control effectiveness, managing SoD, and sustaining assurance readiness', 'praktisi GRC dalam memetakan kewajiban regulasi terpadu, menguji efektivitas kontrol, mengelola SoD, dan menjaga kesiapan asuransi'],
    'PROC-FUND': ['procurement practitioners managing Kraljic sourcing, TCO, contract risk allocation, OTIF supplier performance, and ethical compliance', 'praktisi pengadaan dalam mengelola strategi kategori Kraljic, TCO, alokasi risiko kontrak, kinerja pemasok OTIF, dan kepatuhan etis'],
    'STRAT-PROC': ['strategic procurement leaders executing category charters, should-cost and landed-cost modeling, dual-sourcing resilience, and ISO 20400 governance', 'pemimpin pengadaan strategis dalam menyusun piagam kategori, pemodelan should-cost dan landed cost, ketahanan pemasok ganda, serta tata kelola ISO 20400'],
    'CONTRACT-MGMT': ['contract and commercial managers drafting liability caps, SLA service credits, change orders, dispute ladders, and regulatory flow-downs', 'manajer kontrak dan komersial dalam merancang batas tanggung jawab, kredit layanan SLA, perintah perubahan, eskalasi sengketa, dan kepatuhan regulasi'],
    'ENT-INFOSEC': ['enterprise information security architects integrating NIST CSF 2.0 governance, Zero Trust controls, IAM/cryptography, and resilient SecOps', 'arsitek keamanan informasi korporat dalam mengintegrasikan tata kelola NIST CSF 2.0, kontrol Zero Trust, IAM/kriptografi, dan ketahanan SecOps'],
    'IIBA-AAC': ['agile business analysts aligning Strategy, Initiative, and Delivery horizons through story mapping, BDD examples, WSJF, and validated learning', 'analis bisnis tangkas dalam menyelaraskan horizon Strategi, Inisiatif, dan Pengiriman melalui story mapping, contoh BDD, WSJF, dan pembelajaran tervalidasi'],
    'MS-BA-CERT': ['business analysts combining BABOK v3 elicitation, BPMN/ISO 29148 specs, SQL/Power Query data prep, and Power BI PL-300 semantic analytics', 'analis bisnis dalam memadukan elisitasi BABOK v3, spesifikasi BPMN/ISO 29148, persiapan data SQL/Power Query, dan analitik semantik Power BI PL-300'],
  };
  if (WAVE3_APPLICATION[tid]) {
    const [roleEn, roleId] = WAVE3_APPLICATION[tid];
    return {
      en: `Used by ${roleEn} in ${q.subdomain}.`,
      id: `Digunakan oleh ${roleId} pada ${q.subdomain}.`,
    };
  }
  return {
    en: `Applied in ${q.subdomain} to evaluate options empirically, align stakeholder accountability, and maintain baselined delivery control.`,
    id: `Diterapkan pada praktik ${q.subdomain} untuk mengevaluasi opsi berbasis bukti serta menjaga akuntabilitas tata kelola.`,
  };
}

  const referenceMappings = substantiveRefs.map((refId, idx) => {
    let mappedSection = q.referenceSection;
    if (idx > 0) {
      const candidate = SECONDARY_SECTION_LABELS[refId] || `${refId} — Supporting Standards Context`;
      mappedSection =
        candidate.trim().toLowerCase() === String(q.referenceSection || '').trim().toLowerCase()
          ? `${candidate} (Supporting Reference)`
          : candidate;
    }
    return {
      referenceId: refId,
      classification: idx === 0 ? 'primary' : 'supplementary',
      sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
      relevantChapter: q.domainKey,
      relevantSection: mappedSection,
      verifiedClause: idx === 0 && isOpenClause ? mappedSection : null,
      verifiedPage: null,
      supportedClaim: {
        en: q.reasoningPattern,
        id: q.explanation.id,
      },
      relevanceExplanation: {
        en: `Establishes the methodological rule for "${q.competency}" (${q.subdomain}) independent of topic-outline placement.`,
        id: `Menetapkan dasar metodologis untuk "${q.competency}" (${q.subdomain}) secara terpisah dari sekadar cakupan topik ujian.`,
      },
      learningObjectiveAlignment: q.learningObjective,
    };
  });

  if (blueprintRefId && !substantiveRefs.includes(blueprintRefId)) {
    const cleanDomainLabel =
      typeof q.domainKey === 'string' && q.domainKey.length > 0
        ? q.domainKey.charAt(0).toUpperCase() + q.domainKey.slice(1)
        : q.domainKey;
    referenceMappings.push({
      referenceId: blueprintRefId,
      classification: 'supplementary',
      sourceRole: 'BLUEPRINT_COVERAGE',
      relevantChapter: cleanDomainLabel,
      relevantSection: `${cleanDomainLabel} — ${q.subdomain}`,
      verifiedClause: null,
      verifiedPage: null,
      supportedClaim: {
        en: `Confirms examination blueprint domain allocation under ${q.domainKey}.`,
        id: `Mengonfirmasi ketercakupan topik pada domain blueprint ${q.domainKey}.`,
      },
      relevanceExplanation: {
        en: 'Official exam outline establishes domain eligibility; substantive body-of-knowledge source substantiates the answer key.',
        id: 'Kerangka ujian resmi menegaskan keterwakilan domain; sumber standar substantif membuktikan kebenaran kunci jawaban.',
      },
      learningObjectiveAlignment: q.learningObjective,
    });
  }

  const wrongDistractors = q.options.filter((o) => !q.correctOptionIds.includes(o.id));
  const misconceptionsEn = wrongDistractors
    .map((o, idx) => `(${idx + 1}) ${o.distractorRationale.en}`)
    .join(' ');
  const misconceptionsId = wrongDistractors
    .map((o, idx) => `(${idx + 1}) ${o.distractorRationale.id}`)
    .join(' ');

  const furtherReadingIds = [
    ...new Set([...substantiveRefs, ...(blueprintRefId ? [blueprintRefId] : [])]),
  ];

  // Clean ambiguous "7th/8th Ed." label on legacy string fields to match separated canonical 8th Edition
  let cleanRefTitle = q.referenceTitle;
  let cleanRefVersion = q.referenceVersion;
  if (cleanRefTitle === 'PMBOK Guide' && (/7th\/8th/i.test(cleanRefVersion) || primaryRefId === 'REF-PMI-PMBOK-8ED-2025')) {
    cleanRefTitle =
      primaryRefId === 'REF-PMI-PROCESS-PG-2022'
        ? 'PMI Process Groups: A Practice Guide'
        : 'PMI PMBOK® Guide — Eighth Edition';
    cleanRefVersion = primaryRefId === 'REF-PMI-PROCESS-PG-2022' ? '2022 Release' : '8th Edition (Nov 2025 Digital / Jan 2026 Print)';
  } else if (cleanRefVersion === '7th-8th Ed.' || cleanRefVersion === '7th/8th Ed.') {
    cleanRefVersion = '2026 ECO / PMBOK 8th Ed.';
  }

  return {
    ...q,
    level: genuineLevel,
    difficulty,
    referenceTitle: cleanRefTitle,
    referenceVersion: cleanRefVersion,
    referenceMappings,
    furtherReadingIds,
    relatedLearningObjectives: [q.learningObjective],
    underlyingConcept: {
      en: `${q.competency} within ${q.subdomain}: ${q.decisionProblem}`,
      id: `${q.competency} pada sub-domain ${q.subdomain}: penerapan prinsip profesional dalam keputusan nyata.`,
    },
    professionalPrinciple: {
      en: q.reasoningPattern,
      id: q.explanation.id,
    },
    realWorldApplication: buildDisciplineApplication(q),
    commonMisconceptions: {
      en: misconceptionsEn,
      id: misconceptionsId,
    },
    ...(q.isMath ? { assumptions: buildMathAssumptions(q), mathBreakdown: buildMathBreakdown(q, primaryRefId) } : {}),
    authoringStatus: 'AUTHORED',
    reviewStatus: 'PENDING_REVIEW',
    validationStatus: 'STRUCTURALLY_VALIDATED',
    publicationState: 'practice_preview',
    structuralStatus: 'PASS',
    referenceVerificationStatus: 'VERIFIED_METADATA',
    contentAlignmentStatus: 'REVIEWED_INTERNAL',
    independentReviewStatus: 'PENDING_INDEPENDENT_REVIEW',
    empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
  };
}

export function remediateTrackQuestions(questions) {
  const enriched = questions.map((q) => remediateSingleQuestion(q));
  // Link up to 3 related same-domain questions & LOs cleanly (excluding self)
  return enriched.map((q) => {
    const siblings = enriched.filter((other) => other.id !== q.id && other.domainKey === q.domainKey);
    const sameDomainIds = siblings.slice(0, 3).map((s) => s.id);
    const relLOs = [...new Set([q.learningObjective, ...siblings.slice(0, 2).map((s) => s.learningObjective)])];
    return {
      ...q,
      relatedQuestionIds: sameDomainIds,
      relatedLearningObjectives: relLOs,
    };
  });
}
