/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), zlib = require('node:zlib'), assert = require('node:assert/strict')
const { spawnSync }=require('node:child_process')
assert.deepEqual(Object.keys(require('node:os').networkInterfaces()),['lo'])
process.chdir('/work')
for(const p of ['package.json','package-lock.json'])fs.copyFileSync('/input/deps/'+p,'/work/'+p)
const tarballs=fs.readdirSync('/input/packages').map(p=>'/input/packages/'+p)
for(let i=0;i<tarballs.length;i+=5){
  const cached=spawnSync('npm',['cache','add',...tarballs.slice(i,i+5),'--ignore-scripts','--offline','--no-audit','--no-fund'],{stdio:'inherit'});assert.equal(cached.status,0,`Cache batch ${i}: ${cached.signal}`)
}
const run=spawnSync('npm',['ci','--ignore-scripts','--offline','--no-audit','--no-fund'],{stdio:'inherit'});assert.equal(run.status,0)
const engine='/work/node_modules/@prisma/engines/schema-engine-debian-openssl-3.0.x'
fs.writeFileSync(engine,zlib.gunzipSync(fs.readFileSync('/input/schema-engine.gz')));fs.chmodSync(engine,0o755)
console.log('Offline dependency image ready')
