> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E06.1 — Diagnóstico responsive, accesibilidad y baseline

## Actualización E06.4 — 26/10/2026

E06.3 confirmada completada antes de intervenir. Cambios limitados a accesibilidad del catálogo, sin rediseñar la distribución ni modificar lógica de E01, APIs, carrito invitado, reservas o imágenes. Los apartados E06.1 inferiores conservan evidencia histórica.

| Hallazgo | Corrección y evidencia |
|---|---|
| A01: tarjeta fuera de Tab | Botón nativo `type="button"` con nombre completo «Ver detalles de …», área superpuesta sobre la tarjeta y foco interior negro/blanco. Enter/Space, mouse y touch abren la ficha. Contenedor sin onClick; no hay controles anidados ni otros controles internos en las tarjetas actuales. Si se incorporan controles en el futuro deberán ser hermanos, con superficie propia por encima del disparador, y probarse separadamente. |
| A02: carrito sin nombre o llamado solo por número | Nombre Carrito con cantidad y singular/plural cuando el padre proporciona el contador; en accesorios y otros usos sin contador se anuncia solo Carrito, sin inferir que está vacío. SVG y contador visual decorativos. Enlace nativo, foco explícito y activación por Enter; sin nuevas consultas. |
| A03/A04: contraste | Vendido pasa a #444444 sobre #F5F5F5, también comprobado bajo hover de la tarjeta. Categoría rosa conserva fondo #ffc3e5 y usa texto #85104e, sin opacidad del subtítulo. Axe verifica estados normal/hover. |
| A05: carga exclusivamente visual | Un único status en cada página; skeletons ocultos a tecnologías de asistencia. El mismo status anuncia carga adicional; spinner/texto duplicado visual se oculta a AT. Los productos permanecen visibles durante paginación/reintento. |
| Error y objetivos táctiles | Los mensajes ya tenían role=alert: no se atribuye una corrección inexistente. Reintentar conserva botón nativo, foco explícito y altura mínima de 44 px. Carrito ya mide 40×40 px y categoría/tarjetas superan 24 px; no se agrandan arbitrariamente. |
| Movimiento y alternativas | Se preserva reduced-motion de E06.3 y se desactiva la transición de opacidad de tarjeta bajo esa preferencia. Alt de imágenes conserva el nombre del producto; probado en interacción mouse/touch. |

Baseline propio previo a cambios: 19/19 pruebas rojas (4 axe, 8 teclado, 4 carga/reintento, 3 nombres del carrito). Los fallos de carga se deben a status/skeleton, no a los alert ya existentes. Axe identifica color-contrast y link-name en ambas rutas a 390 y 1280. Después se agregan cinco verificaciones de interacción mouse/touch y hover/categoría; no se les atribuye baseline rojo. La expectativa de carrito vacío se normalizó con tilde. La primera ejecución corregida de las 24 pruebas pasó completa.

Se adaptan únicamente dos selectores de tests/e06-layout.spec.cjs para apuntar al botón nativo dentro de la tarjeta (activación y observación del modal); se conservan sus assertions. No se omiten las pruebas de accesibilidad anteriores. Las nuevas pruebas usan mocks para todas las APIs/imágenes, bloqueo externo/WebSocket/service workers y el guard Node E06 en el build aislado. Preflight verifica seis transportes; rutas API/optimizador/admin devuelven 451 antes de handlers. No constituye un firewall del sistema operativo.

Pendientes E05: el modal sigue sin semántica integral de diálogo, foco inicial/atrapado/restaurado y Escape; nombres y tamaños de sus controles deben revisarse allí. La prueba de observación no certifica conformidad. No se modificó ProductoModal. No se ejecutó lector de pantalla real ni dispositivo táctil físico; axe y árbol accesible no certifican WCAG. Las pruebas de catálogo se realizan con el modal cerrado; su apertura se prueba separadamente.

