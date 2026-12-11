/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), assert = require('node:assert/strict')
const root = path.resolve(__dirname, '../..'), out = path.join(root, 'output/prisma7-20261202'), source = path.join(out, 'source')
assert.ok(!fs.existsSync(source), 'Preserve prior candidate')
const hashes = {}
function copy(relative) {
  const src = path.join(root, relative), dest = path.join(source, relative)
  if (fs.statSync(src).isDirectory()) { for (const name of fs.readdirSync(src)) copy(path.join(relative, name)); return }
  assert.ok(!path.basename(src).startsWith('.env'))
  fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(src, dest)
  hashes[relative.replaceAll('\\', '/')] = crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex')
}
for (const item of ['app','lib','public','scripts','tests','prisma/schema.prisma','prisma.config.ts','package.json','package-lock.json','tsconfig.json','next-env.d.ts','next.config.ts','postcss.config.mjs','eslint.config.mjs','middleware.ts']) copy(item)
fs.writeFileSync(path.join(out, 'baseline-hashes.json'), JSON.stringify(hashes, null, 2))
const read = p => fs.readFileSync(path.join(source,p),'utf8')
const write = (p,s) => fs.writeFileSync(path.join(source,p),s)
const pkg = JSON.parse(read('package.json'))
pkg.dependencies['@prisma/client'] = '7.10.1'
pkg.dependencies['@prisma/adapter-pg'] = '7.10.1'
pkg.devDependencies.prisma = '7.10.1'
pkg.type = 'module'
pkg.engines = { node: '^20.19.0 || ^22.12.0 || >=24.0.0' }
write('package.json', JSON.stringify(pkg,null,2)+'\n')
write('prisma/schema.prisma',read('prisma/schema.prisma').replace(/^\s*url\s*= env\("DATABASE_URL"\)\r?\n/m,'').replace(/^\s*directUrl\s*= env\("DIRECT_URL"\)\r?\n/m,''))
write('prisma.config.ts',read('prisma.config.ts').replace('  engine: "classic",\n','').replace('  engine: "classic",\r\n','').replace('env("DATABASE_URL")','env("DIRECT_URL")'))
write('lib/prisma.ts',read('lib/prisma.ts').replace("import { PrismaClient } from '@prisma/client'", "import { PrismaClient } from '@prisma/client'\nimport { createPrismaAdapter } from './prisma-adapter.cjs'").replace("  log: ['error', 'warn'],", "  adapter: createPrismaAdapter(process.env.DATABASE_URL),\n  log: ['error', 'warn'],"))
fs.copyFileSync(path.join(__dirname,'prisma-adapter.cjs'), path.join(source,'lib/prisma-adapter.cjs'))
for (const file of ['check-reservas-migration.cjs','configure-reservas-cron.cjs','apply-reservas-migration.cjs']) {
  const p = 'scripts/'+file
  write(p,read(p).replace("const { PrismaClient } = require('@prisma/client')", "const { PrismaClient } = require('@prisma/client')\nconst { createPrismaAdapter } = require('../lib/prisma-adapter.cjs')").replace('new PrismaClient({ log: [] })','new PrismaClient({ adapter: createPrismaAdapter(process.env.DATABASE_URL), log: [] })'))
}
write('scripts/verify-environment.cjs',read('scripts/verify-environment.cjs').replace("    const { PrismaClient } = require('@prisma/client')", "    const { PrismaClient } = require('@prisma/client')\n    const { createPrismaAdapter } = require('../lib/prisma-adapter.cjs')").replace('datasources: { db: { url: url.toString() } }','adapter: createPrismaAdapter(url.toString())'))
fs.mkdirSync(path.join(out,'deps'),{recursive:true})
for (const file of ['package.json','package-lock.json']) fs.copyFileSync(path.join(source,file),path.join(out,'deps',file))
console.log('Prepared isolated candidate, source hashes and dependency-only install input')
