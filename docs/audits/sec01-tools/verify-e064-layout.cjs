/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const { spawn, spawnSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const evidence = path.join(root, 'output/e064', process.env.E064_PHASE || 'after')
const guard = path.join(__dirname, 'e06-network-guard.cjs')
const mode = process.argv[2]
fs.mkdirSync(evidence, { recursive: true })
const env = {}
for (const [key, value] of Object.entries(process.env)) {
  if (['path', 'systemroot', 'windir', 'temp', 'tmp', 'comspec', 'pathext', 'appdata', 'localappdata', 'userprofile', 'programfiles', 'programfiles(x86)'].includes(key.toLowerCase())) env[key] = value
}
Object.assign(env, {
  DATABASE_URL: 'postgresql://sec01:synthetic@127.0.0.1:9/sec01?connect_timeout=1',
  DIRECT_URL: 'postgresql://sec01:synthetic@127.0.0.1:9/sec01?connect_timeout=1',
  NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:9', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'synthetic-public-key',
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: 'sec01-synthetic', NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET: 'sec01-synthetic',
  E06_EVIDENCE_DIR: path.join(evidence), RESERVA_WHATSAPP_ENABLED: 'false', NEXT_TELEMETRY_DISABLED: '1',
})
function integrity() {
  const previous = JSON.parse(fs.readFileSync(path.join(root, 'output/e063/final-verification.json'), 'utf8'))
  const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  for (const entry of previous.hashes) {
    if (!['app/globals.css', 'app/components/Navbar.tsx', 'app/components/ProductoCard.tsx', 'app/components/ProductoSkeleton.tsx', 'app/page.tsx', 'app/accesorios/page.tsx'].includes(entry.file.replace(/\\/g, '/'))) assert.equal(hash(path.join(root, entry.file)), entry.sha256, entry.file)
    assert.equal(hash(path.join(isolated, entry.file)), hash(path.join(root, entry.file)), entry.file)
  }
  assert.equal(fs.readdirSync(isolated).some(name => name === '.env' || name.startsWith('.env.')), false)
  const manifest = fs.readFileSync(path.join(isolated, '.next/server/app-paths-manifest.json'), 'utf8')
  assert.doesNotMatch(manifest, /(?:sec011|sec013|e01|e06)-test/)
  return previous.hashes.length
}
if (mode === 'preflight') {
  const sourceCount = integrity()
  const probe = `const assert=require('node:assert/strict');
    for(const call of [()=>require('node:net').connect(9,'127.0.0.1'),()=>require('node:https').get('https://example.invalid'),()=>require('node:dns').lookup('example.invalid'),()=>require('node:tls').connect(9),()=>require('node:dgram').createSocket('udp4')]) assert.throws(call,/E06_NETWORK_DENIED/);
    assert.rejects(fetch('https://example.invalid'),/E06_NETWORK_DENIED/).then(()=>console.log('Six outbound transports blocked before network'));`
  const checked = spawnSync(process.execPath, ['--require', guard, '-e', probe], { cwd: isolated, env, encoding: 'utf8', windowsHide: true })
  assert.equal(checked.status, 0, checked.stderr)
  const result = { sourceCount, e01ContractsUnchanged: true, outboundProbeExit: checked.status, noEnvironmentFiles: true }
  fs.writeFileSync(path.join(evidence, 'preflight.json'), JSON.stringify(result, null, 2))
  console.log(checked.stdout); console.log(JSON.stringify(result))
} else {
  const npm = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')
  const commands = {
    server: ['--require', guard, 'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3106'],
    browser: ['node_modules/@playwright/test/cli.js', 'test', '--config', 'tests/e064-layout.config.cjs', ...(process.argv[3] ? ['--grep', process.argv[3]] : [])],
    lint: [npm, 'run', 'lint'], typecheck: ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'],
  }
  if (!commands[mode]) throw Error('Use preflight, server, browser, lint or typecheck')
  if (mode === 'server') {
    integrity()
    env.E06_GUARD_LOG = path.join(evidence, 'server-network.jsonl')
    env.NODE_OPTIONS = `--require="${guard.replace(/\\/g, '/')}"`
  }
  const log = path.join(evidence, `${mode}.log`)
  fs.writeFileSync(log, `E06.4 ${mode}; synthetic environment.\n`)
  const child = spawn(process.execPath, commands[mode], { cwd: mode === 'server' ? isolated : root, env, windowsHide: true, timeout: mode === 'server' ? undefined : 600000 })
  for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => fs.appendFileSync(log, chunk))
  child.on('close', exitCode => {
    fs.writeFileSync(path.join(evidence, `${mode}.result.json`), JSON.stringify({ mode, exitCode, finished: new Date().toISOString() }, null, 2))
    console.log(fs.readFileSync(log, 'utf8').slice(-3500)); console.log(JSON.stringify({ mode, exitCode })); process.exitCode = exitCode ?? 1
  })
}
