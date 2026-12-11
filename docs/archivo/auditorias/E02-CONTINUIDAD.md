> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E02 — Checkpoint de continuidad

## Continuidad vigente — E02.5 completada; traspaso preparado — 27/10/2026

**E02 cerrada documentalmente en el alcance aprobado E02.1–E02.4. E03 y E04 no iniciadas.** Este encabezado y [E02-CIERRE.md](../../audits/E02-CIERRE.md) sustituyen las instrucciones de reanudación y estados inferiores, conservados como historia. No repetir auditorías ni reabrir bloqueos ya superados por leer esos apartados.

Baseline aprobado: `output/e024/resume-4/summary.json`, **build 33/33, E06 78/78 únicos (54 previos + 24 completados), E02 100/100**. Tarjetas responsive, modal según caja/DPR, zoom bajo demanda y fallback terminal consolidados; duplicación tipográfica corregida en el build aislado (una solicitud/respuesta por Manrope/Inter/Pacifico sin routing HTTP). Sin certificación de ahorro productivo/CDN ni ausencia global de duplicados. E02.5 no ejecuta pruebas, lint, TypeScript ni build.

Pendientes externos al cierre: miniaturas administración/ventas, carrito y editor; requieren alcance separado. Preservar trabajo funcional, archivos sin seguimiento, guards y evidencia. El checkpoint técnico activo sigue siendo `output/e024/resume-4/source-checkpoint.json`; no sobrescribirlo ni interpretar este cierre como una nueva validación de sus hashes.

