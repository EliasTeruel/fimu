/* eslint-disable @typescript-eslint/no-require-imports */
// Only for reviewed, pure-JS validation. Not sufficient for browser/native build isolation.
const assert = require('node:assert/strict')
const { syncBuiltinESMExports } = require('node:module')
const path = require('node:path')
let attempts = 0
const denied = () => { attempts++; throw new Error('E05_NETWORK_DENIED') }
const net = require('node:net')
net.Socket.prototype.connect = denied
net.connect = net.createConnection = denied
require('node:tls').connect = denied
for (const protocol of ['node:http', 'node:https']) {
  const mod = require(protocol)
  mod.request = mod.get = denied
}
const dns = require('node:dns')
for (const key of Object.keys(dns)) if (/^(lookup|resolve|reverse)/.test(key)) dns[key] = denied
for (const key of Object.keys(dns.promises)) dns.promises[key] = async () => denied()
require('node:dgram').createSocket = denied
globalThis.fetch = async () => denied()
globalThis.WebSocket = class { constructor() { denied() } }
syncBuiltinESMExports()
assert.equal(process.permission.has('child'), false)
assert.equal(process.permission.has('worker'), false)
assert.equal(process.permission.has('addons'), false)
assert.equal(process.permission.has('fs.write'), false)
assert.equal(process.permission.has('fs.read', path.resolve(__dirname, '../.env')), false)
assert.equal(process.permission.has('fs.read', path.resolve(__dirname, '../.env.local')), false)
assert.equal(process.env.DATABASE_URL, undefined)
assert.equal(process.env.DIRECT_URL, undefined)
assert.throws(() => net.connect(9, '127.0.0.1'), /E05_NETWORK_DENIED/)
assert.throws(() => require('node:child_process').spawn(process.execPath, ['--version']), /Access to this API has been restricted/)
process.on('exit', () => {
  if (attempts !== 1) {
    console.error(`Unexpected blocked network attempts: ${attempts - 1}`)
    process.exitCode = 1
  }
})
console.log('E05 preflight: network guard active; child/worker/addons/write denied; clean environment.')
