import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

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

  // 2. Real IndexedDB Ingestion of ALL 10,934 actual bilingual records from the 218 v1.0.5 packs
  const realQuestions = loadAllReal218PackQuestions();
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
        version: '1.0.5',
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

  // Measure UI pagination latency across 218 Download Center pages with real DB loaded
  await page.goto(`${BASE_URL}#/downloads`, { waitUntil: 'networkidle' });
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

  // Measure Question Bank pagination with 10,934 records stored in IDB
  const tQb0 = performance.now();
  await page.goto(`${BASE_URL}#/question-bank?track=PMP`, { waitUntil: 'networkidle' });
  await page.getByText(/Showing 72 of 72 loaded items/i).waitFor({ state: 'visible' });
  const questionBankLoadMs = Number((performance.now() - tQb0).toFixed(1));

  // 3. Synthetic Scale Benchmark up to 100,000 records (for scale ceiling comparison)
  const scaleResults = [];
  for (const n of [500, 2500, 10000, 50000, 100000]) {
    const metrics = await page.evaluate(async (count) => {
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

      const CHUNK = 5000;
      const tWrite0 = performance.now();
      for (let start = 0; start < count; start += CHUNK) {
        await new Promise((res, rej) => {
          const tx = idb.transaction('items', 'readwrite');
          const store = tx.objectStore('items');
          const end = Math.min(count, start + CHUNK);
          for (let i = start; i < end; i++) {
            store.put({
              id: `PERF-${i}`,
              trackId: i < 500 ? 'PMP' : `BENCH-${Math.floor(i / 500)}`,
              domainKey: 'People',
              stemEn: `Synthetic perf item #${i}`,
            });
          }
          tx.oncomplete = () => res(true);
          tx.onerror = () => rej(tx.error);
        });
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

      const usedHeapMb = performance.memory
        ? Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1))
        : null;
      idb.close();
      return {
        count,
        writeMs: Number(writeMs.toFixed(1)),
        indexed500ReadMs: Number(readMs.toFixed(1)),
        fetchedCount,
        usedHeapMb,
        totalElapsedMs: Number((performance.now() - t0).toFixed(1)),
      };
    }, n);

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

  // 4. Knowledge Library Search & Warm Offline Reload
  const tLib0 = performance.now();
  await page.goto(`${BASE_URL}#/knowledge-library`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Catalog \(/i }).click();
  const libLoadMs = performance.now() - tLib0;

  const tSearch0 = performance.now();
  await page.getByPlaceholder(/Search title, framework/i).fill('PMBOK');
  await page.getByText(/REF-PMI-PMBOK-8ED-2025/i).waitFor({ state: 'visible' });
  const refSearchMs = performance.now() - tSearch0;

  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  const tOff0 = performance.now();
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  const offlineWarmMs = performance.now() - tOff0;

  console.log(
    JSON.stringify(
      {
        coldStartupMs: Number(coldStartupMs.toFixed(1)),
        offlineWarmReloadMs: Number(offlineWarmMs.toFixed(1)),
        knowledgeLibraryLoadMs: Number(libLoadMs.toFixed(1)),
        referenceSearchMs: Number(refSearchMs.toFixed(1)),
        real10934IngestionMs: realIngest10934Ms,
        realDbStats,
        downloadPaginationMs,
        commandPaletteSearchMs,
        questionBankLoadMs,
        scaleResults,
      },
      null,
      2
    )
  );

  await browser.close();
} finally {
  server.kill('SIGTERM');
}
