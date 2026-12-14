> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E00 — Cierre y plan de optimización

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: 24/10/2026, America/Cayenne. Evidencia recopilada el 23–24. Rama `main`, commit local `8466df03105677fe4b4a14b3fe4fdaded3fccf20`; commit publicado desconocido. Destino observado: https://fimu2025.vercel.app/ y `/accesorios`.

## A. Resumen ejecutivo

**E00 completa como diagnóstico del alcance autorizado, con las limitaciones de la sección J. E01–E08 no iniciadas.** Se procesaron los seis Lighthouse, se conservaron 24 navegaciones de laboratorio, se recorrieron modal/zoom/scroll, se ejecutaron axe y teclado en ambos tamaños, siete escenarios con API simulada, audit de dependencias y validaciones del proyecto. Completar el diagnóstico no significa que todas las pruebas pasen ni que el sitio esté listo para publicar.

La tienda puede obtener Lighthouse móvil 96 y, aun así, tardar varios segundos en mostrar productos: el LCP móvil observado es el **título**. En la portada instrumentada, las medianas frías fueron 4,08 s hasta insertar la tarjeta móvil y 4,64 s hasta la primera foto visible. La cadena de sesión y contador añade espera evitable, con fallos de concurrencia y recuperación reproducidos mediante mocks.

La prioridad anterior «E01 primero» se mantiene para UX/rendimiento, pero ahora tiene **un prerrequisito independiente de seguridad**: revisar exposición y preparar actualización de Next 16.0.7 y transitivas. Hay avisos críticos verificados para versiones instaladas, no prueba de explotación del despliegue. La distinción y los parches están en [seguridad de dependencias](E00-SEGURIDAD-DEPENDENCIAS.md).

Accesibilidad requiere trabajo concreto: tarjetas inaccesibles con teclado, modal sin foco controlado/semántica de diálogo/Escape, enlace al carrito sin nombre y objetivos táctiles de 8 px. El CSS publicado tampoco contiene las variantes pretendidas para tres/cuatro columnas; escritorio muestra dos columnas de 600 px.

Se aplicaron los Skills `seo-performance`, `ux-ui-audit`, `code-review`, `security-audit`, `testing-qa` y `playwright`. Se preservaron cambios previos del usuario en package/lockfile, .gitignore y documentación de reservas. No se leyó `.env`, no se modificaron fuentes de aplicación ni datos reales, no se instalaron dependencias, no hubo migraciones reales, commit, push o deploy.

## B. Línea base Lighthouse

Fuente: seis JSON aportados de `docs/audits/lighthouse/`, Lighthouse **13.4.1**, canal DevTools, `throttlingMethod:simulate`; sin runWarnings ni runtimeError. Puntuaciones sobre 100. Tiempos en ms; CLS sin unidad.

| Corrida | Performance | A11y | BP | SEO | FCP | LCP simulado | TBT | CLS | Speed Index | Respuesta servidor | TTFB simulado |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop 1 | 89 | 95 | 100 | 100 | 649 | 1482 | 0 | 0,03091 | 2487 | 310 | 593 |
| Desktop 2 | 85 | 95 | 100 | 100 | 483 | 2082 | 0 | 0,00354 | 2364 | 211 | 427 |
| Desktop 3 | 88 | 95 | 100 | 100 | 500 | 1918 | 0 | 0,00354 | 1926 | 226 | 444 |
| Mobile 1 | 97 | 95 | 100 | 100 | 1049 | 1446 | 159 | 0,00351 | 3224 | 237 | 846 |
| Mobile 2 | 96 | 95 | 100 | 100 | 1086 | 1639 | 172 | 0 | 3359 | 295 | 889 |
| Mobile 3 | 91 | 95 | 100 | 100 | 1163 | 1195 | 376 | 0 | 2553 | 248 | 813 |

| Métrica | Desktop mínimo / mediana / máximo | Mobile mínimo / mediana / máximo |
|---|---|---|
| Performance | 85 / **88** / 89 | 91 / **96** / 97 |
| FCP | 483 / **500** / 649 ms | 1049 / **1086** / 1163 ms |
| LCP simulado | 1482 / **1918** / 2082 ms | 1195 / **1446** / 1639 ms |
| TBT | 0 / **0** / 0 ms | 158,5 / **172** / 376 ms |
| CLS | 0,00354 / **0,00354** / 0,03091 | 0 / **0** / 0,00351 |
| Speed Index | 1926 / **2364** / 2487 ms | 2553 / **3224** / 3359 ms |
| Server response | 211 / **226** / 310 ms | 237 / **248** / 295 ms |
| TTFB simulado | 427 / **444** / 593 ms | 813 / **846** / 889 ms |
| LCP observado en traza | 3875 / **4889** / 5136 ms | 642 / **779** / 1031 ms |

