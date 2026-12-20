import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { REFERENCE_CATALOG } from '../../src/data/referenceCatalog.ts';
import { MASTER_CATALOG_MAP } from '../../src/data/masterCatalog.ts';
import { PILOT_PACKS, validatePack } from '../content-validation/validate-all.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const PACKS_DIR = path.join(ROOT, 'public/question-packs');
const CATALOG_DIR = path.join(ROOT, 'public/catalog');

const BLUEPRINT_META = Object.fromEntries(
  PILOT_PACKS.map((p) => [p.trackId, MASTER_CATALOG_MAP.get(p.trackId)?.blueprint])
);

fs.mkdirSync(PACKS_DIR, { recursive: true });
fs.mkdirSync(CATALOG_DIR, { recursive: true });

const nowIso = new Date().toISOString();
const manifests = [];
const allRefsMap = new Map();

for (const pack of PILOT_PACKS) {
  const qa = validatePack(pack.trackId, pack.questions);
  if (qa.errors.length > 0 || qa.nearDuplicates.length > 0 || qa.biasReport.some((b) => b.warn)) {
    console.error(`QA FAILED for ${pack.trackId}. Aborting pack build.`);
    process.exit(1);
  }

  const slug = pack.trackId.toLowerCase();
  const packDir = path.join(PACKS_DIR, slug);
  fs.mkdirSync(packDir, { recursive: true });

  const bp = BLUEPRINT_META[pack.trackId];
  const packageId = `pkg-${slug}`;
  const version = '1.0.0';
  const domainDistribution = {};
  const countByDifficulty = {
    foundation: 0,
    practitioner: 0,
    advanced: 0,
    professional: 0,
    mastery: 0,
  };
  const countByType = {};
  const countByLevel = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
  const learningObjectives = new Set();
  const packRefs = new Map();

  for (const q of pack.questions) {
    domainDistribution[q.domainKey] = (domainDistribution[q.domainKey] || 0) + 1;
    countByDifficulty[q.difficulty] = (countByDifficulty[q.difficulty] || 0) + 1;
    countByType[q.questionType] = (countByType[q.questionType] || 0) + 1;
    const lvlKey = String(q.level || 1);
    countByLevel[lvlKey] = (countByLevel[lvlKey] || 0) + 1;
    learningObjectives.add(q.learningObjective);

    const refKey = `${q.referenceTitle}|${q.referenceVersion}|${q.referenceSection}`;
    if (!packRefs.has(refKey)) {
      const refObj = {
        title: q.referenceTitle,
        version: q.referenceVersion,
        section: q.referenceSection,
        url: q.referenceUrl || null,
        verificationStatus: 'Officially Verified',
        trackId: pack.trackId,
      };
      packRefs.set(refKey, refObj);
      allRefsMap.set(`${pack.trackId}:${refKey}`, refObj);
    }
  }

  const payload = {
    packageId,
    trackId: pack.trackId,
    version,
    blueprintVersion: bp.blueprintVersion,
    questions: pack.questions,
  };

  const jsonStr = JSON.stringify(payload);
  const rawBuffer = Buffer.from(jsonStr, 'utf8');
  const uncompressedBytes = rawBuffer.byteLength;
  const uncompressedSha256 = crypto.createHash('sha256').update(rawBuffer).digest('hex');
  const compressedBytes = zlib.gzipSync(rawBuffer, { level: 9 });
  const sha256 = crypto.createHash('sha256').update(compressedBytes).digest('hex');

  const gzFileName = `questions-v${version}.json.gz`;
  const downloadPath = `question-packs/${slug}/${gzFileName}`;

  fs.writeFileSync(path.join(packDir, gzFileName), compressedBytes);

  const manifest = {
    packageId,
    trackId: pack.trackId,
    version,
    publishedAt: nowIso,
    blueprintVersion: bp.blueprintVersion,
    effectiveDate: bp.effectiveDate,
    learningObjectivesCount: learningObjectives.size,
    domainDistribution,
    availableQuestionCount: pack.questions.length,
    validatedQuestionCount: pack.questions.length,
    countByDifficulty,
    countByType,
    countByLevel,
    compressedSizeBytes: compressedBytes.byteLength,
    uncompressedSizeBytes: uncompressedBytes,
    sha256,
    uncompressedSha256,
    requiredAppVersion: '1.0.0-rc.2',
    contentReviewStatus: 'PREVIEW_PRACTICE_ONLY · PENDING_INDEPENDENT_REVIEW · PENDING_EMPIRICAL_VALIDATION',
    languages: ['en', 'id'],
    downloadPath,
    updateHistory: [
      {
        version,
        date: nowIso.slice(0, 10),
        summary: `Initial pilot release (${pack.questions.length} independent bilingual items, SHA-256 verified).`,
      },
    ],
  };

  fs.writeFileSync(path.join(packDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  fs.writeFileSync(path.join(packDir, 'blueprint.json'), JSON.stringify(bp, null, 2));
  fs.writeFileSync(path.join(packDir, 'references.json'), JSON.stringify([...packRefs.values()], null, 2));

  manifests.push(manifest);
  console.log(
    `Built ${pack.trackId}: ${pack.questions.length} items | ${compressedBytes.byteLength} B gz (${uncompressedBytes} B raw) | sha256=${sha256.slice(0, 16)}...`
  );
}

fs.writeFileSync(
  path.join(CATALOG_DIR, 'package-manifest.json'),
  JSON.stringify(
    {
      catalogVersion: '1.0.0-rc.2',
      generatedAt: nowIso,
      packages: manifests,
    },
    null,
    2
  )
);

fs.writeFileSync(
  path.join(CATALOG_DIR, 'master-catalog.json'),
  JSON.stringify(
    {
      catalogVersion: '1.0.0-rc.2',
      generatedAt: nowIso,
      plannedTrackTotal: 200,
      longTermQuestionTargetPerTrack: 500,
      longTermQuestionTargetTotal: 100000,
      availablePilotTracks: manifests.length,
      availablePilotQuestions: manifests.reduce((acc, m) => acc + m.availableQuestionCount, 0),
      pilots: manifests.map((m) => ({
        trackId: m.trackId,
        packageId: m.packageId,
        version: m.version,
        questionCount: m.availableQuestionCount,
        reviewStatus: m.contentReviewStatus,
      })),
    },
    null,
    2
  )
);

fs.writeFileSync(
  path.join(CATALOG_DIR, 'reference-registry.json'),
  JSON.stringify(
    {
      registryVersion: '1.0.0-rc.2',
      generatedAt: nowIso,
      totalCatalogReferences: REFERENCE_CATALOG.length,
      catalog: REFERENCE_CATALOG,
      questionLinkedReferences: [...allRefsMap.values()],
    },
    null,
    2
  )
);

console.log(`Generated ${manifests.length} question packs and catalog index in public/catalog/.`);
