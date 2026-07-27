const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: '**/*.spec.js',

  // Run tests sequentially — these are UI flows that share a browser context
  fullyParallel: false,
  workers: 1,

  // Retry once on CI to handle flakiness from animation timings
  retries: process.env.CI ? 1 : 0,

  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Serve the project root (one directory up from tests/)
  webServer: {
    command: `npx serve ${path.join(__dirname, '..')} -l 3000 --no-clipboard`,
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 20000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