A11y/BP/SEO tienen mínimo=mediana=máximo 95/100/100 en ambos perfiles. No se promediaron puntuaciones. Variabilidad: desktop LCP simulado abarca ~600 ms; móvil TBT varía 158,5–376 ms. Tres muestras no permiten estimar percentil 75 de usuarios ni tendencia temporal.

Los números de referencia del usuario quedan verificados. **Server response no es el TTFB completo**: la tabla conserva ambas métricas. Las trazas observadas y las métricas simuladas son dominios distintos; no sumar desglose observado al LCP simulado. El LCP desktop es una imagen de tarjeta; mobile es un h2. El retraso observado hasta descubrir la imagen desktop fue ~2,77–4,41 s, superior a su descarga (~0,39–1,27 s); eso respalda investigar la cadena previa al catálogo antes de cambiar formatos.

Condiciones: desktop RTT40 ms/10.240 kbit/s/CPU×1; mobile RTT150 ms/~1.638 kbit/s/CPU×4 con parámetros de simulación detallados en [extracción Lighthouse](E00-LIGHTHOUSE-RESUMEN.md). Los seis JSON tienen `screenEmulation.disabled:true`: los 412×823/DPR1,75 del objeto no prueban el viewport efectivo. Capturas completas: ancho ~966,4 desktop y 412 mobile, sin inferir altura de viewport. Fechas UTC 24/10 01:13–01:16, equivalentes al 23/10 22:13–22:16 local. El perfil limpio sin extensiones es contexto aportado por el usuario; no confundir UA emulado con sistema operativo físico.

Recursos: desktop 51 solicitudes/~478,4 kB, JS 15/~287,2 kB; mobile 36/~447,4 kB, JS 12/~266,4 kB; seis imágenes/~55,6 kB y tres fuentes/~95,4 kB. Lighthouse estima ahorro de imagen móvil ~27 KiB y cero desktop; JS sin uso estimado variable ~44–93 KiB. Son oportunidades estimadas, no bytes garantizados a ahorrar. Las imágenes ya llegan WebP. Trabajo main-thread mobile ~2,39–2,62 s; no atribuirlo entero al modal sin análisis de chunks.

La medición antigua con interferencia de extensiones se conserva como antecedente referido por el usuario. Su JSON no se encontró entre estos seis: no se inventaron sus números ni se utilizó para comparar mejoras. La limitación histórica «sin navegador» de los informes iniciales se supera por la nueva disponibilidad de Chrome/Playwright y estos JSON, no por una corrección de aquellas observaciones.

## C. Resultados Playwright

Protocolo y todas las corridas: [E00-PLAYWRIGHT-RESUMEN.md](E00-PLAYWRIGHT-RESUMEN.md). Chrome155.0.8059.85, Playwright1.64.1, Windows, i7-1165G7/8 hilos/12,56 GB RAM. Desktop1365×900/DPR1; mobile390×844/DPR2. Ambos con CPU×4, latencia150 ms y 1600/750 kbit/s. Tres pares frío/caliente por ruta, secuenciales, pausa30 s entre pares; ventana inicial10 s. Caliente conserva caché/cookie del contexto anterior, no autenticación de un cliente real.

| Portada, mediana n=3 | Desktop fría | Desktop caliente | Mobile fría | Mobile caliente |
|---|---:|---:|---:|---:|
| Primera tarjeta insertada en DOM | 5636 ms | 2509 ms | 4076 ms | 2479 ms |
| Primera imagen cargada y en viewport | 6386 ms | 2509 ms | 4643 ms | 2479 ms |
| LCP observado | 6404 ms, IMG | 2560 ms, IMG | 1544 ms, H2 | 448 ms, H2 |
| Bytes iniciales terminados | 468934 | 3680 | 437883 | 3089 |
| Solicitudes iniciales | 47 | 47 | 32 | 32 |
| Modal visible tras click automatizado | 204 ms | 111 ms | 207 ms | 94 ms |
| Imagen del modal lista | 577 ms | 162 ms | 1095 ms | 132 ms |
| Imagen de zoom lista | 496 ms | 120 ms | 330 ms | 106 ms |

El detector de «tarjeta visible» observa el h3: en escritorio queda bajo el pliegue por las fotos de 600 px. Su resultado es NM; la fila de tarjeta de arriba es **inserción DOM**, no visibilidad del título. La primera imagen sí está en viewport. Los tiempos usan rAF, geometría y complete/naturalWidth; no equivalen al timestamp exacto de pintura ni a INP. La instrumentación CDP y la automatización añaden costo. No comparar estos tiempos directamente con Lighthouse, que usa otra simulación.

