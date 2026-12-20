import 'fake-indexeddb/auto';
import { performance } from 'node:perf_hooks';
import os from 'node:os';
import { db } from '../../src/database/db.ts';

// NOTE: Synthetic benchmark items exist purely to measure IndexedDB bulk commit & retrieval scaling.
// They are NEVER counted in published catalog or academic question totals.
function buildSyntheticItems(count, trackId = 'SYNTH-PERF') {
  const arr = new Array(count);
  for (let i = 0; i < count; i++) {
    arr[i] = {
      id: `SYNTH-${String(i + 1).padStart(6, '0')}`,
      version: '0.0.0-synthetic',
      trackId,
      domainKey: i % 3 === 0 ? 'People' : i % 3 === 1 ? 'Process' : 'Business Environment',
      subdomain: 'Performance',
      learningObjective: `LO-${i % 50}`,
      competency: 'Benchmark',
      level: ((i % 5) + 1),
      difficulty: 'foundation',
      bloomLevel: 'Apply',
      questionType: 'situational_judgment',
      scenarioFamily: `synth-${i}`,
      decisionProblem: 'Synthetic benchmark only',
      reasoningPattern: 'Synthetic benchmark only',
      isParameterizedVariant: false,
      isMath: false,
      stem: { en: `Synthetic item ${i}`, id: `Item sintetis ${i}` },
      options: [
        { id: 'opt_1', text: { en: 'A', id: 'A' }, distractorRationale: { en: 'A', id: 'A' } },
        { id: 'opt_2', text: { en: 'B', id: 'B' }, distractorRationale: { en: 'B', id: 'B' } },
        { id: 'opt_3', text: { en: 'C', id: 'C' }, distractorRationale: { en: 'C', id: 'C' } },
        { id: 'opt_4', text: { en: 'D', id: 'D' }, distractorRationale: { en: 'D', id: 'D' } },
      ],
      correctOptionIds: ['opt_1'],
      explanation: { en: 'Synthetic', id: 'Sintetis' },
      referenceTitle: 'Benchmark Only',
      referenceVersion: '0',
      referenceSection: '0',
      authoringStatus: 'DRAFT',
      reviewStatus: 'PENDING_REVIEW',
      validationStatus: 'STRUCTURALLY_VALIDATED',
    };
  }
  return arr;
}

const scales = [500, 2500, 10000, 50000, 100000];
console.log(`Environment: Node ${process.version} | ${os.platform()} ${os.arch()} | ${os.cpus()[0]?.model}`);
for (const size of scales) {
  await db.questionBank.clear();
  const batch = buildSyntheticItems(size);
  const t0 = performance.now();
  await db.questionBank.bulkPut(batch);
  const writeMs = performance.now() - t0;

  const t1 = performance.now();
  const loaded = await db.questionBank.where('trackId').equals('SYNTH-PERF').toArray();
  const readMs = performance.now() - t1;
  const memMb = (process.memoryUsage().heapUsed / (1024 * 1024)).toFixed(1);

  console.log(
    `[SYNTHETIC N=${size}] bulkPut=${writeMs.toFixed(1)}ms | indexedRead=${readMs.toFixed(1)}ms | fetched=${loaded.length} | heapUsed=${memMb}MB`
  );
}
await db.questionBank.clear();
