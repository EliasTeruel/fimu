/* eslint-disable @typescript-eslint/no-require-imports */
// SEC01: identical application sources, independent dependencies, synthetic environment.
const fs = require('node:fs')
const path = require('node:path')
const { spawn } = require('node:child_process')
const root = path.resolve(__dirname, '../../..')
const dest = path.join(root, '.next-sec01-validation')
const evidence = path.join(root, 'output/sec01')
const mode = process.argv[2]
fs.mkdirSync(evidence, { recursive: true })
if (mode === 'prepare') {
  if (fs.existsSync(dest)) throw new Error('Refusing to overwrite an existing validation directory')
  fs.mkdirSync(dest)
  for (const file of ['app', 'lib', 'prisma', 'public', 'package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json', 'next-env.d.ts', 'postcss.config.mjs', 'prisma.config.ts', 'middleware.ts']) {
    fs.cpSync(path.join(root, file), path.join(dest, file), { recursive: true, filter: src => !path.basename(src).startsWith('.env') })
  }
  console.log('Prepared isolated sources. No .env copied; node_modules will be independent.')
} else {
  if (!['install', 'build', 'start'].includes(mode)) throw new Error('Use prepare, install, build or start')
  if (!fs.existsSync(path.join(dest, 'package.json'))) throw new Error('Run prepare first')
  const env = {}
  for (const [key, value] of Object.entries(process.env)) {
    if (['path', 'systemroot', 'windir', 'temp', 'tmp', 'comspec', 'pathext', 'appdata', 'localappdata', 'userprofile', 'programfiles', 'programfiles(x86)'].includes(key.toLowerCase())) env[key] = value
  }
  Object.assign(env, {
    DATABASE_URL: 'postgresql://sec01:synthetic@127.0.0.1:9/sec01?connect_timeout=1',
    DIRECT_URL: 'postgresql://sec01:synthetic@127.0.0.1:9/sec01?connect_timeout=1',
    NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:9',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: 'synthetic-public-key',
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: 'sec01-synthetic',
    NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET: 'sec01-synthetic',
    RESERVA_WHATSAPP_ENABLED: 'false', NEXT_TELEMETRY_DISABLED: '1', NODE_USE_SYSTEM_CA: '1',
  })
  const npm = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')
  const args = mode === 'install' ? [npm, 'ci', '--ignore-scripts', '--no-audit', '--no-fund', '--fetch-retries=0', '--fetch-timeout=30000']
    : mode === 'build' ? [npm, 'run', 'build']
      : ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3101']
  const log = path.join(evidence, `isolated-${mode}.log`)
  fs.writeFileSync(log, `SEC01 isolated ${mode}; synthetic environment; no root .env or node_modules junction.\n`)
  const child = spawn(process.execPath, args, { cwd: dest, env, windowsHide: true })
  for (const stream of [child.stdout, child.stderr]) stream.on('data', data => {
    fs.appendFileSync(log, data)
    process.stdout.write(data)
  })
  child.on('close', code => {
    fs.appendFileSync(log, `\nExit: ${code}\n`)
    process.exitCode = code ?? 1
  })
}
