/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, ''))
const before = read('output/sec013/package-lock.before.json')
const after = read('package-lock.json')
const removed = Object.keys(before.packages).filter(name => !after.packages[name])
const changed = Object.keys(after.packages).filter(name => name && JSON.stringify(before.packages[name]) !== JSON.stringify(after.packages[name]))
assert.equal(changed.length, 0, 'Unexpected lock changes beyond removal')
assert.equal(removed.length, 8)
for (const name of removed) {
  assert.equal(fs.existsSync(path.join(root, name)), false, name)
  assert.equal(fs.existsSync(path.join(isolated, name)), false, 'isolated: ' + name)
}
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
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
for (const route of ['sec011-test', 'sec013-test']) assert.equal(fs.existsSync(path.join(isolated, 'app', route, 'page.tsx')), false)
for (const mode of ['lint', 'typecheck', 'security', 'reservas', 'catalogo', 'dependencies', 'browser', 'generate', 'isolated-build', 'tree']) assert.equal(read(`output/sec013/${mode}.sec013.result.json`).exitCode, 0, mode)
const log = fs.readFileSync(path.join(root, 'output/sec013/isolated-build.sec013.log'), 'utf8')
assert.match(log, /33\/33/)
assert.doesNotMatch(log, /\/sec01[13]-test/)
const zod = Object.entries(after.packages).filter(([name]) => /(?:^|\/)node_modules\/zod$/.test(name)).map(([name,pkg]) => ({ name, version: pkg.version }))
const report = { removed, changed, zod, lockHash: hash(path.join(root, 'package-lock.json')), sourceCount: hashes.length, hashes, fixturesRemoved: true, buildPages: 33, checksPassed: true }
fs.writeFileSync(path.join(root, 'output/sec013/integrity.json'), JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ checksPassed: true, sourceCount: hashes.length, removed, zod, buildPages: 33 }))