**Red y causa de espera.** Mediana de inicio de productos en frío: desktop4,35 s y mobile3,18 s; la sesión se pide antes, tras ejecutar JS. Duración API productos: mediana desktop1,27 s/mobile0,88 s (incluye red simulada). En mobile corrida1, productos terminaron a ~5562 ms pero contador a ~6347 ms; primera tarjeta ~6365 ms. Código `app/page.tsx:67,72` y esa secuencia confirman la espera del contador. No hay evidencia para adjudicar todo el TTFB a DB o cold start.

No hubo excepciones de página ni HTTP >=400 en las 24 navegaciones medidas. Se registraron22 mensajes de consola por bloqueo intencional del prefetch GET `/carrito` (`ERR_BLOCKED_BY_CLIENT`); las cargas que no alcanzaron esa fase no generaron ese mensaje. No es un fallo descubierto de la tienda. La cantidad de solicitudes incluye ese intento cuando ocurre. URLs privadas se sanitizaron y no se guardaron cookies, cabeceras, HAR ni cuerpos de API.

**Accesorios:** las seis corridas mobile y tres desktop confirmaron respuesta vacía exitosa. Tres desktop no completaron la carga dentro de10 s (una API pendiente y dos sin alcanzar la solicitud): se conservan como incompletas, no como éxito vacío. CLS al sustituir skeleton por vacío fue ~0,0767 desktop y ~0,0817 mobile. No hay tarjeta, modal ni scroll de productos de accesorios para medir sin inventar stock.

**Imágenes:** seis fotos descargadas inicialmente, incluidas cuatro fuera de viewport desktop y dos mobile. Primeras cuatro eager/auto, últimas dos lazy; lazy puede cargar cerca del viewport por decisión del navegador. Sin srcset. Primera imagen natural299×400; caja600×600 desktop/171×171 mobile, `object-contain`: evaluar la imagen ajustada y DPR, no multiplicar automáticamente la caja cuadrada. Desktop tiene resolución insuficiente para algunas cajas por la grilla real. Las fotos del modal usan transformación800 y el zoom URL original: sus bytes/dimensiones y MIME están en los JSON de red. No hay fundamento para convertir todo a AVIF ni precargar todas las fotos. Prioridad de E02: resolver grilla/densidad, variantes y política de zoom con un presupuesto medido por producto.

**Scroll:** portada pasó de6 a10 tarjetas en todas las corridas. Nodos DOM113→143 desktop y110→140 mobile. Se registraron rAF gaps, nodos y JSHeap, pero una pasada y10 productos no prueban fuga de memoria ni justifican virtualización. Los efectos de polling y observer tienen cleanup; no se encontraron listeners evidentemente abandonados. No se midió número de renders React con Profiler en producción.

Ejemplo medido mobile fría1, primer producto: tarjeta WebP3352 bytes, modal WebP8383 bytes, zoom JPEG11680 bytes de transferencia completa. El original de zoom mide259×346 px: en este producto el problema potencial es nitidez al ampliar, no un original enorme. Las otras cinco fotos iniciales varían5013–16221 bytes. No extrapolar este presupuesto a todo el catálogo; la galería de otro producto mostró mayor demora y requiere repeticiones antes de optimizarla.

**Galería:** producto inicial de la serie tiene una sola imagen (segunda imagen NA). Se verificó un producto de varias fotos durante accesibilidad: cambio a segunda foto ~1,58 s desktop y10,54 s mobile, una observación cada uno. No constituyen una mediana; la primera coincidió con validaciones locales. Conservar el outlier sin atribuir causalidad. Zoom y cierre por botón funcionaron; Escape no.

**Categorías y fallos simulados:** los botones de alternancia no estaban disponibles en el catálogo real observado; no se modificó su configuración. Todas las rutas `/api/*` se respondieron dentro del navegador para siete fixtures. HTML/JS siguieron viniendo del sitio; tiempos de bootstrap de estas fixtures no son la línea base pública.

