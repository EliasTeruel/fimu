> **Archivo histórico · 13/12/2026.** Los estados siguientes pertenecen a E06. Ver [implementación](../../audits/E06-IMPLEMENTACION.md) y [pendientes actuales](../../PENDIENTES.md).

> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../../MEJORAS.md) ni la [cola vigente](../../PENDIENTES.md).

# E06 — Estado recuperable

## E06.5 — completada, 26/10/2026

**E06 implementada y validada localmente. Pendiente autorización independiente para publicación.**

E06.1–E06.4 confirmadas mediante documentación, código real y 85 hashes E06.4 idénticos a raíz/copia. E06.5 completa la regresión sin cambios funcionales. Los apartados inferiores conservan historia: sus instrucciones de esperar E06.5 quedan superadas por la autorización y ejecución de esta etapa.

- **212/212 aprobadas**: 44 seguridad + 44 reservas + 6 SEC01 Node + 22 E01 UI + 10 hooks SEC01 + 7 Cloudinary simuladas + 79 E06 (31 + 20 + 28). Cero fallidas, omitidas o inestables. Las 133 de E01 se repitieron completas.
- Lint: 0 errores/5 warnings anteriores. TypeScript --noEmit: exit 0. Prisma generate aislado 6.19.3: exit 0. Build final sin fixtures: **33/33**, exit 0. Aviso middleware deprecado conservado. git diff --check: exit 0, avisos CRLF previos.
- Responsive: 320/375/390/768/1024/1280/1440/1920 en portada/accesorios; columnas 2/3/4, sin overflow documental ni clipping de badge. Skeleton y tarjeta coinciden en las 16 combinaciones. Estabilidad local suma 0, sin afirmar CLS completo ni mejora productiva.
- Teclado, foco, carga/reintento, carrito invitado, categorías/paginación y accesorios verdes. Capturas portada 320/accesorios 1280 inspeccionadas visualmente.
- Axe: cero violaciones de catálogo a 390/1280 y hover; contraste incompleto por overlay permanece documentado. Cuatro pruebas complementarias de contraste calculado: mínimo 8,93:1 normal / 5,09:1 hover.
- Preflight: 85 hashes sin excepciones y seis transportes bloqueados. Probes API/optimizador/admin 451. APIs/imágenes/proveedores simulados, sin servicios de negocio reales ni credenciales. Dev registra fallos de descarga de Google Fonts/fallback; no se usa para la matriz visual. Guard Node no equivale a firewall de SO.
- Servidores propios detenidos; puertos 3102/3106 comprobados cerrados. Fixtures y tipos dev retirados de la copia; build final sin rutas de prueba. Sin cambios a .env, dependencias, APIs, carrito, reservas, imágenes o modal.

Informe: [E06-IMPLEMENTACION.md](../../audits/E06-IMPLEMENTACION.md). Evidencias: output/e065/final-verification.json, after/results.json, e01/browser.results.json, axe-summary.json, route-probes.json, logs y capturas. Runners nuevos verify-e065.cjs / verify-e065-layout.cjs y configuraciones tests/e065-e01.config.cjs / e065-layout.config.cjs; suites y runners anteriores intactos.

Pendientes fuera de alcance: **E02**, variantes por ancho/DPR, nitidez/bytes y política de zoom; **E05**, semántica del diálogo, foco inicial/contención/retorno, Escape/capas y controles del modal. Observación actual: dialogs=0, focus=BUTTON, Escape no cierra; no es conformidad. Lector de pantalla, dispositivos físicos, navegadores adicionales y proveedores reales pendientes. Separación de entornos sigue pospuesta.

Sin npm audit, instalaciones, migraciones reales, cron real, mensajes, uploads reales, Lighthouse productivo, commit/push/deploy ni inicio E02/E05. **Próxima acción exacta: detenerse al finalizar E06.5.** Publicación requiere autorización independiente. No queda un bloqueo local dentro del alcance validado.

## E06.4 — completada, 26/10/2026

E06.3 confirmada completada. AGENTS.md, skills ux-ui-audit/testing-qa, análisis, fuentes, package/configuración y Git revisados; recuperación repetida al retomar. Cambios anteriores preservados. Se detiene aquí, sin E06.5.

