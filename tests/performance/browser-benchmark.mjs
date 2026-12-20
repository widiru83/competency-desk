import { spawn } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { chromium } from '@playwright/test';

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

const server = spawn('pnpm', ['preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
  stdio: 'ignore',
  detached: false,
});

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // 1. Cold startup latency
  const tCold0 = performance.now();
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  const coldStartupMs = performance.now() - tCold0;

  // Complete onboarding quickly
  await page.locator('#onboarding-name').fill('Benchmark Runner');
  await page.getByRole('button', { name: /Start Learning Offline/i }).click();

  // 2. Real IndexedDB Synthetic Bulk & Indexed Read Benchmarks inside Chromium
  // Synthetic fixtures exist strictly for performance scaling verification and never enter catalog counts.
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

      // Clear prior synthetic rows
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

      // Indexed track retrieval (only 500 rows for PMP out of N total!)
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
    console.log(
      `[CHROMIUM SYNTHETIC N=${metrics.count}] write=${metrics.writeMs}ms | indexed500Read=${metrics.indexed500ReadMs}ms | usedHeapMB=${metrics.usedHeapMb}`
    );
  }

  // Cleanup synthetic DB
  await page.evaluate(async () => {
    await new Promise((res) => {
      const req = indexedDB.deleteDatabase('cd_perf_synthetic_bench');
      req.onsuccess = () => res(true);
      req.onerror = () => res(false);
    });
  });

  // 3. Measure Warm Navigation & Knowledge Library Search Latency
  const tLib0 = performance.now();
  await page.goto(`${BASE_URL}#/knowledge-library`, { waitUntil: 'networkidle' });
  const libLoadMs = performance.now() - tLib0;

  const tSearch0 = performance.now();
  await page.getByPlaceholder(/Search title, framework/i).fill('PMBOK');
  await page.getByText(/REF-PMI-PMBOK-7ED-2021/i).waitFor({ state: 'visible' });
  const refSearchMs = performance.now() - tSearch0;

  // 4. Warm Offline Reload after Service Worker Ready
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
