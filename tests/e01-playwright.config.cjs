/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: ['e01-catalogo.spec.cjs', 'sec011-hooks.spec.cjs', 'sec013-cloudinary.spec.cjs'],
  outputDir: '../output/e01/browser', workers: 1, timeout: 20000,
  reporter: [['list'], ['json', { outputFile: path.resolve(__dirname, '../output/e01/browser.results.json') }]],
  use: { baseURL: process.env.E01_ORIGIN || 'http://127.0.0.1:3102', channel: 'chrome', headless: true, serviceWorkers: 'block', trace: 'off', screenshot: 'off', video: 'off' },
})
