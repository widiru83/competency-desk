import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MASTER_CATALOG_MAP } from '../../src/data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { DEEP_CURATED_TRACK_IDS, TrackMaturityBadge } from '../../src/components/TrackMaturityBadge';
import { auditQuestionBank } from '../../src/validation/questionValidator';
import type { QuestionItem } from '../../src/types/domain';

const ROOT = path.resolve(__dirname, '../..');

const WAVE_1_AND_2_CURATED = [
  'PMP',
  'PSM-II',
  'CISSP',
  'SENIOR-BA',
  'STRATEGIC-COMM',
  'PBJ-LKPP-L1',
  'UU-PDP-DPO',
  'TAX-BREVET-AB',
  'KANBAN-PRO-PK1',
  'PSM-I',
  'CAPM',
  'PMI-ACP',
  'BNSP-PM',
  'BSMR-BANK-RISK',
  'BNSP-K3-HSE',
  'PROMPT-AI-WORKPLACE',
  'AWS-SAA-C03',
  'K8S-TERRAFORM-DEVOPS',
  'COMPTIA-SEC-PLUS',
  'MS-PL-300',
] as const;

describe('v1.1.0 Wave 2 Curated Expansion (12 New Curated Tracks -> 20 Total)', () => {
  it('verifies all 20 Deep-Curated tracks (1,034 items) and 198 Template Drafts (9,900 items) with 0/10,934 promoted', () => {
    expect(DEEP_CURATED_TRACK_IDS.size).toBe(20);
    for (const tid of WAVE_1_AND_2_CURATED) {
      expect(DEEP_CURATED_TRACK_IDS.has(tid)).toBe(true);
    }

    const audit = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'reports/academic-audit-latest.json'), 'utf8')
    ) as {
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

    const curatedRows = audit.tracks.filter((t) => t.isCurated);
    expect(curatedRows).toHaveLength(20);
    const curatedCount = curatedRows.reduce((sum, r) => sum + r.authoredCount, 0);
    expect(curatedCount).toBe(1034);

    for (const row of curatedRows) {
      expect(row.duplicateReferenceSectionCount).toBe(0);
      expect(row.repeatedDecisionProblems).toBe(0);
      expect(row.duplicateReasoningPatterns).toBe(0);
      expect(row.maxStemOpener5Count).toBeLessThanOrEqual(2);
      expect(row.crossTrackReusedDistractors).toBe(0);
      expect(row.crossDomainBleedHits).toBe(0);
      expect(row.boilerplateFieldHits).toBe(0);
      expect(row.maxBiasPct).toBeLessThan(30);
    }

    const templateRows = audit.tracks.filter((t) => !t.isCurated);
    expect(templateRows).toHaveLength(198);
    expect(templateRows.reduce((sum, r) => sum + r.authoredCount, 0)).toBe(9900);
  });

  it('verifies academic reference honesty on MS-PL-300, PROMPT-AI-WORKPLACE, COMPTIA-SEC-PLUS & K8S-TERRAFORM-DEVOPS', () => {
    const msRef = REFERENCE_CATALOG_MAP.get('REF-MS-PL300-LEARN');
    expect(msRef).toBeDefined();
    expect(msRef?.accessClassification).toBe('PUBLIC_FREE');
    expect(msRef?.officialUrl).toContain('learn.microsoft.com');

    const loadPack = (slug: string) =>
      JSON.parse(
        zlib
          .gunzipSync(fs.readFileSync(path.join(ROOT, 'public/question-packs', slug, 'questions-v1.1.0.json.gz')))
          .toString('utf8')
      ) as { trackId: string; questions: QuestionItem[] };

    const msPl300 = loadPack('ms-pl-300');
    expect(msPl300.questions).toHaveLength(50);
    expect(
      msPl300.questions.some((q) =>
        (q.referenceMappings ?? []).some((m) => m.referenceId === 'REF-MS-PL300-LEARN')
      )
    ).toBe(true);
    expect(JSON.stringify(msPl300.questions)).not.toContain('REF-IIBA-BABOK-V3');
    expect(JSON.stringify(msPl300.questions)).not.toContain('Share one Pro login');
    expect(auditQuestionBank('MS-PL-300', msPl300.questions).structuralErrors).toHaveLength(0);

    const promptAi = loadPack('prompt-ai-workplace');
    const secPlus = loadPack('comptia-sec-plus');
    const k8sTf = loadPack('k8s-terraform-devops');

    for (const q of promptAi.questions) {
      for (const m of q.referenceMappings ?? []) {
        if (m.referenceId === 'REF-NIST-AI-RMF-ISO42001') {
          expect(m.verifiedClause).toBeNull();
        }
      }
    }
    for (const q of secPlus.questions) {
      for (const m of q.referenceMappings ?? []) {
        if (
          m.referenceId === 'REF-NIST-CSF-20' ||
          m.referenceId === 'REF-NIST-CRYPTO-SUITE' ||
          m.referenceId === 'REF-OWASP-STANDARDS'
        ) {
          expect(m.verifiedClause).toBeNull();
        }
      }
    }
    expect(JSON.stringify(k8sTf.questions)).not.toContain('REF-HASHICORP-TF003-2022');
    expect(JSON.stringify(k8sTf.questions)).not.toContain('003)');
    expect(MASTER_CATALOG_MAP.get('KANBAN-PRO-PK1')?.packageVersion).toBe('1.1.0');
  });

  it('renders Deep-Curated badge for KANBAN-PRO-PK1 and Template Draft badge for AZURE-AZ-104', () => {
    const r = render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackMaturityBadge, { trackId: 'KANBAN-PRO-PK1', lang: 'en' }),
        React.createElement(TrackMaturityBadge, { trackId: 'AZURE-AZ-104', lang: 'en' })
      )
    );
    expect(screen.getByTestId('maturity-badge-KANBAN-PRO-PK1')).toHaveTextContent(
      /Deep-Curated — Practice Preview/i
    );
    expect(screen.getByTestId('maturity-badge-AZURE-AZ-104')).toHaveTextContent(
      /Template Draft — refinement in progress/i
    );
    r.unmount();
  });
});
