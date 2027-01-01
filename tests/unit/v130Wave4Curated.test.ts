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

const WAVE_4 = [
  'BLOCKCHAIN',
  'CRYPTOGRAPHY',
  'AI-ENG',
  'AGENTIC-AI',
  'ISACA-CISA',
  'ISO-27001-LA',
  'PSPO-II',
  'PSM-III',
  'PMI-RMP',
  'PRINCE2-PRACTITIONER',
  'DAMA-CDMP',
  'ISC2-CCSP',
] as const;

function loadPack(trackId: string) {
  const gz = path.join(ROOT, 'public/question-packs', trackId.toLowerCase(), 'questions-v1.8.0.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    trackId: string;
    questions: QuestionItem[];
  };
}

describe('v1.8.0 Wave 4 Curated Regression (12 Tracks, Verified Inside 69 Curated / 3,484 Items)', () => {
  it('registers all Wave 4 Deep-Curated tracks with zero anti-repetition errors', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBeGreaterThanOrEqual(44);
    for (const tid of WAVE_4) expect(DEEP_CURATED_TRACK_IDS.has(tid)).toBe(true);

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

    const wave4 = new Set<string>(WAVE_4);
    const curated = audit.tracks.filter((t) => wave4.has(t.trackId));
    expect(curated).toHaveLength(12);
    expect(curated.every((r) => r.isCurated)).toBe(true);
    expect(curated.reduce((s, r) => s + r.authoredCount, 0)).toBe(600);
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
    expect(drafts.length).toBeLessThanOrEqual(174);
  });

  it('keeps Wave 4 items PENDING_REVIEW with 1 verified primary reference and verifiedClause=null', () => {
    for (const tid of WAVE_4) {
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

  it('renders Deep-Curated badge for BLOCKCHAIN and Template Draft badge for STRAT-PROC', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'BLOCKCHAIN', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'STRAT-PROC', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-BLOCKCHAIN')).toHaveTextContent(/Deep-Curated — Practice Preview/i);
    expect(screen.getByTestId('maturity-badge-STRAT-PROC')).toHaveTextContent(/Template Draft — refinement in progress/i);
    r.unmount();
  });
});
