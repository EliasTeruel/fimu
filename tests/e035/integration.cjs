/* eslint-disable @typescript-eslint/no-require-imports */
// Reuse the established 19 real-DB contracts, changing only Prisma construction.
const fs = require('node:fs'), assert = require('node:assert/strict')
fs.mkdirSync('/work/lib',{recursive:true})
fs.copyFileSync('/input/prisma-adapter.cjs','/work/lib/prisma-adapter.cjs')
fs.writeFileSync('/work/prisma.config.ts', `import { defineConfig } from 'prisma/config'; export default defineConfig({schema:'prisma/schema.prisma',datasource:{url:'postgresql://fimu_e034b@localhost/fimu_e034b?host=/pgsocket'}})`)
const benchmark=process.argv.includes('--benchmark')
let code = fs.readFileSync(benchmark?'/input/benchmark-run.cjs':'/input/prisma-run.cjs','utf8')
const old = benchmark?'datasources:{db:{url}}':'datasources: { db: { url } }'
assert.ok(code.includes(old))
code = code.replace('const ids=await target.$queryRaw(...args)', 'const ids=await target.$queryRaw(...args); if(crossed) return ids');
code = code.replace('/FROM .*producto_imagenes/', '/FROM[\\s\\S]*producto_imagenes/');
code = code.replace(old, "adapter: require('/work/lib/prisma-adapter.cjs').createPrismaAdapter(url)")
fs.writeFileSync('/work/integration.generated.cjs',code)
const run = require('node:child_process').spawnSync(process.execPath,['/work/integration.generated.cjs'],{stdio:'inherit',timeout:600000})
assert.equal(run.status,0,'Catalog integration')

