import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PILOT_PACKS, validatePack } from '../content-validation/validate-all.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const REPORTS_DIR = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const results = PILOT_PACKS.map((p) => {
  const res = validatePack(p.trackId, p.questions);
  const loSet = new Set(p.questions.map((q) => q.learningObjective));
  const famSet = new Set(p.questions.map((q) => q.scenarioFamily));
  return {
    trackId: p.trackId,
    authoredCount: res.count,
    distinctLearningObjectives: loSet.size,
    distinctScenarioFamilies: famSet.size,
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
  tracks: results,
};

fs.writeFileSync(path.join(REPORTS_DIR, 'academic-audit-latest.json'), JSON.stringify(summary, null, 2));
console.log(
  `Academic Audit written to reports/academic-audit-latest.json: ${summary.totalPilotQuestions} items across ${summary.totalPilotTracks} tracks | errors=${summary.totalErrors} | nearDups=${summary.totalNearDuplicates}`
);
if (summary.totalErrors > 0 || summary.totalNearDuplicates > 0) process.exit(1);
