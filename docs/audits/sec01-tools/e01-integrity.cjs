/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const evidence = path.join(root, 'output/e01')
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'))
const files = []
function walk(relative) {
  for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    if (entry.name.startsWith('.env')) continue
    const file = path.join(relative, entry.name)
    if (entry.isDirectory()) walk(file)
    else files.push(file)
  }
}
for (const dir of ['app', 'lib', 'prisma']) walk(dir)
files.push('package.json', 'package-lock.json', 'next.config.ts', 'prisma.config.ts', 'tsconfig.json', 'middleware.ts')
const hashes = files.map(file => ({ file, root: hash(path.join(root, file)), isolated: hash(path.join(isolated, file)) }))
assert.ok(hashes.every(entry => entry.root === entry.isolated), 'Isolated source differs')
assert.equal(fs.readdirSync(isolated).some(name => name === '.env' || name.startsWith('.env.')), false)
const manifest = fs.readFileSync(path.join(isolated, '.next/server/app-paths-manifest.json'), 'utf8')
for (const route of ['sec011-test', 'sec013-test', 'e01-test']) {
  assert.equal(fs.existsSync(path.join(isolated, 'app', route, 'page.tsx')), false)
  assert.equal(fs.existsSync(path.join(root, 'app', route)), false)
  assert.ok(!manifest.includes(route))
}
const modes = ['lint', 'typecheck', 'security', 'reservas', 'catalogo', 'dependencies', 'browser', 'generate', 'isolated-build']
for (const mode of modes) assert.equal(read(path.join(evidence, `${mode}.e01.result.json`)).exitCode, 0, mode)
const stats = read(path.join(evidence, 'browser.results.json')).stats
assert.equal(stats.expected, 39)
assert.equal(stats.unexpected + stats.flaky + stats.skipped, 0)
for (const [mode, count] of Object.entries({ security: 44, reservas: 44, catalogo: 3, dependencies: 3 })) {
  const log = fs.readFileSync(path.join(evidence, `${mode}.e01.log`), 'utf8')
  assert.match(log, new RegExp(`# pass ${count}\\b`))
  assert.match(log, /# fail 0\b/)
}
assert.match(fs.readFileSync(path.join(evidence, 'isolated-build.e01.log'), 'utf8'), /33\/33/)
const lockHash = hash(path.join(root, 'package-lock.json'))
assert.equal(lockHash, read(path.join(root, 'output/sec013/integrity.json')).lockHash, 'Dependencies changed since SEC01.3')
const report = { checksPassed: true, sourceCount: hashes.length, hashes, lockHash, fixturesRemoved: true, buildPages: 33, passed: 133, failed: 0 }
fs.writeFileSync(path.join(evidence, 'integrity.json'), JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ checksPassed: true, sourceCount: hashes.length, buildPages: 33, passed: 133, failed: 0 }))
