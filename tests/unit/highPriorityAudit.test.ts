import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DownloadCenterPage } from '../../src/pages/DownloadCenterPage';
import { HomePage } from '../../src/pages/HomePage';
import * as dbMod from '../../src/database/db';
import { db } from '../../src/database/db';
import * as packageManager from '../../src/services/packageManager';
import { importLocalPackageBytes } from '../../src/services/packageManager';
import { useAppStore } from '../../src/stores/appStore';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';
import { auditQuestionBank } from '../../src/validation/questionValidator';

const ROOT = path.resolve(process.cwd());

describe('High-Priority Audit Remediation (Home Hero, Download Center CTAs & PMP Crisis Distractors)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    useAppStore.setState({
      installedPackIds: [],
      settings: {
        ...useAppStore.getState().settings,
        language: 'en',
      },
    });
  });

  it('switches HomePage hero CTA cleanly between 0 and >=1 installed packs and renders honest certificate copy in ID & EN', async () => {
    vi.spyOn(dbMod, 'getStorageStats').mockResolvedValue({
      usageBytes: 1024 * 1024,
      quotaBytes: 2048 * 1024 * 1024,
      persisted: true,
    });
    vi.spyOn(packageManager, 'fetchAvailablePackageIndex').mockResolvedValue({
      catalogVersion: '1.0.9',
      generatedAt: '2026-12-22T00:00:00.000Z',
      packages: [],
    });

    // 1. 0 installed packs (ID)
    useAppStore.setState({
      installedPackIds: [],
      settings: { ...useAppStore.getState().settings, language: 'id' },
    });
    const r1 = render(React.createElement(MemoryRouter, null, React.createElement(HomePage)));
    expect(screen.getByTestId('home-hero-primary-cta')).toHaveTextContent(/Pilih & Unduh Paket/i);
    expect(screen.getByTestId('home-hero-secondary-cta')).toHaveTextContent(/Jelajahi Materi/i);
    expect(screen.getByTestId('home-hero-subtitle')).toHaveTextContent(
      /raih sertifikat pencapaian internal setelah jalur lulus tinjauan pakar/i
    );
    expect(screen.getByTestId('home-hero-subtitle')).not.toHaveTextContent(/terbitkan sertifikat pencapaian independen/i);
    r1.unmount();

    // 2. >=1 installed packs (EN)
    useAppStore.setState({
      installedPackIds: ['PMP'],
      settings: { ...useAppStore.getState().settings, language: 'en' },
    });
    const r2 = render(React.createElement(MemoryRouter, null, React.createElement(HomePage)));
    expect(screen.getByTestId('home-hero-primary-cta')).toHaveTextContent(/Start Practice/i);
    expect(screen.getByTestId('home-hero-secondary-cta')).toHaveTextContent(/Download Center/i);
    expect(screen.getByTestId('home-hero-offline-ready')).toHaveTextContent(/1 pack ready offline/i);
    expect(screen.getByTestId('home-hero-subtitle')).toHaveTextContent(
      /earn internal achievement certificates once tracks pass independent SME review/i
    );
    r2.unmount();
  });

  it('provides installed card CTAs, post-download action banner without "validated questions" claim, and trackId route handoff', async () => {
    await db.open();
    useAppStore.setState({
      settings: { ...useAppStore.getState().settings, language: 'id' },
    });

    const pmpGz = fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/questions-v1.0.9.json.gz'));
    const pmpManifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/manifest.json'), 'utf8')
    ) as QuestionPackageManifest;

    vi.spyOn(packageManager, 'fetchAvailablePackageIndex').mockResolvedValue({
      catalogVersion: '1.0.9',
      generatedAt: '2026-12-22T00:00:00.000Z',
      packages: [pmpManifest],
    });
    vi.spyOn(dbMod, 'getStorageStats').mockResolvedValue({
      usageBytes: 2 * 1024 * 1024,
      quotaBytes: 2048 * 1024 * 1024,
      persisted: true,
    });
    vi.spyOn(packageManager, 'downloadAndInstallPackage').mockImplementation(async () => {
      return importLocalPackageBytes('questions-v1.0.9.json.gz', new Uint8Array(pmpGz));
    });

    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/downloads'] },
        React.createElement(
          Routes,
          null,
          React.createElement(Route, { path: '/downloads', element: React.createElement(DownloadCenterPage) }),
          React.createElement(Route, {
            path: '/exam-simulator',
            element: React.createElement('div', { 'data-testid': 'exam-route-reached' }, 'Exam Route Ready'),
          })
        )
      )
    );

    const pmpRow = await waitFor(() => screen.getByTestId('pack-row-PMP'));
    fireEvent.click(pmpRow.querySelector('button:last-of-type')!);

    const status = await waitFor(() => screen.getByRole('status'));
    expect(status).toHaveTextContent(/PMP v1\.0\.9 installed.*Practice Preview/i);
    expect(status).not.toHaveTextContent(/validated questions/i);

    expect(screen.getByTestId('post-download-start-cta')).toHaveTextContent(/Mulai Latihan Sekarang/i);
    expect(screen.getByTestId('post-download-study-cta')).toHaveTextContent(/Mode Belajar/i);
    expect(screen.getByTestId('start-practice-PMP')).toHaveTextContent(/Mulai Latihan/i);

    fireEvent.click(screen.getByTestId('post-download-start-cta'));
    await waitFor(() => expect(screen.getByTestId('exam-route-reached')).toBeInTheDocument());
  });

  it('verifies rewritten PMP-0050 crisis distractors, SHA-256 manifest, zero banned extremes, and preserved PENDING_REVIEW', () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/question-packs/pmp/manifest.json'), 'utf8')
    ) as QuestionPackageManifest;
    const gzPath = path.join(ROOT, 'public', manifest.downloadPath);
    const gzBytes = fs.readFileSync(gzPath);
    const actualSha = crypto.createHash('sha256').update(gzBytes).digest('hex');

    expect(manifest.version).toBe('1.0.9');
    expect(actualSha).toBe(manifest.sha256);

    const payload = JSON.parse(zlib.gunzipSync(gzBytes).toString('utf8')) as { questions: QuestionItem[] };
    expect(payload.questions).toHaveLength(72);
    expect(payload.questions.every((q) => q.reviewStatus === 'PENDING_REVIEW')).toBe(true);

    const report = auditQuestionBank('PMP', payload.questions);
    expect(report.structuralErrors).toHaveLength(0);
    expect(report.nearDuplicates).toHaveLength(0);
    expect(report.maxBiasPct).toBeLessThan(30);

    const crisisQ = payload.questions.find((q) => q.id === 'PMP-0050');
    expect(crisisQ).toBeDefined();
    expect(crisisQ!.domainKey).toBe('People');
    expect(crisisQ!.level).toBe(1);
    expect(crisisQ!.correctOptionIds).toEqual(['opt_0']);
    const joinedText = JSON.stringify(payload.questions);
    expect(joinedText).not.toMatch(/90-minute consensus workshop/i);
    expect(joinedText).not.toMatch(/half of their preferred script/i);
    expect(joinedText).not.toMatch(/Withdraw from the incident bridge/i);
    expect(joinedText).not.toMatch(/raw timesheets/i);
    expect(joinedText).not.toMatch(/Delete postal-code data from audit logs/i);
    expect(joinedText).not.toMatch(/unauthenticated prototype screens/i);
  });
});
