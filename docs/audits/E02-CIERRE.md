> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E02 — Cierre documental y traspaso a E03

Fecha: 27/10/2026 · America/Cayenne. Etapa: **E02.5 completada; E02 cerrada en su alcance autorizado. E03 y E04 no iniciadas.**

## Alcance y fuentes de autoridad

Cierre documental de los resultados aprobados E02.1–E02.4, sin implementación ni nuevas ejecuciones. Prevalecen este cierre y los encabezados E02.5 de [E02-ESTADO](../archivo/auditorias/E02-ESTADO.md) y [E02-CONTINUIDAD](../archivo/auditorias/E02-CONTINUIDAD.md). Los bloqueos, pendientes de regresión y propuestas de reanudación inferiores son históricos, incluidos los de [E02-IMPLEMENTACION](../archivo/auditorias/E02-IMPLEMENTACION.md); no reabren E02.

Fuente final: [summary.json de E02.4-U](../../output/e024/resume-4/summary.json). Su campo `e025Started: false` describe el momento del cierre técnico anterior, no este cierre documental. No se modifica esa evidencia. Se consultaron AGENTS.md, package.json, estructura/configuración y documentación existente, y se revisó Git: 24 archivos rastreados modificados y numerosos archivos sin seguimiento preexistentes. No atribuir todo ese trabajo a E02 ni restaurarlo en bloque.

## Resultados y decisiones consolidadas

| Etapa/superficie | Resultado aprobado |
|---|---|
| E02.1 | Diagnóstico y baseline conservados en [E02-ANALISIS](../archivo/auditorias/E02-ANALISIS.md). Sus defectos rojos históricos no equivalen a regresiones actuales pendientes. |
| Tarjetas, E02.2 | `ProductoCard.tsx`: variantes por ancho 192/256/320/384/480/640/768 y `sizes` según grilla 2/3/4, padding y ancho máximo. Encaje contain, sin recorte ni segunda optimización Next. Helper `lib/cloudinary-utils.ts` con reconocimiento exacto de Cloudinary; conservación de URLs no transformables. |
| Errores, E02.2-C/E02.3-A/B | Foto → `public/product-placeholder.svg` → texto accesible si también falla. Sin bucles de reintentos; spinner termina ante error. Estado aislado por producto/índice/URL, protección ante eventos tardíos y navegación vacía. Fallback extendido al zoom. |
| Modal, E02.3-B | `ProductoModal.tsx`: `ResizeObserver` mide antes de asignar `src`; caja interior descontando padding × DPR, Cloudinary `c_limit`, WebP q85, sin ampliar originales pequeños ni inventar descriptores srcset de encaje. |
| Zoom, E02.3-B | WebP q95, caja visible × `max(2, DPR)`, solo al activarse; sin precargar original ni siguientes fotos. Cambio de foto solicita el zoom actual; reapertura/cambio de producto reinicia cerrado. URLs con query, firmas o transformaciones previas se conservan. |
| Fuentes, E02.4-U | Manrope/Inter renombradas a `Manrope-variable.ttf`/`Inter-variable.ttf` y rutas `src` actualizadas en `app/fonts.ts`. Binarios, SHA-256, licencias, pesos, estilos y Pacifico conservados. En navegación fría del build aislado sin routing HTTP: una solicitud/respuesta 200 por familia; preload y CSS resuelven la misma URL; tres fuentes cargadas y cero solicitudes adicionales por `document.fonts.load`. |

Se mantienen presets WebP q80/q85/q95 según superficie. `f_auto`, `q_auto`, ahorro CDN y comparación perceptual de codecs siguen siendo recomendaciones a evaluar con evidencia equivalente y alcance separado; no requisitos pendientes para cerrar E02.

## Validación aprobada que se hereda

