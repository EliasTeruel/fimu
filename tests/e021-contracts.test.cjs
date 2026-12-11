/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { getImageProps } = require('next/image')
const { imageConfigDefault } = require('next/dist/shared/lib/image-config')
const { getImgProps } = require('next/dist/shared/lib/get-img-props')
const loader = require('next/dist/shared/lib/image-loader').default
const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const moduleObject = { exports: {} }
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/cloudinary-utils.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports: moduleObject.exports, console, URL })
const { CloudinaryPresets, optimizeCloudinaryImage } = moduleObject.exports
test('unoptimized bypasses responsive attrs and quality processing (installed Next)', () => {
  const { props } = getImageProps({ src: '/fixture.jpg', alt: 'Synthetic', fill: true, unoptimized: true, sizes: '100vw', quality: 100 })
  assert.equal(props.src, '/fixture.jpg'); assert.equal(props.srcSet, undefined); assert.equal(props.sizes, undefined)
})
test('admin fill without sizes generates 100vw optimizer candidates', () => {
  const { props } = getImgProps({ src: 'https://res.cloudinary.com/e021-synthetic/image/upload/photo.jpg', alt: 'Synthetic', fill: true }, { defaultLoader: loader, imgConf: { ...imageConfigDefault, remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }] } })
  assert.equal(props.sizes, '100vw'); assert.match(props.src, /^\/_next\/image\?/); assert.match(props.srcSet, /3840w/)
})
test('preset contract and non-Cloudinary passthrough; no network', () => {
  const src = 'https://res.cloudinary.com/e021-synthetic/image/upload/v1/photo.jpg'
  assert.match(CloudinaryPresets.productCard(src), /w_400,h_400,c_fit,q_80,f_webp/)
  assert.match(CloudinaryPresets.productModal(src), /w_800,h_800,c_fit,q_85,f_webp/)
  assert.match(CloudinaryPresets.thumbnail(src), /w_200,h_200,c_fill,q_70,f_webp/)
  assert.equal(optimizeCloudinaryImage('/fixture.jpg'), '/fixture.jpg')
  assert.equal(optimizeCloudinaryImage('https://images.invalid/photo.jpg'), 'https://images.invalid/photo.jpg')
  assert.equal(optimizeCloudinaryImage('https://res.cloudinary.com/e021-synthetic/image/fetch/photo.jpg'), 'https://res.cloudinary.com/e021-synthetic/image/fetch/photo.jpg')
})
test('defect: non-Cloudinary hostname containing cloudinary.com stays unchanged', () => {
  const src = 'https://cloudinary.com.example.invalid/image/upload/photo.jpg'
  assert.equal(CloudinaryPresets.productCard(src), src)
})
