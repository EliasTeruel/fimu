> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E01 — Análisis previo a implementación

25/10/2026. Fases 1 y 2 completadas. No se modificó código de aplicación.

## Flujo observado
Home monta AuthProvider/Navbar independientemente, solicita categorías y POST /api/sesion. Solo después de obtener sessionId dispara productos y contador con Promise.all; espera ambos antes de procesar productos. Accesorios también espera sessionId aunque no usa contador. Categorías selecciona fimu inicialmente y cambia a la primera visible si corresponde. El clic limpia productos/page pero no cancela peticiones. El observer se instala incluso durante carga inicial; loading de paginación depende de estado React, sin exclusión síncrona. Ningún cleanup cancela fetch ni descarta resultados; errores HTTP se ignoran y pueden confundirse con vacío. AuthContext no bloquea children; el bloqueo confirmado es la sesión invitada de lib/session.ts.

| Prioridad / causa | Archivo y evidencia | Esperado / cambio mínimo | Regresión |
|---|---|---|---|
| P1 A: respuesta anterior escribe estado | app/page.tsx cargarDatos/cargarMasProductos sin cleanup | Generación por categoría, abort y descarte tras cleanup | Vieja después de nueva; tres selecciones; desmontaje |
| P1 B: 500 libera loading y recrea observer | Ambas páginas, cargarMasProductos y efecto observer | Guarda síncrona, página completada solo tras éxito; error detiene automático, botón reintenta | 500 página 2 sin bucle; reintento agrega una vez |
| P1 C: Promise.all incluye contador | app/page.tsx cargarDatos | Contador separado, sus errores no alteran catálogo | Red rechazada y contador demorado; 500 como control |
| P1 D: if (!sessionId) return | Ambas páginas, cargarDatos | Consulta pública independiente de identidad; conservar identidad en operaciones privadas | Sesión 500 y pendiente, catálogo visible; carrito invitado |
| P2: carga inicial y cambio incompletos | Ambas páginas, hasMore inicialmente true; reset parcial | Observer desactivado hasta página 1; reset productos/page/error/hasMore | Sin página 2 prematura; cambio después de error |
| P2: fallo categorías parece mantenimiento | Home cargarCategorias catch marca cargadas con lista vacía | Diferenciar fallo de respuesta exitosa vacía; reintento explícito | Error recuperable, cero visibles mantiene mantenimiento |

Esfuerzo medio, riesgo medio de concurrencia. Alcance: ambas páginas, hook compartido acotado al catálogo, pruebas Playwright, runner y documentación. No cambios de APIs, permisos, reservas, dependencias, SSR, SEO, imágenes ni diseño de tarjetas. Se mantienen dos categorías intercambiables en portada; el escenario de tres categorías se ejercita navegando además a accesorios, y tres selecciones rápidas como Fimu → Perchero → Fimu.

## Verificación prevista
Antes/después con mismo código de pruebas, rutas de API interceptadas, imágenes locales y bloqueo de destinos externos. Harness temporal solo en copia aislada para desmontaje. Regresión 94 pruebas Node + 17 UI previas + E01, lint, TypeScript, Prisma generate y build sintéticos, diff --check. No .env copiado/leído; sin instalaciones, npm audit ni conexiones productivas.
