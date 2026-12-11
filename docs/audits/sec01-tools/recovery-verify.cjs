/* eslint-disable @typescript-eslint/no-require-imports */
// SEC01 recovery: explicit local targets, synthetic services, persisted exit codes.
const fs = require('node:fs')
const path = require('node:path')
const { spawn } = require('node:child_process')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const evidence = path.join(root, 'output/sec01')
const mode = process.argv[2]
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
fs.mkdirSync(evidence, { recursive: true })
const npm = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js')
const commands = {
  typecheck: ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'],
  lint: [npm, 'run', 'lint'],
  'lint-sources': ['node_modules/eslint/bin/eslint.js', 'app', 'lib', 'tests', 'scripts', 'docs/audits/sec01-tools', 'middleware.ts', 'next.config.ts', 'prisma.config.ts', 'eslint.config.mjs', 'postcss.config.mjs'],
  security: [npm, 'run', 'test:security'],
  reservas: [npm, 'run', 'test:reservas'],
  catalogo: ['--test', 'tests/sec01-catalogo.test.cjs'],
  dependencies: ['--test', 'tests/sec01-dependencies.test.cjs'],
  'isolated-install': [npm, 'ci', '--ignore-scripts', '--no-audit', '--no-fund', '--cache', path.join(root, '.next-sec01-npm-cache'), '--fetch-retries=0', '--fetch-timeout=60000'],
  'isolated-build': [npm, 'run', 'build'],
  'isolated-start': ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3101'],
  'http-smoke': ['docs/audits/sec01-tools/http-smoke.cjs'],
  'generate-root': ['node_modules/prisma/build/index.js', 'generate', '--config', '.next-sec01-recovery/prisma.config.ts'],
}
if (mode === 'sync-isolated') {
  for (const file of ['app', 'lib', 'prisma', 'public', 'package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json', 'next-env.d.ts', 'postcss.config.mjs', 'prisma.config.ts', 'middleware.ts']) {
    fs.cpSync(path.join(root, file), path.join(isolated, file), { recursive: true, filter: src => !path.basename(src).startsWith('.env') })
  }
  console.log('Synchronized isolated sources and final lockfile; no .env copied.')
} else {
  if (!commands[mode]) throw new Error('Unknown verification mode')
  if (mode === 'generate-root') {
    const configDir = path.join(root, '.next-sec01-recovery')
    fs.mkdirSync(configDir, { recursive: true })
    fs.writeFileSync(path.join(configDir, 'prisma.config.ts'), "import { defineConfig } from 'prisma/config';\nexport default defineConfig({ schema: '../prisma/schema.prisma', engine: 'classic', datasource: { url: 'postgresql://sec01:synthetic@127.0.0.1:9/sec01' } });\n")
  }
  const cwd = mode.startsWith('isolated-') ? isolated : root
  if (mode === 'isolated-install') {
    const target = fs.realpathSync(isolated)
    if (target !== isolated || !target.startsWith(root + path.sep)) throw new Error('Unexpected installation target')
    const modules = path.join(isolated, 'node_modules')
    if (fs.existsSync(modules) && fs.lstatSync(modules).isSymbolicLink()) throw new Error('Refusing npm ci on a linked node_modules')
  }
  const log = path.join(evidence, `${mode}.recovery.log`)
  const started = new Date().toISOString()
  fs.writeFileSync(log, `SEC01 ${mode}; synthetic environment.\n`)
  const child = spawn(process.execPath, commands[mode], { cwd, env, windowsHide: true })
  for (const stream of [child.stdout, child.stderr]) stream.on('data', data => fs.appendFileSync(log, data))
  child.on('error', error => fs.appendFileSync(log, `${error.message}\n`))
  child.on('close', code => {
    const result = { mode, command: [process.execPath, ...commands[mode]], cwd, started, finished: new Date().toISOString(), exitCode: code }
    fs.writeFileSync(path.join(evidence, `${mode}.recovery.result.json`), JSON.stringify(result, null, 2) + '\n')
    fs.appendFileSync(log, `\nExit: ${code}\n`)
    console.log(JSON.stringify(result))
    console.log(fs.readFileSync(log, 'utf8').slice(-2200))
    process.exitCode = code ?? 1
  })
}