Resultado final: 212 pruebas aprobadas, build 33/33, typecheck correcto y lint sin errores (cinco warnings anteriores). Axe no detecta violaciones en las cuatro combinaciones y hover, pero deja contraste incompleto por la superposición del botón transparente. Se añadieron cuatro pruebas de colores CSS computados/opacidad sobre fondo blanco verificado: mínimo de texto de tarjetas 8,93:1 normal y 5,09:1 hover. Complementan esa limitación; no se afirma que axe haya resuelto todos sus resultados incompletos.

Evidencias propias: output/e064/before/results.json y axe-*.json; output/e064/final/results.json, axe-*.json, hover-*.json, focus-*.json, responsive y geometría; contrast/results.json y computed-contrast-*.json; route-probes.json, source-integrity.json y final-verification.json. El checkpoint E06-ESTADO.md registra archivos y siguiente acción. E06.4 completada; E06.5 no iniciada.

Fecha: **25/10/2026, America/Cayenne**. E06.1 completada como diagnóstico. **Sin correcciones funcionales; E06.2 no iniciada.**

## Alcance y condiciones

Se revisaron AGENTS.md, skills ux-ui-audit/testing-qa, package/configuración, Git, [E00](E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md), [E01](../../audits/E01-IMPLEMENTACION.md), portada, accesorios, ProductoGrid/Card/Skeleton, Navbar, estados del catálogo, CSS y modal solo como observación para E05. Cambios anteriores preservados.

Se midieron `/` y `/accesorios` con Chrome headless instalado, Playwright existente, DPR 1, altura 900 CSS px y anchos 320/375/390/768/1024/1280/1440/1920. Modal observado a 390×844. Se usó el **build de producción aislado E01 existente**, idéntico a 85 fuentes/configuraciones verificadas, con fuentes locales del artefacto y `document.fonts.ready`. No se abrió la aplicación conectada a producción, ni se recompiló el CSS para esta medición.

Todas las APIs/imágenes fueron simuladas: seis productos inventados, títulos largos con/sin espacios, precio normal 12500, un precio de estrés 999999,99 y dos vendidos. Imágenes SVG sintéticas 300×400, sin imágenes de clientes. Las conclusiones de layout son sobre estas fixtures, no sobre inventario real. No se midieron Lighthouse, rendimiento productivo, lector de pantalla, dispositivo táctil físico ni todos los estados de sesión. No es certificación WCAG.

## Matriz responsive reproducida

Las medidas coinciden en ambas rutas; los JSON individuales contienen cajas de todas las tarjetas y skeletons. Gap horizontal/vertical **16 px**, imagen contenedora **1:1**, `object-contain` sin deformación. Ancho documental igual al viewport en los 16 casos: **sin overflow horizontal de página**, pero sí recorte interno de badges en móvil.

| Viewport | Columnas pretendidas | Columnas reales / skeleton | Ancho tarjeta e imagen | Altura tarjeta / skeleton | Badge vendido con precio 12500 |
|---:|---:|---:|---:|---:|---|
| 320 | 2 | 2 / 2 | 136 px | 236 / 280 px | Recortado, sobresale 55,05 px |
| 375 | 2 | 2 / 2 | 163,5 px | 263,5 / 307,5 px | Recortado, sobresale 27,55 px |
| 390 | 2 | 2 / 2 | 171 px | 271 / 315 px | Recortado, sobresale 20,05 px |
| 768 | 3 | 2 / 2 | 352 px | 452 / 496 px | Cabe |
| 1024 | 4 | 2 / 2 | 472 px | 572 / 616 px | Cabe |
| 1280 | 4 | 2 / 2 | 600 px | 700 / 744 px | Cabe |
| 1440 | 4 | 2 / 2 | 600 px | 700 / 744 px | Cabe |
| 1920 | 4 | 2 / 2 | 600 px | 700 / 744 px | Cabe |

“Pretendidas” corresponde a las props mobile/tablet/desktop existentes y sus breakpoints, no a un rediseño propuesto. Max-width del main limita la grilla a 1216 px útiles desde 1280; por eso las tarjetas no siguen creciendo en 1440/1920.

