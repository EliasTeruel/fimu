// Use the Chromium bundled in the pinned Playwright image for existing Chrome tests.
const { chromium } = require('/work/node_modules/playwright')
const launch = chromium.launch.bind(chromium)
chromium.launch = options => launch({ ...options, channel: 'chromium' })
