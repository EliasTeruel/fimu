/* eslint-disable @typescript-eslint/no-require-imports */
// Review only, inside the networkless lab. No application, env or DB access.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const { spawnSync } = require('node:child_process')
assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
assert.equal(fs.existsSync('/var/run/docker.sock'), false)
const extract = spawnSync('tar', ['-xzf', '/evidence/deepmerge-ts-8.0.2.tgz', '-C', '/tmp'], { encoding: 'utf8' })
assert.equal(extract.status, 0)
const oldPath = '/work/node_modules/deepmerge-ts', fixedPath = '/tmp/package'
const result = []
for (const [label, location] of [['installed', oldPath], ['fixed-library-only', fixedPath]]) {
  const version = JSON.parse(fs.readFileSync(`${location}/package.json`)).version
  const probe = spawnSync(process.execPath, ['--max-old-space-size=64', '-e', `
    const assert = require('node:assert/strict')
    const { deepmerge, deepmergeInto } = require(${JSON.stringify(location)})
    const benign = deepmerge({ migrations: { path: 'prisma/migrations' } }, { schema: 'prisma/schema.prisma' })
    assert.equal(benign.migrations.path, 'prisma/migrations')
    assert.equal(benign.schema, 'prisma/schema.prisma')
    const outcomes = []
    for (const merge of [deepmerge, deepmergeInto]) {
      const left = {}, right = {}; left.self = left; right.self = right
      try { merge(left, right); outcomes.push('handled') }
      catch (error) { outcomes.push(error.name + ': ' + error.message) }
    }
    console.log(JSON.stringify({ benign: true, outcomes }))
  `], { encoding: 'utf8', timeout: 5000, maxBuffer: 4096 })
  assert.equal(probe.status, 0, probe.stderr)
  const observations = JSON.parse(probe.stdout)
  const exhausted = observations.outcomes.some(value => value.includes('Maximum call stack'))
  assert.equal(exhausted, label === 'installed')
  result.push({ label, version, ...observations })
}
const { defineConfig } = require('/work/node_modules/@prisma/config')
const config = defineConfig({ schema: 'prisma/schema.prisma', migrations: { path: 'prisma/migrations' }, engine: 'classic', datasource: { url: 'postgresql://synthetic:synthetic@127.0.0.1:9/review' } })
assert.equal(config.schema, 'prisma/schema.prisma')
fs.writeFileSync('/evidence/probes.json', JSON.stringify({ network: 'none', versions: result, literalConfigAccepted: true, prismaUpgradeTested: false }, null, 2))
console.log(JSON.stringify(result))