| Evidencia | Resultado y alcance |
|---|---|
| E02.4-U, `resume-4/summary.json` | Build protegido único de esa continuación: **exit 0, 33/33**. TypeScript y ESLint focalizado: exit 0. Aviso previo middleware/proxy sin cambios. |
| E06 | **78/78 casos únicos**: 54 anteriores + 24 pendientes completados; sin reintentos. No equivale a repetir 78 casos después del cambio de nombres de fuentes. |
| E02 | **100/100**: cloudinary-utils 32; e022b-product-card 23; e022c-product-card 10; e023a-product-modal 10; e023b-product-modal 25. Cero fallos funcionales. Error de sintaxis del lanzador corregido antes de iniciar pruebas, sin repetirlas. |
| Integración anterior E02.4-R | Matriz Next producción **6/6**, E01 **21/21**; no repetidas en E02.4-U. E01 excluye `unmount discards` por fixture ausente; `modal diagnostics` queda fuera de E06 por alcance E05. |
| Integridad registrada en E02.4-U | [Checkpoint activo](../../output/e024/resume-4/source-checkpoint.json): 93 entradas comprobadas entonces en workspace/copia, guards preservados. `before.json` y checkpoints anteriores conservan historia. Servidor propio detenido y puerto 3106 ECONNREFUSED según ese registro; no se volvió a consultar en E02.5. |

Evidencia tipográfica: [font-verification.json](../../output/e024/resume-4/font-verification.json), [fonts-cache.json](../../output/e024/resume-4/fonts-cache.json), y evidencia original en `output/e024/resume-3/`. Para una futura validación autorizada del artefacto actual, la referencia es `output/e024/resume-4/run-existing.cjs`; no ejecutar desde este checkpoint.

## Limitaciones, riesgos y pendientes fuera de alcance

Las pruebas usan Chrome aislado y servicios/imágenes sintéticos. Las focalizadas incluyen CSS mínimo/adaptadores; la matriz Next aporta integración aislada, no tráfico productivo. Routing HTTP desactiva caché en los fixtures que lo usan; la verificación final de fuentes sí se realizó sin ese routing. No comparar bytes o tiempos de fixtures distintos como ahorro demostrado. No se certifican Core Web Vitals productivos, calidad/compresión CDN real ni ausencia global de duplicados. Baseline obsoleto y SQL/PGlite fueron excluidos de la regresión final.

| Pendiente/riesgo | Evidencia y prioridad de seguimiento | Próximo tratamiento |
|---|---|---|
| Miniaturas de administración/ventas | IMG05/IMG04 del diagnóstico; fuera del alcance cerrado. Posibles candidatos excesivos. Prioridad/esfuerzo a delimitar, sin nueva medición. | Alcance independiente sobre `app/admin/page.tsx` y `app/admin/ventas/page.tsx`. |
| Carrito | Optimización de imágenes no incluida; `app/carrito/page.tsx` contiene trabajo previo que debe preservarse. Prioridad/esfuerzo por definir. | Autorizar revisión separada; mantener carrito invitado. |
| Editor de imágenes | IMG07; preview/exportación puede afectar resolución, rotación y transparencia. Prioridad/esfuerzo por definir, sin nueva auditoría. | Alcance independiente sobre `app/components/ImageEditor.tsx`; validar Blob/exportación antes de persistencia. |
| URLs conservadas y resize | URLs no transformables pueden conservar recursos grandes; resize continuo puede solicitar variantes adicionales. Riesgo residual aceptado del alcance E02. | Evaluar solo con evidencia y autorización específica, sin alterar firmas ni originales por inferencia. |
| Rendimiento real y formatos | No hay ahorro CDN/productivo cuantificado ni comparación perceptual equivalente. | Medición posterior autorizada; no bloquear cierre documental por estas limitaciones. |

## Checkpoint breve para E03 — sin iniciar auditoría

**Punto exacto de entrada:** `GET /api/productos/publico`, en `app/api/productos/publico/route.ts`. La lectura acotada confirma `findMany` de la categoría con hasta tres imágenes por producto, `count` paralelo, orden en memoria y `.slice(skip, skip + limit)`. Es el punto DB01/P2 ya documentado, no una nueva auditoría ni una medición de costo.

| Archivo/endpoint relacionado | Papel para delimitar E03 |
|---|---|
| `app/hooks/useCatalogo.ts` | Consume `GET /api/productos/publico?page=…&limit=…&categoria=…`; paginación, `pagination.hasMore`, cancelación y control de cargas. Preservar garantías E01. |
| `app/page.tsx`, `app/accesorios/page.tsx`, `app/components/ProductoGrid.tsx` | Consumidores y presentación del catálogo; preservar categorías, carga incremental y grilla de E06/E02. |
| `app/api/productos/route.ts` — `GET /api/productos` | Listado relacionado usado por administración/ventas; referencia de alcance, no incluir su refactor por inferencia. |
| `app/api/productos/[id]/route.ts` — `GET /api/productos/:id`; `ProductoModal.tsx` | Contrato de detalle relacionado; no adelantar E05 ni reducir imágenes sin comprobar portada y detalle. |
| `lib/prisma.ts`, `prisma/schema.prisma`, `lib/reserva-policy.ts` | Referencias de acceso a datos, modelo y `reservationTiming`; reservar su inspección específica para E03 autorizada. |
| `app/api/configuracion/categorias/route.ts` | Referencia de categorías configuradas; validaciones futuras deben conservarlas. |

