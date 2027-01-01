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

const WAVE_6 = [
  'COMPTIA-CYSA-PLUS',
  'GOOGLE-CYBERSEC',
  'MS-SC-900',
  'DATA-ENG',
  'MLOPS-LLMOPS',
] as const;

function loadPack(trackId: string) {
  const gz = path.join(ROOT, 'public/question-packs', trackId.toLowerCase(), 'questions-v1.8.0.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    trackId: string;
    questions: QuestionItem[];
  };
}

describe('v1.8.0 Wave 6 Curated Regression (5 Tracks, Verified Inside 69 Curated / 3,484 Items)', () => {
  it('registers all Wave 6 Deep-Curated tracks with zero anti-repetition errors', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBeGreaterThanOrEqual(54);
    for (const tid of WAVE_6) expect(DEEP_CURATED_TRACK_IDS.has(tid)).toBe(true);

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

    const wave6 = new Set<string>(WAVE_6);
    const curated = audit.tracks.filter((t) => wave6.has(t.trackId));
    expect(curated).toHaveLength(5);
    expect(curated.every((r) => r.isCurated)).toBe(true);
    expect(curated.reduce((s, r) => s + r.authoredCount, 0)).toBe(250);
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
    expect(drafts.length).toBeLessThanOrEqual(164);
  });

  it('keeps Wave 6 items PENDING_REVIEW with 1 verified primary reference and verifiedClause=null', () => {
    for (const tid of WAVE_6) {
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

  it('renders Deep-Curated badge for COMPTIA-CYSA-PLUS and Template Draft badge for STRAT-PROC', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'COMPTIA-CYSA-PLUS', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'STRAT-PROC', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-COMPTIA-CYSA-PLUS')).toHaveTextContent(/Deep-Curated — Practice Preview/i);
    expect(screen.getByTestId('maturity-badge-STRAT-PROC')).toHaveTextContent(/Template Draft — refinement in progress/i);
    r.unmount();
  });
});
