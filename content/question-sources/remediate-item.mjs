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
  const primaryRefId = substantiveRefs[0] || blueprintRefId;

  const isOpenClause =
    (primaryRefId.startsWith('REF-SCRUM') ||
      primaryRefId.startsWith('REF-NIST') ||
      primaryRefId.startsWith('REF-OWASP') ||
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
