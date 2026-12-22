import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CommunityScoresSection } from '../../src/components/CommunityScoresSection';
import { ShareScoreModal } from '../../src/components/ShareScoreModal';
import { DownloadCenterPage } from '../../src/pages/DownloadCenterPage';
import * as dbMod from '../../src/database/db';
import { db } from '../../src/database/db';
import { importLocalPackageBytes } from '../../src/services/packageManager';
import * as packageManager from '../../src/services/packageManager';
import { useAppStore } from '../../src/stores/appStore';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';
import {
  buildShareScorePayload,
  computeAccuratePct,
  fetchCommunityScores,
  neutralizeSheetFormula,
  submitCommunityScore,
  validateCommunityAlias,
} from '../../src/utils/communityScoreboard';
import { auditQuestionBank } from '../../src/validation/questionValidator';

const ROOT = path.resolve(process.cwd());

function loadPack(slug: string): QuestionItem[] {
  const gz = path.join(ROOT, 'public/question-packs', slug, 'questions-v1.0.8.json.gz');
  const payload = JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8')) as {
    questions: QuestionItem[];
  };
  return payload.questions;
}

describe('v1.0.8 Post-Download UX, Discipline Distractors, Pilot Cleanup & Opt-In Community Scoreboard', () => {
  afterEach(() => {
    try {
      window?.localStorage?.clear?.();
    } catch {
      // Ignore if jsdom lacks localStorage
    }
    vi.restoreAllMocks();
  });

  it('verifies all 4 v1.0.7 surgical fixes verbatim across rebuilt packs', () => {
    const pbj = loadPack('pbj-lkpp-l1');
    const pbj01 = pbj.find((q) => q.id === 'PBJ-LKPP-L1-0001')!;
    const pbj21 = pbj.find((q) => q.id === 'PBJ-LKPP-L1-0021')!;
    const pbj46 = pbj.find((q) => q.id === 'PBJ-LKPP-L1-0046')!;
    expect(pbj21.explanation.en).toContain('Article 26(5)');
    expect(pbj21.explanation.en).toContain('Article 33(3)(b)');
    expect(pbj21.explanation.en).not.toContain('Art. 44');
    expect(pbj01.options[3]!.distractorRationale.en).toContain('district Pokja Pemilihan');
    expect(pbj01.options[3]!.distractorRationale.en).not.toContain('ministry Pokja');
    expect(pbj46.explanation.id).toContain('mengusulkan Sanksi Daftar Hitam');
    expect(pbj46.explanation.id).toContain('Pasal 78 ayat (5)');

    const pdp = loadPack('uu-pdp-dpo');
    const pdp46 = pdp.find((q) => q.id === 'UU-PDP-DPO-0046')!;
    expect(pdp46.explanation.en).toContain('Art. 58(5)');
    expect(pdp46.explanation.en).toContain('PP No. 33/2026');

    const tax = loadPack('tax-brevet-ab');
    const tax28 = tax.find((q) => q.id === 'TAX-BREVET-AB-0028')!;
    expect(tax28.stem.id).toContain('PMK 50/2025 dan PMK 53/2025');
    expect(tax28.explanation.id).toContain('PMK 50/2025 dan PMK 53/2025');
    expect(tax28.stem.id).not.toContain('PMK 50/2025 jo.');
  });

  it('confirms 0 dupRefSections, 0 repDec, 0 repOpener, 0 crossReuse & realistic distractors across all 8 curated tracks', () => {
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
    const audit = JSON.parse(fs.readFileSync(path.join(ROOT, 'reports/academic-audit-latest.json'), 'utf8')) as {
      tracks: Array<{
        trackId: string;
        duplicateReferenceSectionCount: number;
        repeatedDecisionProblems: number;
        repeatedStemOpeners: number;
        distractorBoilerplateWarning: boolean;
        crossTrackReusedDistractors: number;
      }>;
    };

    for (const slug of curatedSlugs) {
      const qs = loadPack(slug);
      const rep = auditQuestionBank(qs[0]!.trackId, qs);
      expect(rep.structuralErrors).toHaveLength(0);
      expect(rep.nearDuplicates).toHaveLength(0);
      expect(rep.duplicateReferenceSectionCount).toBe(0);
      expect(rep.maxBiasPct).toBeLessThan(30);

      const raw = JSON.stringify(qs);
      expect(raw).not.toContain('before unverified escalation or scope drift occurs');
      expect(raw).not.toContain('fabricate an 18-month feature schedule');
      expect(raw).not.toContain('simply dislike technology');

      const auditEntry = audit.tracks.find((t) => t.trackId === qs[0]!.trackId)!;
      expect(auditEntry.duplicateReferenceSectionCount).toBe(0);
      expect(auditEntry.repeatedDecisionProblems).toBe(0);
      expect(auditEntry.repeatedStemOpeners).toBe(0);
      expect(auditEntry.distractorBoilerplateWarning).toBe(false);
      expect(auditEntry.crossTrackReusedDistractors).toBe(0);
    }
  });

  it('enforces formula-injection neutralization, PII blocking & graceful unconfigured handling in communityScoreboard.ts', async () => {
    expect(neutralizeSheetFormula('=cmd|"/C calc"!A0')).toBe("'=cmd|\"/C calc\"!A0");
    expect(neutralizeSheetFormula('+SUM(A1:A2)')).toBe("'+SUM(A1:A2)");
    expect(neutralizeSheetFormula('-1+1')).toBe("'-1+1");
    expect(neutralizeSheetFormula('@evil')).toBe("'@evil");

    expect(validateCommunityAlias('user@example.com', false).valid).toBe(false);
    expect(validateCommunityAlias('081234567890', false).valid).toBe(false);
    expect(validateCommunityAlias('https://spam.example', false).valid).toBe(false);
    const clamped = validateCommunityAlias('VeryLongPracticeAliasExceedingTwentyFourCharacters', false);
    expect(clamped.valid).toBe(true);
    expect(clamped.alias.length).toBeLessThanOrEqual(24);

    expect(computeAccuratePct(35, 50)).toBe(70);
    expect(computeAccuratePct(0, 0)).toBe(0);

    const payload = buildShareScorePayload({
      submissionId: 'res-123',
      alias: 'Widi-Learner',
      isAnonymous: false,
      trackId: 'PMP',
      trackTitle: 'Project Management Professional',
      level: 1,
      mode: 'study_mode',
      score: 41,
      totalQuestions: 50,
      completedAt: '2026-12-22T10:00:00.000Z',
    });
    expect(Object.keys(payload)).toEqual([
      'submissionId',
      'alias',
      'isAnonymous',
      'trackId',
      'trackTitle',
      'level',
      'mode',
      'score',
      'totalQuestions',
      'accuracyPct',
      'completedAt',
      'appVersion',
      'sourceTag',
    ]);
    expect(payload.accuracyPct).toBe(82);
    expect(payload.sourceTag).toBe('self_reported_practice');

    const unconfiguredFeed = await fetchCommunityScores('');
    expect(unconfiguredFeed).toEqual({
      configured: false,
      items: [],
      cachedAt: null,
      offlineFallback: false,
    });
    const unconfiguredSubmit = await submitCommunityScore(payload, '');
    expect(unconfiguredSubmit.ok).toBe(false);
    expect(unconfiguredSubmit.status).toBe('UNCONFIGURED');
  });

  it('ShareScoreModal starts unchecked, prevents automatic POST, and CommunityScoresSection ships zero fake scores', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(React.createElement(CommunityScoresSection, { endpointOverride: '' }));
    await waitFor(() => expect(screen.getByTestId('community-scoreboard-empty')).toBeInTheDocument());
    expect(screen.getByText(/Self-Reported · Practice Preview/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    render(
      React.createElement(ShareScoreModal, {
        open: true,
        onClose: vi.fn(),
        endpointOverride: 'https://script.google.com/macros/s/mock/exec',
        entry: {
          submissionId: 'res-test-1',
          trackId: 'PSM-II',
          trackTitle: 'Professional Scrum Master II',
          level: 1,
          mode: 'study_mode',
          score: 45,
          totalQuestions: 62,
          completedAt: '2026-12-22T10:00:00.000Z',
        },
      })
    );
    const consent = screen.getByTestId('share-consent-checkbox') as HTMLInputElement;
    const submitBtn = screen.getByTestId('share-submit-btn') as HTMLButtonElement;
    expect(consent.checked).toBe(false);
    expect(submitBtn.disabled).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('renders post-download next-step CTA banner and Start Practice button in DownloadCenterPage and preserves user data across v1.0.7 -> v1.0.8 upgrade', async () => {
    await db.open();
    await useAppStore.setState({
      settings: {
        ...useAppStore.getState().settings,
        language: 'id',
      },
    });
    await db.userProfile.put({
      profileId: 'local-user',
      displayName: 'Widi Raspito Utomo',
      currentRole: 'PO',
      targetRole: 'Executive',
      preferredLanguage: 'id',
      learningInterests: ['PMP'],
      createdAt: '2026-12-20T00:00:00.000Z',
      updatedAt: '2026-12-22T00:00:00.000Z',
    });
    await db.bookmarks.put({
      questionId: 'PMP-0001',
      trackId: 'PMP',
      note: 'Persist v1.0.7 note',
      createdAt: '2026-12-22T00:00:00.000Z',
    });

    const pmpGz = fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/questions-v1.0.8.json.gz'));
    const pmpManifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/manifest.json'), 'utf8')
    ) as QuestionPackageManifest;

    vi.spyOn(packageManager, 'fetchAvailablePackageIndex').mockResolvedValue({
      catalogVersion: '1.0.8',
      generatedAt: '2026-12-22T00:00:00.000Z',
      packages: [pmpManifest],
    });
    vi.spyOn(dbMod, 'getStorageStats').mockResolvedValue({
      usageBytes: 5 * 1024 * 1024,
      quotaBytes: 2048 * 1024 * 1024,
      persisted: true,
    });
    vi.spyOn(packageManager, 'downloadAndInstallPackage').mockImplementation(async () => {
      const rec = await importLocalPackageBytes('questions-v1.0.8.json.gz', new Uint8Array(pmpGz));
      return rec;
    });

    render(React.createElement(MemoryRouter, null, React.createElement(DownloadCenterPage)));

    const pmpRow = await waitFor(() => screen.getByTestId('pack-row-PMP'));
    expect(screen.getByTestId('maturity-badge-PMP')).toHaveTextContent(/Kurasi Mendalam/i);
    const dlBtn = pmpRow.querySelector('button:last-of-type')!;
    fireEvent.click(dlBtn);

    const banner = await waitFor(() => screen.getByTestId('post-download-next-steps'));
    expect(banner).toHaveTextContent(/Paket PMP .* siap digunakan secara offline/i);
    expect(screen.getByTestId('post-download-start-cta')).toHaveTextContent(/Mulai Latihan Sekarang/i);
    expect(await screen.findByTestId('start-practice-PMP')).toHaveTextContent(/Mulai Latihan/i);

    expect((await db.userProfile.get('local-user'))?.displayName).toBe('Widi Raspito Utomo');
    expect((await db.bookmarks.get('PMP-0001'))?.note).toBe('Persist v1.0.7 note');
    expect((await db.installedPackages.get('pkg-pmp'))?.version).toBe('1.0.8');
  });
});
