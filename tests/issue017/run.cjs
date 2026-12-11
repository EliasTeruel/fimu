/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), assert = require('node:assert/strict'), os = require('node:os')
const { spawnSync } = require('node:child_process')
assert.equal(process.platform, 'linux')
assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
assert.equal(fs.existsSync('/var/run/docker.sock'), false)
assert.equal(fs.existsSync('/source/.env'), false)
const probesOnly = process.argv.includes('--probes-only')
let review = { status: null }
if (probesOnly) {
  // Targeted rerun only after a completed full review; retain its separate evidence.
  const probe = spawnSync(process.execPath, ['-e', "const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),2000)"])
  assert.equal(probe.status, 0)
  fs.cpSync('/source', '/work', { recursive: true })
} else review = spawnSync(process.execPath, ['/source/tests/review/run.cjs'], { stdio: 'inherit', timeout: 600000 })
const lint = spawnSync(process.execPath, ['node_modules/eslint/bin/eslint.js', 'tests/issue017'], { cwd: '/work', encoding: 'utf8', timeout: 60000 })
fs.writeFileSync('/evidence/issue017-lint.log', (lint.stdout || '') + (lint.stderr || ''))
const probes = spawnSync(process.execPath, ['--test', '--test-concurrency=1', 'tests/issue017/probes.test.cjs'], {
  cwd: '/work', encoding: 'utf8', timeout: 60000,
  env: { ...process.env, NODE_ENV: 'test', RESERVA_WHATSAPP_ENABLED: 'false' },
})
fs.writeFileSync('/evidence/issue017-probes.log', (probes.stdout || '') + (probes.stderr || ''))
fs.writeFileSync('/evidence/issue017-checks.json', JSON.stringify({ probesOnly, reviewExit: review.status, lintExit: lint.status, probesExit: probes.status, network: 'none', childNetworkBlocked: true, node: process.version, provider: 'stub only' }, null, 2))
console.log(probes.stdout, probes.stderr)
process.exitCode = (probesOnly || review.status === 0) && lint.status === 0 && probes.status === 0 ? 0 : 1
