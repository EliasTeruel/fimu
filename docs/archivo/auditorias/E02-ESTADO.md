> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E02 — Estado recuperable

## Estado vigente — E02.5 completada; E02 cerrada — 27/10/2026

**Cierre documental completado, America/Cayenne. E02.1–E02.4 aprobadas en su alcance; E03 y E04 no iniciadas.** Este encabezado y [E02-CIERRE.md](../../audits/E02-CIERRE.md) prevalecen sobre todos los estados históricos inferiores, incluidos bloqueos, regresiones pendientes y «E02.5 no iniciada». Se conserva íntegra la evidencia histórica; no se reabren etapas por esas frases.

Consolidados tarjetas responsive, modal medido por caja/DPR, zoom bajo demanda, fallback foto → placeholder → texto y corrección de duplicación de Manrope/Inter en el build aislado. Resultados heredados de `output/e024/resume-4/summary.json`: **build 33/33, E06 78/78 únicos (54 + 24), E02 100/100**; TypeScript/lint focalizado exit 0. No se ejecutaron nuevas verificaciones funcionales en E02.5. Los resultados aislados no certifican ahorro CDN, calidad real ni ausencia global de duplicados.

Fuera de alcance: miniaturas administración/ventas, carrito y editor de imágenes; riesgos y seguimiento en el cierre. Checkpoint técnico activo conservado: `output/e024/resume-4/source-checkpoint.json` (93 entradas verificadas en E02.4-U, no revalidadas aquí).

