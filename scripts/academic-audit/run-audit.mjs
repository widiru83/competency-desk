import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_PACKS, validatePack } from '../content-validation/validate-all.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const REPORTS_DIR = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

function openerKey(text) {
  return String(text || '')
    .replace(/^\[[A-Z0-9-]+\]\s*/i, '')
    .toLowerCase()
    .split(/\s+/)
    .slice(0, 6)
    .join(' ');
}

const results = ALL_PACKS.map((p) => {
  const res = validatePack(p.trackId, p.questions);
  const loSet = new Set(p.questions.map((q) => q.learningObjective));
  const famSet = new Set(p.questions.map((q) => q.scenarioFamily));
  const decisionSet = new Set(p.questions.map((q) => String(q.decisionProblem || '').trim().toLowerCase()));
  const stemOpeners = new Set(p.questions.map((q) => openerKey(q.stem?.en)));
  const rationalePatterns = new Set(p.questions.map((q) => openerKey(q.options?.[0]?.distractorRationale?.en)));
  const repeatedDecisionProblems = res.count - decisionSet.size;
  const repeatedStemOpeners = res.count - stemOpeners.size;
  let duplicateReferenceSectionCount = 0;
  for (const q of p.questions) {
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
  }
  return {
    trackId: p.trackId,
    authoredCount: res.count,
    distinctLearningObjectives: loSet.size,
    distinctScenarioFamilies: famSet.size,
    distinctDecisionProblems: decisionSet.size,
    repeatedDecisionProblems,
    distinctStemOpeners: stemOpeners.size,
    repeatedStemOpeners,
    distinctRationaleOpeners: rationalePatterns.size,
    duplicateReferenceSectionCount,
    templateRepetitionWarning: repeatedDecisionProblems > Math.floor(res.count * 0.5) || repeatedStemOpeners > Math.floor(res.count * 0.75),
    structuralErrorCount: res.errors.length,
    nearDuplicateCount: res.nearDuplicates.length,
    maxBiasPct: Math.max(...res.biasReport.map((b) => b.pct)),
    biasReport: res.biasReport,
    reviewStatus: 'STRUCTURALLY_VERIFIED',
    empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION',
  };
});

const summary = {
  generatedAt: new Date().toISOString(),
  totalPilotTracks: results.length,
  totalPilotQuestions: results.reduce((s, r) => s + r.authoredCount, 0),
  totalErrors: results.reduce((s, r) => s + r.structuralErrorCount, 0),
  totalNearDuplicates: results.reduce((s, r) => s + r.nearDuplicateCount, 0),
  totalDuplicateReferenceSections: results.reduce((s, r) => s + r.duplicateReferenceSectionCount, 0),
  tracksWithDuplicateReferenceSections: results.filter((r) => r.duplicateReferenceSectionCount > 0).length,
  tracks: results,
};

fs.writeFileSync(path.join(REPORTS_DIR, 'academic-audit-latest.json'), JSON.stringify(summary, null, 2));
console.log(
  `Academic Audit written to reports/academic-audit-latest.json: ${summary.totalPilotQuestions} items across ${summary.totalPilotTracks} tracks | errors=${summary.totalErrors} | nearDups=${summary.totalNearDuplicates} | dupRefSections=${summary.totalDuplicateReferenceSections} (${summary.tracksWithDuplicateReferenceSections} tracks)`
);
if (summary.totalErrors > 0 || summary.totalNearDuplicates > 0) process.exit(1);
