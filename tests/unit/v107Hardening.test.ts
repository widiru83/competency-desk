import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FORMULA_LAB_ITEMS } from '../../src/data/formulaLabData';
import { MASTER_CATALOG_MAP } from '../../src/data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { STUDY_MATERIALS } from '../../src/data/studyMaterials';
import * as dbMod from '../../src/database/db';
import { db } from '../../src/database/db';
import { DownloadCenterPage } from '../../src/pages/DownloadCenterPage';
import * as packageManager from '../../src/services/packageManager';
import { useAppStore } from '../../src/stores/appStore';
import type { QuestionItem, QuestionPackageManifest } from '../../src/types/domain';
import { auditQuestionBank, validateQuestionStructure } from '../../src/validation/questionValidator';

const ROOT = path.resolve(process.cwd());

function loadPackQuestions(slug: string): QuestionItem[] {
  const gzPath = path.join(ROOT, 'public/question-packs', slug, 'questions-v1.0.11.json.gz');
  const payload = JSON.parse(zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8')) as {
    questions: QuestionItem[];
  };
  return payload.questions;
}

describe('v1.0.7 Academic Quality Integrity Cleanup, 2026 Regulatory Precision & WebKit Storage Guard', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('eliminates secondary reference padding and copied relevantSection strings across PBJ-LKPP-L1, UU-PDP-DPO & TAX-BREVET-AB', () => {
    const slugs = ['pbj-lkpp-l1', 'uu-pdp-dpo', 'tax-brevet-ab'] as const;
    for (const slug of slugs) {
      const qs = loadPackQuestions(slug);
      expect(qs).toHaveLength(50);

      const rep = auditQuestionBank(qs[0]!.trackId, qs);
      expect(rep.structuralErrors).toHaveLength(0);
      expect(rep.duplicateReferenceSectionCount).toBe(0);

      for (const q of qs) {
        const mappings = q.referenceMappings ?? [];
        expect(mappings.length).toBeGreaterThanOrEqual(1);
        const refIds = mappings.map((m) => m.referenceId);

        if (slug === 'pbj-lkpp-l1') {
          expect(refIds).not.toContain('REF-CIPS-ISO20400');
          expect(refIds).toEqual(['REF-LKPP-PBJ-ID']);
        }
        if (slug === 'tax-brevet-ab') {
          expect(refIds).not.toContain('REF-AACSB-EXEC-CORP');
          expect(refIds).toEqual(['REF-DJP-TAX-HPP-ID']);
        }
        if (slug === 'uu-pdp-dpo') {
          expect(refIds).toContain('REF-UU-PDP-27-2022');
          const nist = mappings.find((m) => m.referenceId === 'REF-NIST-SP800-53R5');
          if (nist) {
            expect(nist.relevantSection).toContain('NIST SP 800-53 Rev. 5');
            expect(nist.relevantSection).not.toMatch(/\bPasal\b/i);
          }
        }
      }
    }

    // Confirm 1 verified primary reference passes validateQuestionStructure with 0 errors
    const singleRefItem = loadPackQuestions('pbj-lkpp-l1')[0]!;
    expect(singleRefItem.referenceMappings).toHaveLength(1);
    expect(validateQuestionStructure(singleRefItem)).toHaveLength(0);
  });

  it('removes cartoonish/filler distractors and enforces realistic L1-L5 distribution + EN/ID parity across PBJ-LKPP-L1, UU-PDP-DPO & TAX-BREVET-AB', () => {
    const bannedPatterns = [
      /\baltogether\b/i,
      /\bvoluntarily\b/i,
      /\binnocently\b/i,
      /\bcyber-cafe\b/i,
      /\bwarnet\b/i,
      /\bcoffee kiosk\b/i,
      /\bpdf marketing flyers\b/i,
    ];

    for (const slug of ['pbj-lkpp-l1', 'uu-pdp-dpo', 'tax-brevet-ab'] as const) {
      const qs = loadPackQuestions(slug);
      const rep = auditQuestionBank(qs[0]!.trackId, qs);
      expect(rep.maxBiasPct).toBeLessThan(30);
      expect(rep.nearDuplicates).toHaveLength(0);

      const levels = new Set(qs.map((q) => q.level));
      expect(levels.has(1)).toBe(true);
      expect(levels.has(2)).toBe(true);
      expect(levels.has(3)).toBe(true);
      expect(levels.has(4)).toBe(true);
      expect(levels.size).toBeGreaterThanOrEqual(4);

      const rawText = JSON.stringify(qs);
      for (const pat of bannedPatterns) {
        expect(rawText, `Banned phrase ${pat} found in ${slug}`).not.toMatch(pat);
      }
    }

    // Specific item inspections from PO/PM review
    const pbj = loadPackQuestions('pbj-lkpp-l1');
    const pbj0046 = pbj.find((q) => q.id === 'PBJ-LKPP-L1-0046')!;
    expect(pbj0046.options.some((o) => o.text.id.includes('Daftar Hitam'))).toBe(true);

    const pdp = loadPackQuestions('uu-pdp-dpo');
    const pdp0046 = pdp.find((q) => q.id === 'UU-PDP-DPO-0046')!;
    expect(pdp0046.level).toBeGreaterThanOrEqual(3);
  });

  it('closes 2026 regulatory precision notes: PMK 50/2025 + PMK 53/2025, PP 33/2026 Jan 16 2027 without unverified 12 chapters, clean POJK 13/2021 Pasal 37, and PMBOK 8 pp. 40/157/170', () => {
    const taxRef = REFERENCE_CATALOG_MAP.get('REF-DJP-TAX-HPP-ID')!;
    expect(taxRef.exactTitle).toContain('PMK 50/2025');
    expect(taxRef.exactTitle).toContain('PMK 53/2025');
    const taxMat = STUDY_MATERIALS.find((m) => m.id === 'MAT-TAX-BREVET')!;
    expect(taxMat.overview.en).toContain('PMK 50/2025');
    const taxFormula = FORMULA_LAB_ITEMS.find((f) => f.id === 'tax-ppn-pph23')!;
    expect(taxFormula.definition.en).toContain('PMK 50/2025');

    const taxQs = loadPackQuestions('tax-brevet-ab');
    const cryptoQ = taxQs.find((q) => q.id === 'TAX-BREVET-AB-0028')!;
    expect(cryptoQ.explanation.en).toContain('PMK 50/2025');
    expect(cryptoQ.explanation.en).toContain('PMK 53/2025');
    expect(cryptoQ.explanation.en).toMatch(/PPMSE/i);

    const pdpRef = REFERENCE_CATALOG_MAP.get('REF-UU-PDP-27-2022')!;
    expect(pdpRef.accessNote.en).toContain('Jan 16, 2027');
    expect(pdpRef.accessNote.en).not.toContain('12 chapters');
    expect(pdpRef.accessNote.id).not.toContain('12 bab');
    const pdpMat = STUDY_MATERIALS.find((m) => m.id === 'MAT-UU-PDP')!;
    expect(pdpMat.overview.en).not.toContain('12 chapters');
    expect(pdpMat.overview.id).not.toContain('12 bab');

    const pojkRef = REFERENCE_CATALOG_MAP.get('REF-OJK-POJK18-RISK')!;
    expect(pojkRef.frameworkEdition).toBe('POJK 18/POJK.03/2016 jo. POJK 13/POJK.03/2021 Pasal 37');
    expect(pojkRef.accessNote.en).not.toContain('Art. 37(c)');
    expect(pojkRef.accessNote.id).not.toContain('huruf c');

    const pmbok8 = REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-8ED-2025')!;
    expect(pmbok8.accessNote.en).toContain('p. 40 Fig. 2-14');
    expect(pmbok8.accessNote.en).toContain('p. 157');
    expect(pmbok8.accessNote.en).toContain('p. 170');
  });

  it('displays bilingual WebKit / low-quota storage budget warning and size estimate in DownloadCenterPage when quota is tight or >=70% used', async () => {
    await db.open();
    await useAppStore.setState({
      settings: {
        ...useAppStore.getState().settings,
        language: 'en',
      },
    });

    const mockManifest: QuestionPackageManifest = {
      packageId: 'pkg-pmp',
      trackId: 'PMP',
      version: '1.0.11',
      publishedAt: '2026-12-22T00:00:00.000Z',
      blueprintVersion: 'ECO-2026-07',
      effectiveDate: '2026-12-22',
      learningObjectivesCount: 1,
      domainDistribution: { People: 72 },
      availableQuestionCount: 72,
      validatedQuestionCount: 72,
      countByDifficulty: { foundation: 10, practitioner: 20, advanced: 22, professional: 15, mastery: 5 },
      countByType: { situational_judgment: 50, conceptual: 22 },
      countByLevel: { '1': 10, '2': 20, '3': 22, '4': 15, '5': 5 },
      contentReviewStatus: 'STRUCTURALLY_VERIFIED',
      compressedSizeBytes: 512 * 1024,
      uncompressedSizeBytes: 4 * 1024 * 1024,
      sha256: 'abc',
      requiredAppVersion: '1.0.0',
      languages: ['en', 'id'],
      updateHistory: [{ version: '1.0.11', date: '2026-12-22', summary: 'Test' }],
      downloadPath: 'question-packs/pmp/questions-v1.0.11.json.gz',
    };

    vi.spyOn(packageManager, 'fetchAvailablePackageIndex').mockResolvedValue({
      catalogVersion: '1.0.11',
      generatedAt: '2026-12-22T00:00:00.000Z',
      packages: [mockManifest],
    });
    vi.spyOn(dbMod, 'getStorageStats').mockResolvedValue({
      usageBytes: 780 * 1024 * 1024,
      quotaBytes: 1000 * 1024 * 1024,
      persisted: true,
    });

    render(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(DownloadCenterPage)
      )
    );

    const warn = await waitFor(() => screen.getByTestId('storage-budget-warning'));
    expect(warn).toHaveTextContent(/78\.0%/);
    expect(warn).toHaveTextContent(/Safari\/iOS/i);
    const installVisibleBtn = await waitFor(() =>
      screen.getByRole('button', { name: /Install Visible \(1 · ~4\.0 MB\)/i })
    );
    expect(installVisibleBtn).toBeInTheDocument();
    expect(MASTER_CATALOG_MAP.get('PMP')?.packageVersion).toBe('1.0.11');
  });
});
