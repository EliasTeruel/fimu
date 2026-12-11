/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname, '../../..')
const dest = path.join(root, '.next-e05-validation')
const output = path.join(root, 'output/e05-validation-20261201')
const mode = process.argv[2]
fs.mkdirSync(output, { recursive: true })
if (mode === 'prepare') {
  if (fs.existsSync(dest)) throw new Error('Validation copy already exists')
  fs.mkdirSync(dest)
  for (const file of ['app', 'lib', 'public', 'tests', 'package.json', 'tsconfig.json', 'next-env.d.ts', 'next.config.ts', 'postcss.config.mjs', 'eslint.config.mjs']) {
    fs.cpSync(path.join(root, file), path.join(dest, file), { recursive: true,
      filter: source => !path.basename(source).startsWith('.env') })
  }
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(dest, 'node_modules'), 'junction')
  fs.copyFileSync(path.join(__dirname, 'no-network.cjs'), path.join(dest, 'no-network.cjs'))
  console.log('Prepared allowlisted sources; no .env, no Prisma configuration, no credentials.')
  return
}
const env = {}
for (const key of ['SystemRoot', 'WINDIR', 'PATH', 'TEMP', 'TMP', 'COMSPEC', 'PATHEXT']) {
  if (process.env[key]) env[key] = process.env[key]
}
Object.assign(env, { NODE_ENV: 'test', NEXT_TELEMETRY_DISABLED: '1' })
const commands = {
  unit: ['--experimental-test-isolation=none', '--test', 'tests/e051-modal-polling.test.cjs', 'tests/e053-modal-routes.test.cjs'],
  lint: ['node_modules/eslint/bin/eslint.js', 'app/components/ProductoModal.tsx', 'app/api/productos/[id]/disponibilidad/route.ts', 'app/api/carrito/estado/[id]/route.ts', 'tests/e051-modal-polling.test.cjs', 'tests/e052-modal-accessibility.test.cjs', 'tests/e053-modal-routes.test.cjs', 'tests/e054-cart-cookie.test.cjs', 'tests/helpers.cjs'],
  types: ['node_modules/typescript/bin/tsc', '--noEmit', '--incremental', 'false'],
  regression: ['--experimental-test-isolation=none', '--test', 'tests/authorization.test.cjs', 'tests/reservas.test.cjs', 'tests/reservas-extremos.test.cjs', 'tests/e054-cart-cookie.test.cjs'],
}
if (!commands[mode]) throw new Error('Use prepare, unit, lint or types')
const args = ['--permission', '--no-addons', `--allow-fs-read=${dest}`,
  `--allow-fs-read=${path.join(root, 'node_modules')}`, `--allow-fs-read=${path.join(root, 'package.json')}`,
  `--allow-fs-read=${path.join(root, 'node_modules').toUpperCase()}`,
  '--require', path.join(dest, 'no-network.cjs'), ...commands[mode]]
const result = spawnSync(process.execPath, args, { cwd: dest, env, windowsHide: true, encoding: 'utf8', timeout: 120000 })
const log = `${result.stdout || ''}${result.stderr || ''}\nExit: ${result.status}\n${result.error?.message || ''}`
fs.writeFileSync(path.join(output, `${mode}.log`), log)
console.log(log)
process.exitCode = result.status ?? 1