### Correcciones

- A01: botón nativo sobre tarjeta, nombre completo, recorrido Tab, Enter/Space y foco interior negro/blanco. Mouse y touch conservados. No hay manejador de clic en el contenedor ni controles anidados. Las tarjetas actuales no tienen controles internos adicionales; futuras acciones deberán quedar como hermanos con superficie propia y pruebas específicas.
- A02: enlace Carrito nombrado; contador conocido con singular/plural, SVG y cifra visual decorativos. Cuando el padre no proporciona cantidad (accesorios), se anuncia solo Carrito, sin afirmar que está vacío. Sin nuevas consultas ni cambios de lógica del carrito.
- A03/A04: vendido #444444 y texto de categoría rosa #85104e sin opacidad del subtítulo. Fondo, estructura y distribución preservados.
- A05: un status por página para carga inicial/adicional; skeletons decorativos ocultos a AT, sin anuncios repetidos del spinner visual. Reintentar conserva semántica nativa y alert existentes; foco explícito y altura mínima 44 px. No se fabricó un defecto nuevo de mensajes de error.
- Reduced-motion preservado y aplicado también a transición de tarjeta. Alt útil existente conservado. Sin cambios en imágenes, APIs, reservas, useCatalogo o ProductoModal.

### Pruebas y evidencia final

**212/212 aprobadas**: 94 Node + 39 UI anteriores (22 E01, 10 hooks, 7 Cloudinary simuladas) + 31 E06.1 completas + 20 E06.3 + 28 E06.4. Las últimas cuatro verifican contraste calculado y se ejecutaron aparte sobre las mismas fuentes. Regresiones de categorías, paginación, reintentos y carrito invitado verdes. Se preserva la geometría en 320/375/390/768/1024/1280/1440/1920, ambas rutas; sin nuevo overflow. Captura móvil revisada.

Baseline propio anterior: **19 rojas / 0 verdes** (4 axe, 8 teclado, 4 carga/reintento, 3 nombres de carrito), conservado en output/e064/before. Los fallos de carga no correspondían al alert ya existente. Después se agregaron cinco pruebas mouse/touch/hover y cuatro de contraste calculado; no se les atribuye baseline rojo. Dos selectores históricos se adaptaron para apuntar al botón dentro de la tarjeta, sin debilitar assertions ni excluir casos.

Axe: **0 violaciones detectadas** en portada/accesorios a 390 y 1280 y en comprobaciones hover. Conserva `color-contrast` incompleto porque el botón transparente superpuesto impide resolver el fondo de títulos/precios/badges. No se presenta como revisión completamente resuelta por axe: cuatro pruebas suplementarias toman colores CSS computados y opacidad, componen contra el fondo blanco verificado y calculan contraste. Mínimo de texto de tarjetas: **8,93:1 normal / 5,09:1 hover**. No hay certificación WCAG ni prueba con lector de pantalla real o dispositivo táctil físico. El catálogo se audita con modal cerrado; apertura se valida aparte.

Lint: 0 errores y 5 warnings anteriores. Typecheck: exit 0. Build aislado final: **33/33**, sin fixtures. `git diff --check`: exit 0. Servidores propios detenidos. Preflight confirma 85 fuentes/copia y seis transportes bloqueados; API/optimizador/admin devuelven 451 antes de handlers. Browser con APIs/imágenes simuladas y bloqueo externo. Regresiones anteriores usan runner E01 y entorno sintético existente. El guard Node no es un firewall del sistema operativo.

Evidencias: output/e064/before/results.json; final/results.json (75 pruebas), contrast/results.json (4), e01/browser.results.json (39), axe-summary.json, contrast/computed-contrast-*.json, route-probes.json, source-integrity.json y final-verification.json; logs Node/lint/typecheck/build. Algunos encabezados heredados dicen SEC01.3/E06.3; rutas y timestamps identifican E06.4. La observación modal mantiene `dialogs: 0` y Escape sin cerrar; no es un test de conformidad.

### Archivos y pendientes

