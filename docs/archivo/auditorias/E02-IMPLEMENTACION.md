> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E02.2 — Implementación y validación

## E02.4-S — Diagnóstico parcial, sin cambios funcionales — 27/10/2026

Estado vigente: **parada por fallo de instrumentación**, E02.4 incompleta. Build existente: preloads codificados y CSS literal de Manrope/Inter; ambas representaciones apuntan al mismo archivo/hash. Evidencia en `output/e024/resume-2/static-font-evidence.json`; no implica una sola solicitud HTTP. ResourceTiming original preservado, sin deduplicación destructiva ni afirmaciones de ahorro.

Experimento con red externa bloqueada y servidor aislado: error `Network.getResponseBody` al recuperar cuerpo tras navegación, exit 1. Los snapshots por contexto no se persistieron; no hay conteos dinámicos nuevos fiables ni diagnóstico concluido de routing/caché/document.fonts.load. Detención inmediata, sin repetir experimento ni ejecutar regresiones. P2 de infraestructura; propuesta: guardar eventos incrementalmente, manejar rechazos y esperar cuerpos antes de navegar, en una reanudación posterior. Sin defecto funcional confirmado ni clasificación A/B/C definitiva.

E06 **54/78 casos únicos aprobados**, 24 nombres pendientes inventariados en `e06-pending.json`; E02 no iniciadas. No repetidos matriz Next, E01, E06 aprobados, build, TypeScript ni lint. Preflight y cierre de integridad: 93 hashes, copia/guards intactos; servidor propio detenido y puerto 3106 rechazando conexiones. Informe completo: [E024-S-2026-10-27.md](../../audits/E024-S-2026-10-27.md). E02.5 no iniciada; no se declara rendimiento productivo ni ausencia global de duplicados.

## E02.4-R — Reanudación controlada — 27/10/2026

Sustituida únicamente la aserción errónea por validaciones de currentSrc y candidato exacto, siete descriptores w, metadatos del buffer WebP, caja DOM, object-fit, DPR y naturalWidth corregido. No se eliminaron las demás assertions. Configuración y prueba admiten E024_EVIDENCE_DIR para evidencia nueva; adaptador en output reutiliza el runner existente cambiando solo destino de evidencia en memoria. Sin modificaciones de aplicación, guards o copia aislada; 93 hashes verificados al cierre.

Caso focalizado 390/DPR1: 1/1. Resto de matriz: 5/5. En seis casos: modal/navegación/zoom/cambio con zoom/cierre/reapertura, URL ausente, 404 y texto accesible aprobados; Manrope, Inter y Pacifico cargadas, cero errores JS/hidratación capturados. E01 21/21; E06 interrumpido con 54 aprobaciones de 78 seleccionados, 24 pendientes, sin assertion roja antes de interrumpir. E02 no ejecutado después de la parada. Exclusiones: E01 unmount requiere fixture ausente; diagnóstico modal E06 reservado E05; SQL/PGlite y pruebas históricas obsoletas. No se repitieron build, TypeScript ni lint por instrucción explícita; build existente 33/33 vigente. Servidor propio detenido.

### Hallazgo que detuvo la reanudación

| Prioridad | Evidencia | Impacto, límites y remediación propuesta |
|---|---|---|
| P2, esfuerzo por determinar | En los seis snapshots iniciales ResourceTiming hay dos entradas de Manrope y dos de Inter con URLs equivalentes al decodificar corchetes. Cada Manrope declara 68860 B encodedBodySize/69160 B transferSize; cada Inter 468926/469226 B. Pacifico aparece una vez, 144870/145170 B. | No puede declararse ausencia global de duplicados. Investigar relación entre preload, URL CSS y routing antes de corregir. No hay defecto funcional confirmado ni medición de tráfico productivo; no se modificaron tipografías. |

Parada motivada por revisión de métricas mientras corría E06, no por un fallo de assertion. `output/e024/resume-1/e06.log` conserva 54 aprobaciones y salida interrumpida; no equivale a suite verde. Evidencia agrupada `metrics-summary.json`, originales focused/matrix-390-1.json y remaining/matrix-*.json. La caché HTTP está deshabilitada por routing y document.fonts.load se usa para comprobar carga: no atribuir aún la causa al código de la aplicación. Es una discrepancia reproducida en laboratorio que requiere investigación separada.

### Métricas comparables dentro de esta ejecución

Mismos originales deterministas, altura 800, mismo pipeline Sharp WebP, contextos nuevos. Cada fase inicial/modal/cambio/zoom/cambio con zoom/retorno del zoom produjo una solicitud de imagen: seis por recorrido válido; reapertura no produjo solicitud adicional en este ensayo. No hubo URLs idénticas repetidas dentro de las fases comprobadas ni q95 antes de abrir zoom; cero links de preload de imagen en snapshots iniciales. Esta conclusión no incluye las fuentes ni certifica caché CDN.

