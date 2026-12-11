> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E01 — Catálogo independiente y recuperación de solicitudes

Fecha: **25/10/2026, America/Cayenne**. Desarrollo y validación exclusivamente locales.

## Estado
**E01 implementada y validada localmente. Pendiente autorización independiente para publicación.** Estado recuperable: [E01-ESTADO.md](../archivo/auditorias/E01-ESTADO.md).

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.** Se agregó esta decisión a los informes SEC01/SEC01.3/SEC01.4 y E00, preservando sus evidencias históricas. Cloudinary/Zod 3 eliminado; Prisma/deepmerge-ts aceptado temporalmente hasta revisión **08/11/2026**. Integración real Cloudinary, configuración del proveedor y CI pendientes. Producción sin actualizar; publicación no autorizada. No se certifica seguridad integral ni staging.

## Problemas confirmados y comportamiento posterior

La [matriz previa](../archivo/auditorias/E01-ANALISIS.md) se escribió antes de modificar la aplicación. Los respaldos exactos de ambas páginas están en output/e01/home.before.txt y accessories.before.txt.

| Prioridad / problema | Antes, causa y evidencia | Después |
|---|---|---|
| P1: sesión bloquea catálogo | Ambas páginas retornaban sin sessionId; sesión 500 dejaba cero productos | Productos públicos independientes de sesión y contador; sesión sigue siendo necesaria para operaciones de carrito |
| P1: contador bloquea portada | Promise.all esperaba contador para procesar productos; rechazo de red impedía mostrarlos; demora también los retrasaba | Efecto independiente conserva último contador conocido ante errores; cerrar modal actualiza contador sin recargar productos |
| P1: categoría obsoleta | Respuestas sin cancelación ni generación sobrescribían selección posterior | Cada categoría posee solicitud vigente; cleanup invalida generación y aborta; respuestas/error antiguos se descartan aunque el transporte ignore abort |
| P1: paginación repetida | 500 liberaba loading, recreaba observer y repetía página: **21 solicitudes en 350 ms** con observer real y API simulada | Un fallo detiene el observer; solo reintento explícito pide la misma página pendiente |
| P1: páginas simultáneas/mezcladas | Observer activo antes de página 1; bloqueo basado solo en estado React; página tardía podía anexarse a otra categoría | Exclusión síncrona por generación; página completada avanza solo en éxito; inicial no dispara página 2; IDs únicos al anexar |
| P2: error indistinguible de vacío | HTTP fallidos no tenían UI recuperable | Loading, vacío y error separados; reintento sin recargar app; error de página siguiente conserva productos anteriores |
| P2: configuración/visibilidad | Fallo de categorías podía parecer mantenimiento; se solicitaba fimu aunque no estuviera visible o hubiera mantenimiento | Se espera configuración pública para elegir categoría visible; fallo tiene reintento; lista vacía exitosa mantiene mantenimiento sin pedir productos |

**Matiz comprobado:** HTTP 500 del contador ya permitía procesar productos. El defecto C correspondía a rechazo de red o demora, no a todo estado HTTP no exitoso. No se atribuye a E01 una corrección inexistente.

## Archivos propios

| Archivo | Cambio |
|---|---|
| [app/page.tsx](../../app/page.tsx) | Catálogo desacoplado de contador/sesión, configuración con cleanup/reintento, cambio de categoría y mensajes de error |
| [app/accesorios/page.tsx](../../app/accesorios/page.tsx) | Elimina espera de identidad para leer catálogo; mismo control de carga/paginación y recuperación |
| [app/hooks/useCatalogo.ts](../../app/hooks/useCatalogo.ts) | Hook compartido acotado: generación, abort, página solicitada/completada, exclusión, deduplicación, cleanup y observer |
| [tests/e01-catalogo.spec.cjs](../../tests/e01-catalogo.spec.cjs) | 22 pruebas E01, APIs sintéticas, respuestas demoradas, transporte que deliberadamente ignora abort y observer controlado/real |
| [tests/e01-playwright.config.cjs](../../tests/e01-playwright.config.cjs) | E01 + 10 hooks + 7 Cloudinary en Chrome local, reporter y artefactos separados |
| [verify-e01.cjs](sec01-tools/verify-e01.cjs), [harness](sec01-tools/e01-harness.txt), [integridad](sec01-tools/e01-integrity.cjs) | Adaptación del runner aislado anterior; fixture solo en copia ignorada; validación de fuentes, resultados y ausencia de fixtures en build |
| Documentación | E01-ANALISIS.md, E01-ESTADO.md, este informe; notas vigentes en E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md, SEC01-IMPLEMENTACION.md, SEC01.3-IMPLEMENTACION.md, SEC01.3-ESTADO.md, SEC01.4-PLAN-ENTORNOS.md y SEC01.4-ESTADO.md |

