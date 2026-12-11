/* eslint-disable @typescript-eslint/no-require-imports */
// Allow only the numeric loopback IPC destination supplied to a Turbopack build worker.
const net = require('node:net')
const path = require('node:path')
const fs = require('node:fs')
const { syncBuiltinESMExports } = require('node:module')
const connect = net.Socket.prototype.connect
const createConnection = net.createConnection
require('./e06-network-guard.cjs')
const buildRoot = path.resolve(__dirname, '../../../.next-sec01-validation/.next/build')
const entry = path.resolve(process.argv[1] || '.')
const port = Number(process.argv[2])
const worker = /^(?:postcss\.js|webpack-loaders\.js|pool_entry-\[turbopack-node\]_transforms_postcss_ts_[\w.-]+\.js)$/.test(path.basename(entry))
if (entry.startsWith(buildRoot + path.sep) && worker && Number.isInteger(port) && port > 1024 && port <= 65535) {
  net.Socket.prototype.connect = function (...args) {
    const options = Array.isArray(args[0]) ? args[0][0] : args[0]
    if (options?.host !== '127.0.0.1' || Number(options.port) !== port) throw Error('E021_BUILD_NETWORK_DENIED')
    if (process.env.E06_GUARD_LOG) fs.appendFileSync(process.env.E06_GUARD_LOG, JSON.stringify({ action: 'build-ipc-loopback', pid: process.pid, port }) + '\n')
    return connect.apply(this, args)
  }
  net.connect = net.createConnection = createConnection
  syncBuiltinESMExports()
}