**Siguiente entrada, solo con instrucción E03:** `app/api/productos/publico/route.ts`, `GET /api/productos/publico`, junto con `app/hooks/useCatalogo.ts`; mapa y contrato en [checkpoint de cierre](../../audits/E02-CIERRE.md#checkpoint-breve-para-e03--sin-iniciar-auditoría). Trabajo previo preservado. Solo documentación modificada; pruebas, build, servicios y operaciones prohibidas no ejecutados. **Detenerse.**

## Historial preservado — los apartados siguientes no son instrucciones vigentes

## Estado vigente — E02.4-U, cierre técnico — 27/10/2026

Corrección autorizada aplicada: Manrope-variable.ttf e Inter-variable.ttf y únicamente sus rutas src en app/fonts.ts. Binarios/SHA-256, licencias, pesos, variables, Pacifico y estilos conservados. docs/TIPOGRAFIAS.md y app/fonts/README.md reflejan nombres locales definitivos y mantienen procedencia original.

**Duplicación corregida en el build aislado:** navegación fría sin routing HTTP, **Manrope 1 / Inter 1 / Pacifico 1 request y response 200**; preload y CSS resuelven exactamente la misma URL por familia, tres fuentes cargadas, hashes de cuerpos conservados, document.fonts.load añade cero solicitudes. Evidencia original preservada en resume-3; validación nueva en resume-4/font-verification.json y fonts-cache.json/jsonl. No se afirma ausencia global de duplicados ni ahorro CDN/productivo.

**Build protegido único: exit 0, 33/33**; TypeScript y ESLint focalizado app/fonts.ts: exit 0. Advertencia previa middleware/proxy sin cambios. Prisma generate local del script habitual, sin SQL; la copia aislada no contiene archivos de entorno. **E06: 78/78 casos únicos aprobados** (54 anteriores + exactamente 24 pendientes, sin reintentos). **E02: 100/100** en las cinco suites vigentes: cloudinary-utils 32/32; e022b-product-card 23/23; e022c-product-card 10/10; e023a-product-modal 10/10; e023b-product-modal 25/25. Sin fallos funcionales. Un error de sintaxis del lanzador antes de iniciar tests se corrigió una vez; no hubo pruebas repetidas. Baseline obsoleto y SQL/PGlite excluidos; E01 y matriz Next completa no repetidas.

Checkpoint anterior output/e024/source-checkpoint.json preservado. **Checkpoint activo: output/e024/resume-4/source-checkpoint.json**, 93 entradas comprobadas en workspace/copia; before.json conserva nombres/hashes originales y guards, intactos. Para preflight/servidor del artefacto actual usar el adaptador resume-4/run-existing.cjs; los checkpoints históricos describen nombres antiguos. Servidor propio detenido y puerto 3106 ECONNREFUSED.

**E02.4 cumple el cierre técnico del alcance autorizado; sin regresiones pendientes de esta etapa. E02.5 no iniciada.** Se mantienen límites de laboratorio y recomendaciones de formatos ya documentadas: rendimiento real, CDN/f_auto/q_auto y comparación perceptual de codecs no certificados ni convertidos en requisitos nuevos. Resultados completos: output/e024/resume-4/summary.json. Cualquier etapa posterior requiere alcance propio.

## Estado vigente — E02.4-R, matriz aprobada; cierre pendiente — 27/10/2026

La aserción incorrecta de resolución fue sustituida por comprobaciones de currentSrc/candidato, descriptores srcset, metadatos WebP del buffer, geometría CSS, DPR y dimensión natural corregida por densidad. Las otras assertions permanecen. Solo se cambiaron la prueba y su configuración de evidencia; aplicación, copia aislada y guards intactos (93 hashes verificados).

- Caso focalizado 390/DPR1: **1/1 aprobado**; después, cinco casos pendientes: **5/5 aprobados**. Matriz total **6/6** con Next producción del build existente. Modal, navegación, zoom bajo demanda, cambio con zoom activo, cierre/reapertura, ausencia de URL, 404 y fallback terminal aprobados. Manrope/Inter/Pacifico cargadas en los seis casos. Cero pageerrors/errores de hidratación capturados.
- E01: **21/21 aprobados**; excluido `unmount discards`, que requiere ruta fixture ausente. E06: **54 casos aprobados registrados de 78 seleccionados**, ejecución interrumpida al detectar el hallazgo siguiente durante revisión de métricas; los otros 24 no tienen aprobación registrada. No hubo assertion fallida E06 antes de la interrupción. `modal diagnostics` excluido por alcance E05. Regresiones E02 no iniciadas por parada. SQL/PGlite, suites obsoletas y servicios reales excluidos.
- Nuevo hallazgo **P2 / evidencia de laboratorio**: dos entradas ResourceTiming para cada una de Manrope e Inter, en las seis combinaciones. URLs equivalentes con corchetes codificados y literales; cada entrada tiene encodedBodySize positivo. No se certifica ausencia global de duplicados. Causa exacta y comportamiento con caché normal pendientes; no se confirma defecto funcional ni tráfico duplicado de producción. La parada responde a este hallazgo de revisión, no a una assertion roja de la matriz.
- Evidencia nueva preservada en `output/e024/resume-1/`: focused/remaining, e01.json/log, e06.log, metrics-summary.json y final-integrity.json. Runner existente reutilizado mediante adaptador de evidencia, sin cambiar el archivo del runner ni guards. Preflight nuevamente aprobado; servidor propio detenido.
- Build 33/33, TypeScript y lint anteriores conservan vigencia para la aplicación intacta; **no repetidos**, conforme E02.4-R. No se hicieron correcciones funcionales ni se inició E02.5.

E02.4 continúa **incompleta**: investigar duplicados tipográficos dentro del aislamiento, completar los 24 casos E06 sin aprobación y regresiones E02 en una reanudación autorizada. No repetir matriz/build sin cambios que lo justifiquen. Métricas y limitaciones detalladas en E02-IMPLEMENTACION.

## Estado vigente — E02.4 detenida por fallo de prueba — 27/10/2026

Este bloque prevalece sobre los estados históricos. E02.2/E02.3-A/E02.3-B preservadas. E02.4 iniciada y **no completada**; E02.5 no iniciada. No se modificó código de aplicación.

- Build protegido: **única ejecución, exit 0, 33/33 páginas**, Next 16.4.3. Evidencia nueva: `output/e024/build.log`, `build.result.json`, `source-checkpoint.json`. Los 93 archivos del checkpoint anterior se compararon antes de sincronizar exclusivamente `app/components/ProductoModal.tsx` y `lib/cloudinary-utils.ts`. Guards intactos, hashes registrados. Advertencia previa sobre middleware deprecado.
- Preflight: exit 0, 93 hashes coincidentes; seis transportes bloqueados y ausencia de archivos de entorno en la raíz aislada. El build ejecutó Prisma generate local, no SQL. La configuración existente de Prisma llama dotenv: registró cero variables cargadas; no había archivo .env en la copia y no se consultó el .env del workspace.
- TypeScript `--noEmit --incremental false`: exit 0. ESLint completo: exit 0, cero errores/cinco warnings previos (ImageEditor, Navbar, browser-fixtures ×2 y middleware Supabase). Lint focalizado posterior de las dos pruebas nuevas y runner: exit 0.
- Integración Next de producción: **0 aprobadas, 1 fallida, 5 no ejecutadas**, `maxFailures: 1`, sin reintentos. Falló la primera aserción de resolución de tarjeta a 390 px/DPR1. `naturalWidth` reportó 171, mientras que el buffer WebP recibido mide 192×192: el DOM corrige la dimensión natural según la densidad de `srcset`. Es un defecto de la nueva prueba, no evidencia de fallo funcional. Registro: `output/e024/integration.json`, `matrix-390-1.json`, contexto en `output/e024/browser/`.
- Métrica parcial comprobada: una solicitud de imagen inicial, WebP q80, 192×192, **2016 bytes de payload sintético**. No es tráfico de cable/CDN. Cero pageerrors o errores de hidratación capturados hasta el fallo; no certifica el recorrido completo. No se alcanzaron snapshots ResourceTiming, modal, zoom, fallback, fuentes ni los otros cinco escenarios.
- Conforme a la instrucción de detenerse ante un fallo, no se ejecutaron regresiones E01/E06/E02 adicionales, comparación de codecs ni repeticiones. Quedan pendientes navegación, cierre/reapertura, zoom activo, tres fuentes, escenarios negativos, transparencia, resto de matriz y métricas por fase. Servidor propio detenido. No se ejecutó ninguna prueba SQL, incluidas migraciones en PGlite.

Prioridad P2 / esfuerzo bajo: corregir la aserción de infraestructura en `tests/e024-integration.spec.cjs:76` para verificar candidato `currentSrc` y dimensiones del buffer, separándolos de `naturalWidth` corregido. Después autorizar reanudación focalizada de E02.4 y continuar pendientes solo si pasa. No repetir el build ya aprobado sin un cambio que lo justifique. Recomendaciones de formatos y límites en el nuevo bloque E02.4 de E02-IMPLEMENTACION.

## Estado vigente — E02.3-B completada — 27/10/2026

E02.2 y E02.3-A preservadas. E02.3-B implementada exclusivamente para imágenes del modal/zoom; E02.4 no iniciada. Este apartado reemplaza las indicaciones históricas de «E02.3-B no iniciada» que siguen abajo.

- Archivos: `app/components/ProductoModal.tsx`, `lib/cloudinary-utils.ts`, `tests/e023a-product-modal.test.cjs`, nuevo `tests/e023b-product-modal.test.cjs` y los dos checkpoints E02-ESTADO/E02-CONTINUIDAD.
- Imagen nativa con `object-contain`; `ResizeObserver` mide la caja antes de asignar `src`, sin descarga provisional. Modal: área interior descontando 32 px de padding, multiplicada por DPR y redondeada hacia arriba. `c_limit`, WebP q85; no recorte ni ampliación de originales pequeños. No hay descriptores srcset ficticios ni optimizador adicional.
- Para viewport 390/768/1280: cajas límite DPR1 **326×288 / 640×288 / 640×288**; DPR2 **652×576 / 1280×576 / 1280×576**. Son límites de encaje, no dimensiones intrínsecas: las fotos verticales/cuadradas requieren menos ancho.
- Zoom: caja visible × `max(2, DPR)`, WebP q95 y `c_limit`. En las pruebas con altura 800: **780×1600 / 1536×1600 / 2560×1600**, tanto DPR1 como DPR2. Conserva DPR superior a 2. Solo se monta al activarlo, sin precarga del original ni de imágenes siguientes. Al cambiar de foto pide solo el zoom actual; al cerrar vuelve al modal. Reapertura/cambio de producto reinicia zoom cerrado.
- Utilidad de reconocimiento E02.2 reutilizada sin modificar presets de otras superficies. URLs locales, externas, firmadas en ruta o transformadas conservadas; parámetros query conservados por cautela ante firmas. En estos casos no se puede limitar el tamaño de la URL guardada. Fallback foto → placeholder → texto también aplicado al zoom, con estado aislado por producto/índice/URL.
- Validación final: `node --test tests/e023a-product-modal.test.cjs tests/e023b-product-modal.test.cjs` **35/35** (10 regresión A + 25 B); matriz 18 casos, navegación con zoom activo, cerrado/reabierto, 404/placeholder, conservación de URLs, ausencia de precargas y solicitudes simultáneas duplicadas. Evidencia: `output/e023b-tests-complete.log`. Intentos previos detectaron una asignación incorrecta de zoom y selectores del fixture mal codificados; corregidos sin reducir assertions.
- TypeScript `--noEmit --incremental false` y ESLint de ambos archivos funcionales y ambas pruebas: **exit 0**, sin warnings. Sin build ni regresiones completas E01/E06 por instrucción explícita.
- Límites: React/componente reales y CSS mínimo en Chrome, imágenes SVG sintéticas que emulan encaje, solicitudes respondidas en memoria o abortadas, APIs simuladas, WebSockets cerrados y service workers bloqueados. No certifica integración de la app, compresión/nitidez CDN real ni ahorro de bytes. Routing desactiva caché HTTP: volver a una variante desmontada puede solicitarla otra vez en este fixture; en uso normal depende de caché del navegador/CDN. No se mantiene una caché de blobs ni se fuerza lectura del original. Resize continuo puede solicitar nuevas medidas; no se precargan variantes. Guards/checkpoints anteriores intactos.
- Siguiente etapa: E02.4 solo mediante instrucción posterior para integración y comparativas equivalentes. **Detenerse aquí.**

Fecha del checkpoint: 27/10/2026, America/Cayenne. **E02.2 cerrada técnicamente. E02.3-A/IMG03 completada; E02.3-B no iniciada.** Continuidad y próxima acción vigentes: [E02-CONTINUIDAD.md](E02-CONTINUIDAD.md). Último build aprobado anterior a E02.3-A; apartados inferiores conservan el historial.

## E02.3-A — IMG03, carga del modal — 26/10/2026

- `ProductoModal.tsx`: carga/error por producto, índice y URL mediante instancia con key; foto → placeholder local → texto accesible, sin reintentos automáticos. Spinner termina ante error; navegación vacía protegida. Presets, resoluciones y render del zoom conservados; cambios previos E01/E06/E02.2 y tipografías preservados.
- Nuevo `tests/e023a-product-modal.test.cjs`: **10/10** con `node --test tests/e023a-product-modal.test.cjs`; foto válida, 404, URL ausente/vacía, placeholder fallido, eventos tardíos load/error al navegar, cambio de producto/URL, reapertura, ausencia de solicitudes repetitivas y URL original del zoom. Primer intento 9/10 por superposición en CSS mínimo del fixture; corregido el fixture, repetición 10/10.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: **exit 0**. Límites: React y modal reales en Chrome, adaptador nativo para eventos de Next Image y CSS mínimo; no integración Next completa ni validación visual general. Solicitudes interceptadas en memoria, APIs simuladas, WebSockets cerrados y service workers bloqueados; sin servicios reales.
- Solo pruebas focalizadas y TypeScript: sin lint, build, auditorías, regresiones completas ni demás operaciones restringidas. **Detenerse; E02.3-B no iniciada.** Los apartados siguientes conservan el historial previo.

## Migración tipográfica completada — 26/10/2026

- Descargados exclusivamente los seis archivos autorizados desde `google/fonts`: Manrope variable 200–800, Inter variable 100–900, Pacifico regular 400 y sus tres licencias OFL 1.1. Binarios y licencias originales bajo `app/fonts/{manrope,inter,pacifico}/`; procedencia y hashes en `app/fonts/README.md`.
- Carga central en `app/fonts.ts` mediante `next/font/local`; conexión en `app/layout.tsx`; reglas semánticas y alias `.font-title`/`.font-accent` en `app/globals.css`. Manrope en h1–h6, incluido el producto con clase heredada `font-body`; Inter en precios/controles; Pacifico disponible para decoración. Black Ops One retirada del código activo. Componentes, negocio y optimizaciones previas intactos.
- Guía actualizada: [../TIPOGRAFIAS.md](../../referencias/TIPOGRAFIAS.md), con código real, rutas, sustitución de cada familia, pesos, cuarta fuente, rollback y validación.
- TypeScript **exit 0**; lint relevante **exit 0 sin warnings finales**; referencias antiguas/Google **cero**. Tres checksums SFNT y licencias verificados; cobertura española y **12/12 casos Chrome de fuentes/cascada** sin servidor y con red bloqueada. No se repitieron E01/E06.
- **Único build autorizado de esta continuación: exit 0, 33/33 páginas generadas.** Runner `E022_FINAL=1 node docs/audits/sec01-tools/verify-e021.cjs build`, guards originales y entorno sintético. Aviso previo `middleware`/`proxy` sin modificar infraestructura. Prisma generate local únicamente, sin migraciones ni bases de datos.
- Integridad: 86 archivos anteriores contrastados, checkpoint ampliado a 93; copia sincronizada solo con dos archivos funcionales existentes, `app/fonts.ts` y seis assets. Preflight previo no completó por manifiesto ausente tras el build histórico fallido; preflight posterior aprobado (93 archivos y seis transportes bloqueados). No se desactivaron assertions. Log del build: dos intentos salientes denegados, dos IPC loopback permitidos; guard de proceso, no firewall del SO.
- Evidencia nueva: `output/e022/build.log`, `build.result.json`, `preflight.json`, `source-checkpoint.json`; respaldos históricos, verificación y hashes en `output/typography-20261026/`. Los apartados posteriores describen la historia previa y su bloqueo ya resuelto; no representan el estado actual del build.
- Tras compilar se actualizó únicamente documentación: README de fuentes sincronizado y registrado en el checkpoint; checkpoint exacto del build preservado en `output/typography-20261026/source-checkpoint.build.json`. Integridad final de los 93 archivos y guards confirmada sin repetir el build.
- **E02.2 cerrada técnicamente.** Límite: comprobación tipográfica aislada, sin repetir regresión visual de aplicación completa. E02.3/IMG03 pendiente de autorización independiente. Detenerse.

## Seguimiento tipográfico inicial — histórico, bloqueo resuelto arriba

- Inspección acotada completada: configuración Next/layout/CSS, referencias tipográficas, estado/diff previo y documentos E02. No se modificó código ni se alteraron los cambios anteriores.
- **Migración Manrope/Inter/Pacifico local bloqueada por archivos faltantes.** `app/fonts/` solo contiene README; las cachés de builds contienen WOFF2 de las familias anteriores, sin Manrope ni un conjunto fuente/licencias preparado para incorporar. No se descargaron binarios ni se sustituyeron familias por alternativas.
- Nueva guía: [../TIPOGRAFIAS.md](../../referencias/TIPOGRAFIAS.md), con estado vigente, seis archivos requeridos (tres TTF y sus tres OFL), procedencia oficial, configuración local propuesta, sustitución manual, pesos, cuarta familia, rollback y validación protegida. Los ejemplos pendientes no se presentan como implementación activa.
- TypeScript `node node_modules/typescript/bin/tsc --noEmit --incremental false`: **exit 0**. Comprobación de referencias: Black Ops One continúa en `app/layout.tsx`; su eliminación depende de completar la migración. Lint no aplicable: solo Markdown, sin soporte en ESLint actual. No hay pruebas específicas de familias; no se repitieron E01/E06.
- **Build no ejecutado en este seguimiento**, porque no se cumplió la condición de disponer de las fuentes locales. Último resultado se mantiene: **exit 1 en E02.2-D** por descargas Google Fonts fallidas. No se declara E02.2 cerrada. Guards, copia aislada y evidencia histórica intactos.
- Próximo paso: aportar los archivos y licencias enumerados en la guía, aplicar la configuración local y preparar copia/checkpoint revisados antes de una sola ejecución del build aislado existente. No iniciar E02.3.

## E02.2-D — Validación final

- Alcance exclusivo: IMG01/IMG02/IMG06/IMG08. Fuentes funcionales intactas durante D: 86 hashes coinciden con el checkpoint; frente a E06 solo cambiaron previamente `ProductoCard.tsx`, `cloudinary-utils.ts` y el nuevo placeholder.
- A/B/C **65/65**, contratos del helper **2/2**, TypeScript **exit 0**. Lint final **0 errores/5 warnings previos**; corregido únicamente el encabezado CommonJS de la prueba C. Lint acotado de tooling posterior **exit 0**. No se repitieron pruebas aprobadas al retomar.
- Catálogo real aislado **8/8**: 390/768/1280/1920 × DPR1/2; cada caso incluye foto válida, 404, ausencia y placeholder fallido (**32 escenarios**). E01 **21/21**, excluido el caso que requiere `/e01-test`; E06 **77/78** inicialmente y el único timeout de captura a 320 px **aprobado al repetirlo solo**, sin cambiar assertions.
- Único build ejecutado: **exit 1**, no puede descargar Black Ops One/Inter/Pacifico desde Google Fonts. No repetido ni corregido fuera de alcance. Regresión completada en desarrollo webpack con fuentes de respaldo; solo HMR local habilitado, APIs/imágenes sintéticas y proveedores bloqueados. Servidor detenido, puerto 3106 cerrado.
- Evidencia: `output/e022/final-results.json`, logs y matriz de catálogo; explicación y límites en [E02-IMPLEMENTACION.md](E02-IMPLEMENTACION.md). No se declara build verde ni cierre técnico completo. IMG03 permanece pendiente de E02.3; no se modificaron modal, zoom, carrito, admin ni editor.

## E02.2-C — Placeholder y recuperación (IMG02)

- Archivos: `app/components/ProductoCard.tsx`, nuevo `public/product-placeholder.svg`, nuevo `tests/e022c-product-card.test.cjs` y este estado. E02.2-A/B preservadas; sin cambios en modal, zoom, carrito, administración ni editor.
- Placeholder SVG local en blanco/gris, sin variantes Cloudinary. Recuperación foto → placeholder → texto accesible si también falla el asset; sin reintentos. Estado reiniciado por ID de producto/URL; caja cuadrada, object-contain, alt, prioridades y srcset/sizes de fotografías conservados.
- `node --test tests/e022c-product-card.test.cjs tests/e022b-product-card.test.cjs`: **33/33** (10 nuevos + 23 anteriores). Verificados foto válida, ausencia/URL vacía, URL inválida, 404 local/Cloudinary, placeholder fallido, cambio de producto/URL, ausencia de solicitudes repetitivas y responsive.
- `node node_modules/typescript/bin/tsc --noEmit --incremental false`: **exit 0**. Chrome con React real y solicitudes interceptadas en memoria; sin servidor ni servicios reales. Límites: CSS compilado existente requerido, sin app completa, CDN real ni otros navegadores. Sin lint/build ni regresión general por alcance explícito. E02.2-D no iniciada.

## E02.2-B — Catálogo responsive (IMG01/IMG08)

- Archivos: `app/components/ProductoCard.tsx`, función adicional `productCardImage` y constante de sizes en `lib/cloudinary-utils.ts`, nuevo `tests/e022b-product-card.test.cjs` y este checkpoint. E02.2-A y cambios anteriores preservados; grilla, modal, zoom, carrito y administración sin modificaciones en esta tarea.
- `img` nativo con srcset explícito: 192/256/320/384/480/640/768w, Cloudinary `c_scale` por ancho únicamente, WebP calidad 80, sin optimizador Next. Mantiene proporción, caja cuadrada y object-contain; no etiqueta el ancho de una caja fit como ancho intrínseco. Conserva prioridad de las primeras cuatro y lazy posterior.
- Sizes conforme grilla 2/3/4 y ancho máximo 1280: incorpora también padding `sm` desde 640, omitido en la propuesta inicial; 390→171px, 768→229,328px, 1280/1920→292px. URLs externas/locales, firmadas o ya transformadas conservadas sin descriptores ficticios.
- `node --test tests/e022b-product-card.test.cjs`: **23/23**, incluidos 20 casos Chrome (390/768/1280/1920 y 639/640/767/1023/1024/1279 × DPR1/2), con tres proporciones sintéticas cada uno. Comprueba srcset/sizes/currentSrc, geometría real, contain, proporción y ancho del raster de cada descriptor. Selección observada DPR1/2: 390→192/384, 768→256/480, 1280/1920→320/640. Tres solicitudes de imagen por caso, sin duplicados.
- Regresión acotada: `node --test --test-reporter=dot tests/cloudinary-utils.test.cjs` **32/32** y los dos contratos del helper de E02.1 con filtro `--test-name-pattern='preset contract|non-Cloudinary hostname'` **2/2**. TypeScript: `node node_modules/typescript/bin/tsc --noEmit --incremental false`, **exit 0**. Total **57 pruebas aprobadas**.
- Aislamiento: componente y grilla actuales renderizados en memoria, CSS compilado E06 existente; patrón de mocks Sharp/interceptación de E02.1 adaptado al escalado por ancho. Cada petición se responde en memoria o se aborta; WebSockets cerrados y service workers bloqueados. Sin servidor ni build. Límites: no hidratación de la app completa, CDN/calidad real ni otros motores. Sin dimensiones originales, c_scale puede ampliar originales pequeños; imágenes previamente transformadas no reciben variantes. El test requiere Chrome y el CSS aislado existente y falla si no están disponibles.
- Sin lint/build, Playwright general ni suite histórica por alcance explícito. Sin instalaciones, .env, servicios reales, migraciones, uploads, cron, mensajes, commit/push/deploy. IMG02 y E02.2-C no iniciadas.

## E02.2-A — Helper Cloudinary (IMG06)

- Alcance autorizado: `lib/cloudinary-utils.ts`, nuevo `tests/cloudinary-utils.test.cjs`, ajuste del contexto VM (`URL`) en `tests/e021-contracts.test.cjs` y este estado. Cambios anteriores preservados; ningún componente modificado en esta microtarea.
- Reconocimiento mediante URL, hostname exacto `res.cloudinary.com` y ruta `/<cloud>/image/upload/<asset>` HTTP(S). URLs externas/locales, inválidas o no admitidas se conservan. Versiones, escapes, query strings y fragmentos permanecen textualmente intactos.
- Transformaciones previas (incluidas cadenas, nombres y variables) y firmas se conservan sin añadir otro preset; llamadas repetidas son idempotentes. Criterio conservador: carpetas ambiguas como `c_catalogo` quedan intactas; dominios personalizados y otras rutas de delivery no se transforman.
- Verificación: `node --test --test-reporter=dot tests/cloudinary-utils.test.cjs` **32/32**; `node --test --test-name-pattern='preset contract|non-Cloudinary hostname' tests/e021-contracts.test.cjs` **2/2**; `node node_modules/typescript/bin/tsc --noEmit --incremental false` **exit 0**. Un caso de firma falló inicialmente y se corrigió antes de repetir las pruebas.
- Sin lint, build, Playwright ni suite general por alcance explícito. Sin instalaciones, servicios reales ni llamadas a Cloudinary. Los resultados de E02.1 que siguen son el baseline histórico, no una nueva ejecución.

## Fase y alcance

Auditoría y baseline exclusivamente locales. Sin modificaciones funcionales. Leídos AGENTS.md, skills seo-performance/testing-qa/Playwright, package/configuración, E00/E06/SEC01.3, fuentes y estado/diff Git. Cambios anteriores preservados; 85 hashes funcionales coinciden con E06 y copia aislada.

Entregable principal: [E02-ANALISIS.md](E02-ANALISIS.md), con inventario completo, flujo, baseline, matriz DPR, hallazgos priorizados, propuestas y límites.

## Archivos propios

- docs/audits/E02-ANALISIS.md y E02-ESTADO.md.
- tests/e021-images.spec.cjs, e021-images.config.cjs y e021-contracts.test.cjs.
- docs/audits/sec01-tools/verify-e021.cjs y e021-build-guard.cjs.
- output/e021: ocho baselines JSON, summary.json, resultados, defectos, logs, preflight/probes e integridad. Ningún fixture agregado a app/public.

## Resultados

- E02.1: **15 casos; 11 verdes y 4 rojos confirmados**, sin corregir: densidad de tarjeta a DPR2, placeholder ausente, spinner perpetuo tras 404 del modal y reconocimiento incorrecto de hostname en helper. Ocho recorridos completos: 390/768/1280/1920 × DPR1/2; primera carga, paginación, modal, cambio y zoom.
- Tarjeta 171/229,328/292/292 px, variante fija 400. Falta resolución a DPR2 desde 768. Modal 800 fijo, zoom URL guardada sin nuevo preset; miniaturas admin usan Next sin sizes y anuncian 100vw.
- Laboratorio: 21 solicitudes/899968 B de payload sintético por recorrido; cero duplicados de URL idéntica. Cero pageerrors normales. No son métricas productivas. ResourceTiming incluye imágenes iniciadas por preload/link e img.
- 94 pruebas Node previas aprobadas; no se repitió toda la suite 212. Lint cero errores/cinco warnings previos; typecheck exit 0; build aislado nuevo 33/33, exit 0. git diff --check sin errores.
- Servidor propio detenido. Fuentes funcionales intactas; build final sin rutas fixture. Verificación final: output/e021/final-verification.json.

## Aislamiento y desviación registrada

Navegador con APIs/raster en memoria, externos y WebSockets bloqueados, service workers deshabilitados; ninguna petición a imagen Cloudinary real. Guard de servidor bloquea seis transportes y handlers/API/optimizador/admin; probes 451. Entorno sintético sin leer/copiar archivos .env. Build guard permite únicamente IPC loopback del worker PostCSS al puerto explícito; proveedores siguen bloqueados. Es aislamiento de proceso, no firewall del SO.

**La suite histórica incluyó por error el test de SQL de migración en PGlite en memoria.** No afectó servicios ni datos reales, pero debió excluirse bajo la prohibición general del usuario. Se documentó y retiró ese caso del runner E02.1 para futuras ejecuciones. Las 94 aprobadas corresponden a esa corrida dentro de esta etapa.

Sin instalaciones/npm audit, servicios reales, uploads, cron, mensajes, commit/push/deploy ni cambios de .env. Primer ensayo confundió prefetch bloqueado con fallos y se corrigió su clasificación; build inicial bloqueó IPC y se ajustó solo ese canal. Sin relajar las cuatro assertions rojas. Límites: admin/editor inventariados estáticamente, sin calidad visual real/CORS/CDN/costos; LCP y suma de shifts son observaciones de laboratorio, no CWV productivos ni CLS de sesión.

## Próxima acción exacta

**Detenerse aquí.** El build offline de fuentes fue resuelto y validado en la continuación tipográfica autorizada, documentada al principio de este archivo. E02.2 cerrada técnicamente. No repetir verificaciones aprobadas sin cambios relacionados. E02.3/IMG03 requiere instrucción independiente; no iniciarla.

Para reproducir solo diagnóstico: verify-e021.cjs preflight → server → probes locales 451 → browser (o browser baseline para ocho casos verdes) → detener PID propio guardado en output/e021/server.pid.json. contracts no requiere servidor y sale 1 por defecto confirmado. Build solo con servidor detenido, copia aislada y guard. La suite completa roja es el baseline anterior a cualquier optimización.
