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
  const gz = path.join(ROOT, 'public/question-packs', trackId.toLowerCase(), 'questions-v1.3.0.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    trackId: string;
    questions: QuestionItem[];
  };
}

describe('v1.3.0 Wave 4 Curated Expansion (12 New Tracks -> 44 Total / 2,234 Items)', () => {
  it('registers 44 Deep-Curated tracks (2,234 items) and 174 Template Drafts (8,700 items) with 0/10,934 promoted', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBe(44);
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

    const curated = audit.tracks.filter((t) => t.isCurated);
    expect(curated).toHaveLength(44);
    expect(curated.reduce((s, r) => s + r.authoredCount, 0)).toBe(2234);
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
    expect(drafts).toHaveLength(174);
    expect(drafts.reduce((s, r) => s + r.authoredCount, 0)).toBe(8700);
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

  it('renders Deep-Curated badge for BLOCKCHAIN and Template Draft badge for PgMP', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'BLOCKCHAIN', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'PgMP', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-BLOCKCHAIN')).toHaveTextContent(/Deep-Curated — Practice Preview/i);
    expect(screen.getByTestId('maturity-badge-PgMP')).toHaveTextContent(/Template Draft — refinement in progress/i);
    r.unmount();
  });
});
