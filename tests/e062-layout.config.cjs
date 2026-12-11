/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: 'e06-layout.spec.cjs', grep: /responsive|sold badge/, workers: 1, retries: 0, timeout: 30000,
  outputDir: '../output/e062/layout/browser',
  reporter: [['list'], ['json', { outputFile: path.resolve(__dirname, '../output/e062/layout/baseline.json') }]],
  use: { baseURL: 'http://127.0.0.1:3106', channel: 'chrome', headless: true, serviceWorkers: 'block', trace: 'off', screenshot: 'off', video: 'off' },
})
