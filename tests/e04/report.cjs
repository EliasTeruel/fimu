/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../../output/e04-20261202')
const before = process.argv[2] || 'before-r2', after = process.argv[3] || 'after'
for (const name of [before, after]) assert.match(name, /^(before|after)(-r[0-9]+)?$/)
const read = variant => JSON.parse(fs.readFileSync(path.join(root, variant, 'results/samples.json')))
const median = numbers => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)]
function summarize(samples) {
  assert.equal(samples.length, 12)
  return ['/', '/accesorios'].flatMap(route => [390, 1280].map(width => {
    const set = samples.filter(s => s.route === route && s.width === width)
    assert.equal(set.length, 3)
    const bytes = phase => median(set.map(s => s.requests.filter(r => r.phase === phase).reduce((sum, r) => sum + r.encoded, 0)))
    return { route, width, runs: set.length, initialWireBytes: bytes('initial'), initialDecodedBytes: median(set.map(s => s.resources.filter(r => s.requests.some(q => q.phase === 'initial' && q.url === r.url)).reduce((sum, r) => sum + r.decoded, 0))), openWireBytes: bytes('open'), reopenWireBytes: bytes('reopen'), navigationWireBytes: bytes('navigation'), initialScriptMs: median(set.map(s => s.initialScriptMs)), initialTaskMs: median(set.map(s => s.initialTaskMs)), openMs: median(set.map(s => s.timings.open)), reopenMs: median(set.map(s => s.timings.reopen)) }
  }))
}
const result = { before: { variant: before, groups: summarize(read(before)) }, after: { variant: after, groups: summarize(read(after)) } }
fs.writeFileSync(path.join(root, 'comparison.json'), JSON.stringify(result, null, 2))
console.log(JSON.stringify(result, null, 2))