Fuentes modificadas respecto de E06.3 (verificadas por hash): app/components/ProductoCard.tsx, Navbar.tsx, ProductoSkeleton.tsx, app/page.tsx, app/accesorios/page.tsx y app/globals.css. Documentación: E06-ESTADO.md y E06-ANALISIS.md. Tests: nuevo tests/e064-a11y.spec.cjs, e064-layout.config.cjs, e064-e01.config.cjs; adaptación de dos selectores en tests/e06-layout.spec.cjs. Runners nuevos: docs/audits/sec01-tools/verify-e064.cjs y verify-e064-layout.cjs. Runners E01/E06.2/E06.3 originales intactos; sin dependencias nuevas.

E05 pendiente: semántica/nombre del diálogo, foco inicial, contención y retorno del foco, Escape/capas, nombres y objetivos táctiles del modal. No se realizó su refactor integral ni corrección incidental. Las fuentes de modal/API/carrito/reservas mantienen los hashes de E06.3.

Restricciones respetadas: sin npm audit, instalaciones, lectura/modificación de .env, servicios reales, migraciones, cron, mensajes, uploads reales, commit, push ni deploy. Próxima acción exacta: **detenerse al cierre de E06.4 y esperar una instrucción explícita para la siguiente etapa; no iniciar E06.5 ni E05 automáticamente**.

## E06.3 ? completada, 26/10/2026

Preparaci?n: AGENTS.md, skills ux-ui-audit/testing-qa, E06-ANALISIS.md, estado y Git revisados. E06.2 confirmada completa; cambios anteriores preservados. Solo cuatro fuentes funcionales difieren del checkpoint E06.2, comprobadas contra sus hashes.

Cambios: ProductoCard y ProductoSkeleton comparten reserva m?nima del precio/etiqueta mediante product-price-slot en globals.css (90 px <375; 62 px hasta1279; 28 px desde1280). Contenido excepcional puede crecer. Skeleton y Spinner respetan prefers-reduced-motion. Grilla 2/3/4, im?genes cuadradas, gap16, padding16 y bordes0 preservados. Sin cambios en E01, APIs, carrito ni pipeline Cloudinary.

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

Misma matriz en ambas rutas. Diferencia m?xima anterior: 62 px a320; 34 px de375 a1024; 0 desde1280. Despu?s: altura/posici?n skeleton-tarjeta iguales para seis fixtures en las16 combinaciones (delta0). Reserva adicional tambi?n en tarjetas disponibles: coste visual expl?cito para evitar variaci?n al conocer estado/precio. La captura m?vil fue inspeccionada. Precios superiores a las fixtures pueden crecer; no se garantiza igualdad para contenido arbitrario.

Pruebas ejecutadas:
- Baseline completo previo a cambios: 40 pruebas, 28verdes/12rojas (10 geometr?a y2 reduced-motion). Disponibles ya coincid?an en E06.2.
- Final: 175/175 =94Node +39UI anteriores (22E01,10hooks,7Cloudinary con mocks) +22responsive +20nuevas E06.3 (16geometr?a,2reduced-motion,2paginaci?n/reintento). Productos conservados durante carga, fallo y reintento; spinner sin animaci?n bajo reduce.
- Lint:0errores,5advertencias preexistentes. Typecheck:0errores. Build final aislado:33/33. CSS compilado contiene reserva y variante reduced-motion. Fixtures aisladas retiradas; servidores propios detenidos.

Fallos investigados: una segunda corrida baseline se invalid? por reconstrucci?n/parada concurrente (before-pagination); la primera completa sigue v?lida. Primera corrida corregida tuvo2 fallos de test debidos al scroll autom?tico al pulsar Reintentar: se ajust? rect.y + scrollY para comparar coordenadas del documento; no se cambi? la aplicaci?n. Corrida final42/42.

Estabilidad local: PerformanceObserver layout-shift tras fuentes listas y respuesta retenida; ventana hasta600ms despu?s de tarjetas visibles, excluyendo hadRecentInput, Chrome headless con SVG/API simuladas. Suma0 antes y despu?s en16combinaciones; tarjetas vendidas finales pueden quedar fuera del viewport. No es CLS completo ni evidencia de mejora productiva. Una muestra por combinaci?n; no mide red/dispositivos/im?genes reales. Evidencia principal: geometr?a DOM.

