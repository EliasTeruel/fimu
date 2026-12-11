/* global page */
// Load with playwright-cli run-code --filename. Only API fixtures; real local UI/RSC.
async (page) => {
  const origin = 'http://127.0.0.1:3101';
  const product = { id: 91001, nombre: 'SEC01 PRENDA SINTETICA', descripcion: 'Fixture local de regresión', precio: 100, stock: 1, estado: 'disponible', categoria: 'fimu', imagenUrl: '/file.svg', imagenes: [], compradorInfo: null, reservadoPorSessionId: null, reservadoPorUsuarioId: null };
  let items = [];
  await page.context().route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === 'http://127.0.0.1:9') {
      return route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 'invalid_credentials', message: 'Invalid login credentials' }) });
    }
    if (url.origin !== origin) return route.abort();
    const pathname = url.pathname;
    if (!pathname.startsWith('/api/') || pathname === '/api/sesion') return route.continue();
    let body;
    let status = 200;
    if (pathname === '/api/configuracion/categorias') body = ['fimu', 'perchero', 'accesorios'].map((categoria, orden) => ({ categoria, nombreMostrar: categoria, visible: true, orden }));
    else if (pathname === '/api/productos/publico') body = { productos: url.searchParams.get('categoria') === 'accesorios' ? [] : [product], pagination: { page: 1, limit: 6, total: 1, totalPages: 1, hasMore: false } };
    else if (pathname === '/api/productos/91001') body = product;
    else if (pathname === '/api/carrito/count') body = { count: items.length };
    else if (pathname === '/api/carrito' && route.request().method() === 'POST') {
      const submitted = route.request().postDataJSON();
      if (submitted.productoId !== product.id || submitted.usuarioId != null || submitted.cantidad !== 1 || !submitted.sessionId) throw new Error('Guest cart contract changed');
      items = [{ id: 92001, productoId: product.id, cantidad: 1, usuarioId: null, producto: product }];
      body = items[0]; status = 201;
    } else if (pathname === '/api/carrito') body = items;
    else if (pathname === '/api/carrito/92001' && route.request().method() === 'DELETE') { items = []; body = { success: true }; }
    else if (pathname === '/api/configuracion/reservas/publico') body = { duracionMinutos: 30, pausaAutomaticaHabilitada: false, zonaHoraria: 'America/Argentina/Buenos_Aires' };
    else return route.abort();
    return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await page.goto(origin);
}
