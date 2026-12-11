/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
const evidence = process.env.E024_EVIDENCE_DIR || path.resolve(__dirname, '../output/e024')
module.exports = defineConfig({
  testDir: '.', testMatch: 'e024-integration.spec.cjs', workers: 1, retries: 0, maxFailures: 1, timeout: 30000,
  outputDir: path.join(evidence, 'browser'),
  reporter: [['list'], ['json', { outputFile: path.join(evidence, 'integration.json') }]],
  use: { baseURL: 'http://127.0.0.1:3106', channel: 'chrome', headless: true, serviceWorkers: 'block' },
})
