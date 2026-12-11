/* eslint-disable @typescript-eslint/no-require-imports */
// Test process only: deny outbound transports and server-side business routes.
const fs = require('node:fs')
const net = require('node:net')
const tls = require('node:tls')
const dns = require('node:dns')
const http = require('node:http')
const https = require('node:https')
const dgram = require('node:dgram')
const { syncBuiltinESMExports } = require('node:module')
function record(action) {
  if (process.env.E06_GUARD_LOG) fs.appendFileSync(process.env.E06_GUARD_LOG, JSON.stringify({ pid: process.pid, action }) + '\n')
}
function deny() { record('outbound-denied'); throw new Error('E06_NETWORK_DENIED') }
net.Socket.prototype.connect = deny
net.connect = net.createConnection = tls.connect = deny
http.request = http.get = https.request = https.get = deny
dns.lookup = (hostname, options, callback) => {
  // Binding the test listener needs lookup even for a numeric address: no DNS call.
  if (hostname !== '127.0.0.1') return deny()
  const cb = typeof options === 'function' ? options : callback
  queueMicrotask(() => options?.all ? cb(null, [{ address: '127.0.0.1', family: 4 }]) : cb(null, '127.0.0.1', 4))
}
dns.resolve = dns.resolve4 = dns.resolve6 = deny
dns.promises.lookup = dns.promises.resolve = async () => deny()
dgram.createSocket = deny
globalThis.fetch = async () => deny()
const emit = http.Server.prototype.emit
http.Server.prototype.emit = function (event, ...args) {
  if (event === 'request') {
    const [req, res] = args
    const pathname = new URL(req.url, 'http://127.0.0.1').pathname
    const allowed = req.method === 'GET' && (['/', '/accesorios', '/favicon.ico', '/product-placeholder.svg', '/file.svg'].includes(pathname) || pathname.startsWith('/_next/static/'))
    if (!allowed) { record('server-route-denied'); res.writeHead(451); res.end('E06 route blocked'); return true }
  }
  return emit.call(this, event, ...args)
}
syncBuiltinESMExports()
record('guard-installed')
