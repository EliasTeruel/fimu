/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: ['sec013-cloudinary.spec.cjs', 'sec011-hooks.spec.cjs'],
  outputDir: '../output/sec013/browser', workers: 1, timeout: 45000,
  reporter: [['list'], ['json', { outputFile: path.resolve(__dirname, '../output/sec013/browser.results.json') }]],
  use: { baseURL: 'http://127.0.0.1:3102', channel: 'chrome', headless: true, trace: 'off' },
})
