/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const { spawnSync } = require('node:child_process')

test('review package preserves tracked deletions and relocated documentation in its diff', () => {
  // Synthetic repository only: no application, credentials or project Git mutations.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'fimu-review-docs-'))
  const run = (command, args) => {
    const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 30000 })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout
  }
  fs.mkdirSync(path.join(root, 'scripts')); fs.mkdirSync(path.join(root, 'empty-hooks'))
  fs.copyFileSync(path.join(__dirname, '../scripts/prepare-review.cjs'), path.join(root, 'scripts/prepare-review.cjs'))
  fs.writeFileSync(path.join(root, '.gitignore'), '/output/\n')
  fs.writeFileSync(path.join(root, 'OLD.md'), '# Earlier guide\n')
  run('git', ['init', '--quiet'])
  run('git', ['config', 'core.hooksPath', path.join(root, 'empty-hooks')])
  run('git', ['add', '.'])
  run('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', 'Synthetic baseline'])
  fs.mkdirSync(path.join(root, 'docs'))
  fs.renameSync(path.join(root, 'OLD.md'), path.join(root, 'docs/OLD.md'))
  run(process.execPath, ['scripts/prepare-review.cjs', 'review-20261204-r1'])
  const out = path.join(root, 'output/review-20261204-r1')
  const manifest = JSON.parse(fs.readFileSync(path.join(out, 'manifest.json')))
  assert.deepEqual(manifest.deleted, ['OLD.md'])
  assert.ok(manifest.files.some(f => f.file === 'docs/OLD.md' && f.status === 'added'))
  assert.equal(fs.existsSync(path.join(out, 'source/OLD.md')), false)
  assert.equal(fs.readFileSync(path.join(out, 'source/docs/OLD.md'), 'utf8'), '# Earlier guide\n')
  const patch = fs.readFileSync(path.join(out, 'changes.patch'), 'utf8')
  assert.match(patch, /deleted file mode/)
  assert.match(patch, /new file mode/)
  run('git', ['apply', '--reverse', '--check', path.join(out, 'changes.patch')])
})
