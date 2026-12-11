/* eslint-disable @typescript-eslint/no-require-imports */
// Host-only analysis of synthetic laboratory JSON; never imports the application.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../../output/e042-20261204')
const [before, after] = process.argv.slice(2)
assert.match(before || '', /^before-r\d+$/); assert.match(after || '', /^after-r\d+$/)
const read = (dir, file) => JSON.parse(fs.readFileSync(path.join(root, dir, file + '.json')))
const a = read(before, 'samples'), b = read(after, 'samples')
assert.equal(a.length, 6); assert.equal(b.length, 6)
assert.equal(read(before, 'run').exit, 0); assert.equal(read(after, 'run').exit, 0)
const chunks = read(after, 'chunks'), editor = chunks.filter(c => c.config)
assert.ok(editor.length)
for (const sample of b) for (const chunk of editor) {
  assert.ok(!sample.initial.some(r => r.url.endsWith('/' + chunk.file)), 'Config must be absent initially')
  assert.ok(sample.after.some(r => r.url.endsWith('/' + chunk.file)), 'Config must load on demand')
}
const median = values => { const s = [...values].sort((x, y) => x - y); return s[Math.floor(s.length / 2)] }
const sum = (sample, field) => sample.initial.reduce((n, resource) => n + resource[field], 0)
const group = (samples, width) => {
  const values = samples.filter(s => s.width === width)
  return { decodedBytes: median(values.map(s => sum(s, 'decoded'))), encodedBytes: median(values.map(s => sum(s, 'encoded'))), openMs: median(values.map(s => s.openMs)) }
}
const comparison = { before, after, samples: 12, conditions: {network:'none', auth:'synthetic; server admin layout mocked', timing:'exploratory; baseline overlapped second build'}, configDeferred: true, widths: [390, 1280].map(width => {
  const old = group(a, width), current = group(b, width)
  assert.ok(current.decodedBytes < old.decodedBytes)
  assert.ok(current.encodedBytes < old.encodedBytes)
  return { width, before: old, after: current, savedDecodedBytes: old.decodedBytes - current.decodedBytes, savedEncodedBytes: old.encodedBytes - current.encodedBytes }
}), chunks: chunks.filter(c => c.editor || c.crop || c.config || c.temporal).map(({file, bytes, editor, crop, config, temporal}) => ({file, bytes, editor, crop, config, temporal})), functional: read(after, 'checks') }
const output = path.join(root, `comparison-${before}-${after}.json`)
assert.ok(!fs.existsSync(output), 'Preserve evidence')
fs.writeFileSync(output, JSON.stringify(comparison, null, 2)); console.log(JSON.stringify(comparison, null, 2))
