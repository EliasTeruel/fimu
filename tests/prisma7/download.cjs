/* eslint-disable @typescript-eslint/no-require-imports */
// Host: public artifact GETs only, never reads environment files or application data.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto'), assert = require('node:assert/strict')
const out = path.resolve(__dirname,'../../output/prisma7-20261202'), packages = path.join(out,'packages')
fs.mkdirSync(packages,{recursive:true})
const changed = JSON.parse(fs.readFileSync(path.join(out,'dependency-changes.json')))
const queue = [...new Map(changed.map(p=>[p.resolved,p])).values()]
async function get(url) {
  const response = await fetch(url,{signal:AbortSignal.timeout(180000)})
  assert.ok(response.ok,`Artifact HTTP ${response.status}`)
  return Buffer.from(await response.arrayBuffer())
}
let completed=0
async function worker() {
  while(queue.length) {
    const p=queue.shift();assert.equal(new URL(p.resolved).hostname,'registry.npmjs.org')
    const filename=crypto.createHash('sha256').update(p.resolved).digest('hex')+'.tgz', target=path.join(packages,filename)
    const bytes=fs.existsSync(target)?fs.readFileSync(target):await get(p.resolved)
    const [algorithm,digest]=p.integrity.split('-')
    assert.equal(crypto.createHash(algorithm).update(bytes).digest('base64'),digest)
    fs.writeFileSync(target,bytes);completed++
    if(completed%20===0)console.log(`${completed} public tarballs verified`)
  }
}
Promise.all(Array.from({length:6},worker)).then(async()=>{
  const lock=JSON.parse(fs.readFileSync(path.join(out,'deps/package-lock.json')))
  const commit=lock.packages['node_modules/@prisma/engines-version'].version.split('.').at(-1)
  assert.match(commit,/^[a-f0-9]{40}$/)
  const url=`https://binaries.prisma.sh/all_commits/${commit}/debian-openssl-3.0.x/schema-engine.gz`
  const bytes=await get(url), checksum=(await get(url+'.sha256')).toString().trim().split(/\s/)[0]
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),checksum)
  fs.writeFileSync(path.join(out,'schema-engine.gz'),bytes)
  fs.writeFileSync(path.join(out,'downloads.json'),JSON.stringify({tarballs:completed,engine:{commit,url,sha256:checksum}},null,2))
  console.log('All artifacts verified; application not executed')
}).catch(error=>{console.error(error.message);process.exitCode=1})
