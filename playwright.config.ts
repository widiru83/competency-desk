import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.E2E_BASE_URL || 'http://127.0.0.1:4197/competency-desk/';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'reports/playwright-results.json' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'VITE_E2E_PREVIEW=1 VITE_BASE_PATH=/competency-desk/ pnpm build && VITE_E2E_PREVIEW=1 VITE_BASE_PATH=/competency-desk/ pnpm preview --host 127.0.0.1 --port 4197 --strictPort',
        url: 'http://127.0.0.1:4197/competency-desk/',
        reuseExistingServer: true,
        timeout: 30000,
      },
});