Al recibir una instrucción explícita para E03: leer AGENTS.md, estos encabezados y la sección **E03 — Paginar dentro de PostgreSQL** de [plan de rendimiento](../archivo/seguimiento/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md), junto con DB01 y E03 en [plan E00](../archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md). Revisar status/diffs; delimitar primero una auditoría de la API pública y su consumidor. Proponer archivos, riesgos y verificación antes de implementar.

Contrato a preservar/evaluar entonces: disponibles primero (incluido estado vacío según lógica vigente), resto agrupado por fecha descendente; desempate estable por `id` propuesto, no implementado. Mantener `productos`, `pagination` (`page`, `limit`, `total`, `totalPages`, `hasMore`), portada, frescura de reservas, `no-store`, acceso público e invitados. Acotar parámetros y consultas sin N+1; no asumir índices eficaces sin plan de ejecución. El offset puede desplazarse ante cambios de disponibilidad. La metodología de base sintética/EXPLAIN y cualquier SQL requieren alcance futuro propio; no están autorizados por este cierre.

## Verificación documental E02.5 y parada

Solo se crean/modifican este cierre y los encabezados E02-ESTADO/E02-CONTINUIDAD. Historial y evidencias conservados. Cifras contrastadas con el resumen aprobado; rutas del traspaso identificadas mediante lectura acotada. No se ejecutaron build, TypeScript, ESLint, Playwright ni regresiones, por restricción expresa. Sin instalaciones, npm audit, lectura/modificación de .env, SQL/PGlite, migraciones, servicios reales, Cloudinary real, uploads, cron, WhatsApp, commit, push o deploy.

**Detenerse aquí. E03 preparada documentalmente, no iniciada; E04 no iniciada.**

## Anexo histórico de tipografías · incorporado el 13/12/2026

Transcripción de la guía de octubre. Las instrucciones y rutas de laboratorio corresponden a esa migración. Consultar la [guía actual](../referencias/TIPOGRAFIAS.md) para cambios nuevos.

### Reversión en octubre

Antes de migrar, guardar copias de `app/layout.tsx` y `app/globals.css` del árbol de trabajo actual: contienen cambios previos que no deben perderse mediante `git restore` indiscriminado. Si la migración falla, restituir solo los fragmentos tipográficos desde esas copias, retirar el import de `./fonts` y volver a las declaraciones de Google y a las clases variables originales. La configuración original usa Black Ops One 400 (`--font-title`), Inter (`--font-body`) y Pacifico 400 (`--font-accent`), todos con `subsets: ['latin']` y `display: 'swap'`.

Las copias de esta migración están en `output/typography-20261026/layout.before.tsx.txt` y `output/typography-20261026/globals.before.css`. Compararlas antes de restaurar para no eliminar cambios futuros. El rollback restaura también la dependencia de Google durante el build y su bloqueo offline conocido. Después de retirar el import, `app/fonts.ts` deja de estar conectado al layout; los assets pueden conservarse para retomar la migración.

### Validación local

Desde la raíz, sin instalaciones:

```powershell
node node_modules/typescript/bin/tsc --noEmit --incremental false
node node_modules/eslint/bin/eslint.js app/layout.tsx app/fonts.ts
rg -n 'Black_Ops_One|Black Ops One|blackOps|--font-title|--font-accent' app --glob '*.tsx' --glob '*.ts' --glob '*.css'
```

La búsqueda de referencias de código queda vacía (`rg` devuelve 1 cuando no encuentra coincidencias). Los alias `.font-title` y `.font-accent` son intencionados y no cargan la familia anterior. ESLint actual no tiene parser CSS ni Markdown. La comprobación específica `node output/typography-20261026/verify.cjs` valida binarios/licencias y 12 casos de cascada/carga en Chrome, con peticiones abortadas y sin servidor. Usa únicamente dependencias existentes; requiere Chrome. No se repitieron E01/E06.

