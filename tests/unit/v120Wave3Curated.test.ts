import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { DEEP_CURATED_TRACK_IDS, TrackMaturityBadge } from '../../src/components/TrackMaturityBadge';
import type { QuestionItem } from '../../src/types/domain';

const ROOT = path.resolve(__dirname, '../..');

const WAVE_3 = [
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
] as const;

const NEW_REFS = [
  'REF-KOHAVI-OCE-2020',
  'REF-FARRIS-MKT-METRICS',
  'REF-GA4-ADS-DOCS',
  'REF-ISO-9241-HCD',
  'REF-R4DS-2ED',
  'REF-OPENINTRO-STATS-4ED',
];

function loadPack(trackId: string) {
  const gz = path.join(ROOT, 'public/question-packs', trackId.toLowerCase(), 'questions-v1.2.0.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    trackId: string;
    questions: QuestionItem[];
  };
}

describe('v1.2.0 Wave 3 Curated Expansion (12 New Tracks -> 32 Total / 1,634 Items)', () => {
  it('registers 32 Deep-Curated tracks (1,634 items) and 186 Template Drafts (9,300 items) with 0/10,934 promoted', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBe(32);
    for (const tid of WAVE_3) expect(DEEP_CURATED_TRACK_IDS.has(tid)).toBe(true);

    const audit = JSON.parse(fs.readFileSync(path.join(ROOT, 'reports/academic-audit-latest.json'), 'utf8')) as {
      totalPilotTracks: number;
      totalPilotQuestions: number;
      totalErrors: number;
      totalNearDuplicates: number;
      tracks: Array<{
        trackId: string;
        authoredCount: number;
        isCurated: boolean;
        duplicateReferenceSectionCount: number;
        repeatedDecisionProblems: number;
        duplicateReasoningPatterns: number;
        maxStemOpener5Count: number;
        crossTrackReusedDistractors: number;
        crossDomainBleedHits: number;
        boilerplateFieldHits: number;
        maxBiasPct: number;
      }>;
    };

    expect(audit.totalPilotTracks).toBe(218);
    expect(audit.totalPilotQuestions).toBe(10934);
    expect(audit.totalErrors).toBe(0);
    expect(audit.totalNearDuplicates).toBe(0);

    const curated = audit.tracks.filter((t) => t.isCurated);
    expect(curated).toHaveLength(32);
    expect(curated.reduce((s, r) => s + r.authoredCount, 0)).toBe(1634);
    for (const row of curated) {
      expect(row.duplicateReferenceSectionCount).toBe(0);
      expect(row.repeatedDecisionProblems).toBe(0);
      expect(row.duplicateReasoningPatterns).toBe(0);
      expect(row.maxStemOpener5Count).toBeLessThanOrEqual(2);
      expect(row.crossTrackReusedDistractors).toBe(0);
      expect(row.crossDomainBleedHits).toBe(0);
      expect(row.boilerplateFieldHits).toBe(0);
      expect(row.maxBiasPct).toBeLessThan(30);
    }

    const drafts = audit.tracks.filter((t) => !t.isCurated);
    expect(drafts).toHaveLength(186);
    expect(drafts.reduce((s, r) => s + r.authoredCount, 0)).toBe(9300);
  });

  it('keeps Wave 3 items PENDING_REVIEW with exactly one primary reference and no claimed clause verification', () => {
    for (const tid of WAVE_3) {
      const pack = loadPack(tid);
      expect(pack.questions).toHaveLength(50);
      for (const q of pack.questions) {
        expect(q.reviewStatus).toBe('PENDING_REVIEW');
        const maps = q.referenceMappings ?? [];
        expect(maps).toHaveLength(1);
        expect(maps[0]!.classification).toBe('primary');
        expect(maps[0]!.verifiedClause).toBeNull();
        expect(REFERENCE_CATALOG_MAP.has(maps[0]!.referenceId)).toBe(true);
      }
    }
  });

  it('routes marketing, analytics and UX items to sources that actually cover the topic', () => {
    for (const id of NEW_REFS) expect(REFERENCE_CATALOG_MAP.get(id)).toBeDefined();
    // No fabricated identifiers on newly added references.
    for (const id of NEW_REFS) {
      expect(REFERENCE_CATALOG_MAP.get(id)?.isbn ?? null).toBeNull();
      expect(REFERENCE_CATALOG_MAP.get(id)?.doi ?? null).toBeNull();
    }

    const refIdsOf = (tid: string) =>
      new Set(loadPack(tid).questions.map((q) => (q.referenceMappings ?? [])[0]!.referenceId));

    const dma = refIdsOf('DIGITAL-MKT-ANALYTICS');
    expect(dma.has('REF-KOHAVI-OCE-2020')).toBe(true);
    expect(dma.has('REF-FARRIS-MKT-METRICS')).toBe(true);
    const amecCount = loadPack('DIGITAL-MKT-ANALYTICS').questions.filter(
      (q) => (q.referenceMappings ?? [])[0]!.referenceId === 'REF-AMEC-IEF'
    ).length;
    expect(amecCount).toBeLessThanOrEqual(3);

    const gda = refIdsOf('GOOGLE-DA');
    expect(gda.has('REF-OPENINTRO-STATS-4ED')).toBe(true);
    expect(gda.has('REF-R4DS-2ED')).toBe(true);
    expect(gda.has('REF-IIBA-BABOK-V3')).toBe(false);
    expect(gda.has('REF-MS-PL300-LEARN')).toBe(false);

    expect(refIdsOf('UIUX-PRODUCT-DESIGN').has('REF-ISO-9241-HCD')).toBe(true);
    expect(refIdsOf('AZURE-AZ-104')).toEqual(new Set(['REF-MS-AZ104-LEARN']));
    expect(refIdsOf('PRINCE2-FOUNDATION')).toEqual(new Set(['REF-PEOPLECERT-PRINCE2-7']));
  });

  it('renders Deep-Curated badge for AZURE-AZ-104 and Template Draft badge for PgMP', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'AZURE-AZ-104', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'PgMP', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-AZURE-AZ-104')).toHaveTextContent(/Deep-Curated — Practice Preview/i);
    expect(screen.getByTestId('maturity-badge-PgMP')).toHaveTextContent(/Template Draft — refinement in progress/i);
    r.unmount();
  });
});