**Próxima acción exacta al autorizar E03:** leer AGENTS.md, estos encabezados, [cierre y mapa de traspaso](../../audits/E02-CIERRE.md#checkpoint-breve-para-e03--sin-iniciar-auditoría) y sección E03 del plan de rendimiento; revisar Git y delimitar auditoría de `GET /api/productos/publico` (`app/api/productos/publico/route.ts`) y `app/hooks/useCatalogo.ts`. Punto de partida: consulta de categoría seguida de sort/slice en memoria, ya registrada como DB01. Preservar orden, contrato de paginación, categorías, reservas e invitados. No iniciar esa auditoría, implementar consultas ni ejecutar SQL desde este checkpoint.

Entrega documental: E02-CIERRE creado; encabezados E02-ESTADO/E02-CONTINUIDAD actualizados. Restricciones de la instrucción E02.5 conservadas. **Detenerse; esperar instrucción específica de E03.**

## Historial preservado — los apartados siguientes no son instrucciones vigentes

## Continuidad vigente — E02.4-U, cierre técnico — 27/10/2026

Corrección autorizada aplicada: Manrope-variable.ttf e Inter-variable.ttf y únicamente sus rutas src en app/fonts.ts. Binarios/SHA-256, licencias, pesos, variables, Pacifico y estilos conservados. docs/TIPOGRAFIAS.md y app/fonts/README.md reflejan nombres locales definitivos y mantienen procedencia original.

**Duplicación corregida en el build aislado:** navegación fría sin routing HTTP, **Manrope 1 / Inter 1 / Pacifico 1 request y response 200**; preload y CSS resuelven exactamente la misma URL por familia, tres fuentes cargadas, hashes de cuerpos conservados, document.fonts.load añade cero solicitudes. Evidencia original preservada en resume-3; validación nueva en resume-4/font-verification.json y fonts-cache.json/jsonl. No se afirma ausencia global de duplicados ni ahorro CDN/productivo.

**Build protegido único: exit 0, 33/33**; TypeScript y ESLint focalizado app/fonts.ts: exit 0. Advertencia previa middleware/proxy sin cambios. Prisma generate local del script habitual, sin SQL; la copia aislada no contiene archivos de entorno. **E06: 78/78 casos únicos aprobados** (54 anteriores + exactamente 24 pendientes, sin reintentos). **E02: 100/100** en las cinco suites vigentes: cloudinary-utils 32/32; e022b-product-card 23/23; e022c-product-card 10/10; e023a-product-modal 10/10; e023b-product-modal 25/25. Sin fallos funcionales. Un error de sintaxis del lanzador antes de iniciar tests se corrigió una vez; no hubo pruebas repetidas. Baseline obsoleto y SQL/PGlite excluidos; E01 y matriz Next completa no repetidas.

Checkpoint anterior output/e024/source-checkpoint.json preservado. **Checkpoint activo: output/e024/resume-4/source-checkpoint.json**, 93 entradas comprobadas en workspace/copia; before.json conserva nombres/hashes originales y guards, intactos. Para preflight/servidor del artefacto actual usar el adaptador resume-4/run-existing.cjs; los checkpoints históricos describen nombres antiguos. Servidor propio detenido y puerto 3106 ECONNREFUSED.

**E02.4 cumple el cierre técnico del alcance autorizado; sin regresiones pendientes de esta etapa. E02.5 no iniciada.** Se mantienen límites de laboratorio y recomendaciones de formatos ya documentadas: rendimiento real, CDN/f_auto/q_auto y comparación perceptual de codecs no certificados ni convertidos en requisitos nuevos. Resultados completos: output/e024/resume-4/summary.json. Cualquier etapa posterior requiere alcance propio.

## Continuidad vigente — 27/10/2026, cierre E02.4-R parcial

Falso negativo corregido exclusivamente en infraestructura; matriz Next real **6/6** (primero 390/DPR1, después los cinco restantes). E01 **21/21**. E06 interrumpido con **54/78 aprobaciones registradas** al revisar un hallazgo nuevo de duplicación tipográfica; 24 sin aprobación, regresiones E02 aún pendientes. No hubo nuevos fallos de assertions en la matriz/E01 ni antes de la interrupción E06.

**Motivo de parada:** ResourceTiming contiene dos URLs equivalentes de Manrope y dos de Inter (corchetes codificados/literales), ambas con tamaños positivos, en los seis casos. Fuentes cargan correctamente; no hay defecto funcional confirmado. Falta determinar causa y separar efecto del routing/caché desactivada del comportamiento normal. Evidencia `output/e024/resume-1/metrics-summary.json` y matrices originales. No modificar fuentes ni aplicación sin autorización.

La nueva aserción distingue píxeles de archivo, geometría CSS y naturalWidth corregido; conserva verificaciones originales. `E024_EVIDENCE_DIR` parametriza únicamente salidas de prueba/config. Build previo 33/33 reutilizado; no se repitieron build, TypeScript ni lint. Guards y 93 fuentes/copias comprobados intactos; servidor propio detenido. Logs históricos preservados; evidencia nueva en resume-1.

Próximo alcance propuesto: investigar primero duplicados tipográficos en laboratorio; después continuar solo los 24 casos E06 sin resultado y las suites E02 vigentes. Consultar e06.log para selección exacta, sin repetir las 54 aprobadas por defecto. Excluir SQL/PGlite y baseline obsoleto. E02.4 incompleta; **E02.5 no iniciada**.

## Continuidad vigente — 27/10/2026, E02.4 detenida

E02.4 fue autorizada e iniciada. Se detuvo ante el primer fallo, según instrucción explícita, sin modificar la aplicación ni iniciar E02.5. Este bloque reemplaza las instrucciones históricas inferiores de esperar autorización para iniciar E02.4.

Build único protegido aprobado (33/33), TypeScript aprobado y ESLint sin errores/cinco warnings previos. Nuevo checkpoint de 93 archivos en `output/e024/source-checkpoint.json`; copia aislada actualizada únicamente con modal/helper. `verify-e021.cjs` admite `E024_FINAL=1` para evidencia y checkpoint nuevos, conservando modos históricos y guards intactos. Preflight comprobó bloqueo de seis transportes. Evidencia E02 anterior preservada.

La nueva suite `tests/e024-integration.config.cjs` usa producción Next real, interceptación de APIs/imágenes, bloqueo de red externa/WebSockets/service workers y detención al primer fallo. Resultado: 1 fallida, 5 no ejecutadas. La aserción `naturalWidth === 192` falla con 171 a 390/DPR1; el registro prueba que el recurso recibido sí es 192×192, WebP q80, 2016 B. Debe distinguirse dimensión del buffer de dimensión natural corregida por densidad del navegador. No se corrigió ni repitió tras la orden de parada. No hay defecto funcional confirmado.

Para retomar: revisar este bloque y E02-ESTADO; corregir únicamente la aserción de infraestructura; ejecutar el caso focalizado antes de continuar la matriz. E01: reutilizar catálogo excluyendo `unmount discards` (requiere ruta fixture ausente). E06: reutilizar config e065-layout excluyendo `modal diagnostics` reservado a E05. Usar directorios nuevos para cada ejecución, sin sobrescribir evidencia. Seleccionar explícitamente pruebas E02 vigentes; no ejecutar assertions de baseline obsoletas ni suites con SQL/PGlite migrations. Ninguna regresión pendiente se considera aprobada por resultados históricos.

Pendientes: matriz completa 390/768/1280 DPR1/2, modal/zoom/fallback, carga de fuentes, inspección visual, métricas equivalentes, regresiones E01/E06/E02. Reutilizar build aprobado salvo cambios que requieran recompilar; servidor propio detenido al cierre. No leer .env ni usar servicios reales. No abrir E02.5: primero completar E02.4. Formatos automáticos siguen siendo hipótesis sin medición Cloudinary; ver E02-IMPLEMENTACION.

## Continuidad vigente — 27/10/2026, E02.3-B completada

La instrucción E02.3-B autorizó modal y zoom; implementación y pruebas focalizadas completadas. **E02.2, E02.3-A y E02.3-B completadas; E02.4 no iniciada.** El bloque anterior de continuidad que se conserva debajo es histórico: sus solicitudes de autorización de E02.3-B ya fueron satisfechas por esta tarea.

Archivos de esta etapa: `app/components/ProductoModal.tsx`, `lib/cloudinary-utils.ts`, `tests/e023a-product-modal.test.cjs`, `tests/e023b-product-modal.test.cjs`, `docs/audits/E02-ESTADO.md` y este documento. Cambios anteriores, tipografías, guards y evidencia histórica preservados; sin cambios de catálogo, carrito, administración ni editor.

Decisión: medir la caja antes de asignar src; Cloudinary `c_limit` conserva proporciones y evita ampliar originales pequeños. Modal WebP q85, área interior × DPR: a 390/768/1280, DPR1 326×288/640×288/640×288; DPR2 652×576/1280×576/1280×576. Zoom WebP q95, caja visible × max(2,DPR), solicitado únicamente al activarse. A altura 800: 780×1600/1536×1600/2560×1600 en DPR1/2. Sin srcset para cajas de encaje, transformaciones encadenadas ni precarga del zoom. URLs no transformables y todas las que incluyen query permanecen intactas. Fallback A preservado y reutilizado por zoom. Reapertura inicia con zoom cerrado.

Validación: 35/35 pruebas (10 A + 25 B), TypeScript y lint focalizado exit 0 sin warnings. Log final `output/e023b-tests-complete.log`. Detalle, tamaños y limitaciones en el encabezado vigente de E02-ESTADO. No se ejecutaron build, E01/E06 completos, servicios reales, SQL ni operaciones prohibidas. Último build sigue siendo el histórico anterior a E02.3-A/B; no valida estos cambios.

Limitaciones: navegador Chrome con React/componente reales y CSS mínimo; red completamente interceptada y SVG sintético. La caché HTTP está desactivada por routing; la reutilización entre montajes depende de la caché normal del navegador/CDN y no se certifica aquí. No se ha medido nitidez/compresión CDN real ni reducción productiva de bytes. URLs passthrough pueden conservar recursos grandes. Resize continuo puede producir nuevas variantes. Pruebas de integración global y comparaciones equivalentes quedan para E02.4, sin iniciarla.

Para retomar: leer AGENTS, este bloque vigente, encabezado E02-ESTADO y solo el hallazgo autorizado. Revisar status/diffs sin restaurar trabajo previo. **Esperar instrucciones para E02.4; no ejecutar build ni repetir auditorías desde este checkpoint.**

## Checkpoint anterior — histórico, conservado como evidencia

27/10/2026 · America/Cayenne. Consolidación documental, sin nueva auditoría ni ejecución de pruebas, lint, TypeScript o build. Leídos AGENTS.md, E02-ESTADO.md, los apartados pertinentes del plan/implementación y el resultado guardado del build; revisados git status, resumen global y diff de los archivos funcionales de E02.

## Estado vigente y precedencia

**E02.2 cerrada técnicamente; E02.3-A/IMG03 completada; E02.3-B no iniciada.** Este checkpoint y los primeros apartados de [E02-ESTADO.md](E02-ESTADO.md) describen la situación vigente. Los cierres de E02.1/E02.2-D, el bloqueo tipográfico inicial y la “Próxima acción exacta” al final del estado son históricos. También lo son el build fallido y el IMG03 pendiente mencionados en [E02-IMPLEMENTACION.md](E02-IMPLEMENTACION.md): no reabrirlos por esas frases.

| Etapa | Situación y alcance |
|---|---|
| E02.1 | Diagnóstico y baseline terminados; conservar evidencia y defectos históricos, sin repetir auditoría. |
| E02.2-A | IMG06: helper Cloudinary con reconocimiento exacto y conservación de URLs no transformables. |
| E02.2-B | IMG01/IMG08: tarjeta responsive, srcset por ancho y sizes según grilla. |
| E02.2-C | IMG02: placeholder local y recuperación hasta texto accesible. |
| E02.2-D + continuación tipográfica | Validación registrada; bloqueo del build resuelto con Manrope/Inter/Pacifico locales. E02.2 cerrada. |
| E02.3-A | IMG03: estado por producto/índice/URL; eventos load/error, fallback y ausencia de reintentos automáticos. Sin cambios de presets, resolución ni render del zoom. |
| E02.3-B | Pendiente de autorización y delimitación concreta; continuación propuesta de tamaños del modal/presupuesto del zoom. |
| E02.4 | Pendiente: validación integrada y comparaciones con metodología equivalente, según el plan existente. |
| E02.5 | Pendiente de definir: no hay alcance explícito localizado en la documentación consultada. No asumir una implementación ni un despliegue autorizado. |

## Archivos de E02 y cambios que deben preservarse

La atribución siguiente procede de los checkpoints, no de asumir que todo el diff pertenece a E02. Git muestra 24 archivos rastreados modificados, numerosos archivos sin seguimiento y ningún diff staged. No se hicieron commits en este checkpoint. El diff contra HEAD mezcla trabajo anterior E01/E06/otras tareas; no usarlo como parche exclusivo de E02 ni restaurar archivos completos.

| Grupo | Rutas |
|---|---|
| Implementación de imágenes | `lib/cloudinary-utils.ts`, `app/components/ProductoCard.tsx`, `public/product-placeholder.svg`, `app/components/ProductoModal.tsx`. Card y modal también contienen cambios anteriores que deben conservarse. |
| Pruebas propias | `tests/cloudinary-utils.test.cjs`, `tests/e021-contracts.test.cjs`, `tests/e021-images.spec.cjs`, `tests/e021-images.config.cjs`, `tests/e022b-product-card.test.cjs`, `tests/e022c-product-card.test.cjs`, `tests/e023a-product-modal.test.cjs`. |
| Pruebas anteriores adaptadas en E02.2-D | `tests/e01-catalogo.spec.cjs`, `tests/e01-playwright.config.cjs`, `tests/e06-layout.spec.cjs`, `tests/e063-skeleton.spec.cjs`, `tests/e064-a11y.spec.cjs`: parametrización del origen/HMR, según el informe D. |
| Aislamiento y ejecución | `docs/audits/sec01-tools/verify-e021.cjs`, `docs/audits/sec01-tools/e021-build-guard.cjs`; adaptación registrada de `docs/audits/sec01-tools/e06-network-guard.cjs` para assets locales. Preservar guards. |
| Documentación | `docs/audits/E02-ANALISIS.md`, `E02-IMPLEMENTACION.md`, `E02-ESTADO.md` y este `E02-CONTINUIDAD.md`. |
| Evidencia existente | `output/e021/`, `output/e022/`, `output/typography-20261026/`. Mantener logs, resultados, respaldos y checkpoints; no sobrescribir evidencia histórica. |
| Continuación tipográfica que permitió cerrar E02.2 | `app/fonts.ts`, `app/layout.tsx`, `app/globals.css`, `app/fonts/README.md`, `docs/TIPOGRAFIAS.md`; fuentes y licencias bajo `app/fonts/manrope/`, `app/fonts/inter/`, `app/fonts/pacifico/`. |

Los seis assets tipográficos son `Manrope[wght].ttf`, `Inter[opsz,wght].ttf`, `Pacifico-Regular.ttf` y un `OFL.txt` en cada carpeta. Conservar las nuevas familias y los cambios E01/E06. Los cambios globales en administración, carrito, catálogo, reservas, dependencias y configuración no se atribuyen en bloque a E02. Los archivos sin seguimiento también forman parte del trabajo que debe preservarse.

## Validación ya realizada

Resultados históricos, no nuevas ejecuciones del 27/10:

| Evidencia | Resultado y límites |
|---|---|
| E02.1 | 15 casos: 11 verdes y 4 defectos rojos de baseline. No representan cuatro defectos aún abiertos: las correcciones están documentadas en E02.2 y E02.3-A. 94 pruebas Node históricas aprobadas; incluyeron por error SQL en PGlite efímero, posteriormente excluido del runner. No repetir esa suite indiscriminadamente. |
| E02.2-A/B/C | 65/65: helper 32, responsive 23 y fallback 10; contratos focalizados 2/2. TypeScript exit 0. Chrome, imágenes sintéticas e interceptación; pruebas de tarjeta dependen del CSS compilado aislado existente. |
| E02.2-D | Catálogo integrado aislado 8/8, con 32 escenarios; E01 21/21 excluyendo `/e01-test`; E06 77/78 inicial y único timeout a 320 px aprobado en repetición focalizada. Se usó desarrollo webpack con fuentes de respaldo; no certifica la apariencia de las nuevas fuentes en la aplicación completa. |
| Lint histórico | D: cero errores/cinco warnings previos, tooling acotado exit 0. Continuación tipográfica: lint relevante exit 0 sin warnings finales. No son resultados de lint posteriores al cambio del modal. |
| Tipografías | 12/12 casos Chrome de fuentes/cascada, checksums SFNT y licencias verificados, TypeScript exit 0; sin regresión visual completa nueva de E01/E06. |
| E02.3-A | `node --test tests/e023a-product-modal.test.cjs`: 10/10; imagen válida, 404, ausencia/vacíos, placeholder fallido, cambios rápidos con eventos tardíos load/error, producto/URL, reapertura, solicitudes y URL original del zoom. Primer intento 9/10 por CSS del fixture, corregido antes del 10/10 final. |
| TypeScript tras E02.3-A | `node node_modules/typescript/bin/tsc --noEmit --incremental false`: exit 0. No hubo lint, build ni regresión completa de esa etapa. |

La prueba del modal usa el componente y React reales en Chrome, pero un adaptador nativo de Next Image y CSS mínimo: falta comprobar la integración completa de Next cuando se autorice esa validación. Las solicitudes se responden en memoria o abortan, APIs simuladas, WebSockets cerrados y service workers bloqueados. No se midieron calidad/CDN real, costos ni Core Web Vitals productivos. No comparar bytes/tiempos de fixtures diferentes como mejora demostrada.

## Último build

**Aprobado: exit 0, 33/33 páginas, anterior a E02.3-A.** Corresponde a E02.2 con fuentes locales. `output/e022/build.result.json` registra finalización `2026-10-27T02:31:45.127Z` (26/10/2026, 23:31:45 en America/Cayenne). El build fallido por Google Fonts fue superado; no es el último resultado.

Evidencia: `output/e022/build.log`, `build.result.json`, `preflight.json`, `source-checkpoint.json`; snapshot del build en `output/typography-20261026/source-checkpoint.build.json`. Se registró integridad de 93 archivos y bloqueo de seis transportes. El guard permitió IPC loopback específico y bloqueó salidas; es aislamiento de proceso, no firewall del sistema.

**Ese artefacto no valida la corrección E02.3-A del modal ni certifica el árbol actual completo.** No actualizar el checkpoint antiguo como si hubiera sido compilado con el modal nuevo. Un futuro build requiere autorización, sincronización revisada de la copia aislada y evidencia nueva; no ejecutar ahora.

## Pendientes, riesgos y orden propuesto

| Etapa | Tarea pendiente | Riesgo que debe cubrir su validación |
|---|---|---|
| E02.3-B | Delimitar y autorizar tamaños responsive del modal y presupuesto del zoom (IMG04). Los tamaños 400/640/800/1280 del análisis son una propuesta, no una decisión implementada. | Nitidez según área/DPR, proporción y contain; descriptores de ancho verdaderos; evitar doble transformación, solicitudes duplicadas y pérdida del fallback de IMG03. Preservar navegación y zoom. |
| Subalcances de E02.3 aún no autorizados | Miniaturas admin/ventas (IMG05/IMG04), carrito solo si se incluye expresamente; editor (IMG07) requiere alcance separado y prueba de Blob/exportación antes de persistencia. | Admin sin sizes puede pedir candidatos excesivos; limitar zoom/editor puede perder detalle; exportación ligada al preview necesita validar resolución, rotación y transparencia. Son pendientes del diagnóstico existente, no nuevas verificaciones. |
| E02.4 | Regresión E01/E06 y modal con Next real; nitidez con fixtures texturadas/transparencia; bytes, solicitudes y deduplicación; lint/TypeScript/build aislados cuando se autoricen. | Comparación inválida entre metodologías distintas, cobertura tipográfica integrada pendiente y build anterior al modal. Reutilizar pruebas existentes y ampliar solo lo relacionado con cambios nuevos. |
| E02.5 | Definir objetivo, entregables y criterios de aceptación antes de abrirla. Como propuesta de organización, podría reservarse al cierre documental de resultados y pendientes después de E02.4. | No existe alcance acordado en las fuentes consultadas; no convertir esta propuesta en autorización para código, producción o deploy. |

## Cómo retomar sin repetir auditorías

1. Leer AGENTS.md, este checkpoint y solo el apartado vigente de E02-ESTADO.md. Consultar E02-ANALISIS.md únicamente para el hallazgo autorizado; no reabrir el inventario general.
2. Revisar `git status --short` y el diff de los archivos candidatos para distinguir trabajo nuevo del ya existente. No limpiar, resetear ni sobrescribir cambios anteriores o archivos sin seguimiento.
3. Para E02.3-B, obtener una instrucción específica que defina si abarca modal, zoom o ambos. Exponer archivos, riesgos y verificaciones antes de implementar. No incorporar administración, carrito ni editor por inferencia del plan general.
4. Mantener como baseline los resultados de las tablas. No repetir pruebas aprobadas salvo cambios relacionados, fallos nuevos o autorización expresa de regresión. La prueba `tests/e023a-product-modal.test.cjs` y TypeScript son referencias reutilizables para cambios futuros del modal; aquí no se ejecutan.
5. Si se autoriza integración/build, reutilizar `verify-e021.cjs` y sus guards. Revisar primero el delta de la copia `.next-sec01-validation` frente a los checkpoints existentes: el build y los 93 archivos corresponden al cierre tipográfico, no al modal nuevo. No desactivar assertions/guards ni usar el servidor de raíz o proveedores reales para sortear diferencias.
6. Registrar evidencia nueva con su alcance y limitaciones, sin reemplazar resultados históricos. Actualizar el estado al terminar la microetapa y detenerse antes de la siguiente.

Mantener las restricciones actuales: sin npm audit, instalaciones, lectura/modificación de .env, migraciones, servicios reales, uploads, cron, mensajes, commit, push o deploy. Este checkpoint no autoriza pruebas, lint ni build.

**Próxima acción recomendada:** solicitar una tarea acotada E02.3-B que acuerde el alcance modal/zoom y sus criterios de resolución/nitidez usando el diagnóstico existente. No iniciarla desde este checkpoint. Si se prefiere cerrar primero la limitación de integración de IMG03, autorizar expresamente esa validación aislada sin cambiar resoluciones.