No se cambiaron package/lock, APIs, auth/identity, permisos, carrito, reservas, esquema, migraciones, conexiones, tarjetas, imágenes, SSR ni SEO. Cambios ajenos anteriores visibles en Git se preservaron. No se agregaron dependencias.

## Pruebas antes de corregir

Se ejecutó el código real original, no una variante fabricada para fallar. Los controles ampliados se ejecutaron restaurando los respaldos **solo en la copia aislada**, luego sincronizándola nuevamente con la implementación final.

- [Baseline inicial](../../output/e01/browser.before.json): 15 pruebas, **12 fallidas / 3 aprobadas**.
- [Baseline ampliado](../../output/e01/browser.extra-before.json): cinco pruebas, **4 fallidas / 1 aprobada**; incluye el bucle del observer nativo.
- [Baseline de carreras adicionales](../../output/e01/browser.races-before.json): dos pruebas, **2 fallidas**; tres categorías rápidas y página 2 exitosa tardía.
- Total de escenarios E01 anteriores: **18 fallos esperados / 4 controles aprobados**. Los cuatro controles ya verdes fueron HTTP 500 del contador, navegación entre rutas de categorías, desmontaje/remontaje observado por DOM y error HTTP tardío de paginación. No se inventaron defectos para estos controles.

Cobertura: sesión fallida y pendiente; contador rechazado/500/pendiente; página 1 antes de paginación; error inicial/reintento; página 2 fallida/reintento y página 3; múltiples callbacks simultáneos; cambio con error previo; respuesta vieja de primera página, página siguiente y error; tres selecciones y tres categorías configuradas consecutivas; desmontaje; categorías ocultas/mantenimiento/recuperación. La regresión SEC01.1 comprueba agregar, leer y quitar del carrito sin login, además de permisos y reservas.

## Resultados

Comandos finitos mediante `node docs/audits/sec01-tools/verify-e01.cjs <modo>`. Cada uno conserva log y JSON exitCode en output/e01. El runner deriva de SEC01.3 y conserva ese prefijo textual en algunos encabezados de log; las rutas y timestamps E01 identifican esta ejecución.

| Control | Resultado comprobado | Evidencia |
|---|---|---|
| npm run lint | 0 errores, 5 warnings preexistentes | [log](../../output/e01/lint.e01.log) |
| TypeScript --noEmit --incremental false | exit 0 | [log](../../output/e01/typecheck.e01.log) |
| Seguridad | 44/44, exit 0 | [log](../../output/e01/security.e01.log) |
| Reservas | 44/44, exit 0; PGlite/mocks | [log](../../output/e01/reservas.e01.log) |
| SEC01 catálogo | 3/3, exit 0 | [log](../../output/e01/catalogo.e01.log) |
| SEC01 dependencias | 3/3, exit 0 | [log](../../output/e01/dependencies.e01.log) |
| Navegador | 39/39: 22 E01 + 10 hooks + 7 Cloudinary, exit 0 | [JSON final](../../output/e01/browser.results.json), [log](../../output/e01/browser.e01.log) |
| Prisma generate aislado | 6.19.3, exit 0 | [log](../../output/e01/generate.e01.log) |
| Build aislado de producción | 33/33 páginas, exit 0 | [log](../../output/e01/isolated-build.e01.log) |
| Integridad | 85 archivos raíz/copia coincidentes; lock igual a SEC01.3; fixtures ausentes del manifiesto | [JSON](../../output/e01/integrity.json) |
| git diff --check | exit 0; avisos CRLF de archivos previos | Verificación documental final |

