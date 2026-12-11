/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), os = require('node:os'), assert = require('node:assert/strict')
const { spawn, spawnSync } = require('node:child_process')
process.chdir('/work')
const results = {}
async function run(name, args, env = {}) {
  const fd = fs.openSync(`/evidence/${name}.log`, 'w')
  const child = spawn(process.execPath, args, { stdio: ['ignore', fd, fd], env: { ...process.env, ...env } })
  const code = await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', resolve) })
  fs.closeSync(fd); results[name] = code
  fs.writeFileSync('/evidence/checks.json', JSON.stringify(results, null, 2))
  console.log(name, code); assert.equal(code, 0, name)
}
async function main() {
  assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
  assert.equal(fs.existsSync('/var/run/docker.sock'), false)
  assert.equal(fs.existsSync('/source/.env'), false)
  const probe = spawnSync(process.execPath, ['-e', "const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),3000)"])
  assert.equal(probe.status, 0)
  const { chromium } = require('/work/node_modules/playwright')
  const browser = await chromium.launch(), page = await browser.newPage()
  let blocked = false
  try { await page.goto('http://1.1.1.1', { timeout: 5000 }) } catch { blocked = true }
  await browser.close(); assert.ok(blocked)
  fs.writeFileSync('/evidence/isolation.json', JSON.stringify({ network: 'lo only', childBlocked: true, browserBlocked: blocked, node: process.version, chromium: browser.version(), cpu: os.cpus()[0].model }))
  fs.cpSync('/source', '/work', { recursive: true })
  // Source maps only in both laboratory copies: identify modules without guessing from minified strings.
  const config = fs.readFileSync('next.config.ts', 'utf8').replace('const nextConfig: NextConfig = {', 'const nextConfig: NextConfig = {\n  productionBrowserSourceMaps: true,')
  fs.writeFileSync('next.config.ts', config)
  await run('generate', ['node_modules/prisma/build/index.js', 'generate'])
  await run('build', ['node_modules/next/dist/bin/next', 'build'])
  await run('types', ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'])
  await run('lint', ['node_modules/eslint/bin/eslint.js', 'app/page.tsx', 'app/accesorios/page.tsx', 'app/components/ProductoModal.tsx', ...(fs.existsSync('app/components/ProductoModalLoader.tsx') ? ['app/components/ProductoModalLoader.tsx'] : []), 'tests/e04'])
  await run('lint-console', ['node_modules/eslint/bin/eslint.js', 'app/carrito/page.tsx', 'app/admin/page.tsx', '--rule', 'no-console: [error, {allow: [warn, error]}]'])
  await run('regression', ['--test', 'tests/e051-modal-polling.test.cjs', 'tests/e053-modal-routes.test.cjs', 'tests/e054-cart-cookie.test.cjs', 'tests/authorization.test.cjs', 'tests/reservas.test.cjs', 'tests/reservas-extremos.test.cjs'])
  await run('browser-regression', ['--test', 'tests/e052-modal-accessibility.test.cjs', 'tests/e023a-product-modal.test.cjs', 'tests/e023b-product-modal.test.cjs'], { NODE_OPTIONS: '--require=/work/tests/e04/chromium.cjs' })
  const fd = fs.openSync('/evidence/server.log', 'w')
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3106'], { stdio: ['ignore', fd, fd] })
  try {
    let ready = false
    for (let i = 0; i < 60; i++) {
      try { if ((await fetch('http://127.0.0.1:3106')).ok) { ready = true; break } } catch {}
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    assert.ok(ready)
    await run('measurement', ['/runner/measure.cjs'])
  } finally { server.kill(); fs.closeSync(fd) }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
