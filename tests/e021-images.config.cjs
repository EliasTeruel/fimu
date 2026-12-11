/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: 'e021-images.spec.cjs', workers: 1, retries: 0, timeout: 30000,
  outputDir: '../output/e021/browser',
  reporter: [['list'], ['json', { outputFile: path.resolve(__dirname, '../output/e021/results.json') }]],
  use: { baseURL: 'http://127.0.0.1:3106', channel: 'chrome', headless: true, serviceWorkers: 'block' },
})
