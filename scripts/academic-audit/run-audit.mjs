import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_PACKS, validatePack } from '../content-validation/validate-all.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const REPORTS_DIR = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const CURATED_TRACKS = new Set([
  'PMP',
  'PSM-II',
  'CISSP',
  'SENIOR-BA',
  'STRATEGIC-COMM',
  'PBJ-LKPP-L1',
  'UU-PDP-DPO',
  'TAX-BREVET-AB',
  'KANBAN-PRO-PK1',
  'PSM-I',
  'CAPM',
  'PMI-ACP',
  'BNSP-PM',
  'BSMR-BANK-RISK',
  'BNSP-K3-HSE',
  'PROMPT-AI-WORKPLACE',
  'AWS-SAA-C03',
  'K8S-TERRAFORM-DEVOPS',
  'COMPTIA-SEC-PLUS',
  'MS-PL-300',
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
  'PgMP',
  'PfMP',
  'PMI-SP',
  'PMI-PBA',
  'ISACA-CRISC',
  'COMPTIA-CYSA-PLUS',
  'GOOGLE-CYBERSEC',
  'MS-SC-900',
  'DATA-ENG',
  'MLOPS-LLMOPS',
  'SCM',
  'ORG-CHANGE-MGMT',
  'PMI-CP',
  'PMI-PMOCP',
  'PMI-CPMAI',
  'ISC2-SSCP',
  'ISO-27001-FOUND',
  'ISO-27001-LI',
  'CYBERSEC-MGR',
  'IIBA-ECBA',
  'IIBA-CCBA',
  'PMO-PRACTITIONER',
  'ERM',
  'GRC',
  'PROC-FUND',
  'STRAT-PROC',
  'CONTRACT-MGMT',
  'ENT-INFOSEC',
  'IIBA-AAC',
  'MS-BA-CERT',
]);

