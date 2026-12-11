/* eslint-disable @typescript-eslint/no-require-imports */
// SEC01.3: local validation only, with unchanged dependencies and synthetic services.
const fs = require('node:fs')
const path = require('node:path')
const { spawn } = require('node:child_process')
const root = path.resolve(__dirname, '../../..')
const isolated = path.join(root, '.next-sec01-validation')
const evidence = path.join(root, 'output/e01')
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
  'isolated-build': [npm, 'run', 'build'],
  generate: ['node_modules/prisma/build/index.js', 'generate'],
  tree: [npm, 'ls', '--all', '--json'],
  'isolated-dev': ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', '3102'],
  browser: ['node_modules/@playwright/test/cli.js', 'test', '--config', 'tests/e01-playwright.config.cjs'],
  'isolated-start': ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3101'],
  'http-smoke': ['docs/audits/sec01-tools/http-smoke.cjs'],
}
if (mode === 'sync-isolated') {
  for (const file of ['app', 'lib', 'prisma', 'public', 'package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json', 'next-env.d.ts', 'postcss.config.mjs', 'prisma.config.ts', 'middleware.ts']) {
    fs.cpSync(path.join(root, file), path.join(isolated, file), { recursive: true, filter: src => !path.basename(src).startsWith('.env') })
  }
  console.log('Synchronized isolated sources and final lockfile; no .env copied.')
} else if (mode === 'prepare-ui') {
  const target = path.join(isolated, 'app/sec011-test')
  fs.mkdirSync(target, { recursive: true })
  fs.copyFileSync(path.join(__dirname, 'sec011-harness.txt'), path.join(target, 'page.tsx'))
  const second = path.join(isolated, 'app/sec013-test'); fs.mkdirSync(second, { recursive: true }); fs.copyFileSync(path.join(__dirname, 'sec013-harness.txt'), path.join(second, 'page.tsx'));
  const third = path.join(isolated, 'app/e01-test'); fs.mkdirSync(third, { recursive: true }); fs.copyFileSync(path.join(__dirname, 'e01-harness.txt'), path.join(third, 'page.tsx'));
  console.log('Prepared isolated UI routes.')
} else if (mode === 'cleanup-ui') {
  const target = path.resolve(isolated, 'app/sec011-test/page.tsx')
  if (!target.startsWith(root + path.sep)) throw new Error('Unexpected cleanup path')
  if (fs.existsSync(target)) {
    if (!fs.readFileSync(target).equals(fs.readFileSync(path.join(__dirname, 'sec011-harness.txt')))) throw new Error('Refusing to remove a modified test fixture')
    fs.unlinkSync(target)
  }
  const second = path.join(isolated, 'app/sec013-test/page.tsx'); if (fs.existsSync(second)) { if (!fs.readFileSync(second).equals(fs.readFileSync(path.join(__dirname, 'sec013-harness.txt')))) throw Error('Modified fixture'); fs.unlinkSync(second); }
  const third = path.join(isolated, 'app/e01-test/page.tsx'); if (fs.existsSync(third)) { if (!fs.readFileSync(third).equals(fs.readFileSync(path.join(__dirname, 'e01-harness.txt')))) throw Error('Modified fixture'); fs.unlinkSync(third); }
  console.log('Removed test pages.')
} else {
  if (!commands[mode]) throw new Error('Unknown verification mode')
  if (mode === 'isolated-build' && ['sec011-test', 'sec013-test', 'e01-test'].some(name => fs.existsSync(path.join(isolated, 'app', name, 'page.tsx')))) throw new Error('Run cleanup-ui before a production build')
  const cwd = mode.startsWith('isolated-') || mode === 'generate' ? isolated : root
  if (cwd === isolated && fs.readdirSync(isolated).some(name => name === '.env' || name.startsWith('.env.'))) throw new Error('Remove environment files from the isolated validation tree before running')
  const log = path.join(evidence, `${mode}.e01.log`)
  const started = new Date().toISOString()
  fs.writeFileSync(log, `SEC01.3 ${mode}; synthetic environment.\n`)
  const child = spawn(process.execPath, commands[mode], { cwd, env, windowsHide: true, timeout: mode === 'isolated-dev' ? undefined : 600000 })
  for (const stream of [child.stdout, child.stderr]) stream.on('data', data => fs.appendFileSync(log, data))
  child.on('error', error => fs.appendFileSync(log, `${error.message}\n`))
  child.on('close', code => {
    const result = { mode, command: [process.execPath, ...commands[mode]], cwd, started, finished: new Date().toISOString(), exitCode: code }
    fs.writeFileSync(path.join(evidence, `${mode}.e01.result.json`), JSON.stringify(result, null, 2) + '\n')
    fs.appendFileSync(log, `\nExit: ${code}\n`)
    console.log(JSON.stringify(result))
    console.log(fs.readFileSync(log, 'utf8').slice(-2200))
    process.exitCode = code ?? 1
  })
}
