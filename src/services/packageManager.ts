import { gunzipSync, strFromU8 } from 'fflate';
import { db } from '../database/db';
import { safeJsonParse, sha256Hex } from '../security/crypto';
import { validateQuestionStructure } from '../validation/questionValidator';
import type {
  InstalledPackageRecord,
  QuestionItem,
  QuestionPackageManifest,
} from '../types/domain';

export interface PackageCatalogIndex {
  catalogVersion: string;
  generatedAt: string;
  packages: QuestionPackageManifest[];
}

export interface QuestionPackPayload {
  packageId: string;
  trackId: string;
  version: string;
  blueprintVersion: string;
  questions: QuestionItem[];
}

const MAX_COMPRESSED_BYTES = 25 * 1024 * 1024;
const MAX_UNCOMPRESSED_BYTES = 50 * 1024 * 1024;

function resolveBaseUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRel = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanRel}`;
}

export async function fetchAvailablePackageIndex(): Promise<PackageCatalogIndex> {
  const manifestUrl = resolveBaseUrl('catalog/package-manifest.json');
  let res: Response;
  try {
    res = await fetch(manifestUrl, { cache: 'no-cache' });
  } catch {
    res = await fetch(manifestUrl);
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch package manifest (${res.status})`);
  }
  const text = await res.text();
  return safeJsonParse<PackageCatalogIndex>(text);
}

export async function downloadAndInstallPackage(
  manifest: QuestionPackageManifest
): Promise<InstalledPackageRecord> {
  const res = await fetch(resolveBaseUrl(manifest.downloadPath));
  if (!res.ok) {
    throw new Error(`Download failed for ${manifest.trackId} (${res.status})`);
  }

  const arrayBuffer = await res.arrayBuffer();
  const fetchedBytes = new Uint8Array(arrayBuffer);
  if (fetchedBytes.byteLength > MAX_UNCOMPRESSED_BYTES) {
    throw new Error('Package exceeds 50 MB safety limit.');
  }

  const isGzip =
    fetchedBytes.byteLength >= 2 && fetchedBytes[0] === 0x1f && fetchedBytes[1] === 0x8b;

  let rawBytes: Uint8Array;
  let verifiedSha: string;

  if (isGzip) {
    if (fetchedBytes.byteLength > MAX_COMPRESSED_BYTES) {
      throw new Error('Package exceeds 25 MB compressed safety limit.');
    }
    const gzSha = await sha256Hex(fetchedBytes);
    if (manifest.sha256 && gzSha !== manifest.sha256) {
      throw new Error(
        `Integrity checksum mismatch for ${manifest.trackId}: expected ${manifest.sha256.slice(0, 12)}, got ${gzSha.slice(0, 12)}.`
      );
    }
    rawBytes = gunzipSync(fetchedBytes);
    if (rawBytes.byteLength > MAX_UNCOMPRESSED_BYTES) {
      throw new Error('Decompressed package exceeds 50 MB safety limit.');
    }
    verifiedSha = gzSha;
  } else {
    // Browser fetch already transparently decoded Content-Encoding: gzip
    const rawSha = await sha256Hex(fetchedBytes);
    const expectedRaw = manifest.uncompressedSha256 ?? manifest.sha256;
    if (expectedRaw && rawSha !== expectedRaw) {
      throw new Error(
        `Integrity checksum mismatch for ${manifest.trackId}: expected ${expectedRaw.slice(0, 12)}, got ${rawSha.slice(0, 12)}.`
      );
    }
    rawBytes = fetchedBytes;
    verifiedSha = manifest.sha256 || rawSha;
  }

  const jsonText = strFromU8(rawBytes);
  const payload = safeJsonParse<QuestionPackPayload>(jsonText, MAX_UNCOMPRESSED_BYTES);
  return installValidatedPayload(payload, manifest, verifiedSha, rawBytes.byteLength);
}