**Total final: 133 pruebas aprobadas, 0 fallidas, omitidas o inestables.** Las 111 pruebas históricas se ejecutaron nuevamente; no se sumaron como evidencia heredada. Lint/build/generate/integridad no se cuentan como tests.

## Aislamiento

Se reutilizó `.next-sec01-validation`, con instalación independiente ya disponible. Solo se copiaron fuentes/configuración y se rechazó cualquier .env en su raíz; no se leyeron ni copiaron archivos .env reales. El proceso usa allowlist de variables del sistema y valores sintéticos: DB y Supabase en loopback puerto 9, cloud/preset ficticios, notificaciones desactivadas. Prisma generate solo genera cliente; no se ejecutaron migraciones de negocio ni seeds. El test histórico de migración corre exclusivamente en PGlite efímero.

Playwright intercepta APIs, script de Cloudinary e imágenes (incluido optimizador), aborta destinos externos y utiliza datos inventados. Los tests previos permiten POST /api/sesion hacia el servidor sintético para comprobar cookie invitada; ese handler usa crypto/cookies, sin consultar DB. Autorización y reservas usan mocks de servicios. Ningún cron real se activó o invocó; la suite prueba el handler aislado con dependencias falsas.

El build no contiene páginas sec011-test/sec013-test/e01-test; el runner las rechaza y la verificación inspecciona su manifiesto. Servidores propios se detienen al terminar. No se abrió la aplicación conectada a producción. No hubo escrituras ni conexiones a servicios productivos, envíos, uploads reales, npm audit, instalaciones, commit, push o deploy.

## Incidencias y límites

- Primer lint marcó set-state-in-effect en el hook. Se separó reset derivado del cambio de categoría de los callbacks asíncronos y las acciones de carga/reintento. Regla activa, sin assertions relajadas ni supresiones añadidas. [Fallo preservado](../../output/e01/lint.initial-error.log).
- PowerShell perdió acentos en las notas documentales iniciales; se repararon antes del cierre. Búsqueda con glob Windows no expandido se repitió correctamente. No afectaron lógica de aplicación.
- En dev aislado Google Fonts no pudo descargarse y Next utilizó fallback; las pruebas verifican funcionalidad, no fidelidad tipográfica ni rendimiento visual. El build de producción con caché existente pasó sin escalación ni cambios de fuentes. No se atribuye a esta corrida un build desde caché completamente vacía/offline.
- Persisten cinco warnings de lint (ImageEditor, Navbar, dos en browser-fixtures, middleware Supabase) y aviso de convención middleware deprecada en build; fuera de E01.
- La portada espera categorías para no mostrar una oculta. Esa consulta pública sigue en el camino inicial; sesión/contador ya no lo están. No hay timeout nuevo para conexiones indefinidamente pendientes ni política automática de backoff: error conocido requiere reintento explícito.
- El contador conserva el último valor conocido si falla; su siguiente actualización ocurre al cerrar modal. Los flujos de identidad invitados/autenticados existentes permanecen intactos. No se certificó integración remota de proveedores.
- Las pruebas de tres categorías usan configuración sintética; se conserva la UI existente, que rotula alternativas distintas de fimu como PERCHERO. No se cambió diseño/nomenclatura de navegación.

## Comparación con E00 y próximas etapas

Se satisfacen los objetivos funcionales E01 de E00: catálogo público independiente, última selección respetada, paginación sin repetición ante 500, página fallida no completada, error/vacío separados y recuperación manual, invitados sin registro. La evidencia demuestra corrección funcional y elimina la espera artificial de sesión/contador; no cuantifica mejora de Lighthouse/LCP o latencia productiva. No se repitieron las mediciones Lighthouse de E00 ni se consultó producción para comparar tiempos.

Próximos pasos requieren alcance propio: decisión independiente de publicación; validaciones externas pendientes de SEC01 cuando se autoricen; revisión Prisma el 08/11/2026. El plan E00 propone E06 acotada y luego E02/E03, pero **no se inició E02 ni ninguna otra etapa**. La separación de entornos permanece pospuesta por decisión expresa.
