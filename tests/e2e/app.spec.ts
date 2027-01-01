import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, strFromU8 } from 'fflate';
import { expect, test } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function buildTestOnlyCertifiedPackJson() {
  const domains = ['People', 'Process', 'Business Environment'];
  const quotas = [17, 20, 13]; // Exact 33/41/26 Largest Remainder for N=50 PMP
  const questions: unknown[] = [];
  let seq = 1;
  domains.forEach((domainKey, di) => {
    for (let i = 0; i < quotas[di]!; i++) {
      const id = `E2E-CERT-${String(seq++).padStart(4, '0')}`;
      questions.push({
        id,
        version: '1.0.0-e2e-test',
        trackId: 'PMP',
        domainKey,
        subdomain: `${domainKey} Core`,
        learningObjective: `E2E-LO-${seq}`,
        competency: `${domainKey} E2E`,
        level: 1,
        difficulty: 'foundation',
        bloomLevel: 'Understand',
        questionType: 'conceptual',
        scenarioFamily: `e2e-fam-${seq}`,
        decisionProblem: `E2E problem ${seq}`,
        reasoningPattern: `E2E reasoning ${seq}`,
        isParameterizedVariant: false,
        isMath: false,
        stem: {
          en: `E2E test certified Level 1 ${domainKey} scenario #${seq}`,
          id: `Skenario tes E2E bersertifikat Level 1 ${domainKey} #${seq}`,
        },
        options: [
          {
            id: 'opt_1',
            text: { en: `Validated answer ${id}`, id: `Jawaban tervalidasi ${id}` },
            distractorRationale: { en: 'Correct.', id: 'Benar.' },
          },
          {
            id: 'opt_2',
            text: { en: `Distractor two ${id}`, id: `Pengecoh dua ${id}` },
            distractorRationale: { en: 'Incorrect.', id: 'Salah.' },
          },
          {
            id: 'opt_3',
            text: { en: `Distractor three ${id}`, id: `Pengecoh tiga ${id}` },
            distractorRationale: { en: 'Incorrect.', id: 'Salah.' },
          },
          {
            id: 'opt_4',
            text: { en: `Distractor four ${id}`, id: `Pengecoh empat ${id}` },
            distractorRationale: { en: 'Incorrect.', id: 'Salah.' },
          },
        ],
        correctOptionIds: ['opt_1'],
        explanation: { en: `Explanation ${id}`, id: `Penjelasan ${id}` },
        referenceTitle: 'PMI PMBOK Guide — Seventh Edition',
        referenceVersion: '7th Edition',
        referenceSection: domainKey,
        referenceMappings: [
          {
            referenceId: 'REF-PMI-PMBOK-7ED-2021',
            classification: 'primary',
            sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
            relevantChapter: domainKey,
            relevantSection: domainKey,
            verifiedClause: null,
            verifiedPage: null,
            supportedClaim: { en: 'Test claim', id: 'Klaim uji' },
            relevanceExplanation: { en: 'Test ref', id: 'Ref uji' },
            learningObjectiveAlignment: `E2E-LO-${seq}`,
          },
        ],
        authoringStatus: 'AUTHORED',
        reviewStatus: 'INDEPENDENTLY_REVIEWED',
        validationStatus: 'STRUCTURALLY_VALIDATED',
        publicationState: 'assessment_eligible',
        structuralStatus: 'PASS',
        independentReviewStatus: 'INDEPENDENTLY_REVIEWED',
        empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
      });
    }
  });
  return JSON.stringify({
    packageId: 'pkg-pmp',
    trackId: 'PMP',
    version: '1.0.0-e2e',
    blueprintVersion: 'ECO-2026-07',
    questions,
  });
}

function getPsm2SampleQuestions() {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/question-packs/psm-ii/manifest.json'), 'utf8')) as {
    downloadPath: string;
  };
  const gz = fs.readFileSync(path.join(ROOT, 'public', m.downloadPath));
  return JSON.parse(strFromU8(gunzipSync(new Uint8Array(gz))));
}

async function dismissSplashIfVisible(page: import('@playwright/test').Page) {
  const skipBtn = page.getByTestId('splash-skip-btn');
  if (await skipBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await skipBtn.click();
    await expect(page.getByTestId('splash-screen')).toBeHidden({ timeout: 2000 });
  }
}