export async function importLocalPackageBytes(
  filename: string,
  bytes: Uint8Array
): Promise<InstalledPackageRecord> {
  if (bytes.byteLength > MAX_COMPRESSED_BYTES) {
    throw new Error('Imported file exceeds 25 MB limit.');
  }
  const actualSha = await sha256Hex(bytes);
  let jsonText: string;
  if (filename.endsWith('.gz')) {
    const decompressed = gunzipSync(bytes);
    if (decompressed.byteLength > MAX_UNCOMPRESSED_BYTES) {
      throw new Error('Decompressed file exceeds 50 MB limit.');
    }
    jsonText = strFromU8(decompressed);
  } else {
    jsonText = new TextDecoder().decode(bytes);
  }

  const payload = safeJsonParse<QuestionPackPayload>(jsonText, MAX_UNCOMPRESSED_BYTES);
  if (!payload || !payload.trackId || !Array.isArray(payload.questions)) {
    throw new Error('Invalid local question package structure.');
  }

  const manifest: QuestionPackageManifest = {
    packageId: payload.packageId || `local-${payload.trackId.toLowerCase()}`,
    trackId: payload.trackId,
    version: payload.version || '1.0.0-local',
    publishedAt: new Date().toISOString(),
    blueprintVersion: payload.blueprintVersion || 'LOCAL',
    effectiveDate: new Date().toISOString().slice(0, 10),
    learningObjectivesCount: new Set(payload.questions.map((q) => q.learningObjective)).size,
    domainDistribution: {},
    availableQuestionCount: payload.questions.length,
    validatedQuestionCount: payload.questions.length,
    countByDifficulty: {
      foundation: 0,
      practitioner: 0,
      advanced: 0,
      professional: 0,
      mastery: 0,
    },
    countByType: {},
    countByLevel: {},
    contentReviewStatus: 'Local Import — Unreviewed',
    compressedSizeBytes: bytes.byteLength,
    uncompressedSizeBytes: jsonText.length,
    sha256: actualSha,
    requiredAppVersion: '1.0.0-rc.1',
    languages: ['en', 'id'],
    downloadPath: filename,
    updateHistory: [],
  };

  return installValidatedPayload(payload, manifest, actualSha, bytes.byteLength);
}

async function installValidatedPayload(
  payload: QuestionPackPayload,
  manifest: QuestionPackageManifest,
  sha256: string,
  sizeBytes: number
): Promise<InstalledPackageRecord> {
  if (!payload || payload.trackId !== manifest.trackId || !Array.isArray(payload.questions)) {
    throw new Error('Package payload does not match manifest trackId.');
  }

  // Validate every question before touching IndexedDB (transactional guarantee)
  const seenIds = new Set<string>();
  for (const q of payload.questions) {
    if (seenIds.has(q.id)) {
      throw new Error(`Duplicate question ID "${q.id}" inside package.`);
    }
    seenIds.add(q.id);
    const errs = validateQuestionStructure(q);
    if (errs.length > 0) {
      throw new Error(`Structural error in ${errs[0]!.questionId}: ${errs[0]!.message}`);
    }
  }

  const now = new Date().toISOString();
  const record: InstalledPackageRecord = {
    packageId: manifest.packageId,
    trackId: manifest.trackId,
    version: payload.version || manifest.version,
    status: 'installed',
    sha256,
    installedAt: now,
    sizeBytes,
    questionCount: payload.questions.length,
    manifest,
  };

  // Transactional swap: delete old questions for trackId and insert new ones atomically
  await db.transaction(
    'rw',
    [db.installedPackages, db.packageVersions, db.questionBank, db.learningHistory],
    async () => {
      await db.questionBank.where('trackId').equals(manifest.trackId).delete();
      await db.questionBank.bulkPut(payload.questions);
      await db.installedPackages.put(record);
      await db.packageVersions.put({
        id: `${manifest.packageId}@${record.version}`,
        packageId: manifest.packageId,
        trackId: manifest.trackId,
        version: record.version,
        sha256,
        installedAt: now,
      });
      await db.learningHistory.put({
        eventId: `PKG-${manifest.trackId}-${Date.now()}`,
        trackId: manifest.trackId,
        type: 'PACKAGE_INSTALLED',
        title: `Installed ${manifest.trackId} v${record.version}`,
        detail: `${payload.questions.length} validated bilingual questions`,
        timestamp: now,
      });
    }
  );

  return record;
}

export async function removeInstalledPackage(trackId: string): Promise<void> {
  // Retains examResults, domainResults, learningHistory, and certificates!
  await db.transaction('rw', [db.installedPackages, db.questionBank], async () => {
    await db.questionBank.where('trackId').equals(trackId).delete();
    await db.installedPackages.where('trackId').equals(trackId).delete();
  });
}

export async function verifyInstalledPackageIntegrity(trackId: string): Promise<{
  ok: boolean;
  storedCount: number;
  expectedCount: number;
  structuralErrors: number;
}> {
  const pkg = await db.installedPackages.where('trackId').equals(trackId).first();
  if (!pkg) {
    return { ok: false, storedCount: 0, expectedCount: 0, structuralErrors: 0 };
  }
  const questions = await db.questionBank.where('trackId').equals(trackId).toArray();
  let structuralErrors = 0;
  for (const q of questions) {
    structuralErrors += validateQuestionStructure(q).length;
  }
  return {
    ok: questions.length === pkg.questionCount && structuralErrors === 0,
    storedCount: questions.length,
    expectedCount: pkg.questionCount,
    structuralErrors,
  };
}