Archivos E06.3:
- Modificados: app/components/ProductoCard.tsx, ProductoSkeleton.tsx, Spinner.tsx; app/globals.css; docs/audits/E06-ESTADO.md y E06-ANALISIS.md.
- Nuevos: tests/e063-skeleton.spec.cjs, e063-layout.config.cjs, e063-e01.config.cjs; docs/audits/sec01-tools/verify-e063.cjs y verify-e063-layout.cjs.
- Evidencias: output/e063/before, final, e01, comparison.json, source-integrity.json, final-verification.json y logs de verificaciones. Runners E01/E06.2 originales intactos.

Aislamiento: entorno sint?tico sin copiar .env; navegador de geometr?a simula APIs/im?genes, bloquea externos/WebSockets/service workers. Guard del servidor de producci?n bloquea seis transportes salientes y rutas de negocio: pruebas de rutas /api/sesion, /_next/image y /admin devolvieron451. Regresiones anteriores usan su runner y fixtures con mocks, sin servicios reales. Guard Node no equivale a firewall de sistema. Ninguna instalaci?n/audit/migraci?n/cron/mensaje/upload real/commit/push/deploy. E06.4 no iniciada.

Pendientes fuera de alcance: accesibilidad de tarjetas, carrito, contraste y sem?ntica de carga/error seg?n an?lisis; modal reservado aE05. Pr?xima acci?n exacta: detenerse aqu?; esperar una nueva instrucci?n para E06.4 y recuperar este checkpoint/an?lisis antes de iniciar esa etapa.

## E06.2 — completada y validada localmente, 26/10/2026
**E06.2 completada. Sin bloqueos locales. E06.3 no iniciada; publicación no autorizada.** Estado vigente en este apartado; los checkpoints y E06.1 inferiores conservan historia.

Autorizada exclusivamente corrección responsive R01–R03. Archivos funcionales: [ProductoGrid.tsx](../../../app/components/ProductoGrid.tsx) (clases literales), [page.tsx](../../../app/page.tsx) (misma grilla durante carga), [ProductoSkeleton.tsx](../../../app/components/ProductoSkeleton.tsx) (geometría acorde a tarjeta), [ProductoCard.tsx](../../../app/components/ProductoCard.tsx) (reflow de precio/badge). Matriz aprobada: 2 columnas hasta 767, 3 desde 768, 4 desde 1024, gap 16; corresponde al contrato existente, no elección arbitraria.

### Matriz antes/después — portada y accesorios
Medidas de ambas rutas coincidentes. Cajas de imágenes cuadradas y object-contain preservados, gap 16 px. Sin overflow horizontal documental antes ni después: el defecto corregido de overflow era el recorte interno del badge. Precio y badge quedan contenidos en las 16 mediciones, incluido precio extremo de fixture. CSS final verificado con reglas mobile/tablet/desktop y gap presentes.

| Viewport | Columnas antes → después (datos y carga) | Ancho tarjeta antes → después |
|---:|---:|---:|
| 320 | 2 → 2 | 136 → 136 px |
| 375 | 2 → 2 | 163,5 → 163,5 px |
| 390 | 2 → 2 | 171 → 171 px |
| 768 | 2 → 3 | 352 → 229,33 px |
| 1024 | 2 → 4 | 472 → 228 px |
| 1280 | 2 → 4 | 600 → 292 px |
| 1440 | 2 → 4 | 600 → 292 px |
| 1920 | 2 → 4 | 600 → 292 px |

Skeleton: diferencia de altura respecto de tarjeta disponible pasa de +44 px a 0 en todos los anchos. Un vendido puede crecer cuando badge/precio pasan a otra línea; no se fija su altura ni se oculta contenido. A 320 px el precio extremo 999999,99 se muestra en dos líneas; precio normal 12500 permanece entero. No se afirma reducción cuantificada de CLS.