test.describe('Competency Desk Free Web Edition — Remediated E2E & Offline Flow', () => {
  test('displays 5-second themed splash screen on launch and auto-dismisses', async ({ page }) => {
    await page.goto('./');
    const splash = page.getByTestId('splash-screen');
    await expect(splash).toBeVisible();

    const img = page.getByTestId('splash-theme-image');
    await expect(img).toBeVisible();
    const loaded = await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    expect(loaded).toBe(true);

    // Must remain visible for ~5s and then auto-dismiss
    await expect(splash).toBeHidden({ timeout: 7000 });
  });

  test('onboarding, Knowledge Library, Study Mode full learning panel, session recovery, recommendations & offline persistence', async ({
    page,
    context,
  }) => {
    const psmData = getPsm2SampleQuestions();
    expect(psmData.questions.length).toBe(62);

    await page.goto('./');
    await dismissSplashIfVisible(page);

    // 1. Onboarding rejects blank/whitespace display name
    const nameInput = page.locator('#onboarding-name');
    await nameInput.fill('   ');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    await nameInput.fill('Widi Raspito Utomo');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();
    await expect(page.getByText(/Welcome back, Widi Raspito Utomo/i)).toBeVisible();
    await expect(page.getByTestId('home-hero-subtitle')).toContainText(/internal achievement certificates once tracks pass independent SME review/i);
    await expect(page.getByTestId('home-hero-primary-cta')).toContainText(/Browse & Download Packs/i);
    await expect(page.getByTestId('community-scoreboard-section')).toBeVisible();
    await expect(page.getByTestId('community-scoreboard-empty')).toBeVisible();
    await page.getByTestId('hub-tab-reviews').click();
    await expect(page.getByTestId('community-reviews-empty')).toBeVisible();
    await page.getByTestId('hub-tab-scores').click();

    // 2. Verify Download Center pagination reaches #218/218, quality-maturity badges, post-download CTA UX, and Study Guides
    await page.goto('./#/knowledge-library?tab=guides');
    await expect(page.getByText(/Basic Chip, Semiconductors & Microprocessor Architecture/i).first()).toBeVisible();
    await expect(page.getByText(/Government Procurement Level-1/i).first()).toBeVisible();
    await expect(page.getByText(/ProKanban\.org PK I/i).first()).toBeVisible();
    await expect(page.getByText(/PMBOK® Guide — Eighth Edition/i).first()).toBeVisible();

    await page.goto('./#/downloads');
    await expect(page.getByText(/Catalog Packages: 218 \/ 218/i)).toBeVisible();
    await expect(page.getByText(/Showing 1–20 of 218 packages/i).first()).toBeVisible();
    await expect(page.getByTestId('maturity-badge-PMP')).toContainText(/Deep-Curated — Practice Preview/i);

    await page.getByRole('button', { name: /Last page/i }).first().click();
    await expect(page.getByText(/#218\/218/)).toBeVisible();
    await page.getByRole('button', { name: /First page/i }).first().click();

    const psmRow = page.getByTestId('pack-row-PSM-II');
    await expect(page.getByRole('button', { name: /Install Visible \(218 · ~/i })).toBeVisible();
    await psmRow.getByTestId('download-pack-PSM-II').click();
    await expect(page.getByRole('status')).toContainText(/PSM-II v1\.8\.0 installed.*Practice Preview/i);
    await expect(page.getByTestId('post-download-next-steps')).toBeVisible();
    await expect(page.getByTestId('post-download-start-cta')).toBeVisible();
    await expect(page.getByTestId('post-download-study-cta')).toBeVisible();
    await expect(page.getByTestId('start-practice-PSM-II')).toBeVisible();

    await page.getByPlaceholder(/Search track ID/i).fill('STRAT-PROC');
    await expect(page.getByTestId('maturity-badge-STRAT-PROC')).toContainText(/Template Draft — refinement in progress/i);

    await page.getByPlaceholder(/Search track ID/i).fill('KANBAN-PRO-PK1');
    const kanbanRow = page.getByTestId('pack-row-KANBAN-PRO-PK1');
    await expect(page.getByTestId('maturity-badge-KANBAN-PRO-PK1')).toContainText(/Deep-Curated — Practice Preview/i);
    await kanbanRow.getByTestId('download-pack-KANBAN-PRO-PK1').click();
    await expect(page.getByRole('status')).toContainText(/KANBAN-PRO-PK1 v1\.8\.0 installed/i);

    await page.goto('./');
    await expect(page.getByTestId('home-hero-primary-cta')).toContainText(/Start Practice/i);
    await expect(page.getByTestId('home-hero-offline-ready')).toContainText(/2 packs ready offline/i);

    await page.goto('./#/downloads');
    await page.getByPlaceholder(/Search track ID/i).fill('KANBAN-PRO-PK1');
    await page.getByTestId('start-practice-KANBAN-PRO-PK1').click();
    await expect(page).toHaveURL(/#\/exam-simulator\?track=KANBAN-PRO-PK1/);

    // 3. Pre-Exam Transparency Notice (M-02) + Study Mode Complete 11-Field Learning Experience + BL-012 Report Issue + Save/Notes
    await page.goto('./#/exam-simulator?track=PSM-II&mode=study_mode');
    await expect(page.getByTestId('pre-exam-preview-notice')).toContainText(/Practice Preview/i);
    await expect(page.getByTestId('pre-exam-preview-notice')).toContainText(/Certificate Locked/i);
    await page.getByRole('button', { name: /Start Assessment/i }).click();
    await expect(page.getByText(/Q 1 \//)).toBeVisible();
    await page.keyboard.press('a');
    await expect(page.getByText(/Detailed Answer Explanation/i)).toBeVisible();
    await expect(page.getByTestId('finish-exam-btn')).not.toHaveClass(/bg-emerald-700/);
    await expect(page.getByText(/Underlying Concept/i)).toBeVisible();
    await expect(page.getByText(/Common Misconceptions/i)).toBeVisible();
    const rateBtn = page.locator('[data-testid^="rate-question-"]').first();
    const rateTestId = await rateBtn.getAttribute('data-testid');
    const currentQid = (rateTestId ?? '').replace(/^rate-question-/, '');
    expect(currentQid).toMatch(/^PSM2-/);
    await rateBtn.click();
    await expect(page.getByTestId('track-review-modal')).toBeVisible();
    await expect(page.getByTestId('review-question-id-input')).toHaveValue(currentQid);
    await expect(page.getByTestId('review-consent-checkbox')).not.toBeChecked();
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await page.getByTestId('report-question-toggle').click();
    await expect(page.getByTestId('report-question-preview')).toContainText(/Track ID.*PSM-II/);
    await expect(page.getByTestId('report-question-preview')).not.toContainText(/Widi Raspito Utomo/);
    await page.getByRole('button', { name: /Save to Reading List/i }).click();
    await expect(page.getByRole('button', { name: /Saved to Reading List/i })).toBeVisible();

    await page.getByRole('button', { name: /Add Personal Note/i }).click();
    await page.getByPlaceholder(/Write your personal study note/i).fill('Review Scrum Guide commitment details.');
    await page.getByRole('button', { name: /Save Note/i }).click();
    await expect(page.getByText(/Saved locally/i)).toBeVisible();

    // Finish Study Mode & verify Personalized Recommendations + Share Score modal opt-in consent
    await page.getByRole('button', { name: /Finish Exam|Submit/i }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: /Finish Exam|Submit/i }).click();
    await expect(page.getByText(/Scored Accuracy/i)).toBeVisible();

    await page.getByTestId('open-share-score-modal').click();
    await expect(page.getByTestId('share-consent-checkbox')).not.toBeChecked();
    await expect(page.getByTestId('share-payload-preview')).toContainText(/self_reported_practice/);
    await page.getByRole('button', { name: 'Close', exact: true }).click();

    await page.getByTestId('open-track-review-modal').click();
    await expect(page.getByTestId('track-review-modal')).toBeVisible();
    await page.getByTestId('review-star-4').click();
    await page.getByTestId('review-cat-DISTRACTOR').click();
    await expect(page.getByTestId('review-payload-preview')).toContainText(/"rating": 4/);
    await page.getByRole('button', { name: 'Close', exact: true }).click();

    // 4. Knowledge Library persists reading list, notes & filters cleanly offline
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) await navigator.serviceWorker.ready;
    });
    await page.waitForTimeout(800);
    await context.setOffline(true);

    await page.goto('./#/knowledge-library');
    await expect(page.getByText(/Knowledge Library & Normalized Reference Catalog/i)).toBeVisible();
    await page.getByRole('button', { name: /Notes \(1\)/i }).click();
    await expect(page.getByText(/Review Scrum Guide commitment details\./i)).toBeVisible();

    await page.goto('./#/question-bank?track=PSM-II');
    await expect(page.getByText(/Showing 62 of 62 loaded items/i)).toBeVisible();
    await expect(page.getByText(/Official Source/i).first()).toBeVisible();
    await context.setOffline(false);
  });

  test('truthfully locks certificate on unreviewed pilot packs, permits L1 certification on reviewed pool, exports PDF/PNG/social & encrypted backup', async ({
    page,
  }) => {
    await page.goto('./');
    await dismissSplashIfVisible(page);
    await page.locator('#onboarding-name').fill('Sari Kusuma');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();

    // 1. Verify PSM-II pilot truthfully locks Level 1 certificate assessment & displays locked certificate gallery disclaimer
    await page.goto('./#/certificates');
    await expect(page.getByTestId('certificate-locked-notice')).toContainText(/Certificate Issuance Currently Locked/i);
    await expect(page.getByTestId('certificate-locked-notice')).toContainText(/not official provider certifications/i);

    await page.goto('./#/downloads');
    const psmRow = page.getByTestId('pack-row-PSM-II');
    await psmRow.getByTestId('download-pack-PSM-II').click();
    await expect(page.getByRole('status')).toContainText(/PSM-II v1\.8\.0 installed/i);

    await page.goto('./#/exam-simulator?track=PSM-II&mode=level_assessment');
    await expect(page.getByText(/Level 1 Certificate Assessment Locked/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Start Assessment/i })).toBeDisabled();

    // 2. Import test-only certified L1 PMP fixture in-memory via Download Center local importer
    await page.goto('./#/downloads');
    const certJson = buildTestOnlyCertifiedPackJson();
    await page.locator('input[type="file"]').setInputFiles({
      name: 'e2e-certified-pmp.json',
      mimeType: 'application/json',
      buffer: Buffer.from(certJson, 'utf8'),
    });
    await expect(page.getByRole('status')).toContainText(/Imported PMP v1\.0\.0-e2e \(50 questions\)/i);

    // 3. Complete all 50 certified Level 1 questions accurately -> Earn Certificate
    await page.goto('./#/exam-simulator?track=PMP&mode=level_assessment');
    await page.getByRole('button', { name: /Start Assessment/i }).click();

    for (let i = 0; i < 50; i++) {
      await page.getByRole('button', { name: /Validated answer E2E-CERT-/i }).first().click();
      if (i < 49) await page.getByRole('button', { name: 'Next', exact: true }).click();
    }
    await page.getByRole('button', { name: /Finish Exam|Submit/i }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: /Finish Exam|Submit/i }).click();

    await expect(page.getByText(/Level 1 Certificate Issued/i)).toBeVisible();
    await page.getByRole('button', { name: /Preview Certificate & Social Card/i }).click();

    // 4. Verify PNG, PDF, Social PNG exports & encrypted backup
    await expect(page.getByAltText(/Certificate preview CD-/i)).toBeVisible();
    const [pngDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download PNG/i }).click(),
    ]);
    expect(pngDownload.suggestedFilename()).toMatch(/^CD-\d{4}-PMP-L1-.*\.png$/);

    const [pdfDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download PDF/i }).click(),
    ]);
    expect(pdfDownload.suggestedFilename()).toMatch(/^CD-\d{4}-PMP-L1-.*\.pdf$/);

    await page.goto('./#/settings');
    await expect(page.getByTestId('privacy-backup-safeguards')).toContainText(/Passphrase Loss Warning/i);
    await expect(page.getByTestId('privacy-backup-safeguards')).toContainText(/Single-Device Local Storage/i);
    await expect(page.getByTestId('privacy-backup-safeguards')).toContainText(/Internal Certificate Disclaimer/i);
    await page.getByPlaceholder(/Optional passphrase/i).fill('MyOfflinePass2026');
    const [encDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Export Encrypted/i }).click(),
    ]);
    expect(encDownload.suggestedFilename()).toMatch(/\.enc\.cdbackup$/);
  });
});
