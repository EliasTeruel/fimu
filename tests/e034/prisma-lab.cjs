/* eslint-disable @typescript-eslint/no-require-imports */
// Host controller. No application imports, dotenv, migrations or remote services.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { randomUUID, createHash } = require('node:crypto')
const { spawnSync } = require('node:child_process')
const root = path.resolve(__dirname, '../..')
const benchmark = process.argv.includes('--benchmark')
const stage = benchmark ? 'e034c' : 'e034b'
const runId = process.env.FIMU_LAB_RUN_ID || '20261201'
assert.match(runId,/^[a-z0-9-]+$/)
const out = path.join(root, `output/${stage}-${runId}`)
const pg = `fimu-${stage}-pg-${runId}`, runner = `fimu-${stage}-runner-${runId}`, socket = `fimu-${stage}-socket-${runId}`
const pgImage = 'sha256:1beaa3084eee2676f20a9cd9928f0bf2c5bf674f8e49f81017912183d377c61c'
const runtimeImage = 'sha256:50d48d4d26f9ac1df2e16e089d9711c91d13af915364bed8d89a79bcd72774e1'
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
function docker(args, allowFailure = false) {
  const result = spawnSync('docker', args, { encoding: 'utf8', windowsHide: true, timeout: benchmark ? 600000 : 240000, maxBuffer: 8 * 1024 * 1024 })
  if (!allowFailure && result.status !== 0) throw new Error(`Docker ${args[0]} failed: ${result.stderr || result.error || result.stdout}`)
  return result
}
if (process.argv[2] === 'prepare') {
  assert.ok(!fs.existsSync(out), 'Preserve existing evidence')
  fs.mkdirSync(path.join(out, 'input'), { recursive: true })
  const files = { 'catalogo-publico.ts': 'lib/catalogo-publico.ts', 'schema.prisma': 'prisma/schema.prisma' }
  if (benchmark) Object.assign(files, { 'catalogo-response.ts':'lib/catalogo-response.ts','route.ts': 'app/api/productos/publico/route.ts', 'reserva-policy.ts': 'lib/reserva-policy.ts', 'e03-catalogo.cjs': 'tests/fixtures/e03-catalogo.cjs' })
  const sources = {}
  for (const [name, relative] of Object.entries(files)) {
    fs.copyFileSync(path.join(root, relative), path.join(out, 'input', name))
    sources[relative] = hash(path.join(root, relative))
  }
  const nonce = randomUUID()
  const template = fs.readFileSync(path.join(__dirname, 'sql-contract.template.sql'), 'utf8')
  const ddl = template.slice(template.indexOf('CREATE SCHEMA'), template.indexOf('-- Both bodies'))
  const extra = benchmark ? fs.readFileSync(path.join(__dirname, 'benchmark-fixtures.sql'), 'utf8') : ''
  fs.writeFileSync(path.join(out, 'input/setup.sql'), `\\set ON_ERROR_STOP on\nBEGIN;\n${ddl}\n${extra}\nCREATE TABLE lab_identity (nonce text PRIMARY KEY);\nINSERT INTO lab_identity VALUES ('${nonce}');\nCOMMIT;\n`)
  fs.writeFileSync(path.join(out, 'input/manifest.json'), JSON.stringify({ nonce, sources, pgImage, runtimeImage }, null, 2))
  console.log('Prepared allowlisted helper, schema, fixtures and unique laboratory marker.')
} else if (process.argv[2] === 'run') {
  const manifest = JSON.parse(fs.readFileSync(path.join(out, 'input/manifest.json')))
  for (const [file, expected] of Object.entries(manifest.sources)) assert.equal(hash(path.join(root, file)), expected, `Source changed: ${file}`)
  for (const name of [pg, runner]) assert.notEqual(docker(['container', 'inspect', name], true).status, 0, 'Do not reuse existing container')
  assert.notEqual(docker(['volume', 'inspect', socket], true).status, 0, 'Do not reuse existing socket volume')
  docker(['image', 'inspect', pgImage]); docker(['image', 'inspect', runtimeImage])
  docker(['volume', 'create', socket])
  let started = false
  try {
    docker(['run', '-d', '--name', pg, '--network', 'none', '--security-opt', 'no-new-privileges', '--memory', '768m', '--cpus', '1', '--pids-limit', '128', '--tmpfs', '/var/lib/postgresql/data:rw,nosuid,size=512m', '--mount', `type=volume,source=${socket},target=/var/run/postgresql`, '--mount', `type=bind,source=${__dirname},target=/bootstrap,readonly`, '--env', 'POSTGRES_USER=fimu_e034b', '--env', 'POSTGRES_DB=fimu_e034b', '--entrypoint', '/bin/sh', pgImage, '/bootstrap/start-postgres.sh'])
    started = true
    const config = JSON.parse(docker(['inspect', pg]).stdout)[0]
    assert.equal(config.Image, pgImage)
    assert.equal(config.HostConfig.NetworkMode, 'none')
    assert.equal(config.HostConfig.Privileged, false)
    assert.ok(config.HostConfig.Tmpfs['/var/lib/postgresql/data'])
    assert.equal(Object.values(config.NetworkSettings.Ports || {}).some(Boolean), false)
    fs.writeFileSync(path.join(out, 'infrastructure.json'), JSON.stringify({ id: config.Id, image: config.Image, network: config.HostConfig.NetworkMode, tmpfs: config.HostConfig.Tmpfs, mounts: config.Mounts.map(m => ({ type: m.Type, name: m.Name, destination: m.Destination })) }, null, 2))
    const ready = docker(['exec', pg, 'sh', '-c', 'for i in 1 2 3 4 5 6 7 8 9 10; do pg_isready -U fimu_e034b -d fimu_e034b && exit 0; sleep 1; done; exit 1'])
    fs.writeFileSync(path.join(out, 'ready.log'), ready.stdout)
    const identity = docker(['exec', pg, 'psql', '-XAt', '-U', 'fimu_e034b', '-d', 'fimu_e034b', '-c', "SELECT current_database(),current_user,current_setting('server_version_num'),current_setting('listen_addresses');"]).stdout.trim()
    assert.match(identity, /^fimu_e034b\|fimu_e034b\|160015\|$/)
    fs.writeFileSync(path.join(out, 'identity.log'), identity)
    docker(['cp', path.join(out, 'input/setup.sql'), `${pg}:/tmp/setup.sql`])
    const setup = docker(['exec', pg, 'psql', '-X', '-v', 'ON_ERROR_STOP=1', '-U', 'fimu_e034b', '-d', 'fimu_e034b', '-f', '/tmp/setup.sql'])
    fs.writeFileSync(path.join(out, 'setup.log'), setup.stdout + setup.stderr)
    const run = docker(['run', '--name', runner, '--network', 'none', '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--memory', '2g', '--cpus', '2', '--pids-limit', '128', '--mount', `type=volume,source=${socket},target=/pgsocket,readonly`, '--mount', `type=bind,source=${__dirname},target=/runner,readonly`, '--mount', `type=bind,source=${path.join(out, 'input')},target=/input,readonly`, '--mount', `type=bind,source=${out},target=/evidence`, runtimeImage, 'node', benchmark ? '/runner/benchmark-run.cjs' : '/runner/prisma-run.cjs'], true)
    fs.writeFileSync(path.join(out, 'run.log'), run.stdout + run.stderr)
    fs.writeFileSync(path.join(out, 'exit-code.txt'), String(run.status))
    console.log(run.stdout + run.stderr)
    assert.equal(run.status, 0, 'Prisma integration failed; see run.log')
  } finally {
    if (started) docker(['stop', pg])
  }
} else throw new Error('Use prepare or run')