| Ancho / DPR | Tarjeta física / payload B | Modal cuadrado / B | Zoom vertical / B | Zoom horizontal con alpha / B |
|---|---|---|---|---|
| 390 / 1 | 192² / 2016 | 288² / 5946 | 780×1170 / 376118 | 780×390 / 79182 |
| 390 / 2 | 384² / 8464 | 576² / 49460 | 780×1170 / 376118 | 780×390 / 79182 |
| 768 / 1 | 256² / 3136 | 288² / 5946 | 1067×1600 / 784078 | 1536×768 / 394380 |
| 768 / 2 | 480² / 17606 | 576² / 49460 | 1067×1600 / 784078 | 1536×768 / 394380 |
| 1280 / 1 | 320² / 4834 | 288² / 5946 | 1067×1600 / 784078 | 2000×1000 / 753792 |
| 1280 / 2 | 640² / 45788 | 576² / 49460 | 1067×1600 / 784078 | 2000×1000 / 753792 |

Tarjeta q80, modal q85, zoom q95. No comparar diferencias entre columnas como ahorro de compresión: contenido, resolución y calidad difieren. Cambio a vertical del modal: 192×288/3842 B en DPR1 y 384×576/28940 B en DPR2. ResourceTiming inicial de tarjeta 390/DPR1 reporta 2316 B transferSize frente a 2016 B de payload; ese recargo de 300 B del navegador no es medición de paquetes en cable. Las métricas de cada recurso y fase están en JSON. Inspeccionado visualmente zoom 1280/DPR2: textura visible y región alpha sobre fondo negro; no comparación perceptual de codecs ni evaluación exhaustiva en fondos distintos.

Se mantienen límites y recomendaciones condicionadas de formatos del apartado anterior E02.4: sin medición Cloudinary/f_auto/q_auto, sin ahorro AVIF demostrado, sin Lighthouse/CWV ni comparación con fixtures históricos diferentes. **E02.4 no cerrada** por hallazgo tipográfico y regresiones pendientes; E02.5 no iniciada.

## E02.4 — Validación parcial y parada — 27/10/2026

Este apartado es vigente; los estados de build fallido y modal pendiente de los apartados históricos inferiores no describen el estado actual. Aplicación intacta en E02.4. Infraestructura nueva: `tests/e024-integration.spec.cjs`, `tests/e024-integration.config.cjs`; runner existente extendido con `E024_FINAL=1` para evitar sobrescribir checkpoints/logs E02.1/E02.2. Guards sin cambios.

Build único protegido aprobado, 33/33 páginas; preflight 93 hashes y seis transportes bloqueados. TypeScript aprobado; lint global cero errores/cinco advertencias anteriores, lint focalizado posterior aprobado. Evidencia en `output/e024/`. Solo modal/helper diferían del checkpoint previo y fueron sincronizados en la copia aislada.

| Prioridad | Hallazgo y evidencia | Riesgo / remediación / esfuerzo |
|---|---|---|
| P2 | Infraestructura: `tests/e024-integration.spec.cjs:76` equipara naturalWidth con píxeles del archivo; esperaba 192 y recibió 171. `matrix-390-1.json` confirma buffer 192×192. | Falso negativo por corrección de densidad srcset. Verificar currentSrc y metadatos del buffer por separado. Bajo; reanudación focalizada pendiente. |

La suite se detuvo con 1 fallo y 5 casos no ejecutados, sin reintentos. No se alcanzaron recorridos modal/zoom, fallback, fuentes ni regresiones E01/E06/E02. No hay defecto funcional demostrado. No se corrigió la prueba después del fallo ni se repitieron suites. Servidor propio detenido; migraciones SQL excluidas por completo.

Metodología preparada: Chrome headless, Next producción aislado, altura 800, viewports 390/768/1280 con DPR1/2, contexto nuevo por combinación. Un producto sintético y tres fotografías simuladas (1600², 1200×1800, 2000×1000), ruido determinista, gradientes y textura; tercera imagen con transparencia. Sharp local simula variantes WebP según las dimensiones/calidad de la URL; no reproduce Cloudinary. Las URLs del proveedor son cadenas interceptadas con fulfill antes de cualquier solicitud de red. APIs simuladas, otras salidas abortadas. Routing deshabilita caché HTTP: solicitudes al remontar no prueban duplicación en CDN. Solo la primera foto fue efectivamente ejercitada antes de parar.

