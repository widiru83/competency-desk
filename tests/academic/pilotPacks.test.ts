import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { gunzipSync, strFromU8 } from 'fflate';
import { describe, expect, it } from 'vitest';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { auditQuestionBank } from '../../src/validation/questionValidator';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';

const ROOT = path.resolve(__dirname, '../..');
const MANIFEST_PATH = path.join(ROOT, 'public/catalog/package-manifest.json');

describe('Built All-218 Question Packages Integrity & Academic Remediation QA', () => {
  it('validates SHA-256 checksums, substantive reference mappings, genuine cognitive tiers & honest review backlog across all 218 downloadable packages (10,934 items)', () => {
    const manifestIndex = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as {
      packages: QuestionPackageManifest[];
    };
    expect(manifestIndex.packages.length).toBe(218);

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

      // Verify every single question carries genuine remediation metadata & honest PENDING_REVIEW status
      const levelsSeen = new Set<number>();
      for (const q of payload.questions) {
        levelsSeen.add(q.level);
        expect(q.reviewStatus).toBe('PENDING_REVIEW');
        expect(q.independentReviewStatus).toBe('PENDING_INDEPENDENT_REVIEW');
        expect(q.publicationState).toBe('practice_preview');
        expect(q.underlyingConcept?.en && q.underlyingConcept?.id).toBeTruthy();
        expect(q.commonMisconceptions?.en && q.commonMisconceptions?.id).toBeTruthy();
        expect(q.referenceMappings && q.referenceMappings.length).toBeGreaterThanOrEqual(1);
        expect(q.referenceMappings!.some((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE')).toBe(true);
        for (const rm of q.referenceMappings!) {
          expect(REFERENCE_CATALOG_MAP.has(rm.referenceId)).toBe(true);
          expect(rm.verifiedPage).toBeNull();
        }
        if (q.isMath) {
          expect(q.mathBreakdown?.formula).toBeTruthy();
          expect(q.mathBreakdown?.assumptions?.en).toBeTruthy();
        }
      }
      // Genuine cognitive differentiation (never all stuck at level 1)
      expect(levelsSeen.size).toBeGreaterThanOrEqual(3);

      const audit = auditQuestionBank(pkg.trackId, payload.questions);
      expect(audit.structuralErrors).toEqual([]);
      expect(audit.exactDuplicates).toEqual([]);
      expect(audit.nearDuplicates).toEqual([]);
      expect(audit.maxBiasPct).toBeLessThanOrEqual(35);
      expect(audit.independentlyReviewedCount).toBe(0);
      expect(audit.substantiveRefMappedCount).toBe(pkg.availableQuestionCount);
      expect(audit.empiricalStatus).toBe('PENDING_EMPIRICAL_VALIDATION');
    }

    expect(totalItems).toBe(10934);
  });
});
