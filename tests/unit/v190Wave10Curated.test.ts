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

const WAVE_10 = [
  'STRAT-PROC',
  'CONTRACT-MGMT',
  'ENT-INFOSEC',
  'IIBA-AAC',
  'MS-BA-CERT',
] as const;

function loadPack(trackId: string) {
  const gz = path.join(ROOT, 'public/question-packs', trackId.toLowerCase(), 'questions-v1.9.0.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    trackId: string;
    questions: QuestionItem[];
  };
}

describe('v1.9.0 Wave 10 Curated Expansion (5 New Tracks -> 74 Total / 3,734 Items)', () => {
  it('registers 74 Deep-Curated tracks (3,734 items) and 144 Template Drafts (7,200 items) with 0/10,934 promoted', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBe(74);
    for (const tid of WAVE_10) expect(DEEP_CURATED_TRACK_IDS.has(tid)).toBe(true);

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
    expect(curated).toHaveLength(74);
    expect(curated.reduce((s, r) => s + r.authoredCount, 0)).toBe(3734);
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
    expect(drafts).toHaveLength(144);
    expect(drafts.reduce((s, r) => s + r.authoredCount, 0)).toBe(7200);
  });

  it('keeps Wave 10 items PENDING_REVIEW with 1 verified primary reference and verifiedClause=null', () => {
    for (const tid of WAVE_10) {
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

  it('renders Deep-Curated badge for STRAT-PROC and Template Draft badge for GOOGLE-BI', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'STRAT-PROC', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'GOOGLE-BI', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-STRAT-PROC')).toHaveTextContent(/Deep-Curated — Practice Preview/i);
    expect(screen.getByTestId('maturity-badge-GOOGLE-BI')).toHaveTextContent(/Template Draft — refinement in progress/i);
    r.unmount();
  });
});