| Fixture | Resultado observado | Interpretación |
|---|---|---|
| normal | Fimu→Perchero→Fimu cambia productos; URL sigue `/`;9 llamadas,3 a contador; Perchero solicita página2 durante transición | Categoría solo en estado React; el contador se repite sin cambiar carrito; scroll se activa al vaciar la grilla |
| race, respuesta Perchero demorada1200 ms | Última selección Fimu, pero al observar ~2397 ms había12 tarjetas Perchero y botón «VER PERCHERO» | Respuesta antigua sobrescribe selección actual, confirmado; E01 |
| empty | «No hay productos disponibles aún» y enlace a admin | Vacío real mostrado; enlace administrativo al comprador es una mejora UX secundaria |
| session-fails | POST simulado500;0 tarjetas y ninguna petición de productos tras ventana de observación | Sesión impide iniciar catálogo público, sin recuperación explícita |
| products-fails |0 tarjetas; mensaje vacío y «Cargando más»;284 llamadas locales,280 reintentos de página2 | Bucle de observer ante500 sin backoff/parada. **Todas esas llamadas fueron interceptadas**, no carga real sobre API |
| count-rejects | Productos página1 respondió200, pero la UI solo terminó mostrando6 productos de página2 | Promise.all descarta procesamiento de página1 y el observer avanza: pérdida de catálogo, no solo indicador roto |
| count-delayed3000 ms | Página1 se muestra después de la espera; primera tarjeta a6271 ms desde navegación | Dependencia del contador confirmada por implementación y fixture; no comparar bootstrap de contextos distintos como experimento A/B |

El cambio normal ya estaba visible al observar ~2120 ms; es límite superior de ventana, no medición exacta del primer frame. No existen filtros adicionales de texto/precio/talle en el recorrido inspeccionado: combinarlos o eliminarlos es NA, no prueba fallida. Atrás/adelante recuperaron `/` y `/accesorios`; la espera de1,5 s dejó0 tarjetas al volver, por lo que no se certifica restauración completa del contenido/scroll. La categoría no se persiste en URL por código y fixture; convertirla en URL requiere acordar comportamiento, no imponerlo durante E00.

## D. Accesibilidad

Axe-core4.14.0, tags WCAG2 A/AA,2.1,2.2 AA y best-practice; ocho estados (home/modal/zoom/accesorios ×2 dispositivos). Evidencia: [JSON axe y teclado](../../../output/playwright/e00-accessibility.json), capturas `output/playwright/e00-{desktop,mobile}-{home,modal,zoom}.png`. Sin prueba con lector de pantalla; no certificado WCAG.

| ID/prioridad | Regla/evidencia | Elemento y componente | Impacto y solución propuesta |
|---|---|---|---|
| A01 P1 | Teclado; WCAG2.1.1 y4.1.2 | `ProductoCard.tsx:84`: div onClick sin rol/tabindex/tecla; Tab salta de navegación a body | Usuario de teclado no abre ficha. Usar control semántico con nombre y foco visible, evitando controles anidados |
| A02 P1 | Foco/semántica; WCAG2.4.3 y4.1.2;0 roles dialog, foco BODY al abrir/cerrar; Tab escapa al fondo; Escape false modal y zoom | `ProductoModal.tsx:239,437` | Dar nombre/rol/modalidad, mover y contener foco, cerrar con Escape respetando capa superior, restaurar foco al disparador y bloquear scroll del fondo. Fondo se desplazó521/600 px |
| A03 P1 | axe `link-name`, WCAG2.4.4/4.1.2 en los ocho estados | `Navbar.tsx:131`, enlace `/carrito` vacío | Añadir nombre accesible «Carrito» y tratar contador sin duplicación confusa |
| A04 P2 | axe `target-size`, WCAG2.5.8:8×8 px sin separación suficiente | `ProductoModal.tsx:309,500`, botones de indicadores (imágenes3–6) | Aumentar área interactiva a24×24 mínimo o separación equivalente;44 px como objetivo de comodidad |
| A05 P2 | axe `color-contrast`, WCAG1.4.3:2,61:1 frente a4,5:1 | `ProductoCard.tsx:70–77`, badge VENDIDO en tarjetas9–10, #999/#f5f5f5 | Aumentar contraste; hallazgo detectado en estado modal/zoom móvil, pero el selector corresponde a **tarjetas de fondo**, no al texto del modal |
| A06 P2 | axe `region` (best practice, no asignar un criterio WCAG inexistente) | título y contenido de modal fuera de landmarks | Semántica de diálogo nombrado y fondo inerte. Repetir axe con modal activo |
| A07 P3 | Revisión de nombres, sin fallo `button-name` automático | Cerrar «×» y flechas «‹/›» del modal | Nombres «Cerrar producto», «Imagen anterior/siguiente». Un símbolo no vacío puede pasar axe y seguir siendo poco claro |

Alt, encabezados y controles presentes no arrojaron otros fallos automáticos en estos estados; no equivale a validar checkout/login/registro. Formularios y errores de reserva solo se cubrieron por pruebas existentes con mocks, sin datos personales. Las capturas fueron revisadas visualmente: modal móvil tiene scroll interno y contenido largo; el scroll de fondo confirmado es un problema distinto. El buen A11y95 de Lighthouse inicial no cubre estas interacciones.

## E. Seguridad

