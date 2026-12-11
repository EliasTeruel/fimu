/* eslint-disable @typescript-eslint/no-require-imports */
// Host launcher: only packaged allowlisted source, no app imports or env files.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const [snapshot, variant, suffix] = process.argv.slice(2)
assert.match(snapshot || '', /^review-\d{8}-r\d+$/)
assert.ok(['before', 'after', 'review'].includes(variant))
assert.match(suffix || '', /^r\d+$/)
const root = path.resolve(__dirname, '../..')
const source = path.join(root, 'output', snapshot, 'source')
const evidence = path.join(root, 'output/e041-20261204', `${variant}-${suffix}`)
assert.ok(fs.existsSync(source)); assert.ok(!fs.existsSync(evidence), 'Preserve evidence')
fs.mkdirSync(evidence)
const args = ['run', '--name', `fimu-e041-${variant}-${suffix}`, '--network', 'none', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--memory', '4g', '--cpus', '2', '--pids-limit', '256', '--shm-size', '512m', '--mount', `type=bind,source=${source},target=/source,readonly`, '--mount', `type=bind,source=${evidence},target=/evidence`]
for (const env of [`VARIANT=${variant}`, 'DATABASE_URL=postgresql://synthetic:synthetic@127.0.0.1:9/review', 'DIRECT_URL=postgresql://synthetic:synthetic@127.0.0.1:9/review', 'NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3109', 'NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-public-key', 'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=synthetic', 'NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=synthetic', 'RESERVA_WHATSAPP_ENABLED=false', 'NEXT_TELEMETRY_DISABLED=1']) args.push('--env', env)
const image = 'sha256:345e09fedd2af04d1a4c3687183c57035343cd1797ec1cab2642a9c80cf8dcf2'
const result = spawnSync('docker', [...args, image, 'node', variant === 'review' ? '/source/tests/review/run.cjs' : '/source/tests/e041/run.cjs'], { encoding: 'utf8', windowsHide: true, timeout: 900000, maxBuffer: 8 * 1024 * 1024 })
fs.writeFileSync(path.join(evidence, 'run.log'), (result.stdout || '') + (result.stderr || ''))
fs.writeFileSync(path.join(evidence, 'run.json'), JSON.stringify({ snapshot, variant, image, exit: result.status, error: result.error?.message }, null, 2))
console.log(result.stdout, result.stderr)
assert.equal(result.status, 0)