Métrica parcial: 390/DPR1, una imagen q80 192×192, 2016 B de payload. No se midieron bytes reales de red, ResourceTiming completo ni comparación entre fases. Sin errores JS/hidratación capturados durante ese tramo; integración global no certificada. No comparar estos bytes con E02.1: fixtures, cantidad de productos y metodología difieren. No hay nuevas conclusiones Lighthouse/Core Web Vitals/CDN.

### Formatos y compresión: resultados y recomendaciones condicionadas

Comprobado en código: tarjeta WebP q80, modal WebP q85, zoom WebP q95; resolución adaptada por superficie. No se modificaron presets. La única medición nueva de peso es q80 a 192²; no existe comparación equivalente q80/q85/q95/AVIF en esta ejecución. No puede atribuirse una diferencia de peso a calidad cuando cambian dimensiones o contenido.

`f_auto` y `q_auto` son alternativas pendientes de validación del proveedor; no se solicitaron URLs reales ni se simuló su elección como si fuera Cloudinary. Sharp/AVIF local permitiría comparar codecs sobre idéntico contenido/tamaño, pero no demostraría cómo el proveedor negocia formato, selecciona calidad o utiliza caché. Esa comparación tampoco se ejecutó, por la parada.

| Superficie | Recomendación actual | Hipótesis para validación posterior |
|---|---|---|
| Catálogo | Conservar WebP q80 responsive hasta completar E02.4. | Fotografías grandes con textura y gradientes podrían beneficiarse de AVIF vía f_auto; ensayar q_auto al mismo tamaño, evaluando textura y bordes. No hay ahorro demostrado. |
| Modal | Conservar q85 y límites de encaje actuales. | Evaluar f_auto con q85 primero y q_auto después para aislar formato de calidad, sobre fotos verticales, panorámicas y alpha. |
| Zoom | Conservar q95 bajo demanda; no reducir calidad sin inspección del detalle. | Comparar f_auto/q95 frente a WebP/q95 y luego calidades automáticas; detalle textil fino puede exigir más calidad. No asumir superioridad visual ni menor peso. |

Propuesta posterior, sujeta a autorización separada para servicios reales: mismos originales sintéticos, resolución, encaje y transparencia; comparar WebP q80/q85/q95 contra f_auto con calidad fija y f_auto/q_auto. Registrar Content-Type, dimensiones decodificadas, bytes, Accept y estado de caché; inspeccionar recortes al 100% y alpha en fondos claros/oscuros. Incluir referencia sin pérdida. Los valores de calidad numéricos no equivalen necesariamente entre codecs. Hasta disponer de evidencia equivalente, recomendar mantener presets y tratar cualquier ahorro AVIF/auto como hipótesis.

E02.5 no iniciada ni recomendada todavía: completar y cerrar E02.4 antes de delimitar la siguiente etapa.

26/10/2026 · America/Cayenne. Alcance: **IMG01, IMG02, IMG06 e IMG08**. Validación funcional aprobada; **cierre técnico pendiente por build aislado fallido**. E02.3 no iniciada.

## Resultado frente a E02.1

| Hallazgo | Implementación y evidencia final |
|---|---|
| IMG01 | Tarjeta con variantes Cloudinary por ancho 192/256/320/384/480/640/768, sin recorte ni optimizador Next. En 1280/1920 DPR2 solicita 640 px para una caja de 292 px, frente a los 400 px fijos anteriores. |
| IMG08 | `sizes` contempla grilla 2/3/4, padding desde 640 px y máximo 1280. Selección DPR1/2: 390→192/384, 768→256/480, 1280 y 1920→320/640. |
| IMG02 | SVG local válido; foto → placeholder → texto accesible si también falla. Sin bucle, sin variantes para el placeholder; reinicio por producto/URL. Caja cuadrada, contain y alt conservados. |
| IMG06 | Parseo de URL y hostname exacto. Conserva URLs ajenas/locales, firmas, transformaciones existentes, versión y sufijos. El contrato de hostname engañoso que fallaba en E02.1 ahora pasa. |

No se comparan bytes ni tiempos de E02.1 con los actuales: los fixtures raster y el modo de ejecución difieren. El spinner del modal (IMG03) sigue pendiente según el diagnóstico anterior; no se volvió a evaluar ni corregir aquí.

## Verificaciones