**Problema E00 confirmado:** ProductoGrid construye clases mediante interpolación (`app/components/ProductoGrid.tsx:22–23`). El CSS servido contiene la regla de dos columnas y gap, pero no las variantes de tres columnas tablet/cuatro escritorio. Inventario y hashes de ambos CSS en [css-inventory.json](../../../output/e06/css-inventory.json). No se infiere solo del código: las 16 mediciones lo reproducen.

Portada usa además una grilla fija de dos columnas para skeleton (`app/page.tsx:157`), mientras accesorios usa ProductoGrid para ambos estados. Corregir únicamente ProductoGrid dejaría portada desalineada durante carga. Skeleton agrega un bloque de botón que la tarjeta no tiene: **44 px adicionales por tarjeta** en todos los anchos. Es una diferencia geométrica confirmada; no se calculó CLS ni se presenta como una cifra de CLS.

Los títulos largos se recortan a una línea con line-clamp-1, sin ampliar columnas ni generar scroll horizontal. El título completo permanece en DOM/alt, pero el comprador de teclado no puede abrir la tarjeta para consultarlo. No se propone eliminar truncamiento automáticamente. El precio/badge usa flex sin wrap y overflow-hidden en el contenedor: el badge pierde contenido incluso con el precio normal, sin necesitar el dato de estrés.

Evidencias representativas, revisadas visualmente: [móvil 320](../../../output/e06/home-320.png), [escritorio 1280](../../../output/e06/home-1280.png). También hay capturas de ambas rutas en 390/1920 y JSON `home-<ancho>.json` / `accessories-<ancho>.json` en output/e06.

## Matriz de defectos y propuesta mínima (no implementada)

Prioridades: P1 impide acceso o altera presentación principal; P2 deteriora lectura/estado; P3 mejora adicional. Esfuerzo relativo bajo/medio, no estimación contractual.

| ID / prioridad | Archivo / evidencia actual | Impacto | Cambio mínimo propuesto para aprobación E06.2 | Esfuerzo / prueba |
|---|---|---|---|---|
| R01 P1 | ProductoGrid.tsx:22; CSS sin variantes; 2 columnas desde 768 | Tarjetas de 600 px, densidad distinta de intención | Mapeo de clases literales para valores soportados; evitar construcción de nombres que Tailwind no detecte | Bajo; 16 casos responsive, build aislado nuevo y CSS servido |
| R02 P2 | page.tsx:157; ProductoSkeleton.tsx:23; +44 px por tarjeta | Cambio de geometría al llegar datos; portada quedaría en 2 columnas si solo se corrige grilla | Misma grilla en carga/datos y skeleton ajustado a contenido real; revisar altura reservada | Bajo; medir ambos estados y no afirmar CLS sin medir |
| R03 P1 | ProductoCard.tsx:112; badge sobresale 20–55 px en móvil | Se oculta el estado VENDIDO | Permitir reflow/wrap de precio y badge, mantener legibilidad y espacio; no esconder información para pasar test | Bajo; seis pruebas de clipping en ambas rutas |
| A01 P1 | ProductoCard.tsx:83–85; div, role null, tabIndex -1; Tab omite 6 tarjetas | No se puede abrir ficha con teclado (2.1.1/4.1.2) | Disparador semántico nombrado, activación por teclado y foco visible; evitar anidar controles interactivos | Medio; prueba de teclado, orden de Tab y apertura; no implementar gestión del modal E05 |
| A02 P1 | Navbar.tsx:131; árbol accesible link vacío o nombre “2” | Destino carrito no identificable (4.1.2; propósito de enlace) | Nombre accesible descriptivo, contador asociado sin reemplazar propósito; SVG decorativo | Bajo; cero/dos items y axe link-name |
| A03 P2 | ProductoCard.tsx:60/75; axe: #999 sobre #f5f5f5, 2,61:1 | Texto VENDIDO de 12 px insuficientemente contrastado (1.4.3) | Ajustar color para alcanzar 4,5:1 conservando estado visual | Bajo; axe en móvil/escritorio y ambos estados de venta |
| A04 P2 | page.tsx botón de categoría rosa; axe 1,87:1 y subtítulo 1,67:1 | Texto de categoría difícil de leer (1.4.3) | Ajustar color/opacidad de texto sin cambiar estructura; comprobar normal/foco/hover | Bajo; axe y verificación visual. Fixture con categoría visible reproduce colores actuales |
| A05 P2 | ProductoSkeleton.tsx:3 y estados iniciales de ambas páginas; cero status/busy | Espera solo visual, sin estado accesible identificable | Estado de carga nombrado y región pertinente ocupada; skeleton decorativo oculto a AT; evitar seis anuncios repetidos | Bajo; ambas rutas, inicio/fin/reintento; validación con lector de pantalla pendiente |
| A06 P3 | animate-pulse continúa bajo prefers-reduced-motion; CSS sin esa media query | Preferencia de movimiento ignorada | Desactivar pulse/transiciones no esenciales con reduced-motion | Bajo; dos pruebas de preferencia. No se declara automáticamente incumplimiento AA por esta sola observación |