Para el build, usar únicamente `docs/audits/sec01-tools/verify-e021.cjs` en modo `build` con `E022_FINAL=1`, después de preparar la copia aislada `.next-sec01-validation` y un checkpoint que registre y revise los cambios tipográficos autorizados. El runner compara hashes del proyecto, la copia y `output/e022/source-checkpoint.json`: no regenerar ese checkpoint a ciegas ni desactivar las assertions. Conservar evidencia histórica antes de una nueva ejecución, ya que el runner escribe en `output/e022/build.log` y `build.result.json`. Mantener `e021-build-guard.cjs`, entorno sintético sin .env y servidor aislado detenido. Solo entonces ejecutar una vez:

```powershell
$env:E022_FINAL = '1'
node docs/audits/sec01-tools/verify-e021.cjs build
Remove-Item Env:E022_FINAL
```

No usar `npm run build` directo como sustituto del runner protegido. El build anterior falló al descargar fuentes de Google; el único build de esta migración terminó con exit 0. Los archivos locales eliminan la descarga de fuentes durante compilación. Para cambios posteriores hay que volver a verificar hashes y copia; no ejecutar a ciegas el script de preparación archivado, que compara específicamente con el baseline previo a esta migración.

Tras disponer de una sesión local aislada autorizada, comprobar en DevTools las familias realmente renderizadas, las tres clases y h1–h6, precios, botones e inputs; revisar saltos de línea a 320, 390, 768 y 1280 px y acentos españoles. Cambiar una familia altera métricas y puede cambiar los saltos aun conservando tamaños y espaciados. No levantar servicios reales para esta revisión.

### Resultado de esta entrega

- TypeScript ejecutado: exit 0.
- Lint relevante: exit 0, sin errores ni warnings finales (`app/fonts.ts`, `app/layout.tsx` y los dos scripts de evidencia). Se corrigió un warning inicial de variable no utilizada en el generador del informe.
- Referencias antiguas: cero en código activo; tampoco se importa `next/font/google`. CSS compilado contiene las tres variables nuevas y no contiene Black Ops One.
- Verificación específica: tres binarios auténticos, tres OFL completas, cobertura española, checksum SFNT y **12/12 comprobaciones de carga/cascada** con Chrome aislado. CSS no tipográfico preservado. No se ejecutaron regresiones E01/E06 ni servicios reales.
- Build protegido existente: **una ejecución, exit 0, 33/33 páginas**. Prisma Client se generó localmente como parte del script existente; no hubo migraciones ni consultas a bases de datos. Advertencia previa de Next sobre `middleware`/`proxy`, fuera de alcance.
- Integridad: 86 archivos previos contrastados antes de sincronizar; solo dos archivos funcionales existentes cambiaron, más `app/fonts.ts` y seis assets nuevos. Checkpoint actualizado a 93 archivos. Guards y runner sin modificaciones. Sin archivos .env en la copia.
- Después del build solo se actualizó documentación, incluido `app/fonts/README.md` dentro del checkpoint. Se conservó el checkpoint exacto del build en `output/typography-20261026/source-checkpoint.build.json`, se sincronizó ese README y se verificaron nuevamente los 93 hashes sin recompilar.
- Preflight inicial: no pudo leer el manifiesto ausente del build anterior fallido. No se desactivaron assertions. Después del único build, el preflight existente pasó con 93 archivos y seis transportes bloqueados.
- Log incremental del build: 17 instalaciones del guard, dos intentos salientes denegados y dos conexiones IPC loopback permitidas para compilación. No se habilitaron conexiones externas; la protección existente es de proceso, no un firewall del sistema.
- **E02.2 queda cerrada técnicamente** al resolver su bloqueo de build; conserva las validaciones funcionales previas. E02.3 no iniciada. La comprobación de fuentes es aislada, no una nueva regresión visual de toda la aplicación.
- Evidencia: `output/e022/build.log`, `build.result.json`, `preflight.json` y `source-checkpoint.json`; respaldos históricos y comprobaciones en `output/typography-20261026/`. La única descarga realizada fue la de los seis archivos autorizados; sin instalaciones, .env, cambios de guards, servicios, commit, push ni deploy.

E02.4-U (27/10/2026): los nombres locales Manrope-variable.ttf e Inter-variable.ttf sustituyen los nombres originales con corchetes; los archivos remotos de procedencia, bytes, licencias y configuración tipográfica se conservan.
