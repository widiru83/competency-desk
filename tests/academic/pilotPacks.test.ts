import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { gunzipSync, strFromU8 } from 'fflate';
import { describe, expect, it } from 'vitest';
import { auditQuestionBank } from '../../src/validation/questionValidator';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';

const ROOT = path.resolve(__dirname, '../..');
const MANIFEST_PATH = path.join(ROOT, 'public/catalog/package-manifest.json');

describe('Built Pilot Question Packages Integrity & Academic QA', () => {
  it('validates SHA-256 checksums, zero duplicates, and <=35% answer-bias across all 5 built .json.gz packs', () => {
    const manifestIndex = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as {
      packages: QuestionPackageManifest[];
    };
    expect(manifestIndex.packages.length).toBe(5);

    let totalItems = 0;
    for (const pkg of manifestIndex.packages) {
      const gzPath = path.join(ROOT, 'public', pkg.downloadPath);
      const gzBytes = fs.readFileSync(gzPath);
      const sha = crypto.createHash('sha256').update(gzBytes).digest('hex');
      expect(sha).toBe(pkg.sha256);

      const jsonText = strFromU8(gunzipSync(new Uint8Array(gzBytes)));
      const payload = JSON.parse(jsonText) as { questions: QuestionItem[] };
      expect(payload.questions.length).toBe(pkg.availableQuestionCount);
      totalItems += payload.questions.length;

      const audit = auditQuestionBank(pkg.trackId, payload.questions);
      expect(audit.structuralErrors).toEqual([]);
      expect(audit.exactDuplicates).toEqual([]);
      expect(audit.nearDuplicates).toEqual([]);
      expect(audit.maxBiasPct).toBeLessThanOrEqual(35);
      expect(audit.empiricalStatus).toBe('PENDING_EMPIRICAL_VALIDATION');
    }

    expect(totalItems).toBe(284);
  });
});