### Pruebas finales y evidencia
**155 aprobadas, 0 fallidas**: las 133 de E01 se repitieron (44 seguridad + 44 reservas + 3 catálogo + 3 dependencias + 22 E01 UI + 10 hooks + 7 Cloudinary), más 22 responsive E06.1 (16 matriz + 6 badge). Ninguna assertion responsive modificada; 16 rojas anteriores de layout/badge pasan a verdes. Los nueve casos no responsive de E06.1 no se seleccionaron en esta etapa; no se declaran corregidos sus pendientes de accesibilidad.

Lint exit 0 con cinco warnings previos; TypeScript sin emisión exit 0; Prisma generate incluido en build aislado; **build final 33/33 exit 0**, sin rutas fixture. git diff --check exit 0. Aviso previo de convención middleware deprecada permanece. Se usó caché de fuentes existente; no se certifica build desde caché vacía. Dev aislado puede emitir avisos de Google Fonts; medición responsive se hizo sobre build, con fuentes locales listas.

Evidencias: [comparación DOM/CSS](../../../output/e062/responsive-comparison.json), [baseline responsive final](../../../output/e062/layout/baseline.json), [39 UI E01](../../../output/e062/e01/browser.results.json), [build final](../../../output/e062/isolated-build.e062.log), [integridad](../../../output/e062/final-verification.json), [captura móvil](../../../output/e062/layout/home-320.png), [captura escritorio](../../../output/e062/layout/home-1280.png). Ambas capturas revisadas visualmente; también se conservan accesorios y 390/1920.

### Herramientas, aislamiento y preservación
Añadidos verify-e062.cjs, verify-e062-layout.cjs y configuraciones tests/e062-e01.config.cjs / e062-layout.config.cjs. Adaptan runners existentes y guard E06 sin modificar contratos anteriores. tests/e06-layout.spec.cjs admite E06_EVIDENCE_DIR opcional para no sobrescribir baseline E06.1; por defecto conserva comportamiento previo. Encabezados heredados de algunos logs dicen SEC01.3/E06.1: ruta output/e062, comando y timestamp identifican esta ejecución de cambios responsive.

Copia aislada sin .env, variables sintéticas allowlisted, sin instalaciones ni dependencias nuevas. Responsive con bloqueo de transportes de servidor y todas las APIs/imágenes del navegador simuladas; preflight pasó seis probes y rutas de negocio devolvieron 451 antes de handlers. Regresiones E01 usan sus mocks/PGlite y servidor sintético; no se activó cron real ni se enviaron notificaciones. No conexiones/escrituras productivas ni uploads reales.

