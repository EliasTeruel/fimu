/* eslint-disable @typescript-eslint/no-require-imports */
// Host only: allowlisted snapshot, no application imports or environment files.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname, '../..')
const variant = process.argv[2]
assert.match(variant || '', /^(before|after)(-r[0-9]+)?$/)
const out = path.join(root, 'output/e04-20261202', variant)
assert.ok(!fs.existsSync(out), 'Preserve previous evidence')
const source = path.join(out, 'source'), results = path.join(out, 'results')
fs.mkdirSync(source, { recursive: true }); fs.mkdirSync(results)
const manifest = {}
function copy(relative) {
  const src = path.join(root, relative), dest = path.join(source, relative)
  if (fs.statSync(src).isDirectory()) { for (const name of fs.readdirSync(src)) copy(path.join(relative, name)); return }
  assert.ok(!path.basename(src).startsWith('.env'))
  fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(src, dest)
  manifest[relative.replaceAll('\\', '/')] = createHash('sha256').update(fs.readFileSync(src)).digest('hex')
}
for (const entry of ['app', 'lib', 'public', 'tests', 'prisma/schema.prisma', 'package.json', 'package-lock.json', 'tsconfig.json', 'next-env.d.ts', 'next.config.ts', 'postcss.config.mjs', 'eslint.config.mjs', 'middleware.ts']) copy(entry)
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2))
const image = 'sha256:50d48d4d26f9ac1df2e16e089d9711c91d13af915364bed8d89a79bcd72774e1'
const args = ['run', '--name', `fimu-e04-${variant}-20261202`, '--network', 'none', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--memory', '4g', '--cpus', '2', '--pids-limit', '256', '--shm-size', '512m', '--mount', `type=bind,source=${source},target=/source,readonly`, '--mount', `type=bind,source=${results},target=/evidence`, '--mount', `type=bind,source=${path.join(source, 'tests/e04')},target=/runner,readonly`]
for (const env of ['DATABASE_URL=postgresql://synthetic:synthetic@127.0.0.1:9/e04?connect_timeout=1', 'DIRECT_URL=postgresql://synthetic:synthetic@127.0.0.1:9/e04?connect_timeout=1', 'NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9', 'NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-public-key', 'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=e04-synthetic', 'RESERVA_WHATSAPP_ENABLED=false', 'NEXT_TELEMETRY_DISABLED=1']) args.push('--env', env)
const run = spawnSync('docker', [...args, image, 'node', '/runner/run.cjs'], { encoding: 'utf8', windowsHide: true, timeout: 900000, maxBuffer: 4 * 1024 * 1024 })
fs.writeFileSync(path.join(results, 'run.log'), (run.stdout || '') + (run.stderr || '') )
console.log(run.stdout, run.stderr)
assert.equal(run.status, 0)
