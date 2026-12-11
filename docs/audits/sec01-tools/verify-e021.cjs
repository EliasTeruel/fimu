/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const { spawn, spawnSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const finalE022 = process.env.E022_FINAL === '1'
const finalE024 = process.env.E024_FINAL === '1'
const evidence = path.join(root, finalE024 ? 'output/e024' : finalE022 ? 'output/e022' : 'output/e021')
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
function integrity(checkManifest = true) {
  const previous = JSON.parse(fs.readFileSync(path.join(root, finalE024 ? 'output/e024/source-checkpoint.json' : finalE022 ? 'output/e022/source-checkpoint.json' : 'output/e064/final-verification.json'), 'utf8'))
  const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
  for (const entry of previous.hashes) {
    assert.equal(hash(path.join(root, entry.file)), entry.sha256, entry.file)
    assert.equal(hash(path.join(isolated, entry.file)), hash(path.join(root, entry.file)), entry.file)
  }
  assert.equal(fs.readdirSync(isolated).some(name => name === '.env' || name.startsWith('.env.')), false)
  if (checkManifest) {
    const manifest = fs.readFileSync(path.join(isolated, '.next/server/app-paths-manifest.json'), 'utf8')
    assert.doesNotMatch(manifest, /(?:sec011|sec013|e01|e06)-test/)
  }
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
    server: ['--require', guard, 'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', process.argv[3] || '3106'],
    dev: ['--require', guard, 'node_modules/next/dist/bin/next', 'dev', '--webpack', '--hostname', '127.0.0.1', '--port', '3106'],
    browser: ['node_modules/@playwright/test/cli.js', 'test', '--config', 'tests/e021-images.config.cjs', ...(process.argv[3] ? ['--grep', process.argv[3]] : [])],
    lint: [npm, 'run', 'lint'], typecheck: ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'],
    build: [npm, 'run', 'build'],
    contracts: ['--test', 'tests/e021-contracts.test.cjs'],
    // Migration SQL is excluded even from ephemeral PGlite under the E02.1 restriction.
    unit: ['--test', 'tests/authorization.test.cjs', 'tests/reservas.test.cjs', 'tests/reservas-extremos.test.cjs', 'tests/sec01-catalogo.test.cjs', 'tests/sec01-dependencies.test.cjs'],
  }
  if (!commands[mode]) throw Error('Use preflight, server, browser, lint or typecheck')
  if (mode === 'server' || mode === 'dev' || mode === 'build' || mode === 'unit') {
    integrity(!['build', 'dev'].includes(mode))
    env.E06_GUARD_LOG = path.join(evidence, 'server-network.jsonl')
    const activeGuard = mode === 'build' ? path.join(__dirname, 'e021-build-guard.cjs') : guard
    env.NODE_OPTIONS = `--require="${activeGuard.replace(/\\/g, '/')}"`
  }
  const log = path.join(evidence, `${mode}.log`)
  fs.writeFileSync(log, `E02.1 ${mode}; synthetic environment.\n`)
  const child = spawn(process.execPath, commands[mode], { cwd: ['server', 'dev', 'build'].includes(mode) ? isolated : root, env, windowsHide: true, timeout: ['server', 'dev'].includes(mode) ? undefined : 600000 })
  if (mode === 'dev') fs.writeFileSync(path.join(evidence, 'dev.pid.json'), JSON.stringify({ pid: child.pid, port: 3106 }))
  if (mode === 'server') fs.writeFileSync(path.join(evidence, `server${process.argv[3] ? '-' + process.argv[3] : ''}.pid.json`), JSON.stringify({ pid: child.pid, port: Number(process.argv[3] || 3106) }))
  for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => fs.appendFileSync(log, chunk))
  child.on('close', exitCode => {
    fs.writeFileSync(path.join(evidence, `${mode}.result.json`), JSON.stringify({ mode, exitCode, finished: new Date().toISOString() }, null, 2))
    console.log(fs.readFileSync(log, 'utf8').slice(-3500)); console.log(JSON.stringify({ mode, exitCode })); process.exitCode = exitCode ?? 1
  })
}