Integridad final: 85 fuentes/configuraciones coinciden con copia; exactamente cuatro archivos funcionales difieren del estado E01. API, auth, reservas, carrito, lib/cloudinary-utils.ts y opciones de imagen permanecen idénticos. No se cambió src/sizes/formatos/resoluciones/transformaciones Cloudinary. Cambios ajenos preservados; respaldos propios en output/e062/*.before.txt. Servidores propios detenidos; tres fixtures retiradas y manifiesto final sin rutas de prueba. .next raíz intacto.

### Pendientes y próxima acción exacta
Detener aquí. Revisar esta matriz/evidencia y esperar autorización independiente para E06.3. Permanecen hallazgos A01–A06 (teclado, nombres, contraste, carga accesible, reduced-motion) y modal reservado a E05; no se implementaron ni certificaron. No commit/push/deploy. Para reproducir responsive, sincronizar y construir mediante verify-e062.cjs en copia aislada; luego verify-e062-layout.cjs preflight/server/browser, con probes 451 antes del navegador. No usar dev raíz conectado a servicios reales.

### Checkpoint de recuperación inicial (histórico)

Riesgos: recorte de precios al reducir ancho, diferencia skeleton/datos y regresión del observer por cambio de geometría. Verificación: 16 mediciones DOM + 6 clipping E06, CSS compilado, categorías/paginación E01, lint/TypeScript y build sintéticos. Preservar evidencia E06.1/E01 en directorios propios; sin cambios de APIs/identidad/carrito/reservas/imágenes ni accesibilidad A01–A06/E06.3. Próxima acción exacta: respaldar cuatro fuentes y preparar runner E06.2, aplicar cambios mínimos, compilar copia aislada y medir.

### Checkpoint E06.2 implementación y responsive
Cuatro fuentes modificadas y respaldadas en output/e062. Build sintético nuevo 33/33 exit 0; Prisma generado por build. Lint 0 errores/5 warnings previos, TypeScript exit 0, 94 pruebas Node aprobadas. Matriz DOM completa y seis clipping: 22/22 verdes, sin cambiar assertions. CSS compilado incluye reglas requeridas. Anchos nuevos: 136/163,5/171/229,33/228/292/292/292. Skeleton coincide con tarjeta disponible; vendidos pueden crecer por reflow, y precio extremo 999999,99 se parte en dos líneas a 320 sin ocultar dígitos. Capturas 320/1280 revisadas.

Preflight/guard E06 reutilizados con comparación de cuatro fuentes autorizadas contra copia y conservación del resto de hashes E01. Servidor responsive detenido. Regresión UI completa E01 (39) en curso sobre dev sintético, sesión propia 25290; sin tocar servicios reales. Próxima acción exacta: confirmar pruebas, detener servidor, retirar fixtures, limpiar solo tipos dev generados y repetir build final; registrar resultados finales y detener E06.2.

## Registro histórico E06.1 (conservado)

Fecha: 25/10/2026, America/Cayenne. Alcance exclusivo E06.1.

## Fase actual
**E06.1 completada: fases 0–3 de preparación, diagnóstico y baseline. E06.2 no iniciada.** Informe final en E06-ANALISIS.md. Cambios anteriores preservados; checkpoints inferiores son históricos.

## Objetivo y restricciones
Diagnóstico responsive/accesible y baseline previo a correcciones. No modificar código funcional, dependencias, .env, servicios reales, migraciones/seed/cron, uploads, mensajes, commit/push/deploy ni E02/E05/E06.2.

## Archivos modificados
E06-ESTADO.md, E06-ANALISIS.md, tests/e06-layout.spec.cjs, tests/e06-playwright.config.cjs, docs/audits/sec01-tools/verify-e06.cjs y e06-network-guard.cjs. Evidencias JSON/log/PNG en output/e06. Sin modificaciones funcionales ni cambios al runner/contratos E01.

## Evidencia y avances
Confirmados: dos columnas en los 16 casos; variantes CSS ausentes, tarjetas 600 px en escritorio; skeleton +44 px; badge móvil recortado; tarjetas fuera de Tab; carrito sin nombre o nombre “2”; contrastes insuficientes; pulse bajo reduced-motion y carga sin status/busy. Modal observado y reservado a E05. Matriz de ocho viewports, prioridades, propuestas mínimas y límites en E06-ANALISIS.md.

## Pruebas/fallos
**Baseline final: 31 pruebas, 22 rojas y 9 verdes**, 0 omitidas/flaky/pageerror. Rojas intencionales de defectos pendientes, sin fabricar fallos. Lint exit 0 con cinco warnings anteriores; TypeScript exit 0; diff --check exit 0. Preflight de 85 hashes y seis transportes denegados aprobado. Probes de rutas 451 aprobados antes del navegador. Dos errores de arranque del launcher y dos selectores de fixture iniciales resueltos, evidencia preservada. Sin bloqueo de infraestructura pendiente. Build 33/33 y suite 133/133 siguen siendo antecedentes E01, no ejecuciones nuevas E06.

## Próxima acción exacta
Leer E06-ANALISIS.md y output/e06/baseline.json; revisar alcance propuesto R01–R03/A01–A06 y obtener autorización independiente para E06.2. No corregir automáticamente ni iniciar E02/E05. Servidor propio detenido; no ejecutar npm run dev en raíz. Para repetir diagnóstico usar preflight/server/browser de verify-e06.cjs con probes 451 previos, nunca conexiones reales.

## Riesgos pendientes
Defectos documentados sin corregir; no se certifica conformidad WCAG. Limitado a Chrome/DPR1/fixtures, sin lector de pantalla ni móvil físico. Aislamiento a nivel de proceso para artefacto conocido, no firewall del sistema. Separación de entornos pospuesta; servicios reales no utilizados. Publicación no autorizada.

## Checkpoint fase 0 completada — baseline preparado
E00/E01 y fuentes revisados. Se reutiliza build E01 y sus 85 hashes verificados, sin alterar runner/contratos E01 ni recompilar CSS. Launcher verify-e06.cjs y preload e06-network-guard.cjs bloquean conexiones salientes, DNS remoto y rutas entrantes no permitidas (incluidas todas las APIs y optimizador). Se permite resolver literalmente 127.0.0.1 para bind sin DNS real. Seis pruebas de transporte denegado aprobadas; probes HTTP comprobaron 451 antes de handlers para sesión, optimizador y admin, y HTML público 200. Evidencia preflight.json/server-route-probes.json.

Dos fallos de infraestructura resueltos antes de navegador: escape de ruta Windows en NODE_OPTIONS y lookup numérico durante bind. Logs conservados. Aislamiento de proceso verificado para estos caminos; no es firewall del SO. Variables sintéticas, sin credenciales ni .env en copia. APIs y todas las imágenes simuladas en browser, rutas externas/WebSocket/service workers bloqueados.

Archivos añadidos: tests/e06-layout.spec.cjs, tests/e06-playwright.config.cjs, dos herramientas E06 y este estado. Próxima acción exacta: ejecutar verify-e06.cjs browser (24 pruebas iniciales), revisar JSON/capturas y separar defectos reales de fallos de fixture. No corregir aplicación. Servidor propio activo en sesión 41454, puerto 3106; detener al cerrar.

## Checkpoint fases 1 y 2 completadas
16 mediciones (dos rutas × ocho anchos): siempre dos columnas; tarjetas 136/163,5/171/352/472/600/600/600 px; gap 16, cajas de imagen cuadradas, sin overflow horizontal documental. CSS compilado contiene regla de dos columnas/gap, no las variantes tablet/escritorio. Skeleton 44 px más alto que tarjeta; títulos largos truncados; badge VENDIDO recortado en móvil con precio sintético normal 12500. Capturas 320/390/1280/1920 guardadas; revisadas visualmente 320 y 1280.

Teclado omite todas las tarjetas; div sin rol y tabindex -1. Enlace carrito vacío; axe confirma link-name y contraste insuficiente en categoría rosa y VENDIDO. Foco nativo presente en enlaces/botones existentes; controles principales 40 px, no se declara fallo por ser menores a 44. Pulse permanece con reduced-motion y falta semántica de carga. Modal registrado para E05: sin dialog/foco inicial/Escape, indicadores de 8 px. No corregido.

Baseline inicial 24: 17 rojas/7 verdes; dos rojas eran selectores de fixture que incluían next-route-announcer (alert fuera de main), no defectos de E01. Corregido alcance a main sin relajar contrato. Añadidas siete pruebas de clipping móvil y nombre de carrito con contador. Corrida final de 31 en curso. Lint y TypeScript exit 0 (cinco warnings previos). Próxima acción exacta: revisar baseline final y logs de aislamiento, escribir E06-ANALISIS.md con matriz/prioridades/propuestas, detener servidor propio y cerrar E06.1 sin E06.2.

## Checkpoint fase 3 y cierre E06.1
Baseline final 22 rojas/9 verdes, sin errores de fixture pendientes. Errores/reintento por Enter/vacío de E01 pasan; las rojas se conservan como aceptación futura. Registrados 31 informes de red, ningún pageerror y ningún egreso del proceso servidor activo. Servidor propio de sesión 41454 detenido con Ctrl-C (exit 1 de parada intencional). No quedaron fixtures de rutas nuevas ni se modificó el build. Informe final incluye matriz responsive, nueve hallazgos de accesibilidad/layout agrupados, evidencia, propuestas, pruebas, aislamiento y próximos pasos. Verificación final de hashes/enlaces/whitespace registrada en output/e06/final-verification.json. Trabajo detenido al finalizar E06.1.
