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
  const stemOpeners = new Set(p.questions.map((q) => openerKey(q.stem?.en)));
  const rationalePatterns = new Set(p.questions.map((q) => openerKey(q.options?.[0]?.distractorRationale?.en)));
  const repeatedDecisionProblems = res.count - decisionSet.size;
  const repeatedStemOpeners = res.count - stemOpeners.size;

  let duplicateReferenceSectionCount = 0;
  let totalDistractors = 0;
  let crossTrackReusedDistractors = 0;
  const distOpenerMap = new Map();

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

    for (const o of q.options || []) {
      if ((q.correctOptionIds || []).includes(o.id)) continue;
      totalDistractors += 1;
      const norm = String(o.text?.en || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if ((crossTrackDistractorTracks.get(norm)?.size || 0) > 1) {
        crossTrackReusedDistractors += 1;
      }
      const op4 = distractorOpener4(o.text?.en);
      if (op4) distOpenerMap.set(op4, (distOpenerMap.get(op4) || 0) + 1);
    }
  }

  const topDistOpener = [...distOpenerMap.entries()].sort((a, b) => b[1] - a[1])[0];
  const dominantDistractorOpener = topDistOpener?.[0] || '';
  const dominantDistractorOpenerHits = topDistOpener?.[1] || 0;
  const distractorBoilerplateWarning =
    dominantDistractorOpenerHits >= 20 || crossTrackReusedDistractors >= Math.floor(totalDistractors * 0.25);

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
    totalDistractors,
    crossTrackReusedDistractors,
    dominantDistractorOpener,
    dominantDistractorOpenerHits,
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
if (summary.totalErrors > 0 || summary.totalNearDuplicates > 0) process.exit(1);
