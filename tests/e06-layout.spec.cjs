/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const AxeBuilder = require('@axe-core/playwright').default
const fs = require('node:fs')
const path = require('node:path')
const origin = 'http://127.0.0.1:3106'
const evidence = process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e06')
const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920]
const states = new WeakMap()
test.afterEach(async ({ page }, info) => {
  const state = states.get(page)
  if (state) save(`network-${info.title.replace(/[^a-z0-9]/gi, '-')}`, { api: state.api, blocked: state.blocked, errors: state.errors })
})
const image = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="#ddd"/><rect x="50" y="50" width="200" height="300" fill="#555"/></svg>'
const products = Array.from({ length: 6 }, (_, i) => ({
  id: 8000 + i, nombre: i === 0 ? 'Campera vintage de invierno con nombre muy largo para comprobar truncamiento' : i === 1 ? 'NombreSinEspacios'.repeat(6) : `Prenda sintética ${i + 1}`,
  precio: i === 5 ? 999999.99 : 12500, descripcion: 'Descripción sintética para diagnóstico', stock: 1,
  estado: i >= 4 ? 'vendido' : 'disponible', imagenUrl: '/e06-image.svg',
  imagenes: Array.from({ length: 6 }, (_, j) => ({ id: j + 1, orden: j, esPrincipal: j === 0, url: `/e06-image-${j}.svg` })),
}))
function save(name, data) { fs.mkdirSync(evidence, { recursive: true }); fs.writeFileSync(path.join(evidence, name + '.json'), JSON.stringify(data, null, 2)) }
async function fixture(page, options = {}) {
  let release
  const gate = new Promise(resolve => { release = resolve })
  const state = { api: [], blocked: [], errors: [], fail: false, count: 0, ...options, release }
  states.set(page, state)
  page.on('pageerror', e => state.errors.push(e.message))
  await page.routeWebSocket('**/*', socket => process.env.E022_DEV === '1' && socket.url().startsWith('ws://127.0.0.1:3106/_next/hmr?') ? socket.connectToServer() : socket.close())
  await page.route('**/*', async route => {
    const url = new URL(route.request().url()), method = route.request().method()
    if (url.origin !== origin) { state.blocked.push(url.origin); return route.abort() }
    if (url.pathname.startsWith('/api/')) {
      state.api.push(`${method} ${url.pathname}`)
      if (url.pathname === '/api/sesion') return route.fulfill({ json: { sessionId: 'synthetic-e06' } })
      if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: state.count } })
      if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: ['fimu', 'perchero'].map(categoria => ({ categoria, visible: true })) })
      if (url.pathname === '/api/productos/publico') {
        if (state.hold) await gate
        return route.fulfill({ status: state.fail ? 500 : 200, json: state.fail ? { error: 'Synthetic' } : { productos: state.empty ? [] : products, pagination: { page: 1, hasMore: false } } })
      }
      if (url.pathname.startsWith('/api/productos/')) return route.fulfill({ json: products[0] })
      if (url.pathname === '/api/carrito') return route.fulfill({ json: [] })
      return route.abort()
    }
    if (url.pathname.startsWith('/e06-image') || url.pathname === '/_next/image') return route.fulfill({ contentType: 'image/svg+xml', body: image })
    if (method === 'GET' && (['/', '/accesorios', '/favicon.ico'].includes(url.pathname) || url.pathname.startsWith('/_next/static/'))) return route.continue()
    state.blocked.push(url.pathname); return route.abort()
  })
  return state
}
async function loaded(page, route) {
  await page.goto(route)
  await expect(page.locator('main h3')).toHaveCount(6)
  await page.evaluate(() => document.fonts.ready)
}
async function geometry(page, skeleton = false) {
  return page.evaluate(skeleton => {
    const cards = skeleton ? [...document.querySelectorAll('main .animate-pulse')] : [...document.querySelectorAll('main h3')].map(h => h.parentElement.parentElement)
    const grid = cards[0].parentElement, css = getComputedStyle(grid)
    const rect = el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right } }
    return {
      columns: css.gridTemplateColumns.split(' ').length, tracks: css.gridTemplateColumns, gap: css.gap,
      grid: rect(grid), documentWidth: document.documentElement.scrollWidth, viewport: innerWidth,
      cards: cards.map(card => {
        const title = card.querySelector('h3'), priceRow = title?.nextElementSibling
        return { box: rect(card), image: rect(card.firstElementChild), animation: getComputedStyle(card).animationName,
          title: title && { box: rect(title), scrollWidth: title.scrollWidth, clientWidth: title.clientWidth, clamp: getComputedStyle(title).webkitLineClamp },
          priceChildren: priceRow && [...priceRow.children].map(el => ({ text: el.textContent, box: rect(el) })),
          interactiveDescendants: card.querySelectorAll('button,a,input,select,textarea,[tabindex]').length }
      }),
      loadingSemantics: document.querySelectorAll('main [role="status"], main [aria-busy="true"]').length,
      fonts: document.fonts.status,
    }
  }, skeleton)
}

