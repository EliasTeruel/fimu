/* eslint-disable @typescript-eslint/no-require-imports */
// Host-only packaging: reads allowlisted sources, never loads application code or .env.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname, '..')
const label = process.argv[2]
assert.match(label || '', /^review-\d{8}-r\d+$/)
const out = path.join(root, 'output', label)
assert.ok(!fs.existsSync(out), 'Preserve existing review package')
function git(args, ok = [0]) {
  const result = spawnSync('git', ['-c', 'core.quotePath=false', ...args], { cwd: root, encoding: 'utf8', windowsHide: true, maxBuffer: 32 * 1024 * 1024 })
  assert.ok(ok.includes(result.status), 'Git command failed')
  return result.stdout
}
const deleted = new Set(git(['diff', '--name-only', '--diff-filter=D', '-z', 'HEAD']).split('\0').filter(Boolean))
const paths = [...new Set([...git(['ls-files', '-c', '-o', '--exclude-standard', '-z']).split('\0').filter(Boolean), ...deleted])].sort()
const allowedTop = new Set(['app', 'lib', 'public', 'prisma', 'scripts', 'tests', 'docs', '.github', '.agents'])
const extensions = new Set(['.ts', '.tsx', '.js', '.cjs', '.mjs', '.json', '.md', '.txt', '.css', '.sql', '.prisma', '.sh', '.ps1', '.py', '.woff2', '.ttf', '.svg', '.ico'])
const selected = [], excluded = [], findings = [], removed = []
for (const file of paths) {
  const parts = file.split('/'), name = parts.at(-1), ext = path.extname(name)
  const blocked = parts.some(p => /^(?:\.env(?:\..*)?|node_modules|\.git|\.backups|output|\.next.*|\.vercel|\.aws)$/.test(p)) || /(?:credentials|secrets?|\.pem$|\.key$)/i.test(name)
  const allowed = !blocked && (parts.length === 1 || allowedTop.has(parts[0])) && (name === '.gitignore' || extensions.has(ext)) && !file.startsWith('docs/audits/lighthouse/') && !(file.startsWith('docs/audits/') && ext === '.json') && file !== 'npm-audit.json'
  if (!allowed) { excluded.push(file); continue }
  const absolute = path.join(root, file)
  if (!fs.existsSync(absolute) && deleted.has(file)) { removed.push(file); continue }
  assert.ok(!fs.lstatSync(absolute).isSymbolicLink(), 'Do not package links')
  const bytes = fs.readFileSync(absolute)
  if (!['.woff2', '.ttf', '.ico'].includes(ext)) {
    const rules = [
      ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
      ['jwt-literal', /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/],
      ['github-token', /\b(?:ghp_|github_pat_)[A-Za-z0-9_]{30,}\b/],
      ['aws-access-key', /\bAKIA[A-Z0-9]{16}\b/],
      ['stripe-live-key', /\bsk_live_[A-Za-z0-9]{20,}\b/],
    ]
    for (const [index, line] of bytes.toString('utf8').split('\n').entries()) {
      for (const [rule, pattern] of rules) if (pattern.test(line)) findings.push({ file, line: index + 1, rule })
    }
  }
  selected.push({ file, bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') })
}
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(path.join(out, 'secret-scan.json'), JSON.stringify({ findings, scope: 'Selected text sources only; heuristic, not a guarantee' }, null, 2))
assert.equal(findings.length, 0, 'Review candidate secret findings without printing matched values')
for (const { file } of selected) {
  const target = path.join(out, 'source', file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.copyFileSync(path.join(root, file), target)
}
const tracked = new Set(git(['ls-files', '-z']).split('\0'))
const changed = new Set(git(['diff', '--name-only', '-z', 'HEAD']).split('\0'))
const inventory = selected.map(item => ({ ...item, status: tracked.has(item.file) ? (changed.has(item.file) ? 'modified' : 'unchanged') : 'added' }))
const base = git(['rev-parse', 'HEAD']).trim()
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({ base, files: inventory, deleted: removed }, null, 2))
fs.writeFileSync(path.join(out, 'excluded.json'), JSON.stringify({ ignoredRoots: ['output', 'node_modules', '.backups', '.env*', '.git', '.next*', '.vercel'], otherExcluded: excluded }, null, 2))
let patch = git(['diff', '--binary', 'HEAD', '--', ...selected.filter(p => tracked.has(p.file)).map(p => p.file), ...removed])
for (const { file } of selected.filter(p => !tracked.has(p.file))) patch += git(['diff', '--no-index', '--binary', '--', '/dev/null', file], [0, 1])
fs.writeFileSync(path.join(out, 'changes.patch'), patch)
fs.writeFileSync(path.join(out, 'inventory.tsv'), 'status\tbytes\tsha256\tpath\n' + [...inventory.map(p => [p.status, p.bytes, p.sha256, p.file].join('\t')), ...removed.map(file => ['deleted', 0, '', file].join('\t'))].join('\n') + '\n')
console.log(JSON.stringify({ out, files: inventory.length, added: inventory.filter(p => p.status === 'added').length, modified: inventory.filter(p => p.status === 'modified').length, bytes: inventory.reduce((sum, p) => sum + p.bytes, 0), secretFindings: findings.length }))