| Verificación | Resultado |
|---|---|
| `node --test --test-reporter=dot tests/cloudinary-utils.test.cjs tests/e022b-product-card.test.cjs tests/e022c-product-card.test.cjs` | 65/65; ejecutado primero, sin repetir después. |
| `node --test --test-name-pattern='preset contract\|non-Cloudinary hostname' tests/e021-contracts.test.cjs` | 2/2. |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | Exit 0; fuentes TS intactas posteriormente. |
| Lint completo mediante `verify-e021.cjs lint` | Primero 6 errores CommonJS en el test C; encabezado alineado con las demás pruebas. Luego 0 errores y 5 warnings previos. |
| Lint de los 9 archivos de tooling/pruebas ajustados | Exit 0 tras los últimos cambios; no se repitió lint completo. |
| Runner existente `tests/e021-images.config.cjs`, filtro `E02.2 catalog` | 8/8: cuatro anchos × DPR1/2, 32 escenarios con foto, 404, ausencia y fallo del placeholder. Asset local servido por Next; imágenes Cloudinary respondidas en memoria. Sin solicitudes de imagen repetitivas ni pageerrors. |
| `tests/e01-playwright.config.cjs`, archivo `e01-catalogo`, excluyendo `unmount discards` | 21/21. El caso excluido requiere la ruta fixture `/e01-test`, ausente en la copia. |
| `tests/e065-layout.config.cjs`, excluyendo `modal diagnostics` | 77 aprobados y un timeout de screenshot a 320 px. Repetido solo `e06-layout.spec.cjs --grep 'responsive / 320px'`: 1/1. Total 78 casos distintos aprobados. |
| `E022_FINAL=1 node docs/audits/sec01-tools/verify-e021.cjs build` | **Una sola ejecución, exit 1**: descarga fallida de tres Google Fonts. Prisma generate terminó; no se ejecutaron migraciones. |
| Integridad y limpieza | 86 hashes funcionales sin cambios durante D; `git diff --check` correcto. Servidor propio detenido; puerto 3106 devuelve ECONNREFUSED. |

Los runners E01/E06 se usaron sin cambiar sus assertions. Las corridas iniciales de navegador se interrumpieron al comprobar que cerrar HMR impedía la hidratación en desarrollo. Se habilitó exclusivamente `ws://127.0.0.1:3106/_next/hmr?...` mediante `E022_DEV=1`, manteniendo bloqueados otros WebSockets. Hubo un intento de filtro de reejecución que no seleccionó tests; se corrigió el filtro, sin cambiar pruebas. No se repitieron casos aprobados tras la reanudación.

## Archivos y aislamiento

- Implementación A/B/C: `app/components/ProductoCard.tsx`, `lib/cloudinary-utils.ts`, `public/product-placeholder.svg`; sus suites existentes y contrato VM de E02.1.
- D no cambió código funcional. Ajustó el encabezado de `tests/e022c-product-card.test.cjs`; extendió la fixture existente de `tests/e021-images.spec.cjs` para integración final, preservando assertions históricas; parametrizó origen/HMR en `tests/e01-catalogo.spec.cjs`, `tests/e01-playwright.config.cjs`, `tests/e06-layout.spec.cjs`, `tests/e063-skeleton.spec.cjs` y `tests/e064-a11y.spec.cjs`.
- Se reutilizó `docs/audits/sec01-tools/verify-e021.cjs`, añadiendo checkpoint/evidencia E02.2 y modo dev protegido. `e06-network-guard.cjs` admite únicamente dos assets locales adicionales (`product-placeholder.svg`, `file.svg`); el guard de build permanece intacto. No se crearon runners alternativos.
- Checkpoint: `output/e022/source-checkpoint.json`; 85 archivos históricos verificados más placeholder. Solo los dos cambios funcionales esperados respecto de E06 fueron aceptados antes de sincronizar la copia. No se leyeron ni copiaron archivos `.env`.
- Evidencia: `output/e022/final-results.json`, `preflight.json`, `build.log`, `lint.log`, `catalog-run.log`, `catalog/final-catalog-*.json`, `e01-run.log`, `e06-run.log`, `e06-retry.log` y `server-network.jsonl`.

## Bloqueos y límites

El build se ejecutó antes de la integración de aplicación para intentar validar un artefacto actualizado; al fallar por Google Fonts, se continuó con desarrollo webpack aislado. El guard verificó bloqueo de seis transportes Node y registró intentos denegados; no equivale a un firewall del sistema ni garantiza cobertura de transportes nativos de Turbopack. Las descargas de fuentes no se completaron. La regresión usa fuentes de respaldo y no certifica tipografía ni comportamiento del bundle productivo.

Chrome solamente, APIs sintéticas, sin calidad/CDN real, costos ni Core Web Vitals productivos. `c_scale` puede ampliar originales pequeños; URLs ya transformadas permanecen intactas. No se ejecutó ningún test SQL de migración, npm audit, instalación, upload, cron, mensajería, commit, push ni deploy.

**Próximo paso pendiente:** resolver el requisito de fuentes offline del build bajo autorización específica y obtener un build aislado satisfactorio. No repetir el build en esta tarea. Después, E02.3/IMG03 necesita instrucción independiente. Detenerse.
