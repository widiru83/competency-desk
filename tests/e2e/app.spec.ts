import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync, strFromU8 } from 'fflate';
import { expect, test } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function loadPsm2CorrectLookup(): Map<string, string> {
  const gz = fs.readFileSync(path.join(ROOT, 'public/question-packs/psm-ii/questions-v1.0.0.json.gz'));
  const json = JSON.parse(strFromU8(gunzipSync(new Uint8Array(gz)))) as {
    questions: Array<{
      id: string;
      stem: { en: string };
      options: Array<{ id: string; text: { en: string } }>;
      correctOptionIds: string[];
    }>;
  };
  const map = new Map<string, string>();
  for (const q of json.questions) {
    const corrOpt = q.options.find((o) => o.id === q.correctOptionIds[0]);
    if (corrOpt) map.set(q.stem.en, corrOpt.text.en);
  }
  return map;
}

test.describe('Competency Desk Free Web Edition — E2E & Offline Flow', () => {
  test('onboarding, language switch, package install, exam recovery, completion & offline persistence', async ({
    page,
    context,
  }) => {
    await page.goto('./');

    // 1. Onboarding validates whitespace rejection & stores displayName locally
    const nameInput = page.locator('#onboarding-name');
    await expect(nameInput).toBeVisible();
    await nameInput.fill('   ');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    await nameInput.fill('Widi Raspito Utomo');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();
    await expect(page.getByText(/Welcome back, Widi Raspito Utomo/i)).toBeVisible();

    // 2. Bilingual toggle EN <-> ID
    await page.getByRole('button', { name: 'Switch language' }).click();
    await expect(page.getByText(/Selamat datang kembali, Widi Raspito Utomo/i)).toBeVisible();
    await page.getByRole('button', { name: 'Switch language' }).click();

    // 3. Download & Install PSM-II package via Download Center
    await page.goto('./#/downloads');
    await expect(page.getByText('PSM-II', { exact: true }).first()).toBeVisible();
    const psmRow = page.locator('div').filter({ hasText: 'PSM-II' }).filter({ hasText: 'Download (' }).last();
    await psmRow.getByRole('button', { name: /Download/i }).click();
    await expect(page.getByRole('status')).toContainText(/PSM-II v1\.0\.0 installed/i);

    // 4. Launch Level 1 Assessment (50 questions on PSM-II), test calculator, answer Q1 & refresh persistence
    await page.goto('./#/exam-simulator?track=PSM-II');
    await page.getByRole('button', { name: /Start Assessment/i }).click();
    await expect(page.getByText('Q 1 / 50')).toBeVisible();

    // Test built-in safe calculator
    await page.getByRole('button', { name: /Calculator/i }).click();
    await page.getByPlaceholder(/\(180000/i).fill('(180 / 200) * 100');
    await page.getByRole('button', { name: /= Compute/i }).click();
    await expect(page.getByText('90', { exact: true })).toBeVisible();

    // Select first option & flag Q1
    await page.keyboard.press('a');
    await page.keyboard.press('f');

    // Reload browser and confirm Resume Session recovery works seamlessly
    await page.reload();
    await expect(page.getByText(/Saved Exam Session Ready to Resume|Resume Saved Assessment/i)).toBeVisible();
    await page.getByRole('button', { name: /Resume/i }).first().click();
    await expect(page.getByText('Q 1 / 50')).toBeVisible();

    // Submit exam & verify results breakdown renders
    await page.getByRole('button', { name: /Finish Exam|Submit/i }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: /Finish Exam|Submit/i }).click();
    await expect(page.getByText(/Scored Accuracy/i)).toBeVisible();
    await expect(page.getByText(/Domain Performance Breakdown/i)).toBeVisible();

    // 5. True Offline verification after Service Worker finishes precaching
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
    });
    await page.waitForTimeout(1000);
    await context.setOffline(true);
    await page.goto('./#/question-bank?track=PSM-II');
    await expect(page.getByText(/Showing 62 of 62 loaded items/i)).toBeVisible({ timeout: 10000 });
    await context.setOffline(false);
  });

  test('passes Level 1 PSM-II assessment, issues certificate, exports PDF/PNG & social card, and verifies encrypted backup', async ({
    page,
  }) => {
    const answerLookup = loadPsm2CorrectLookup();

    await page.goto('./');
    await page.locator('#onboarding-name').fill('Sari Kusuma');
    await page.getByRole('button', { name: /Start Learning Offline/i }).click();

    await page.goto('./#/downloads');
    const psmRow = page.locator('div').filter({ hasText: 'PSM-II' }).filter({ hasText: 'Download (' }).last();
    await psmRow.getByRole('button', { name: /Download/i }).click();
    await expect(page.getByRole('status')).toContainText(/PSM-II v1\.0\.0 installed/i);

    // Complete Level 1 (50 Qs) answering accurately
    await page.goto('./#/exam-simulator?track=PSM-II');
    await page.getByRole('button', { name: /Start Assessment/i }).click();

    for (let i = 0; i < 50; i++) {
      const stemText = (await page.locator('p.leading-relaxed.font-medium').first().textContent())?.trim() || '';
      const correctOptionText = answerLookup.get(stemText);
      expect(correctOptionText).toBeTruthy();
      await page.getByRole('button', { name: correctOptionText!, exact: false }).first().click();
      if (i < 49) {
        await page.getByRole('button', { name: 'Next', exact: true }).click();
      }
    }

    await page.getByRole('button', { name: /Finish Exam|Submit/i }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: /Finish Exam|Submit/i }).click();

    await expect(page.getByText(/Level 1 Certificate Issued/i)).toBeVisible();
    await page.getByRole('button', { name: /Preview Certificate & Social Card/i }).click();

    // Verify Certificate PNG & PDF & Social PNG exports trigger downloads cleanly
    await expect(page.getByAltText(/Certificate preview CD-/i)).toBeVisible();
    await expect(page.getByText(/Local Integrity SHA-256 Verified/i)).toBeVisible();

    const [pngDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download PNG/i }).click(),
    ]);
    expect(pngDownload.suggestedFilename()).toMatch(/^CD-\d{4}-PSM-II-L1-.*\.png$/);

    const [pdfDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download PDF/i }).click(),
    ]);
    expect(pdfDownload.suggestedFilename()).toMatch(/^CD-\d{4}-PSM-II-L1-.*\.pdf$/);

    const [socialDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Export PNG/i }).click(),
    ]);
    expect(socialDownload.suggestedFilename()).toMatch(/-square\.png$/);

    // Visit Formula Lab, Case Study Lab, and Settings Backup
    await page.goto('./#/formula-lab');
    await expect(page.getByText('0.900', { exact: true }).first()).toBeVisible();

    await page.goto('./#/case-studies');
    await expect(page.getByRole('heading', { name: /Nusantara Retail Bank/i })).toBeVisible();

    await page.goto('./#/settings');
    await page.getByPlaceholder(/Optional passphrase/i).fill('MyOfflinePass2026');
    const [encDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Export Encrypted/i }).click(),
    ]);
    expect(encDownload.suggestedFilename()).toMatch(/\.enc\.cdbackup$/);
  });
});
