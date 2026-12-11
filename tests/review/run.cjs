/* eslint-disable @typescript-eslint/no-require-imports */
// Container-only: mount candidate as /source, evidence as /evidence, with --network none.
const fs = require('node:fs'), assert = require('node:assert/strict'), os = require('node:os')
const { spawnSync } = require('node:child_process')
assert.equal(process.platform, 'linux')
assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
assert.equal(fs.existsSync('/var/run/docker.sock'), false)
assert.equal(fs.existsSync('/source/.env'), false)
process.chdir('/work')
const probe = spawnSync(process.execPath, ['-e', "const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),2000)"])
assert.equal(probe.status, 0)
fs.cpSync('/source', '/work', { recursive: true })
const lock = JSON.parse(fs.readFileSync('package-lock.json'))
for (const pkg of ['prisma', '@prisma/client', '@prisma/adapter-pg', 'next', 'react', 'typescript']) {
  assert.equal(JSON.parse(fs.readFileSync(`node_modules/${pkg}/package.json`)).version, lock.packages[`node_modules/${pkg}`].version, pkg)
}
const checks = {}
function run(name, args, env = {}) {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8', env: { ...process.env, ...env }, timeout: 600000, maxBuffer: 16 * 1024 * 1024 })
  fs.writeFileSync(`/evidence/${name}.log`, (result.stdout || '') + (result.stderr || ''))
  checks[name] = { exit: result.status, signal: result.signal }
  fs.writeFileSync('/evidence/checks.json', JSON.stringify(checks, null, 2))
  console.log(name, result.status)
  return result.status === 0
}
run('validate', ['node_modules/prisma/build/index.js', 'validate'])
assert.ok(run('generate', ['node_modules/prisma/build/index.js', 'generate']))
run('lint', ['node_modules/eslint/bin/eslint.js', '.'])
run('build', ['node_modules/next/dist/bin/next', 'build'])
run('types', ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'])
const tests = fs.readdirSync('tests').filter(file => file.endsWith('.test.cjs')).map(file => `tests/${file}`)
tests.push('tests/prisma7/adapter.test.cjs')
run('tests', ['--test', '--test-concurrency=1', ...tests], { NODE_OPTIONS: '--require=/work/tests/e04/chromium.cjs', E02_CSS_DIR: '/work/.next/static/chunks' })
fs.writeFileSync('/evidence/isolation.json', JSON.stringify({ network: 'lo only', childNetworkBlocked: true, node: process.version, sourceMapsAdded: false }, null, 2))
process.exitCode = Object.values(checks).some(check => check.exit !== 0) ? 1 : 0
