/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), crypto = require('node:crypto')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname,'../..'), out = path.join(root,'output/prisma7-20261202'), source = path.join(out,'source')
const mode = process.argv[2], suffix = process.argv[3] || 'r1'
assert.ok(['web','db','bench'].includes(mode)); assert.match(suffix,/^r\d+$/)
const results = path.join(out,`${mode}-${suffix}`)
assert.ok(!fs.existsSync(results)); fs.mkdirSync(results)
const image = fs.readFileSync(path.join(out,'image.txt'),'utf8').trim()
assert.match(image,/^sha256:[a-f0-9]{64}$/)
const name = `fimu-prisma7-${mode}-${suffix}-20261202`
function docker(args, soft=false) {
  const r = spawnSync('docker',args,{encoding:'utf8',windowsHide:true,timeout:900000,maxBuffer:4*1024*1024})
  if (!soft) assert.equal(r.status,0,r.stderr || r.stdout)
  return r
}
const base = ['run','--name',name,'--network','none','--cap-drop','ALL','--security-opt','no-new-privileges','--memory','4g','--cpus','2','--pids-limit','256','--shm-size','512m','--mount',`type=bind,source=${results},target=/evidence`]
let pg
try {
  if (mode === 'web') {
    fs.copyFileSync(path.join(__dirname,'prisma-adapter.cjs'),path.join(source,'lib/prisma-adapter.cjs'))
    fs.mkdirSync(path.join(source,'tests/prisma7'),{recursive:true})
    fs.copyFileSync(path.join(__dirname,'adapter.test.cjs'),path.join(source,'tests/prisma7/adapter.test.cjs'))
    const runner = path.join(results,'runner'); fs.mkdirSync(runner)
    for (const file of ['measure.cjs','chunks.cjs']) fs.copyFileSync(path.join(root,'tests/e04',file),path.join(runner,file))
    let run = fs.readFileSync(path.join(root,'tests/e04/run.cjs'),'utf8')
    run = run.replace("'tests/e04'])", "'tests/e04', 'lib/prisma.ts', 'lib/prisma-adapter.cjs', 'prisma.config.ts', 'scripts/verify-environment.cjs', 'scripts/check-reservas-migration.cjs', 'scripts/configure-reservas-cron.cjs', 'scripts/apply-reservas-migration.cjs'])")
    run = run.replace("'tests/reservas-extremos.test.cjs']", "'tests/reservas-extremos.test.cjs', 'tests/sec01-dependencies.test.cjs', 'tests/e033-catalogo-query.test.cjs', 'tests/prisma7/adapter.test.cjs']")
    fs.writeFileSync(path.join(runner,'run.cjs'),run)
    base.push('--mount',`type=bind,source=${source},target=/source,readonly`,'--mount',`type=bind,source=${runner},target=/runner,readonly`)
    for (const env of ['DATABASE_URL=postgresql://synthetic:synthetic@127.0.0.1:9/review?connect_timeout=1','DIRECT_URL=postgresql://synthetic:synthetic@127.0.0.1:9/review?connect_timeout=1','NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9','NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-public-key','NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=synthetic','RESERVA_WHATSAPP_ENABLED=false','NEXT_TELEMETRY_DISABLED=1']) base.push('--env',env)
    base.push(image,'node','/runner/run.cjs')
  } else {
    const input = path.join(results,'input'); fs.mkdirSync(input)
    const files = {'catalogo-publico.ts':'lib/catalogo-publico.ts','schema.prisma':'prisma/schema.prisma','prisma-adapter.cjs':'lib/prisma-adapter.cjs','prisma-run.cjs':'tests/e034/prisma-run.cjs','reserva-service.ts':'lib/reserva-service.ts','reserva-policy.ts':'lib/reserva-policy.ts'}
    if(mode==='bench')Object.assign(files,{'benchmark-run.cjs':'tests/e034/benchmark-run.cjs','catalogo-response.ts':'lib/catalogo-response.ts','route.ts':'app/api/productos/publico/route.ts','e03-catalogo.cjs':'tests/fixtures/e03-catalogo.cjs'})
    const sources = {}
    for (const [dest,src] of Object.entries(files)) {
      fs.copyFileSync(path.join(source,src),path.join(input,dest))
      sources[src]=crypto.createHash('sha256').update(fs.readFileSync(path.join(input,dest))).digest('hex')
    }
    const nonce = crypto.randomUUID()
    fs.writeFileSync(path.join(input,'manifest.json'),JSON.stringify({nonce,sources},null,2))
    const template = fs.readFileSync(path.join(root,'tests/e034/sql-contract.template.sql'),'utf8')
    const extra=mode==='bench'?fs.readFileSync(path.join(root,'tests/e034/benchmark-fixtures.sql'),'utf8'):''
    fs.writeFileSync(path.join(input,'setup.sql'),`\\set ON_ERROR_STOP on\nBEGIN;\n${template.slice(template.indexOf('CREATE SCHEMA'),template.indexOf('-- Both bodies'))}\n${extra}\nCREATE TABLE lab_identity(nonce text PRIMARY KEY); INSERT INTO lab_identity VALUES ('${nonce}'); COMMIT;`)
    const socket = `${name}-socket`; pg = `${name}-pg`
    docker(['volume','create',socket])
    docker(['run','-d','--name',pg,'--network','none','--memory','768m','--cpus','1','--tmpfs','/var/lib/postgresql/data:rw,nosuid,size=512m','--mount',`type=volume,source=${socket},target=/var/run/postgresql`,'--mount',`type=bind,source=${path.join(root,'tests/e034')},target=/bootstrap,readonly`,'--env','POSTGRES_USER=fimu_e034b','--env','POSTGRES_DB=fimu_e034b','--entrypoint','/bin/sh','sha256:1beaa3084eee2676f20a9cd9928f0bf2c5bf674f8e49f81017912183d377c61c','/bootstrap/start-postgres.sh'])
    docker(['exec',pg,'sh','-c','for i in 1 2 3 4 5 6 7 8 9 10; do pg_isready -U fimu_e034b -d fimu_e034b && exit 0; sleep 1; done; exit 1'])
    docker(['cp',path.join(input,'setup.sql'),`${pg}:/tmp/setup.sql`])
    docker(['exec',pg,'psql','-X','-v','ON_ERROR_STOP=1','-U','fimu_e034b','-d','fimu_e034b','-f','/tmp/setup.sql'])
    base.push('--mount',`type=volume,source=${socket},target=/pgsocket,readonly`,'--mount',`type=bind,source=${input},target=/input,readonly`,'--mount',`type=bind,source=${__dirname},target=/runner,readonly`,image,'node','/runner/integration.cjs',...(mode==='bench'?['--benchmark']:[]))
  }
  const hashes={}
  function hashTree(dir,relative=''){
    for(const name of fs.readdirSync(dir)){
      const file=path.join(dir,name), key=path.join(relative,name)
      if(fs.statSync(file).isDirectory())hashTree(file,key)
      else hashes[key.replaceAll('\\','/')]=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
    }
  }
  hashTree(source);fs.writeFileSync(path.join(results,'candidate-hashes.json'),JSON.stringify(hashes,null,2))
  const r = docker(base,true)
  fs.writeFileSync(path.join(results,'run.log'),(r.stdout||'')+(r.stderr||''));fs.writeFileSync(path.join(results,'exit-code.txt'),String(r.status))
  console.log(r.stdout,r.stderr);assert.equal(r.status,0)
} finally { if (pg) docker(['stop',pg],true) }
