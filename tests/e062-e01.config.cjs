/* eslint-disable @typescript-eslint/no-require-imports */
const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: '.', testMatch: ['e01-catalogo.spec.cjs', 'sec011-hooks.spec.cjs', 'sec013-cloudinary.spec.cjs'],
  outputDir: '../output/e062/e01/browser', workers: 1, timeout: 20000,
  reporter: [['list'], ['json', { outputFile: path.resolve(__dirname, '../output/e062/e01/browser.results.json') }]],
  use: { baseURL: 'http://127.0.0.1:3102', channel: 'chrome', headless: true, trace: 'off', screenshot: 'off', video: 'off' },
})