Audit omit-dev: **1 paquete crítico,16 altos,2 moderados**. Análisis por paquete/versión/GHSA, condiciones, aplicabilidad, parche, riesgo y prioridad en [E00-SEGURIDAD-DEPENDENCIAS.md](E00-SEGURIDAD-DEPENDENCIAS.md); inventario completo enlazado allí.

Next16.0.7 está dentro de rangos afectados por avisos críticos de filesystem Windows, optimizador de imágenes y use-cache. Las condiciones difieren: Windows local no demuestra Windows en producción; `unoptimized` no demuestra que el endpoint del optimizador esté cerrado; `use cache` no aparece en el código. No se ejecutaron exploits. La actualización candidata es16.4.3 dentro del mismo major, sujeta a revisar React/sharp y regresiones. [Publicación oficial Next16.4.3](https://github.com/vercel/next.js/releases/tag/v16.4.3).

El riesgo se prioriza antes de ahorrar milisegundos. No se justifica aplicar automáticamente Prisma7, bajar next-cloudinary de6 a5 como sugiere el resolvedor, ni confundir transitivas de tooling con exposición de compra. La autorización de actor/admin sigue en servidor; la compra invitada debe mantenerse. La validación de permisos existente mitiga depender solo del middleware, sin probar ausencia de vulnerabilidades nuevas del framework.

## F. Análisis técnico y validación

Las referencias de código corresponden al árbol local auditado; la coincidencia funcional con producción fue observada, pero no se verificó igualdad de commits.

| Evidencia de código | Costo/riesgo demostrado o límite | Acción propuesta |
|---|---|---|
| `app/page.tsx:38,67,72`; accesorios`:28,34`; `lib/session.ts` | Petición pública tras sesión y Promise.all con contador; waterfall y mocks confirman fallo/espera | E01 separar estados, cancelar respuestas obsoletas y controlar observer durante carga/error |
| `app/page.tsx:101,124,187`; accesorios`:64,81` | Observer sin anticipación ni guarda de carga inicial; carrera y reintentos reproducidos | E01 integridad de selección/paginación y parada en error; E06 anticipación posterior |
| `app/api/productos/publico/route.ts:23,49,54,63` | findMany de categoría+imágenes antes de sort/slice y count adicional; costo crece con N. Sin EXPLAIN ni latencia DB medida | E03 paginar/ordenar en DB con pruebas de equivalencia y límites; no afirmar ahorro actual cuantificado |
| `ProductoGrid.tsx:24` | Interpolación `grid-cols-${...}`; CSS runtime sin md:grid-cols-3/lg:grid-cols-4 y2 columnas desktop | E06 mapa de clases literales; alinear skeleton y grilla antes de fijar tamaños finales E02 |
| `ProductoSkeleton.tsx:23`, portada`:233,252` | Bloque extra de botón, geometría de carga distinta; CLS en vacío accesorios medido | E06 skeleton fiel al destino; estado vacío con espacio coherente |
| `ProductoCard.tsx:90–97`; `cloudinary-utils.ts`; modal`:276,462` | Tamaños fijos400/800, sin srcset; original zoom. Fotos ya WebP; bytes no dominan todo el waterfall | E02 variantes por ancho/DPR sin recortar prendas ni degradar detalle |
| portada`:5`; accesorios`:4`; modal→reloj→lógica reservas/Temporal | Importación inicial estática; Lighthouse estima JS no usado, pero atribución por módulo no hecha | E04 experimentar import dinámico, medir bytes/CPU y primer click; no retirar librerías por intuición |
| modal`:48–51,76–99`; `AuthContext.tsx:26,32,58,78` | Polling detalle cada10 s con cleanup; sesión/carrito repetidos al abrir y contador al cerrar en red invitada. No confirmar llamadas Supabase remotas inexistentes | E05 medir endpoint mínimo de disponibilidad y deduplicación de identidad sin caché privada compartida |
| `lib/supabase/middleware.ts:32`, `app/layout.tsx:7–26` | Auth en rutas públicas,3 fuentes. No descomposición servidor ni evidencia suficiente de cold start/conexiones | E08 solo con trazas de servidor futuras; E04 revisar fuentes si ahorro compensa |

SEO: metadata local title/description y `lang=es` presentes (`app/layout.tsx:29`). No se encontraron archivos sitemap/robots ni canonical/Product JSON-LD en el árbol inspeccionado. SEO100 de Lighthouse cubre un subconjunto técnico, no indexación ni resultados enriquecidos. Primera página pública en servidor (E07) podría mejorar descubrimiento, con TTFB y seguridad por verificar. No se propuso inventar URLs de producto o schema sin contrato de catálogo.

### Comprobaciones ejecutadas

| Control/comando | Resultado | Evidencia y alcance |
|---|---|---|
| `npm.cmd run lint` | **Falla**,2 errores+2 warnings | [E00-LINT.log](../../audits/E00-LINT.log): require prohibido en `.backups/verify-reservas-cron.cjs:1,2`; warnings ImageEditor`:159` y middleware Supabase`:18`. Ya existían. Aviso baseline-browser-mapping desactualizado |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | **Pasa**,exit0 | E00-TYPECHECK.log (retirado el 13/12 con cero bytes, resultado según registro original). Ejecutado antes de crear copia de build; no hay script typecheck en package.json |
| `npm.cmd run test:security` | **44/44 pasan** | [E00-SECURITY-TESTS.log](../../audits/E00-SECURITY-TESTS.log). Identidad/autorización con mocks; sin DB real |
| `npm.cmd run test:reservas` | **44/44 pasan**,40 tests raíz/subtests | [E00-RESERVAS-TESTS.log](../../audits/E00-RESERVAS-TESTS.log). Unitarias/integración existentes, PGlite en memoria y datos sintéticos; ninguna migración en DB real |
| `node docs/audits/e00-tools/build-isolated.cjs` → `npm.cmd run build` | **Falla en prisma generate**,EPERM rename DLL, incluso con permisos ampliados | [E00-BUILD.log](../../audits/E00-BUILD.log). Posible bloqueo de archivo Windows; no se terminó ningún proceso ajeno para desbloquearlo. No afirmar build habitual aprobado |
| `…/build-isolated.cjs --next-only` → Next build/Turbopack | **Falla por aislamiento** | [E00-NEXT-BUILD.log](../../audits/E00-NEXT-BUILD.log): junction node_modules fuera del root permitido por Turbopack. No es prueba de fallo en build normal |
| `…/build-isolated.cjs --next-only --webpack` | **Pasa**,exit0,33/33 páginas | [E00-NEXT-WEBPACK.log](../../audits/E00-NEXT-WEBPACK.log). Primer intento limitado por descarga de fuentes; reintento autorizado con red y CA del sistema pasó. Usa cliente Prisma ya instalado; no sustituye validación del script habitual/Turbopack |
| Browser `--measure --device=desktop/mobile`, `--access`, `--mock` | Diagnósticos completados; defectos observados conservados | Scripts en `e00-tools/`, resultados en `output/playwright/`. Son diagnósticos, no una suite declarada toda verde |
| `npm.cmd audit --omit=dev --json` | Ejecutado,exit1 por avisos |19 paquetes; no `audit fix` |

Build se hizo sobre copia de fuentes sin cambios en `.next-e00-validation`, con variables **sintéticas**, URL DB127.0.0.1:9, Supabase e00.invalid, notificaciones deshabilitadas y sin copiar `.env`. El script original `prisma generate && next build` se intentó primero. Webpack emitió advertencias de APIs Node de Supabase en Edge, convención middleware deprecada, baseline mapping viejo y serialización de caché grande; compiló y terminó, lo cual no valida servicios externos ni despliegue real. El directorio aislado está ignorado por Git; no se debe incluir en un commit.

## G. Matriz de prioridades

| ID | Problema | Evidencia | Impacto | Prioridad | Solución propuesta | Etapa |
|---|---|---|---|---|---|---|
| SEC01 | Next/transitivas en rangos críticos | Audit, lockfile y avisos oficiales | Riesgo de seguridad condicionado a runtime/endpoint; deuda confirmada | P1; P0 si exposición crítica confirmada | Verificar artefacto/configuración y preparar parche compatible antes de optimizar | Prerrequisito transversal de seguridad, fuera de la numeración E01–E08 |
| UX01 | Sesión/contador bloquean o pierden productos | Waterfall, session-fails, count-rejects | Visitante no ve catálogo completo | P1 | Estado de catálogo independiente, contador tolerante a fallos | E01 |
| UX02 | Respuesta vieja cambia categoría; bucle ante500 | race y280 reintentos locales de página2 | Resultados incorrectos y presión de red durante errores | P1 | Abort/sequence guard, una carga vigente, parar/reintentar explícitamente | E01 |
| A01/A02/A03 | Tarjetas/diálogo/Carrito inaccesibles | Teclado, axe y componentes | Bloquea acceso autónomo con teclado/lector | P1 | Semántica, foco, Escape y nombres accesibles | E06 para tarjetas/navbar; E05 para modal, subalcance a aprobar explícitamente |
| UX03 | Grilla desktop no aplica3/4 columnas | CSS ausente,2×600 px | Fotos sobredimensionadas y títulos bajo pliegue | P1 | Clases literales; skeleton coherente | E06, después de E01 |
| IMG01 | Variantes fijas, zoom original | Network/dimensiones; Lighthouse27 KiB móvil estimados | Nitidez o transferencia innecesaria según pantalla | P2 | Tamaños/DPR y límite zoom por detalle visual | E02, coordinar con E06 |
| DB01 | Lee categoría completa antes de paginar | API pública findMany/slice | Escala mal; costo actual de DB desconocido | P2 | Paginación real con orden y contrato preservados | E03 |
| JS01 | Código modal en carga inicial | Grafo estático y JS no usado estimado | CPU inicial móvil; ahorro exacto pendiente | P2 | Import diferido con presupuesto del primer clic | E04 |
| NET01 | Polling y lecturas repetidas | Código y network al abrir/cerrar | Solicitudes adicionales; frescura necesaria | P2 | Disponibilidad mínima y deduplicación segura | E05 |
| A04/A05/A06 | Targets8 px, contraste2,61:1 y landmarks | Axe postinteracción | Errores táctiles y legibilidad | P2 | Targets, color y diálogo nombrado | E05 modal / E06 tarjetas |
| SSR01 | Contenido público descubierto tras JS | API empieza3–4 s, primera foto tardía | Espera inicial e indexación dependiente de cliente | P2 condicional | Primera página servidor y caché pública selectiva tras medir E01/E03 | E07 |
| INF01 | Auth/fuentes/infra sin atribución | Configuración; sin trazas del servidor | Beneficio incierto, riesgo de permisos | P3/condicional | Medir antes de tocar middleware/regiones/conexiones | E08; fuentes E04 |

P0 significa riesgo crítico de seguridad/funcionamiento; no se inventa un P0 explotable confirmado. P1 alto; P2 moderado; P3 menor. La accesibilidad se asigna al componente de las etapas existentes; incorporarla requiere aprobar ese subalcance, no redefinir silenciosamente los prompts originales.

## H–I. Plan de implementación y criterios de aceptación

Orden propuesto por evidencia: **seguridad → E01 → E06 acotada → E02 → E03 → E04 → E05 → evaluar E07/E08**. E06 se adelanta dentro de su dependencia original «después de E01» porque la geometría real afecta el presupuesto de E02. Si la disponibilidad de trabajo exige mantener E02 antes, fijar primero el contrato de columnas esperado. No implementar todo como un único cambio.

| Trabajo | Archivos previstos / esfuerzo / riesgo | Aceptación y verificación antes de publicar |
|---|---|---|
| Seguridad, prerrequisito | package.json/lockfile y compatibilidad de configuración si procede; medio; riesgo medio-alto | GHSA críticos de la vía efectiva corregidos o aplicabilidad descartada con evidencia; audit nuevo; peers consistentes; regenerar Prisma y build habitual completos;88 pruebas existentes; verificar invitado/admin sin tocar datos reales |
| E01 | `app/page.tsx`, `app/accesorios/page.tsx`, coordinación sesión/contador; medio; riesgo medio de estado/identidad | Con sesión500 y contador lento/fallido, página1 pública visible; sin saltarse página1; race termina en última selección; error500 no crea bucle de solicitudes; error/vacío diferenciados y reintento explícito. Categorías ocultas respetadas. Mismos tres pares antes/después; productos solicitados sin depender del final de sesión/contador; preservar cookie/carrito invitado |
| E06 acotada | ProductoGrid/Skeleton/Card/Navbar y observer de páginas; medio; riesgo bajo-medio | Clases generadas y2/3/4 columnas en breakpoints previstos, skeleton igual a destino; Tab/Enter abre ficha, nombre Carrito correcto; CLS no empeora respecto al perfil comparable; scroll sin duplicar páginas. No virtualización con10 tarjetas |
| E02 | cloudinary-utils, Card y Modal; medio; riesgo nitidez/transformaciones | Comparar bytes y dimensiones DPR1/2 y móvil; foto completa con object-contain, sin recortar prendas; no bajar calidad de detalles. Primera foto mediana mejora o se mantiene; zoom con máximo razonado, galería repetida3 veces fría/caliente; no aumentar descargas fuera de viewport |
| E03 | API pública y consulta/orden compartidos; medio; riesgo de contrato/stock | Base sintética con empates/estados/última página; mismo orden, total y contrato; invalid page/limit rechazados o normalizados con límite; consulta devuelve página sin traer toda categoría; EXPLAIN y filas/tiempos en entorno aislado. No caché de stock privado |
| E04 | Imports páginas/modal y fuentes si justificadas; bajo-medio; riesgo de primera apertura | Reducir JS transferido/trabajo main-thread respecto de línea base comparable; primer clic con feedback inmediato y picos de apertura no empeoran de forma sostenida; sin duplicar React/Temporal. Repetir3 corridas, no comparar un único Lighthouse |
| E05 | ProductoModal, disponibilidad/identidad y endpoint si aprobado; medio; riesgo de frescura/permisos | Una estrategia de polling con cleanup, payload mínimo medido, sin cachear datos personales entre visitantes; disponibilidad actual y permisos de servidor; diálogo nombrado, foco inicial/trap/restauración, Escape cierra capa superior, fondo no se mueve, targets≥24 px y nombres claros; axe sin violaciones introducidas |
| E07 condicional | Primera consulta servidor/página y límites cliente; medio-alto; riesgo TTFB/caché | Solo si persiste espera tras E01/E03. Primera página presente sin cadena fetch cliente, sin HTTP del servidor a sí mismo; TTFB/LCP/primera foto medidos antes/después; ninguna sesión/stock sensible en caché compartida |
| E08 condicional | Middleware, Supabase/Prisma/config de despliegue; alto en permisos | Solo con trazas que atribuyan costo. Mantener requireAdmin/actor en servidor y88 tests; comprobar no exponer datos ni cambiar cron/horario/reservas. No afirmar beneficio por mover región sin medir |

Cada cambio necesita alcance y archivos concretos, pruebas acordes, registro antes/después y revisión; no se concede autorización por este plan. Lint previo debe resolverse o aislarse explícitamente como mantenimiento aprobado antes de exigir pipeline verde, sin modificar backups silenciosamente. Las métricas de tres corridas son señales locales; no fijar promesas de ahorro a partir de estimaciones Lighthouse.

## J. Limitaciones y cierre

- No RUM/CrUX/INP de usuarios, sesión autenticada real, pruebas de compra, reserva, envío ni inventario. No lector de pantalla, matriz de navegadores ni dispositivo móvil físico. No necesidad de exponer cuentas para completar este diagnóstico.
- Tres cargas desktop de accesorios incompletas a10 s; sin productos reales allí, pruebas de tarjeta/galería de esa categoría NA. No se reemplazaron corridas lentas para mejorar mediana.
- Galería de varias fotos: una observación por dispositivo; categoría con mocks: ventana superior, sin mediana exacta de primer frame. Historial comprobó ruta, no restauración completa de catálogo/scroll. Estas comparaciones más finas quedan como condición de validación de la implementación correspondiente.
- Sin EXPLAIN/telemetría DB/servidor, perfil de renders React o prueba prolongada de memoria. No se verificó commit desplegado, SO/optimizador efectivo ni mitigaciones del proveedor. Avisos críticos no equivalen a compromiso confirmado.
- El build habitual no pasó: Prisma EPERM; Turbopack aislado falló por junction. Solo webpack con cliente preexistente compiló. La compilación aprobada no autoriza un deploy.
- Capturas y resultados son solo públicos/sintéticos. Los seis Lighthouse originales pueden contener URLs del contexto de navegación: se preservan como insumos, y se usan extractos sanitizados para el informe; revisar antes de compartirlos externamente. No se publicaron artefactos.

Los nueve criterios de diagnóstico del prompt maestro quedan cubiertos: seis JSON procesados, línea base documentada, interacciones posibles ejecutadas, accesibilidad y seguridad analizadas, evidencia vinculada, limitaciones explícitas, plan priorizado y documentación actualizada. La matriz original más amplia conserva las celdas NM/NA indicadas; no se presentan como mediciones completas de todos los flujos.

Entregables principales: este cierre; [Lighthouse](E00-LIGHTHOUSE-RESUMEN.md) y JSON extraído; [Playwright](E00-PLAYWRIGHT-RESUMEN.md) y resultados/capturas; [seguridad](E00-SEGURIDAD-DEPENDENCIAS.md) e inventario; logs de verificaciones; scripts de diagnóstico `e00-tools/`; actualización fechada de `docs/RENDIMIENTO-MEDICIONES.md`, auditoría inicial y bitácora del plan. La auditoría inicial permanece como histórico con una nota que remite a este cierre.

Integridad final: SHA-256 de93 archivos preexistentes de aplicación/configuración/package frente al registro inicial, **sin diferencias**; seis Lighthouse originales también intactos. JSON de evidencia parseados, sintaxis Python revisada, ESLint de ambos diagnósticos CJS pasa y enlaces locales del conjunto de informes resuelven. `git diff --check` sin errores (solo avisos de normalización LF/CRLF en archivos previamente modificados). [Registro verificable](../../audits/E00-VERIFICACION-FINAL.json). Los cambios previos en package/lockfile visibles en Git no son implementaciones de esta auditoría.

**Primera tarea recomendada para autorizar:** actualización de seguridad compatible de Next/transitivas, previa comprobación del despliegue. **Primera optimización funcional:** E01 con fixtures de sesión/contador, carreras y500 como criterios de aceptación. No se avanzó a ninguna de ellas.
