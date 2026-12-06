import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: { timeout: 5000 },
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: [
    [isCI ? 'dot' : 'list'],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: env.baseURL,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10000,
    navigationTimeout: 30000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
