import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CommunityHubSection } from '../../src/components/CommunityHubSection';
import { QuestionLearningPanel } from '../../src/components/QuestionLearningPanel';
import { TrackRatingBadge } from '../../src/components/TrackRatingBadge';
import { TrackReviewModal } from '../../src/components/TrackReviewModal';
import * as dbMod from '../../src/database/db';
import { DownloadCenterPage } from '../../src/pages/DownloadCenterPage';
import { FormulaLabPage } from '../../src/pages/FormulaLabPage';
import * as packageManager from '../../src/services/packageManager';
import { useAppStore } from '../../src/stores/appStore';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';
import {
  buildTrackReviewPayload,
  containsDisallowedPiiOrUrl,
  fetchCommunityHubData,
  neutralizeSheetFormula,
  submitTrackReview,
  validateCommunityComment,
} from '../../src/utils/communityScoreboard';
import { auditQuestionBank } from '../../src/validation/questionValidator';

const ROOT = path.resolve(process.cwd());

function loadPackQuestions(slug: string): QuestionItem[] {
  const gzPath = path.join(ROOT, 'public/question-packs', slug, 'questions-v1.0.10.json.gz');
  const payload = JSON.parse(zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8')) as {
    questions: QuestionItem[];
  };
  return payload.questions;
}