function normText(text) {
  return String(text || '')
    .replace(/^\[[A-Z0-9-]+\]\s*/i, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function openerKey(text, words = 5) {
  return normText(text).split(' ').filter(Boolean).slice(0, words).join(' ');
}

function medianNum(vals) {
  if (!vals.length) return 1;
  const s = [...vals].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const BLEED_REGEX = /\b(retail omnichannel commerce)\b/i;
const BOILERPLATE_REGEX = /before unverified escalation or scope drift occurs/i;

function distractorOpener4(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .slice(0, 4)
    .join(' ');
}

// Pass 1: collect global normalized distractor text frequency across tracks
const crossTrackDistractorTracks = new Map();
for (const p of ALL_PACKS) {
  for (const q of p.questions) {
    for (const o of q.options || []) {
      if ((q.correctOptionIds || []).includes(o.id)) continue;
      const norm = String(o.text?.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (!norm) continue;
      if (!crossTrackDistractorTracks.has(norm)) crossTrackDistractorTracks.set(norm, new Set());
      crossTrackDistractorTracks.get(norm).add(p.trackId);
    }
  }
}

const results = ALL_PACKS.map((p) => {
  const res = validatePack(p.trackId, p.questions);
  const loSet = new Set(p.questions.map((q) => q.learningObjective));
  const famSet = new Set(p.questions.map((q) => q.scenarioFamily));
  const decisionSet = new Set(p.questions.map((q) => String(q.decisionProblem || '').trim().toLowerCase()));
  const reasoningSet = new Set(p.questions.map((q) => normText(q.reasoningPattern)));
  const stemOpeners = new Set(p.questions.map((q) => openerKey(q.stem?.en, 6)));
  const stemOpener5Counts = new Map();
  const rationalePatterns = new Set(p.questions.map((q) => openerKey(q.options?.[0]?.distractorRationale?.en, 6)));
  const repeatedDecisionProblems = res.count - decisionSet.size;
  const duplicateReasoningPatterns = res.count - reasoningSet.size;
  const repeatedStemOpeners = res.count - stemOpeners.size;

  let duplicateReferenceSectionCount = 0;
  let totalDistractors = 0;
  let crossTrackReusedDistractors = 0;
  let crossDomainBleedHits = 0;
  let boilerplateFieldHits = 0;
  const lenRatios = [];
  const distOpenerMap = new Map();

  for (const q of p.questions) {
    const op5 = openerKey(q.stem?.en, 5);
    if (op5) stemOpener5Counts.set(op5, (stemOpener5Counts.get(op5) || 0) + 1);
    const blob = `${q.stem?.en || ''} ${q.explanation?.en || ''} ${q.realWorldApplication?.en || ''}`;
    if (BLEED_REGEX.test(blob)) crossDomainBleedHits += 1;
    if (BOILERPLATE_REGEX.test(blob)) boilerplateFieldHits += 1;

    const secs = (q.referenceMappings || [])
      .filter((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE')
      .map((m) => String(m.relevantSection || '').trim())
      .filter(Boolean);
    const refs = (q.referenceMappings || [])
      .filter((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE')
      .map((m) => m.referenceId);
    if (refs.length >= 2 && new Set(secs).size < secs.length) {
      duplicateReferenceSectionCount += 1;
    }

    const keyOpt = (q.options || []).find((o) => (q.correctOptionIds || []).includes(o.id));
    const distLens = [];
    for (const o of q.options || []) {
      if ((q.correctOptionIds || []).includes(o.id)) continue;
      totalDistractors += 1;
      distLens.push(String(o.text?.en || '').length);
      const norm = String(o.text?.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if ((crossTrackDistractorTracks.get(norm)?.size || 0) > 1) {
        crossTrackReusedDistractors += 1;
      }
      const op4 = distractorOpener4(o.text?.en);
      if (op4) distOpenerMap.set(op4, (distOpenerMap.get(op4) || 0) + 1);
    }
    if (keyOpt && distLens.length > 0) {
      const med = medianNum(distLens);
      if (med > 0) lenRatios.push(String(keyOpt.text?.en || '').length / med);
    }
  }

  const maxStemOpener5Count = Math.max(0, ...stemOpener5Counts.values());
  const topDistOpener = [...distOpenerMap.entries()].sort((a, b) => b[1] - a[1])[0];
  const dominantDistractorOpener = topDistOpener?.[0] || '';
  const dominantDistractorOpenerHits = topDistOpener?.[1] || 0;
  const dominantDistractorOpenerPct =
    totalDistractors > 0 ? Number(((dominantDistractorOpenerHits / totalDistractors) * 100).toFixed(2)) : 0;
  const medianOptionLengthRatio = Number(medianNum(lenRatios).toFixed(2));
  const distractorBoilerplateWarning =
    dominantDistractorOpenerHits >= 20 || crossTrackReusedDistractors >= Math.floor(totalDistractors * 0.25);

  return {
    trackId: p.trackId,
    isCurated: CURATED_TRACKS.has(p.trackId),
    authoredCount: res.count,
    distinctLearningObjectives: loSet.size,
    distinctScenarioFamilies: famSet.size,
    distinctDecisionProblems: decisionSet.size,
    repeatedDecisionProblems,
    duplicateDecisionProblems: repeatedDecisionProblems,
    duplicateReasoningPatterns,
    distinctStemOpeners: stemOpeners.size,
    repeatedStemOpeners,
    maxStemOpener5Count,
    distinctRationaleOpeners: rationalePatterns.size,
    duplicateReferenceSectionCount,
    totalDistractors,
    crossTrackReusedDistractors,
    dominantDistractorOpener,
    dominantDistractorOpenerHits,
    dominantDistractorOpenerPct,
    crossDomainBleedHits,
    boilerplateFieldHits,
    medianOptionLengthRatio,
    distractorBoilerplateWarning,
    templateRepetitionWarning: repeatedDecisionProblems > Math.floor(res.count * 0.5) || repeatedStemOpeners > Math.floor(res.count * 0.75),
    structuralErrorCount: res.errors.length,
    nearDuplicateCount: res.nearDuplicates.length,
    maxBiasPct: Math.max(...res.biasReport.map((b) => b.pct)),
    biasReport: res.biasReport,
    reviewStatus: 'STRUCTURALLY_VERIFIED',
    empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION',
  };
});

const topCrossTrackDistractors = [...crossTrackDistractorTracks.entries()]
  .filter(([, s]) => s.size > 1)
  .map(([text, s]) => ({ tracksCount: s.size, text }))
  .sort((a, b) => b.tracksCount - a.tracksCount)
  .slice(0, 20);

const topOffendingBoilerplateTracks = [...results]
  .sort((a, b) => b.dominantDistractorOpenerHits - a.dominantDistractorOpenerHits || b.crossTrackReusedDistractors - a.crossTrackReusedDistractors)
  .slice(0, 15)
  .map((r) => ({
    trackId: r.trackId,
    dominantDistractorOpener: r.dominantDistractorOpener,
    dominantDistractorOpenerHits: r.dominantDistractorOpenerHits,
    crossTrackReusedDistractors: r.crossTrackReusedDistractors,
    totalDistractors: r.totalDistractors,
  }));

const summary = {
  generatedAt: new Date().toISOString(),
  totalPilotTracks: results.length,
  totalPilotQuestions: results.reduce((s, r) => s + r.authoredCount, 0),
  totalErrors: results.reduce((s, r) => s + r.structuralErrorCount, 0),
  totalNearDuplicates: results.reduce((s, r) => s + r.nearDuplicateCount, 0),
  totalDuplicateReferenceSections: results.reduce((s, r) => s + r.duplicateReferenceSectionCount, 0),
  tracksWithDuplicateReferenceSections: results.filter((r) => r.duplicateReferenceSectionCount > 0).length,
  tracksWithDistractorBoilerplateWarning: results.filter((r) => r.distractorBoilerplateWarning).length,
  totalUniqueCrossTrackReusedDistractors: [...crossTrackDistractorTracks.values()].filter((s) => s.size > 1).length,
  topCrossTrackDistractors,
  topOffendingBoilerplateTracks,
  tracks: results,
};

fs.writeFileSync(path.join(REPORTS_DIR, 'academic-audit-latest.json'), JSON.stringify(summary, null, 2));
console.log(
  `Academic Audit written to reports/academic-audit-latest.json: ${summary.totalPilotQuestions} items across ${summary.totalPilotTracks} tracks | errors=${summary.totalErrors} | nearDups=${summary.totalNearDuplicates} | dupRefSections=${summary.totalDuplicateReferenceSections} (${summary.tracksWithDuplicateReferenceSections} tracks) | distBoilerplateTracks=${summary.tracksWithDistractorBoilerplateWarning} (crossTrackPatterns=${summary.totalUniqueCrossTrackReusedDistractors})`
);
const curatedFailures = results.filter(
  (r) =>
    r.isCurated &&
    (r.duplicateReferenceSectionCount > 0 ||
      r.duplicateDecisionProblems > 0 ||
      r.duplicateReasoningPatterns > 0 ||
      r.maxStemOpener5Count > 2 ||
      r.crossTrackReusedDistractors > 0 ||
      r.crossDomainBleedHits > 0 ||
      r.boilerplateFieldHits > 0 ||
      r.templateRepetitionWarning ||
      r.maxBiasPct >= 30)
);

if (summary.totalErrors > 0 || summary.totalNearDuplicates > 0 || curatedFailures.length > 0) {
  if (curatedFailures.length > 0) {
    console.error('Curated track anti-repetition gate failed:', curatedFailures.map((c) => c.trackId));
  }
  process.exit(1);
}
