const fs = require('node:fs')
const assert = require('node:assert/strict')
const os = require('node:os')
const { spawn, spawnSync } = require('node:child_process')
process.chdir('/work')
const integrationOnly = fs.existsSync('/evidence/integration-only.request')
const results = integrationOnly ? JSON.parse(fs.readFileSync('/evidence/results.json', 'utf8')) : {}
async function run(name, args, extra = {}) {
  const log = fs.openSync(`/evidence/${name}.log`, 'w')
  const child = spawn(process.execPath, args, { stdio: ['ignore', log, log], env: { ...process.env, ...extra } })
  const code = await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', resolve) })
  fs.closeSync(log)
  results[name] = code
  fs.writeFileSync('/evidence/results.json', JSON.stringify(results, null, 2))
  console.log(`${name}: exit ${code}`)
  return code
}
async function main() {
  assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
  assert.equal(fs.existsSync('/var/run/docker.sock'), false)
  assert.equal(fs.existsSync('/source/.env'), false)
  assert.equal(fs.existsSync('/source/.env.local'), false)
  const probe = spawnSync(process.execPath, ['-e', `const net=require('net');const s=net.connect({host:'1.1.1.1',port:443});s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),3000)`])
  assert.equal(probe.status, 0, 'child process must have no external route')
  const { chromium } = require('/work/node_modules/playwright')
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()
  let blocked = false
  try { await page.goto('http://1.1.1.1', { timeout: 5000 }) } catch { blocked = true }
  assert.equal(blocked, true)
  await browser.close()
  fs.writeFileSync('/evidence/isolation.json', JSON.stringify({ interfaces: os.networkInterfaces(), childExternalBlocked: true, browserExternalBlocked: true, dockerSocket: false, sourceEnvFiles: false }, null, 2))
  if (!integrationOnly) {
  fs.cpSync('/source', '/work', { recursive: true })
  const browserEnv = { NODE_OPTIONS: '--require=/runner/docker-browser.cjs' }
  await run('unit-regression', ['--test', 'tests/e051-modal-polling.test.cjs', 'tests/e053-modal-routes.test.cjs', 'tests/e054-cart-cookie.test.cjs', 'tests/authorization.test.cjs', 'tests/reservas.test.cjs', 'tests/reservas-extremos.test.cjs'])
  await run('lint', ['node_modules/eslint/bin/eslint.js', 'app/components/ProductoModal.tsx', 'tests/e023a-product-modal.test.cjs', 'tests/e023b-product-modal.test.cjs', 'tests/e052-modal-accessibility.test.cjs'])
  await run('browser-modal', ['--test', 'tests/e052-modal-accessibility.test.cjs', 'tests/e023a-product-modal.test.cjs', 'tests/e023b-product-modal.test.cjs'], browserEnv)
  const strict = fs.readFileSync('tests/e052-modal-accessibility.test.cjs', 'utf8')
    .replaceAll('.production.js', '.development.js')
    .replace('const sources =', "window.process = {env:{NODE_ENV:'development'}}; const sources =")
    .replace('window.closedCount = 0;', 'const originalRender = root.render.bind(root); root.render = node => originalRender(React.createElement(React.StrictMode, null, node)); window.closedCount = 0;')
  fs.writeFileSync('tests/e052-strict.generated.test.cjs', strict)
  await run('browser-strict', ['--test', 'tests/e052-strict.generated.test.cjs'], browserEnv)
  if (await run('prisma-generate', ['node_modules/prisma/build/index.js', 'generate'])) return
  if (await run('build', ['node_modules/next/dist/bin/next', 'build'])) return
  await run('types', ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'])
  }
  const log = fs.openSync('/evidence/server.log', 'w')
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3106'], { stdio: ['ignore', log, log] })
  try {
    let ready = false
    for (let i = 0; i < 60; i++) {
      try { const response = await fetch('http://127.0.0.1:3106'); if (response.ok) { ready = true; break } } catch {}
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    assert.ok(ready, 'Next server must respond')
    await run('browser-integration', ['/runner/docker-integration.cjs'])
  } finally { server.kill(); fs.closeSync(log) }
}
main().then(() => { if (Object.values(results).some(code => code !== 0)) process.exitCode = 1 })
  .catch(error => { console.error(error); process.exitCode = 1 })
