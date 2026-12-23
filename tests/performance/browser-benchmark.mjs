import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const PORT = 4199;
const BASE_URL = `http://127.0.0.1:${PORT}/competency-desk/`;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Preview server timeout');
}

function loadAllReal218PackQuestions() {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'public/catalog/package-manifest.json'), 'utf8')
  );
  const allQuestions = [];
  for (const pkg of manifest.packages) {
    const gz = fs.readFileSync(path.join(ROOT, 'public', pkg.downloadPath));
    const payload = JSON.parse(zlib.gunzipSync(gz).toString('utf8'));
    allQuestions.push(...payload.questions);
  }
  return allQuestions;
}

const server = spawn('pnpm', ['preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
  cwd: ROOT,
  stdio: 'ignore',
  detached: false,
});

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch({
    args: ['--enable-precise-memory-info'],
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  // 1. Cold startup latency
  const tCold0 = performance.now();
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  const coldStartupMs = performance.now() - tCold0;

  await page.locator('#onboarding-name').fill('Benchmark Runner');
  await page.getByRole('button', { name: /Start Learning Offline/i }).click();

  // 2. Real IndexedDB Ingestion of ALL 10,934 actual bilingual records from the 218 v1.0.6 packs
  const realQuestions = loadAllReal218PackQuestions();
  const realAvgBytes = Math.round(
    realQuestions.reduce((acc, q) => acc + Buffer.byteLength(JSON.stringify(q), 'utf8'), 0) /
      Math.max(1, realQuestions.length)
  );
  const tIngest0 = performance.now();
  const CHUNK_SIZE = 1500;
  for (let start = 0; start < realQuestions.length; start += CHUNK_SIZE) {
    const slice = realQuestions.slice(start, start + CHUNK_SIZE);
    await page.evaluate(async (batch) => {
      const openReq = indexedDB.open('competency_desk_db');
      const db = await new Promise((res, rej) => {
        openReq.onsuccess = () => res(openReq.result);
        openReq.onerror = () => rej(openReq.error);
      });
      await new Promise((res, rej) => {
        const tx = db.transaction('questionBank', 'readwrite');
        const store = tx.objectStore('questionBank');
        for (const q of batch) store.put(q);
        tx.oncomplete = () => res(true);
        tx.onerror = () => rej(tx.error);
      });
      db.close();
    }, slice);
  }
  const realIngest10934Ms = Number((performance.now() - tIngest0).toFixed(1));

  // Mark PMP & PSM-II as installed in installedPackages so UI pages query real indexed rows cleanly
  await page.evaluate(async (totalCount) => {
    const openReq = indexedDB.open('competency_desk_db');
    const db = await new Promise((res, rej) => {
      openReq.onsuccess = () => res(openReq.result);
      openReq.onerror = () => rej(openReq.error);
    });
    await new Promise((res, rej) => {
      const tx = db.transaction('installedPackages', 'readwrite');
      tx.objectStore('installedPackages').put({
        packageId: 'pkg-pmp',
        trackId: 'PMP',
        version: '1.0.11',
        status: 'installed',
        sha256: 'bench',
        installedAt: new Date().toISOString(),
        questionCount: 72,
        sizeBytes: 92821,
      });
      tx.oncomplete = () => res(true);
      tx.onerror = () => rej(tx.error);
    });
    db.close();
    return totalCount;
  }, realQuestions.length);

  // Measure real IndexedDB indexed read + cursor count + storage estimate + JS heap
  const realDbStats = await page.evaluate(async () => {
    const openReq = indexedDB.open('competency_desk_db');
    const db = await new Promise((res, rej) => {
      openReq.onsuccess = () => res(openReq.result);
      openReq.onerror = () => rej(openReq.error);
    });
    const tCount0 = performance.now();
    const totalInDb = await new Promise((res, rej) => {
      const tx = db.transaction('questionBank', 'readonly');
      const req = tx.objectStore('questionBank').count();
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
    const countMs = performance.now() - tCount0;

    const tIdx0 = performance.now();
    const pmpRows = await new Promise((res, rej) => {
      const tx = db.transaction('questionBank', 'readonly');
      const req = tx.objectStore('questionBank').index('trackId').getAll('PMP');
      req.onsuccess = () => res(req.result.length);
      req.onerror = () => rej(req.error);
    });
    const pmpReadMs = performance.now() - tIdx0;
    db.close();

    const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
    const mem = performance.memory
      ? {
          usedJSHeapMB: Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1)),
          totalJSHeapMB: Number((performance.memory.totalJSHeapSize / (1024 * 1024)).toFixed(1)),
        }
      : null;

    return {
      totalInDb,
      countMs: Number(countMs.toFixed(1)),
      pmpRows,
      pmpIndexedReadMs: Number(pmpReadMs.toFixed(1)),
      storageUsageMB: est && est.usage ? Number((est.usage / (1024 * 1024)).toFixed(2)) : null,
      storageQuotaMB: est && est.quota ? Number((est.quota / (1024 * 1024)).toFixed(1)) : null,
      jsHeap: mem,
    };
  });

  // Measure UI route load vs interactive pagination latency across 218 Download Center pages
  const tDlGoto0 = performance.now();
  await page.goto(`${BASE_URL}#/downloads`, { waitUntil: 'networkidle' });
  const downloadRouteSettleMs = Number((performance.now() - tDlGoto0).toFixed(1));
  const tPag0 = performance.now();
  await page.getByRole('button', { name: /Last page/i }).first().click();
  await page.getByText(/#218\/218/).waitFor({ state: 'visible' });
  const downloadPaginationMs = Number((performance.now() - tPag0).toFixed(1));

  // Measure Command Palette (Ctrl+K) multi-word AND search latency
  const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
  await page.keyboard.press(`${modifier}+k`);
  const cmdInput = page.getByRole('dialog', { name: /Command Palette/i }).locator('input');
  const tCmd0 = performance.now();
  await cmdInput.fill('terraform 004');
  await page.getByRole('dialog', { name: /Command Palette/i }).getByText(/K8S-TERRAFORM-DEVOPS/i).first().waitFor({ state: 'visible' });
  const commandPaletteSearchMs = Number((performance.now() - tCmd0).toFixed(1));
  await page.keyboard.press('Escape');

  // Measure Question Bank route load vs DOM/IDB render (networkidle includes 500ms settle + lazy chunk)
  const tQbGoto0 = performance.now();
  await page.goto(`${BASE_URL}#/question-bank?track=PMP`, { waitUntil: 'domcontentloaded' });
  await page.getByText(/Showing 72 of 72 loaded items/i).waitFor({ state: 'visible' });
  const questionBankInteractiveMs = Number((performance.now() - tQbGoto0).toFixed(1));
  await page.waitForLoadState('networkidle');
  const questionBankNetworkIdleMs = Number((performance.now() - tQbGoto0).toFixed(1));

  // 3. Realistic-Payload Synthetic Scale Benchmark (~8.5 kB full QuestionItem records) up to 100,000
  const templateSample = { ...realQuestions[0] };
  const padNeeded = Math.max(0, 8500 - Buffer.byteLength(JSON.stringify(templateSample), 'utf8'));
  if (padNeeded > 0) {
    templateSample.explanation = {
      en: `${templateSample.explanation.en} ${'Realistic benchmark reference note. '.repeat(Math.ceil(padNeeded / 72))}`.slice(
        0,
        templateSample.explanation.en.length + Math.ceil(padNeeded / 2)
      ),
      id: `${templateSample.explanation.id} ${'Catatan referensi tolok ukur realistis. '.repeat(Math.ceil(padNeeded / 80))}`.slice(
        0,
        templateSample.explanation.id.length + Math.ceil(padNeeded / 2)
      ),
    };
  }
  const syntheticPayloadBytes = Buffer.byteLength(JSON.stringify(templateSample), 'utf8');

  const scaleResults = [];
  for (const n of [500, 2500, 10000, 50000, 100000]) {
    const metrics = await page.evaluate(
      async ({ count, template, payloadBytes }) => {
        const t0 = performance.now();
        const openReq = indexedDB.open('cd_perf_synthetic_bench', 1);
        openReq.onupgradeneeded = () => {
          const db = openReq.result;
          if (!db.objectStoreNames.contains('items')) {
            const st = db.createObjectStore('items', { keyPath: 'id' });
            st.createIndex('trackId', 'trackId', { unique: false });
          }
        };
        const idb = await new Promise((resolve, reject) => {
          openReq.onsuccess = () => resolve(openReq.result);
          openReq.onerror = () => reject(openReq.error);
        });

        await new Promise((res, rej) => {
          const tx = idb.transaction('items', 'readwrite');
          tx.objectStore('items').clear();
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
        });

        const CHUNK = 1000;
        const tWrite0 = performance.now();
        let written = 0;
        let errorNote = null;
        try {
          for (let start = 0; start < count; start += CHUNK) {
            const end = Math.min(count, start + CHUNK);
            await new Promise((res, rej) => {
              const tx = idb.transaction('items', 'readwrite');
              const store = tx.objectStore('items');
              for (let i = start; i < end; i++) {
                store.put({
                  ...template,
                  id: `PERF-${i}`,
                  trackId: i < 500 ? 'PMP' : `BENCH-${Math.floor(i / 500)}`,
                  stem: {
                    en: `[Perf #${i}] ${template.stem.en}`,
                    id: `[Perf #${i}] ${template.stem.id}`,
                  },
                });
              }
              tx.oncomplete = () => res(true);
              tx.onerror = () => rej(tx.error);
            });
            written = end;
          }
        } catch (err) {
          errorNote = err && err.message ? err.message : String(err);
        }
        const writeMs = performance.now() - tWrite0;

        const tRead0 = performance.now();
        const fetchedCount = await new Promise((res, rej) => {
          const tx = idb.transaction('items', 'readonly');
          const idx = tx.objectStore('items').index('trackId');
          const req = idx.getAll('PMP');
          req.onsuccess = () => res(req.result.length);
          req.onerror = () => rej(req.error);
        });
        const readMs = performance.now() - tRead0;

        const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
        const usedHeapMb = performance.memory
          ? Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1))
          : null;
        idb.close();
        return {
          count,
          written,
          approxRecordBytes: payloadBytes,
          writeMs: Number(writeMs.toFixed(1)),
          indexed500ReadMs: Number(readMs.toFixed(1)),
          fetchedCount,
          usedHeapMb,
          storageUsageMB: est && est.usage ? Number((est.usage / (1024 * 1024)).toFixed(2)) : null,
          storageQuotaMB: est && est.quota ? Number((est.quota / (1024 * 1024)).toFixed(1)) : null,
          totalElapsedMs: Number((performance.now() - t0).toFixed(1)),
          errorNote,
        };
      },
      { count: n, template: templateSample, payloadBytes: syntheticPayloadBytes }
    );

    scaleResults.push(metrics);
  }

  // Cleanup synthetic DB
  await page.evaluate(async () => {
    await new Promise((res) => {
      const req = indexedDB.deleteDatabase('cd_perf_synthetic_bench');
      req.onsuccess = () => res(true);
      req.onerror = () => res(false);
    });
  });

  // 4. Knowledge Library Search (DOM-ready vs NetworkIdle breakdown) & Warm Offline Reload
  const tLib0 = performance.now();
  await page.goto(`${BASE_URL}#/knowledge-library`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Catalog \(/i }).click();
  const libInteractiveMs = performance.now() - tLib0;
  await page.waitForLoadState('networkidle');
  const libNetworkIdleMs = performance.now() - tLib0;

  const tSearch0 = performance.now();
  await page.getByPlaceholder(/Search title, framework/i).fill('PMBOK');
  await page.getByText(/REF-PMI-PMBOK-8ED-2025/i).waitFor({ state: 'visible' });
  const refSearchMs = Number((performance.now() - tSearch0).toFixed(1));

  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  const tOff0 = performance.now();
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  const offlineWarmMs = performance.now() - tOff0;

  // 5. Mobile Viewport Benchmark (390x844 Chromium)
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mobilePage = await mobileCtx.newPage();
  const tMob0 = performance.now();
  await mobilePage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  const mobColdMs = Number((performance.now() - tMob0).toFixed(1));
  await mobilePage.locator('#onboarding-name').fill('Mobile Bench');
  await mobilePage.getByRole('button', { name: /Start Learning Offline/i }).click();
  const tMobDl0 = performance.now();
  await mobilePage.goto(`${BASE_URL}#/downloads`, { waitUntil: 'domcontentloaded' });
  await mobilePage.getByTestId('pack-row-PMP').waitFor({ state: 'visible' });
  const mobDownloadRenderMs = Number((performance.now() - tMobDl0).toFixed(1));
  await mobileCtx.close();

  // 6. WebKit IndexedDB Metrics (if Playwright WebKit is installed & launchable)
  let webkitMetrics = { supported: false };
  try {
    const wkBrowser = await webkit.launch();
    const wkCtx = await wkBrowser.newContext();
    const wkPage = await wkCtx.newPage();
    const tWk0 = performance.now();
    await wkPage.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    const wkColdMs = Number((performance.now() - tWk0).toFixed(1));
    await wkPage.locator('#onboarding-name').fill('WebKit Bench');
    await wkPage.getByRole('button', { name: /Start Learning Offline/i }).click();

    const tWkIng0 = performance.now();
    for (let start = 0; start < realQuestions.length; start += CHUNK_SIZE) {
      const slice = realQuestions.slice(start, start + CHUNK_SIZE);
      await wkPage.evaluate(async (batch) => {
        const openReq = indexedDB.open('competency_desk_db');
        const db = await new Promise((res, rej) => {
          openReq.onsuccess = () => res(openReq.result);
          openReq.onerror = () => rej(openReq.error);
        });
        await new Promise((res, rej) => {
          const tx = db.transaction('questionBank', 'readwrite');
          const store = tx.objectStore('questionBank');
          for (const q of batch) store.put(q);
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
        });
        db.close();
      }, slice);
    }
    const wkIngestMs = Number((performance.now() - tWkIng0).toFixed(1));
    const wkDbStats = await wkPage.evaluate(async () => {
      const openReq = indexedDB.open('competency_desk_db');
      const db = await new Promise((res, rej) => {
        openReq.onsuccess = () => res(openReq.result);
        openReq.onerror = () => rej(openReq.error);
      });
      const tIdx0 = performance.now();
      const pmpRows = await new Promise((res, rej) => {
        const tx = db.transaction('questionBank', 'readonly');
        const req = tx.objectStore('questionBank').index('trackId').getAll('PMP');
        req.onsuccess = () => res(req.result.length);
        req.onerror = () => rej(req.error);
      });
      const pmpReadMs = Number((performance.now() - tIdx0).toFixed(1));
      db.close();
      const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
      return {
        pmpRows,
        pmpIndexedReadMs: pmpReadMs,
        storageUsageMB: est && est.usage ? Number((est.usage / (1024 * 1024)).toFixed(2)) : null,
        storageQuotaMB: est && est.quota ? Number((est.quota / (1024 * 1024)).toFixed(1)) : null,
      };
    });
    webkitMetrics = {
      supported: true,
      coldStartupMs: wkColdMs,
      real10934IngestionMs: wkIngestMs,
      ...wkDbStats,
    };
    await wkBrowser.close();
  } catch (err) {
    webkitMetrics = {
      supported: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }

  console.log(
    JSON.stringify(
      {
        coldStartupMs: Number(coldStartupMs.toFixed(1)),
        offlineWarmReloadMs: Number(offlineWarmMs.toFixed(1)),
        downloadRouteSettleMs,
        downloadPaginationMs,
        knowledgeLibraryInteractiveMs: Number(libInteractiveMs.toFixed(1)),
        knowledgeLibraryNetworkIdleMs: Number(libNetworkIdleMs.toFixed(1)),
        questionBankInteractiveMs,
        questionBankNetworkIdleMs,
        referenceSearchMs: refSearchMs,
        commandPaletteSearchMs,
        realRecordAvgBytes: realAvgBytes,
        real10934IngestionMs: realIngest10934Ms,
        realDbStats,
        scaleResults,
        mobileViewport390x844: {
          coldStartupMs: mobColdMs,
          downloadCenterRenderMs: mobDownloadRenderMs,
        },
        webkitMetrics,
      },
      null,
      2
    )
  );

  await browser.close();
} finally {
  server.kill('SIGTERM');
}
