/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: ['e063-skeleton.spec.cjs', 'e06-layout.spec.cjs'], grep: /responsive|sold badge|E063/, workers: 1, retries: 0, timeout: 30000,
  outputDir: path.join(process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e063/after'), 'browser'),
  reporter: [['list'], ['json', { outputFile: path.join(process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e063/after'), 'results.json') }]],
  use: { baseURL: 'http://127.0.0.1:3106', channel: 'chrome', headless: true, serviceWorkers: 'block', trace: 'off', screenshot: 'off', video: 'off' },
})
