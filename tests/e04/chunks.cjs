/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), path = require('node:path')
function sources(map) { return [...(map.sources || []), ...(map.sections || []).flatMap(section => sources(section.map))] }
module.exports = function inspect(directory) {
  return fs.readdirSync(directory).filter(file => file.endsWith('.js')).map(file => {
    const body = fs.readFileSync(path.join(directory, file), 'utf8')
    const reference = body.match(/sourceMappingURL=([^\s]+)/)?.[1]
    const mapFile = reference && path.join(directory, path.basename(reference))
    const names = mapFile && fs.existsSync(mapFile) ? sources(JSON.parse(fs.readFileSync(mapFile, 'utf8'))) : []
    return { file, bytes: Buffer.byteLength(body), map: reference, temporal: names.some(s => s.includes('@js-temporal')), modal: names.some(s => /components\/ProductoModal\.tsx/.test(s)), loader: names.some(s => s.includes('ProductoModalLoader')), sources: names }
  })
}