No se encontraron botones/enlaces internos en la tarjeta actual: **0 controles descendientes**. La solución futura debe mantener una estructura válida y evitar eventos duplicados o controles anidados. El modal requiere su propia etapa, incluso si pasa a ser alcanzable por teclado.

## Accesibilidad: controles verdes y límites

Inventario axe y recorrido de 14 Tab en portada a 390/1280: [móvil](../../../output/e06/a11y-390.json), [escritorio](../../../output/e06/a11y-1280.json). Los elementos compartidos de accesorios se inspeccionaron por fuente y mediciones; no se ejecutó una segunda auditoría axe completa sobre accesorios. Cero pageerror en las 31 pruebas.

- Enlaces/botones nativos existentes muestran outline de UA y `:focus-visible`; no hay evidencia de eliminación global de foco. El botón rosa presenta outline de su color de texto: conviene evaluar contraste de foco durante la corrección, sin inventar una infracción a partir de la sola presencia de color.
- Carrito y menú miden 40×40; navegación desktop 40 px de alto; categoría 116 px de alto. Cumplen la dimensión mínima 24×24 en los controles medidos. **44 px es una recomendación mayor, no el mínimo AA**; WCAG 2.5.8 también permite excepciones de separación/equivalencia. [W3C: tamaño mínimo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Error del catálogo tiene role alert dentro de main, mensaje comprensible y botón reintentar accionable con Enter y foco visible. Estado vacío es distinto del error. Estos controles verdes de E01 se conservan.
- Carga inicial solo tiene bloques visuales; el baseline exige exposición programática del estado como criterio de producto. WCAG 4.1.3 trata estados que comunican espera/progreso sin mover foco; confirmar anuncios efectivos con AT en etapa posterior. [W3C: mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- Pulse es una variación de opacidad; no se equipara automáticamente a animación de movimiento ni a incumplimiento AAA 2.3.3. Ese criterio se refiere a movimiento disparado por interacción y es nivel AAA. La prueba roja registra falta de respeto de la preferencia, separada de certificación AA. [W3C: animación por interacción](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

## Modal: registro para E05, sin corrección

[modal-e05.json](../../../output/e06/modal-e05.json): al abrir por click, cero dialog/role=dialog y foco permanece en BODY; Escape no cierra. Indicadores inactivos 8×8, activo 24×8, separación CSS gap-2; flechas 40×40, cierre “×” 20,375×36, agregar 310×52. Nombres de flechas/cierre son símbolos; indicadores sí tienen “Ir a imagen N”.

Revisar en E05 semántica y nombre de diálogo, foco inicial/contención/restauración, Escape/capas, nombres de controles y área táctil con excepciones aplicables. Esta ejecución no prueba nuevamente contención de foco ni scroll del fondo: E00 los registró, pero no se presentan como medición nueva. El test de modal **es verde como recolección de evidencia**, no como conformidad accesible.

## Pruebas creadas y baseline final

[tests/e06-layout.spec.cjs](../../../tests/e06-layout.spec.cjs), [configuración](../../../tests/e06-playwright.config.cjs). Assertions de comportamiento esperado activas, sin test.fail/skip ni supresiones para obtener verde. Reintentos automáticos desactivados.

| Grupo | Total | Verdes | Rojas | Qué comprueba |
|---|---:|---:|---:|---|
| Matriz responsive, dos rutas × ocho anchos | 16 | 6 | 10 | Columnas de catálogo y skeleton; gap, aspecto y no overflow documental pasan |
| Axe + Tab, 390/1280 | 2 | 0 | 2 | Contrastes, nombre carrito, tarjetas en recorrido |
| Activación semántica de tarjeta por teclado | 1 | 0 | 1 | Falla antes de activar porque falta control semántico |
| Reduced motion + carga accesible | 2 | 0 | 2 | Pulse no se desactiva y falta semántica de carga |
| Error + reintento por teclado | 1 | 1 | 0 | Semántica alert en main, foco visible, Enter recupera productos |
| Vacío distinto de error | 1 | 1 | 0 | Mensaje vacío sin alert de negocio |
| Observación modal E05 | 1 | 1 | 0 | Solo captura estado, no exige corregir E05 |
| Badge móvil, dos rutas × tres anchos | 6 | 0 | 6 | Badge completo cabe en tarjeta con precio 12500 |
| Nombre carrito con contador 2 | 1 | 0 | 1 | Nombre actual “2”, no descriptivo |
| **Total** | **31** | **9** | **22** | **Baseline previo a correcciones, exit 1 esperado por defectos existentes** |

Evidencia final: [baseline.json](../../../output/e06/baseline.json), [browser.log](../../../output/e06/browser.log). Sin flaky/omitidas. Las rojas son pendientes deliberados de esta etapa diagnóstica, no una regresión introducida por cambios de aplicación.

Corrida inicial 24: 17 rojas/7 verdes. Dos rojas eran de fixture: selector global role alert incluía `next-route-announcer` fuera de main. Se acotó al alert de negocio sin cambiar aplicación ni expectativa; los dos controles pasaron. [Baseline inicial preservado](../../../output/e06/baseline.initial.json), [log](../../../output/e06/browser.initial.log). Las siete pruebas agregadas corresponden a clipping y nombre con contador ya observados, no a defectos fabricados.

## Aislamiento y reproducibilidad

Se reutilizan artefacto, instalación, entorno sintético y validación de hashes de E01. **verify-e01.cjs, sus contratos y evidencias no se modificaron.** Fue necesario un launcher separado porque el anterior no bloqueaba todo egreso del servidor.

- [verify-e06.cjs](../../audits/sec01-tools/verify-e06.cjs): `preflight` verifica hashes raíz/copia y ausencia de archivos .env; no lee su contenido. Seis probes deniegan TCP, HTTPS, TLS, DNS remoto, UDP y fetch **antes de red**. Solo lookup literal de loopback se sintetiza en memoria para bind.
- [e06-network-guard.cjs](../../audits/sec01-tools/e06-network-guard.cjs): preload en proceso Next y herencia NODE_OPTIONS; conexiones salientes denegadas, peticiones entrantes limitadas a HTML de las dos rutas, favicon y estáticos compilados. APIs, admin y optimizador devuelven 451 antes de handlers. No es firewall de SO ni sandbox frente a código hostil; barrera verificada para este servidor/artefacto conocido.
- Entorno por allowlist, DB/Auth loopback puerto 9, cloud/preset ficticios, mensajería apagada, sin secretos heredados. No se instancian flujos de negocio desde las rutas permitidas; APIs reales nunca reciben solicitudes del navegador. No se ejecutó cron ni siquiera como probe.
- Browser responde **todas** las APIs con fixtures o aborta las desconocidas, responde imágenes localmente, aborta destinos/rutas no permitidos y WebSocket, bloquea service workers. Solo HTML/JS/CSS/fuentes locales atraviesan al servidor. Contextos limpios sin cookies reales.
- [preflight](../../../output/e06/preflight.json) aprobado, [probes servidor](../../../output/e06/server-route-probes.json) 451 sesión/optimizador/admin y 200 HTML. [Registro servidor](../../../output/e06/server-network.jsonl): PID activo 1536, guard instalado y tres denegaciones correspondientes a probes; **sin intentos de egreso durante baseline**. El PID 11404 anterior registra denegación de bind local ya resuelta, no conexión realizada.
- Los 31 archivos `network-*.json` registran rutas API sintéticas, cero pageerror y únicamente prefetch bloqueado de `/carrito`, `/como-comprar`, `/login`, `/preguntas-frecuentes`. No se guardan cookies, tokens, HAR ni datos personales.

Secuencia reproducible, solo sobre la copia verificada: `node docs/audits/sec01-tools/verify-e06.cjs preflight`, luego `server` en proceso propio; confirmar probes 451 antes del navegador; ejecutar `browser`; detener ese servidor. **No usar npm run dev en raíz para estas pruebas.** Si cambian las fuentes, preflight rechazará el artefacto anterior: preparar un nuevo build sintético bajo alcance autorizado, sin saltarse el guard.

Los dos fallos previos al navegador (escape de ruta Windows en NODE_OPTIONS, lookup numérico al hacer bind) están preservados en server.preload-path-error.log y server.bind-error.log. Se resolvieron en herramientas E06, sin habilitar conexiones externas ni tocar app. Servidor propio detenido al cierre.

## Validación y archivos generados

Lint final exit 0 con **cinco warnings anteriores**; TypeScript sin emisión exit 0; git diff --check exit 0. Logs separados en output/e06. No se ejecutó nuevamente suite E01 de 133 ni generate/build: no hay cambios funcionales y se necesita conservar exactamente el CSS compilado de baseline. El build 33/33 es **antecedente E01**, no ejecución nueva E06. No se instalaron dependencias ni se ejecutó npm audit.

Archivos propios: este informe, [E06-ESTADO.md](../../audits/E06-ESTADO.md), test/config y dos herramientas enlazadas; evidencia JSON/log/PNG en output/e06. Sin cambios en app/lib/CSS/configuración/dependencias, .env, infraestructura o datos reales. Sin commit/push/deploy, E02/E05/E06.2.

## Próxima acción exacta

**Detenerse aquí.** Revisar y autorizar por separado E06.2 con R01–R03 y A01–A06, delimitando la mejora de loading/reduced-motion y sin incluir el modal E05. Tras autorización: primero clases literales y skeleton, luego semántica/nombres/contraste/reflow; recompilar en aislamiento y repetir estas 31 pruebas, manteniendo rojas solo las explícitamente fuera del alcance acordado. Las clases literales deben existir en fuentes funcionales: no “resolver” la generación CSS incorporándolas solo a tests o documentación. Conservar navegación/carrito invitado y ejecutar la regresión E01 antes de proponer publicación independiente.


## E06.3 ? geometr?a y estabilidad visual (26/10/2026)

E06.2 estaba completada al comenzar. Se preserva su distribuci?n 2/3/4, ancho de tarjetas, gap de 16 px, imagen cuadrada y object-contain. El skeleton ya coincid?a con tarjetas disponibles: no se presenta como un defecto nuevo. La diferencia confirmada corresponde al precio/etiqueta vendidos y al precio de estr?s 999999.99. Las filas de CSS Grid estiran tambi?n la tarjeta adyacente.

| Prioridad | Hallazgo confirmado | Cambio m?nimo | Riesgo y validaci?n |
|---|---|---|---|
| P2 | Skeleton hasta 62 px menor a tarjeta vendida en m?vil; 34 px hasta 1024 | Clase compartida product-price-slot en tarjeta/skeleton, min-height 90/62/28 px | M?s espacio vac?o en disponibles. Se permite crecimiento excepcional; 16 comparaciones de geometr?a |
| P2 | animate-pulse activo con reduced-motion en ambas rutas | motion-reduce:animate-none | Sin loader adicional; 2 pruebas rojas antes/verdes despu?s |
| P2 | Spinner usa animate-spin sin variante de movimiento reducido (inspecci?n de fuente) | Misma variante en Spinner | Dos pruebas finales de paginaci?n/reintento comprueban animationName none y conservaci?n de productos |

La reserva es 90 px por debajo de 375; 62 px entre 375 y 1279; 28 px desde 1280. Cubre una o dos l?neas de precio y etiqueta de 26 px con gap 8 px para las fixtures medidas. No fija la altura m?xima ni oculta precios mayores. Los t?tulos conservan truncamiento, padding 16 px y bordes exteriores 0. Se comparan cajas de im?genes, padding, bordes y coordenadas del documento. La grilla sigue sin overflow horizontal.

| Viewport | Columnas | Ancho tarjeta | Alto skeleton antes | Alto real m?ximo antes | Alto compartido despu?s |
|---|---:|---:|---:|---:|---:|
| 320 | 2 | 136 | 236 | 298 | 298 |
| 375 | 2 | 163,5 | 263,5 | 297,5 | 297,5 |
| 390 | 2 | 171 | 271 | 305 | 305 |
| 768 | 3 | 229,328 | 329,328 | 363,328 | 363,328 |
| 1024 | 4 | 228 | 328 | 362 | 362 |
| 1280 | 4 | 292 | 392 | 392 | 392 |
| 1440 | 4 | 292 | 392 | 392 | 392 |
| 1920 | 4 | 292 | 392 | 392 | 392 |

Matriz id?ntica en portada y accesorios. En las 16 combinaciones finales, delta de altura y posici?n entre skeleton y tarjeta = 0 px para las seis fixtures. Sin cambios de Cloudinary, im?genes, API, useCatalogo, carrito o reglas E01.

### Metodolog?a y l?mites

Chrome headless, build de producci?n aislado, viewport de alto 900, APIs e im?genes SVG simuladas; respuesta inicial retenida hasta cargar fuentes. PerformanceObserver layout-shift, filtrando hadRecentInput, ventana desde liberar respuesta hasta 600 ms despu?s de seis tarjetas visibles. Suma local = 0 antes y despu?s en las 16 combinaciones; no equivale a CLS de navegaci?n ni demuestra mejora productiva. Las tarjetas vendidas est?n al final y pueden quedar fuera del viewport: un cambio de altura puede no mover contenido visible. Una muestra por combinaci?n, sin red/dispositivo reales ni im?genes productivas. La evidencia fuerte es geom?trica, no una reducci?n medida de CLS. Se inspeccion? tambi?n captura m?vil de 320 px.

Pruebas iniciales completas: 40 = 28 verdes + 12 rojas (10 diferencias de geometr?a, 2 reduced-motion). Las 22 responsive previas y 6 geometr?as desde 1280 ya eran verdes. Dos pruebas de conservaci?n durante paginaci?n/reintento se agregaron despu?s de esa corrida; no se les atribuye baseline rojo. Una segunda corrida antes de correcciones se invalid? por solaparse con reconstrucci?n/parada del servidor (output/e063/before-pagination); no usar sus fallos como defectos. Primera corrida corregida: 40 verdes + 2 fallos de test por scroll autom?tico al pulsar Reintentar. Se corrigi? la medici?n a coordenadas del documento (rect.y + scrollY), sin cambiar aplicaci?n. Corrida final: 42/42 verdes.

Evidencia: output/e063/before/browser.log y stability-*.json; output/e063/final/results.json, stability-*.json, pagination-*.json y capturas; output/e063/source-integrity.json identifica solo cuatro fuentes distintas de E06.2. El guard E06 bloquea salidas Node y rutas de negocio en servidor de producci?n; seis transportes comprobados en preflight y /api/sesion, /_next/image y /admin devolvieron 451 antes de handlers. Navegador bloquea dominios externos/WebSockets/service workers y simula APIs. No es un firewall del sistema operativo. Regresiones E01 conservan runner/fixtures y entorno sint?tico anterior.