for (const route of ['/', '/accesorios']) for (const width of widths) {
  test(`responsive ${route} ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const state = await fixture(page, { hold: true })
    await page.goto(route)
    await expect(page.locator('main .animate-pulse')).toHaveCount(6)
    await page.evaluate(() => document.fonts.ready)
    const skeleton = await geometry(page, true)
    state.release()
    await expect(page.locator('main h3')).toHaveCount(6)
    const catalog = await geometry(page)
    const name = `${route === '/' ? 'home' : 'accessories'}-${width}`
    save(name, { route, width, skeleton, catalog, errors: state.errors })
    if ([320, 390, 1280, 1920].includes(width)) await page.screenshot({ path: path.join(evidence, name + '.png'), fullPage: true })
    expect(state.errors).toEqual([])
    expect.soft(catalog.documentWidth).toBeLessThanOrEqual(width)
    expect.soft(catalog.cards.every(c => Math.abs(c.image.width - c.image.height) < 1)).toBe(true)
    expect.soft(catalog.gap).toBe('16px')
    expect.soft(catalog.columns).toBe(width >= 1024 ? 4 : width >= 768 ? 3 : 2)
    expect.soft(skeleton.columns).toBe(width >= 1024 ? 4 : width >= 768 ? 3 : 2)
  })
}

for (const width of [390, 1280]) test(`a11y inventory ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 }); const state = await fixture(page); await loaded(page, '/')
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
  const focus = []
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab')
    focus.push(await page.evaluate(() => {
      const e = document.activeElement, c = getComputedStyle(e), r = e.getBoundingClientRect()
      return { tag: e.tagName, text: e.textContent?.trim().slice(0, 90), href: e.getAttribute('href'), role: e.getAttribute('role'), name: e.getAttribute('aria-label'), outline: `${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor}`, focusVisible: e.matches(':focus-visible'), width: r.width, height: r.height, card: !!e.closest('main .cursor-pointer') }
    }))
  }
  save(`a11y-${width}`, { violations: axe.violations, incomplete: axe.incomplete, focus, errors: state.errors, aria: await page.locator('header').ariaSnapshot() })
  expect.soft(axe.violations.filter(v => ['link-name', 'color-contrast'].includes(v.id))).toEqual([])
  expect.soft(focus.some(f => f.card)).toBe(true)
})

test('card activation is available through keyboard', async ({ page }) => {
  await fixture(page); await loaded(page, '/')
  const card = page.locator('main h3').first().locator('../..').getByRole('button')
  const semantic = await card.evaluate(el => ({ tag: el.tagName, role: el.getAttribute('role'), tabIndex: el.tabIndex }))
  save('card-keyboard', semantic)
  expect(semantic.tag === 'BUTTON' || semantic.tag === 'A' || ['button', 'link'].includes(semantic.role)).toBe(true)
  await card.focus(); await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Agregar al Carrito' })).toBeVisible()
})

for (const route of ['/', '/accesorios']) test(`reduced motion and loading status ${route}`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const state = await fixture(page, { hold: true }); await page.goto(route)
  await expect(page.locator('main .animate-pulse')).toHaveCount(6)
  const data = await geometry(page, true); save(`loading-${route === '/' ? 'home' : 'accessories'}`, data)
  state.release()
  expect.soft(data.cards.every(c => c.animation === 'none')).toBe(true)
  expect.soft(data.loadingSemantics).toBeGreaterThan(0)
})

test('catalog error has alert semantics and keyboard retry', async ({ page }) => {
  const state = await fixture(page, { fail: true }); await page.goto('/')
  const retry = page.getByRole('button', { name: 'Reintentar productos' })
  await expect(page.locator('main').getByRole('alert')).toContainText('No se pudieron cargar')
  await retry.focus()
  const focus = await retry.evaluate(e => ({ outline: getComputedStyle(e).outline, visible: e.matches(':focus-visible') }))
  save('error-focus', focus)
  state.fail = false; await page.keyboard.press('Enter'); await expect(page.locator('main h3')).toHaveCount(6)
  expect(focus.visible).toBe(true)
})

test('empty result remains distinct from error', async ({ page }) => {
  await fixture(page, { empty: true }); await page.goto('/accesorios')
  await expect(page.getByText('No hay accesorios disponibles aún.')).toBeVisible()
  await expect(page.locator('main').getByRole('alert')).toHaveCount(0)
})

test('modal diagnostics only, reserved for E05', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await fixture(page); await loaded(page, '/')
  await page.locator('main h3').first().locator('../..').getByRole('button').click()
  await expect(page.getByRole('button', { name: 'Agregar al Carrito' })).toBeVisible()
  const before = await page.evaluate(() => ({ dialogs: document.querySelectorAll('[role="dialog"],dialog').length, focus: document.activeElement.tagName,
    controls: [...document.querySelectorAll('button')].map(e => ({ name: e.getAttribute('aria-label') || e.textContent, width: e.getBoundingClientRect().width, height: e.getBoundingClientRect().height })).filter(e => e.width && e.height) }))
  await page.keyboard.press('Escape')
  const escaped = await page.getByRole('button', { name: 'Agregar al Carrito' }).count() === 0
  save('modal-e05', { ...before, escapeClosed: escaped })
  // Observation test: do not introduce E05 acceptance requirements into E06.
  expect(before.controls.length).toBeGreaterThan(0)
})

for (const route of ['/', '/accesorios']) for (const width of [320, 375, 390]) test(`sold badge remains inside card ${route} ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 }); await fixture(page); await loaded(page, route)
  const data = await geometry(page)
  // A normal fixture price (12500) already clips; the stress price is not required.
  const card = data.cards[4]
  for (const child of card.priceChildren) expect(child.box.right).toBeLessThanOrEqual(card.box.right)
})

test('cart with items has a descriptive accessible name', async ({ page }) => {
  await fixture(page, { count: 2 }); await loaded(page, '/')
  const cart = page.locator('header a[href="/carrito"]')
  await expect(cart).toContainText('2')
  save('cart-with-items', { aria: await cart.ariaSnapshot() })
  await expect(cart).toHaveAccessibleName(/carrito/i)
})
