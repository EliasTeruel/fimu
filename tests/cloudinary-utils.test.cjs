/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const moduleObject = { exports: {} }
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/cloudinary-utils.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, { exports: moduleObject.exports, URL })
const { optimizeCloudinaryImage, CloudinaryPresets } = moduleObject.exports
const base = 'https://res.cloudinary.com/demo/image/upload/'
const transform = 'w_400,h_400,c_fit,q_80,f_webp,fl_progressive,fl_lossy/'

for (const path of ['photo.jpg', 'v123/photo.jpg', 'folder/photo.jpg',
  'v123/folder/upload/photo%20one.jpg?x=1&x=2#preview',
  'photo.jpg?next=/upload/cloudinary.com&encoded=%2F']) {
  test(`preserves asset path and suffix: ${path}`, () => {
    assert.equal(CloudinaryPresets.productCard(base + path), base + transform + path)
  })
}

for (const src of ['', 'not a URL', '/cloudinary.com/image/upload/photo.jpg',
  '//res.cloudinary.com/demo/image/upload/photo.jpg',
  'https://cloudinary.com.example.invalid/image/upload/photo.jpg',
  'https://example.invalid/cloudinary.com/image/upload/photo.jpg',
  'https://example.invalid/photo.jpg?url=cloudinary.com/image/upload/x.jpg',
  'https://res.cloudinary.com@other.invalid/demo/image/upload/photo.jpg',
  'https://user@res.cloudinary.com/demo/image/upload/photo.jpg',
  'ftp://res.cloudinary.com/demo/image/upload/photo.jpg',
  'https://res.cloudinary.com:444/demo/image/upload/photo.jpg',
  'https://cloudinary.com/demo/image/upload/photo.jpg',
  'https://res.cloudinary.com/image/upload/photo.jpg',
  'https://res.cloudinary.com/demo/video/upload/photo.jpg',
  'https://res.cloudinary.com/demo/image/fetch/photo.jpg',
  base, base + '?photo.jpg', base + 'folder//photo.jpg', base + '../photo.jpg']) {
  test(`passes through unsupported or invalid URL: ${JSON.stringify(src)}`, () => {
    assert.equal(optimizeCloudinaryImage(src), src)
  })
}

for (const path of ['w_100,c_fill/v123/photo.jpg?x=1#preview',
  'c_fill,w_100/q_auto/f_auto/photo.jpg', 't_catalog/photo.jpg',
  '$width_100/c_scale,w_$width/photo.jpg', 's--signature--/v123/photo.jpg',
  'c_catalogo/photo.jpg']) {
  test(`preserves existing transformation or ambiguous path: ${path}`, () => {
    assert.equal(CloudinaryPresets.productCard(base + path), base + path)
  })
}

test('all presets and repeated calls preserve existing transformations', () => {
  for (const preset of Object.values(CloudinaryPresets)) {
    const once = preset(base + 'v123/photo.jpg?x=%2F#preview')
    assert.notEqual(once, base + 'v123/photo.jpg?x=%2F#preview')
    assert.equal(preset(once), once)
    assert.equal(CloudinaryPresets.productCard(once), once)
  }
})

test('recognizes HTTP and case-insensitive hostname without rewriting original text', () => {
  const src = 'http://RES.CLOUDINARY.COM/demo/image/upload/photo.jpg'
  assert.equal(CloudinaryPresets.productCard(src), src.replace('photo.jpg', transform + 'photo.jpg'))
})