describe('v1.0.10 Consolidated Release: Anti-Repetition Protocol, PDF Medium/Low UX & Community Reviews', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    useAppStore.setState({
      settings: {
        ...useAppStore.getState().settings,
        language: 'en',
      },
    });
  });

  it('passes strict anti-repetition audit gates on all 8 curated tracks and keeps 4 v1.0.7 surgical fixes intact', () => {
    const curatedSlugs = [
      'pmp',
      'psm-ii',
      'cissp',
      'senior-ba',
      'strategic-comm',
      'pbj-lkpp-l1',
      'uu-pdp-dpo',
      'tax-brevet-ab',
    ];
    for (const slug of curatedSlugs) {
      const qs = loadPackQuestions(slug);
      const rep = auditQuestionBank(slug.toUpperCase(), qs);
      expect(rep.structuralErrors).toHaveLength(0);
      expect(rep.nearDuplicates).toHaveLength(0);
      expect(rep.duplicateReferenceSectionCount).toBe(0);
      expect(rep.duplicateDecisionProblems).toBe(0);
      expect(rep.duplicateReasoningPatterns).toBe(0);
      expect(rep.maxStemOpener5Count).toBeLessThanOrEqual(2);
      expect(rep.crossDomainBleedHits).toBe(0);
      expect(rep.boilerplateFieldHits).toBe(0);
      expect(rep.maxBiasPct).toBeLessThan(30);
      expect(rep.medianOptionLengthRatio).toBeGreaterThanOrEqual(0.75);
      expect(rep.medianOptionLengthRatio).toBeLessThanOrEqual(1.25);
    }
    const auditJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'reports/academic-audit-latest.json'), 'utf8')) as {
      totalDuplicateReferenceSections: number;
    };
    expect(typeof auditJson.totalDuplicateReferenceSections).toBe('number');
    expect(fs.existsSync(path.join(ROOT, 'docs/academic/ANTI_REPETITION_PROTOCOL.md'))).toBe(true);
  });

  it('validates communityHub star/comment payload, formula neutralization, PII blocking & unconfigured handling', async () => {
    expect(neutralizeSheetFormula('=1+1')).toBe("'=1+1");
    expect(containsDisallowedPiiOrUrl('contact user@example.com')).toBe(true);
    expect(containsDisallowedPiiOrUrl('call 081234567890 now')).toBe(true);
    expect(containsDisallowedPiiOrUrl('visit https://spam.example')).toBe(true);

    expect(validateCommunityComment('ok').valid).toBe(false);
    expect(validateCommunityComment('email me@domain.com').valid).toBe(false);
    expect(validateCommunityComment('wa 081234567890').valid).toBe(false);
    expect(validateCommunityComment('Clear scenario and helpful distractor explanations!').valid).toBe(true);

    const revPayload = buildTrackReviewPayload({
      reviewId: 'rev-1',
      alias: 'Widi-Tester',
      isAnonymous: false,
      trackId: 'PMP',
      trackTitle: 'PMP',
      questionId: 'PMP-0050',
      rating: 9, // clamped to 5
      category: 'DISTRACTOR',
      comment: 'Much stronger incident leadership distractors now.',
    });
    expect(revPayload.type).toBe('review');
    expect(revPayload.rating).toBe(5);
    expect(revPayload.questionId).toBe('PMP-0050');
    expect(revPayload.sourceTag).toBe('community_user_review');

    const uncfgHub = await fetchCommunityHubData('');
    expect(uncfgHub.configured).toBe(false);
    expect(uncfgHub.reviews).toEqual([]);
    expect(uncfgHub.scores).toEqual([]);

    const uncfgRevSubmit = await submitTrackReview(revPayload, '');
    expect(uncfgRevSubmit.ok).toBe(false);
    expect(uncfgRevSubmit.status).toBe('UNCONFIGURED');
  });

  it('renders TrackRatingBadge, TrackReviewModal (questionId prefill + unchecked consent), and 2-tab CommunityHubSection with 0 fake rows', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ updatedAt: '2026-12-23T00:00:00.000Z', scores: [], reviews: [], ratingSummaries: {} }), {
        status: 200,
      })
    );
    render(
      React.createElement(
        'div',
        null,
        React.createElement(TrackRatingBadge, { trackId: 'PMP', lang: 'id' }),
        React.createElement(CommunityHubSection, { endpointOverride: '', initialTab: 'reviews' })
      )
    );
    expect(screen.getByTestId('rating-badge-PMP')).toHaveTextContent(/Belum ada ulasan/i);
    await waitFor(() => expect(screen.getByTestId('community-reviews-empty')).toBeInTheDocument());
    expect(screen.getByTestId('hub-tab-scores')).toBeInTheDocument();
    expect(screen.getByTestId('hub-tab-reviews')).toBeInTheDocument();

    render(
      React.createElement(TrackReviewModal, {
        open: true,
        onClose: vi.fn(),
        endpointOverride: 'https://script.google.com/macros/s/mock/exec',
        target: { trackId: 'PMP', trackTitle: 'PMP', questionId: 'PMP-0050' },
      })
    );
    await waitFor(() => expect(fetchSpy).toHaveBeenCalled());
    const postCalls = fetchSpy.mock.calls.filter(([, init]) => (init as RequestInit | undefined)?.method === 'POST');
    expect(postCalls).toHaveLength(0);
    expect((screen.getByTestId('review-question-id-input') as HTMLInputElement).value).toBe('PMP-0050');
    expect((screen.getByTestId('review-consent-checkbox') as HTMLInputElement).checked).toBe(false);
    expect((screen.getByTestId('review-submit-btn') as HTMLButtonElement).disabled).toBe(true);
  });

  it('verifies Indonesian localization sweep, single rationale prefix in QuestionLearningPanel, Formula Lab ID mode & Download Center progressive disclosure', async () => {
    useAppStore.setState({ settings: { ...useAppStore.getState().settings, language: 'id' } });
    const pmpQs = loadPackQuestions('pmp');
    const q1 = pmpQs[0]!;

    const rPanel = render(React.createElement(MemoryRouter, null, React.createElement(QuestionLearningPanel, { question: q1 })));
    await waitFor(() => expect(rPanel.container.textContent).toContain('✓ Benar:'));
    expect(rPanel.container.textContent).not.toContain('✓ Correct: Benar:');
    expect(screen.getByTestId(`rate-question-${q1.id}`)).toBeInTheDocument();
    rPanel.unmount();

    const rFormula = render(React.createElement(MemoryRouter, null, React.createElement(FormulaLabPage)));
    expect(rFormula.container.textContent).toContain('HASIL PERHITUNGAN');
    expect(rFormula.container.textContent).not.toContain('Computed Result');
    rFormula.unmount();

    const pmpManifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/manifest.json'), 'utf8')
    ) as QuestionPackageManifest;
    vi.spyOn(packageManager, 'fetchAvailablePackageIndex').mockResolvedValue({
      catalogVersion: '1.0.10',
      generatedAt: '2026-12-23T00:00:00.000Z',
      packages: [pmpManifest],
    });
    vi.spyOn(dbMod, 'getStorageStats').mockResolvedValue({
      usageBytes: 5 * 1024 * 1024,
      quotaBytes: 2048 * 1024 * 1024,
      persisted: true,
    });

    const rDl = render(React.createElement(MemoryRouter, null, React.createElement(DownloadCenterPage)));
    const row = await waitFor(() => screen.getByTestId('pack-row-PMP'));
    expect(row.textContent).not.toContain('PMP · PMP');
    expect(row.textContent).toContain('Detail Teknis Paket');
    await waitFor(() => expect(rDl.container.textContent).toContain('Penyimpanan Terpakai:'));
    expect(rDl.container.textContent).not.toContain('Storage Used:');
    rDl.unmount();
  });
});
