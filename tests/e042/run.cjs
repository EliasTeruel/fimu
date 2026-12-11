/* eslint-disable @typescript-eslint/no-require-imports */
// Container only, synthetic credentials and --network none. No source env files.
const fs = require('node:fs'), os = require('node:os'), assert = require('node:assert/strict')
const { spawn, spawnSync } = require('node:child_process')
assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
assert.equal(fs.existsSync('/source/.env'), false)
assert.equal(fs.existsSync('/var/run/docker.sock'), false)
const probe = spawnSync(process.execPath, ['-e', "const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),2000)"])
assert.equal(probe.status, 0)
fs.cpSync('/source', '/work', { recursive: true }); process.chdir('/work')
// Server role lookup needs a database. Mock only this boundary in the disposable
// build; keep the actual client page, middleware and all production sources intact.
fs.copyFileSync('app/admin/layout.tsx', '/evidence/original-admin-layout.tsx')
fs.writeFileSync('app/admin/layout.tsx', "import type { ReactNode } from 'react'\nexport default function AdminLayout({children}:{children:ReactNode}) { return children }\n")
assert.ok(['before', 'after'].includes(process.env.VARIANT))
if (process.env.VARIANT === 'before') {
  const file = 'app/admin/page.tsx'
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace("from '@/app/components/ReservaConfigLoader'", "from '@/app/components/ReservaConfig'"))
}
fs.writeFileSync('next.config.ts', fs.readFileSync('next.config.ts', 'utf8').replace('const nextConfig: NextConfig = {', 'const nextConfig: NextConfig = {\n productionBrowserSourceMaps: true,'))
for (const [name, args] of [['generate', ['node_modules/prisma/build/index.js', 'generate']], ['build', ['node_modules/next/dist/bin/next', 'build']]]) {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 600000, maxBuffer: 16 * 1024 * 1024 })
  fs.writeFileSync(`/evidence/${name}.log`, (result.stdout || '') + (result.stderr || ''))
  assert.equal(result.status, 0, name); console.log(name, result.status)
}
async function main() {
  const fd = fs.openSync('/evidence/server.log', 'w')
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3106'], { stdio: ['ignore', fd, fd] })
  try {
    let ready = false
    for (let i = 0; i < 120; i++) {
      try { if ((await fetch('http://127.0.0.1:3106/login')).ok) { ready = true; break } } catch {}
      await new Promise(resolve => setTimeout(resolve, 250))
    }
    assert.ok(ready)
    const result = spawnSync(process.execPath, ['tests/e042/measure.cjs'], { encoding: 'utf8', timeout: 240000, maxBuffer: 8 * 1024 * 1024 })
    fs.writeFileSync('/evidence/measurement.log', (result.stdout || '') + (result.stderr || ''))
    console.log(result.stdout, result.stderr); assert.equal(result.status, 0)
  } finally { server.kill(); fs.closeSync(fd) }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
