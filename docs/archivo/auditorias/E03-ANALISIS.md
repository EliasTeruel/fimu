> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E03 — Análisis y contrato ejecutable del catálogo

## Estado vigente — E03.3 completada localmente — 27/10/2026

America/Cayenne. **Implementación y validación sintética finalizadas. E03.4 y E04 no iniciadas.** Este encabezado prevalece sobre los estados históricos inferiores. Autorización: solicitud E03.3 adjunta; sin conexión a ninguna base de datos ni servicio real.

### Alcance y consulta

Archivos de aplicación: `app/api/productos/publico/route.ts` modificado y `lib/catalogo-publico.ts` creado. Pruebas adaptadas: `tests/fixtures/e03-catalogo.cjs`, `tests/e032-catalogo-contract.test.cjs`, `tests/sec01-catalogo.test.cjs`. Nueva suite: `tests/e033-catalogo-query.test.cjs`. Documentos actualizados: E03-ANALISIS.md y E03-ESTADO.md. Sin cambios de dependencias, consumidores, reservas, esquema o índices.

El helper selecciona exclusivamente IDs mediante `tx.$queryRaw` etiquetado. Tabla física `productos`, columnas `categoria`, `estado`, `id` y `"createdAt"` verificadas en schema.prisma. Categoría, LIMIT y OFFSET son valores enlazados; no usa Prisma.raw ni SQL dinámico. Orden: CASE vacío/disponible primero; cualquier otro estado después; createdAt DESC e id DESC dentro de cada grupo. No usa expiración para clasificar ni liberar reservas.

La ruta abre una transacción interactiva con aislamiento explícito RepeatableRead. Selección, count y un único findMany por IDs usan exclusivamente `tx`. Una página vacía conserva count y omite findMany. Los detalles se reordenan por la secuencia de IDs; una ausencia inesperada devuelve error genérico. Se conserva exactamente el select anterior, hasta tres imágenes por orden ASC, imagenUrl y datos de reserva internos. reservationTiming se ejecuta después de cerrar la transacción y su proyección pública permanece igual. No se agregan llamadas por producto ni red dentro de la transacción. La prueba limita llamadas Prisma de aplicación; no mide consultas internas del motor para relaciones.

### Compatibilidad deliberada

- page=1 y limit=20 por defecto; ausentes o cadena vacía conservan defaults; repetidos usan primera ocurrencia.
- Gramática decimal de dígitos ASCII, admite ceros iniciales; rechaza signos, espacios, exponentes, fracciones y prefijos. Ambos valores deben ser enteros positivos seguros; limit máximo 100 (101 se rechaza, no se recorta). Offset debe ser entero seguro. Sin cota fija de page.
- Inválidos: HTTP 400 con JSON genérico. Errores operativos: HTTP 500 genérico. Todas las respuestas incluyen Cache-Control: no-store. Se retiraron logs de parámetros, IDs y errores internos.
- id DESC estabiliza empates antes dependientes del orden de entrada. Categorías siguen siendo literales, sin configuración/allowlist; vacía/ausente conserva fimu. Ocultas, dinámicas, Unicode y accesorios sin configuración siguen accesibles; desconocida sin productos da total cero.
- Conservados reservas vencidas como reservadas, política temporal, imágenes y fallback, JSON público y acceso invitado. Se conserva la limitación conocida de una principal situada después de las tres primeras imágenes.

### Evidencia de validación

Comando: `node --test tests/e032-catalogo-contract.test.cjs tests/e033-catalogo-query.test.cjs tests/sec01-catalogo.test.cjs`.

| Grupo | Aprobadas | Pendientes automáticas |
|---|---:|---:|
| E03.2 baseline histórico congelado | 52 | 0 |
| E03.2 oráculo/validador y contrato conectado a ruta E03.3 | 16 | 0 |
| E03.3 consulta, parámetros, reservas y errores | 49 | 0 |
| SEC01 catálogo anónimo | 3 | 0 |
| Total | 120 | 0 |

Resultado final: pass=120, fail=0, skipped=0, todo=0, 2 suites; 1670.0994 ms. Evidencia en `output/e033/tests.tap` y `tests-stderr.log`. Los cinco TODO anteriores fueron sustituidos por pruebas con assertions ejecutadas. Baseline conserva la fuente anterior embebida en el fixture, no depende del checkpoint para ejecutar ni exige sus defectos a la aplicación actual. El adaptador evalúa ruta, helper y política reales con imports explícitos, Temporal/jsbi locales, reloj fijo y Prisma simulado; no carga cliente Prisma real, entorno ni proveedores. La simulación comprueba forma SQL y parámetros, no ejecuta SQL.

TypeScript: `node node_modules/typescript/bin/tsc --noEmit --incremental false`, exit 0 (comprobación estática del proyecto para resolver tipos de la ruta/helper, sin emitir ni ejecutar aplicación). ESLint focalizado sobre los seis archivos TS/CJS de esta etapa: exit 0. Primera ejecución detectó codificación incorrecta del mensaje 400 (18 fallos), corregida sin relajar assertions; lint detectó la regla require en fixtures CommonJS, resuelta con excepción local documentada como en pruebas existentes. Node emite únicamente advertencia experimental por stripTypeScriptTypes.

No se ejecutaron build, Playwright, suites generales, migraciones, instalaciones, npm audit ni SQL contra PostgreSQL/Supabase/PGlite. No se leyó ni modificó .env; sin Cloudinary/uploads/cron/WhatsApp, commit/push/deploy.

### Riesgos y siguiente etapa

| Prioridad | Evidencia / impacto | Remediación o validación pendiente | Esfuerzo |
|---|---|---|---|
| P2 | DB01: se elimina materialización global en la aplicación; fixture de 1000 productos recupera 6 detalles para limit=6 | Medir plan, filas, latencia y memoria con PostgreSQL aislado autorizado; no afirmar mejora temporal medida | Medio |
| P2 | Mock confirma RepeatableRead solicitado, pero no demuestra snapshot/concurrencia reales ni compatibilidad del pool | E03.4 requeriría autorización explícita, laboratorio aislado y datos sintéticos; verificar binding/tipos, aislamiento, count/detalles y límites de transacción | Medio |
| P2 | OFFSET y count pueden ser costosos en páginas profundas; cambios entre peticiones pueden repetir/omitir IDs | Medir antes de proponer índices/cursor; no se cambian aquí | Medio |
| P3 | Portada principal posterior a primeras tres sigue fuera de respuesta | Mantener como deuda de imágenes fuera de E03.3 | Bajo |

Checkpoint específico inmutable: `output/e033/checkpoint-20261027/manifest.json`, copias de seis archivos preexistentes, registro de dos archivos aún inexistentes, git-status y diff del alcance. Incluye SHA-256 de cada original. Checkpoints anteriores no modificados. Rollback propuesto: restaurar solo esos originales desde la copia y retirar únicamente los dos archivos nuevos, previa revisión de cambios posteriores; nunca reset/clean global. Cambios previos y archivos sin seguimiento preservados.

**E03.3 terminada dentro del alcance autorizado. E03.4 requiere nueva autorización y entorno aislado definido; no se inicia por inferencia.**

## Historial E03.2 — conservado, no vigente

## Estado vigente — E03.2 completada — 27/10/2026

America/Cayenne. **Pruebas sintéticas y documentación completadas; sin optimización funcional. E03.3 y E04 no iniciadas.** Este encabezado prevalece sobre las propuestas y estados históricos E03.1 conservados más abajo. Los límites 100/100000, respuestas 400 y allowlists mencionados allí son propuestas sin aprobar, no contratos impuestos por estas pruebas.

Archivos nuevos: `tests/fixtures/e03-catalogo.cjs` y `tests/e032-catalogo-contract.test.cjs`. Documentos actualizados: este análisis y E03-ESTADO.md. No se modificaron aplicación, helpers anteriores, configuración, esquema, migraciones ni dependencias. Git conserva cambios previos y archivos sin seguimiento.

### Resultado ejecutado y alcance real de la aprobación

Único comando de pruebas utilizado: `node --test tests/e032-catalogo-contract.test.cjs`.

| Grupo | Casos con assertions ejecutadas / aprobadas | Pendientes |
|---|---|---|
| A. BASELINE ACTUAL | 52 / 52 | 0 |
| B. CONTRATO OBJETIVO: oráculo, diferencia y validador sintético | 11 / 11 | 5 TODO sin cuerpo, no aprobados contra aplicación |
| Total | **63 / 63** | **5 TODO** |

Resumen final Node: 68 registrados, 2 suites, pass=63, fail=0, cancelled=0, skipped=0, todo=5; exit 0; duración informada 784,3333 ms. Se hicieron dos ejecuciones del mismo comando: primera 63 aprobadas/5 TODO, segunda después de reforzar que una denegación de acceso del adaptador no pueda quedar oculta por el catch 500 de la ruta. No se relajó ninguna assertion. No son 126 casos únicos ni 68 pruebas de implementación aprobadas. Node emitió una advertencia experimental por `stripTypeScriptTypes`; no fue un fallo.

No se ejecutaron otras suites, E01/E02/E06, build, compilador/typecheck de TypeScript, ESLint ni Playwright. Tampoco SQL/PGlite, PostgreSQL/Supabase, .env, npm audit, instalaciones, proveedores, uploads, cron, WhatsApp, migraciones, commit/push/deploy. El tiempo de tests no es una medición de rendimiento de catálogo. Verificación final: coinciden las huellas SHA-256 de los 13 archivos protegidos comparados antes/después (ruta, hook, política, cliente Prisma, schema, package/lock, next.config, tsconfig, helper anterior, checkpoint activo y ambos estados E02). No es una recertificación completa del checkpoint. Los cuatro archivos del alcance siguen sin seguimiento en Git; no se agregó nada al índice.

### Revisión previa de dependencias y aislamiento

Se revisaron la ruta real, lib/reserva-policy.ts, lib/prisma.ts, tests/helpers.cjs, package.json y configuración relevante como texto. El helper previo usa TypeScript y un require de respaldo abierto; no se importó ni modificó. lib/prisma.ts instancia PrismaClient: tampoco se importa.

El nuevo adaptador lee únicamente las fuentes autorizadas de la ruta/política y evalúa su lógica real en un contexto VM. Node 22.19.0 elimina anotaciones con su API nativa `stripTypeScriptTypes`; no se carga el paquete typescript, no se ejecuta tsc ni se emiten archivos. Se sustituyen solo imports/exports por bindings explícitos: Prisma simulado, NextResponse.json sobre Response.json local y helper temporal real. No se copia el sort/slice ni el serializador de la API para producir las respuestas esperadas.

Dependencia revisada: Temporal 0.5.1, entrada CommonJS local, requiere únicamente jsbi; jsbi 4.3.2 no requiere otros módulos. Ambos se evalúan con require cerrado sin respaldo al require del host. No se expone process/env/fs/red a los módulos evaluados. Imports no reconocidos fallan; no hay cargador para import dinámico. fetch/WebSocket/XMLHttpRequest se deniegan; Prisma solo permite producto.findMany/count; cualquier otra operación, SQL, escritura o consulta de identidad/configuración se deniega. Cada GET exige cero accesos denegados aunque la ruta capture su excepción. Las pruebas de guardas provocan denegaciones sintéticas explícitas fuera de GET.

Reloj fijo en 2026-10-27T12:00:00.000Z, sin alterar el reloj global del runner. Logs de la ruta capturados en memoria; URLs relativas sintéticas y Request a e03.invalid sin fetch ni servidor. No se utilizan credenciales ni cookies. El adaptador es un aislamiento de dependencias de fuentes confiables revisadas, no un sandbox de seguridad para código hostil. Cambios futuros de imports/Prisma requieren revisar y ampliar su lista cerrada, no abrir un require genérico.

El mock implementa igualdad de categoría, selección de campos, orden por fecha, imágenes ordenadas/limitadas y count. Modela un orden legal concreto entre empates; no emula planes de PostgreSQL, transacciones o SQL generado. Los resultados cubren lógica de handler y serialización, no el runtime HTTP Next completo ni el render de tarjetas/modal.

### Contrato actual caracterizado y diferencias deliberadas

- Páginas 1/2/última/fuera de rango, todos los metadatos y claves JSON exactas. Disponibles y estado vacío primero; resto junto por fecha. Reservados/vendidos/desconocidos no se filtran.
- Empates de fecha conservan el orden recibido: fixtures invertidos dan respuestas distintas. Ejemplo baseline `[4,2,9]`, objetivo `[4,9,2]`. No se exige ID descendente al baseline.
- Categorías configuradas visibles, oculta, Unicode, dinámica, vacía, accesorios sin configuración y desconocidas con/sin productos. La configuración se representa en datos sintéticos de contexto: la API actual **no la consulta** ni usa visible. No se probó el endpoint de configuración ni la navegación de E01.
- La API carga ocho productos para devolver uno en el fixture de volumen; la assertion registra DB01, no lo aprueba como diseño futuro. No hay consultas por producto en la ruta actual simulada.
- Principales/ secundarias, principal fuera del top 3, empate de orden y ausencia de imágenes con imagenUrl o null. Se verifica el payload que permite fallback, sin simular descargas ni afirmar render probado. La principal tardía sigue ausente; no se corrige.
- Reservas futuras, vencidas, exactamente en now, pausa manual incluso vencida, pausa automática UTC, legacy, falta de expiración y falta de saldo. Se ejecuta el helper real; las expectativas temporales son literales independientes. Vencida conserva estado reservado y grupo no disponible. No se repitió la suite general de reservas ni se certificó DST en esta etapa.
- Proyección exacta y ausencia de campos privados, eliminación de campos extra de política, precio numérico, acceso sin sesión, sin cookies y éxito no-store. Errores findMany/count son 500 genéricos; actualmente carecen de Cache-Control explícito.
- Count sintético diferente de la lista caracteriza ausencia de garantía de snapshot, sin afirmar reproducción de concurrencia real. Cambio de estado entre dos peticiones reproduce repetición/omisión: página 1 `[1,2]`, página 2 `[4,1]`; no se prueba ni modifica el hook.

### Matriz de parámetros ejecutada

Fixture de tres disponibles en orden `[1,2,3]`. Todas las filas devuelven 200 y ejecutan las dos operaciones de lectura del baseline. En la columna metadatos se indican page / limit / totalPages / hasMore; total siempre es 3. `null` corresponde al JSON de NaN/Infinity, no a un rechazo. Valores/expectativas literales están en PARAMETER_CASES.

| Entrada | IDs | Metadatos actuales |
|---|---|---|
| Ausentes | 1,2,3 | 1 / 20 / 1 / false |
| page=&limit= | 1,2,3 | 1 / 20 / 1 / false |
| page=2&limit=2 | 3 | 2 / 2 / 2 / false |
| page=9&limit=2 | vacío | 9 / 2 / 2 / false |
| page=0&limit=2 | vacío | 0 / 2 / 2 / true |
| page=-1&limit=2 | 1 | -1 / 2 / 2 / true |
| limit=0 | vacío | 1 / 0 / null / true |
| limit=-1 | 1,2 | 1 / -1 / -3 / true |
| page=2.9&limit=1 | 2 | 2 / 1 / 3 / true |
| limit=2.9 | 1,2 | 1 / 2 / 2 / true |
| page=1e3&limit=1 | 1 | 1 / 1 / 3 / true |
| limit=1e3 | 1 | 1 / 1 / 3 / true |
| page=2abc&limit=1 | 2 | 2 / 1 / 3 / true |
| limit=2abc | 1,2 | 1 / 2 / 2 / true |
| page=abc | vacío | null / 20 / 1 / false |
| limit=abc | vacío | 1 / null / null / false |
| page=9007199254740993&limit=1 | vacío | 9007199254740992 / 1 / 3 / false |
| limit=9007199254740993 | 1,2,3 | 1 / 9007199254740992 / 1 / false |
| page con 400 dígitos 9 | vacío | null / 20 / 1 / false |
| limit con 400 dígitos 9 | vacío | 1 / null / 0 / false |
| page con espacios y +2; limit=1 | 2 | 2 / 1 / 3 / true |
| page=0x2&limit=1 | 2 | 2 / 1 / 3 / true |
| page=2&page=1&limit=1&limit=3 | 2 | 2 / 1 / 3 / true |

Matriz adicional de categorías: fimu/oculta/colección-ñ/dinamica-2026/accesorios/no-configurada-con-producto devuelven su producto; vacia/inexistente devuelven cero con totalPages=0/hasMore=false; cadena vacía usa fimu. Un nombre sintético con comilla/punto y coma conserva igualdad literal en Prisma simulado; añadir un espacio produce categoría distinta y vacío. Esto prueba el valor del filtro, no seguridad de un SQL futuro.

### Propuesta estricta y decisiones previas a E03.3

| Tema | Propuesta para decidir, no implementada | Cambio de compatibilidad / aprobación pendiente |
|---|---|---|
| Enteros | Representación decimal completa, positivos y seguros; offset seguro | Prefijos, decimales, exponentes, hexadecimal, signos/espacios y extremos hoy aceptados dejarían de funcionar; definir gramática y respuesta |
| Cotas | Acordar máximos según uso y medición | **No hay máximo 100/100000 aprobado ni implementado en tests** |
| Ausentes/vacíos/repetidos | Conservar defaults al omitir; decidir vacíos y primera ocurrencia | Defaults 1/20 y primera ocurrencia están caracterizados; no normalizar sin decisión |
| Errores | Definir status, JSON y no-store para inválidos | **No se impone 400**; hoy inválidos generalmente son 200 |
| Categorías | Conservar Unicode/dinámicas y accesorios; decidir pertenencia a configuración | Allowlist excluiría productos hoy consultables sin configuración; no hardcodear solo fimu/perchero |
| Ocultas/desconocidas | Decidir publicación directa y categoría desconocida | Visible=false hoy no deniega API; desconocida puede devolver productos o vacío 200 |
| Transacción y orden | B parametrizada, RepeatableRead e id DESC explícito | Requisitos futuros del objetivo; pendientes de conectar al handler implementado y verificar aislamiento real |
| Imágenes | Conservar hasta tres y fallback actual | No corregir principal tardía ni desempate de imágenes incidentalmente |

Las decisiones pendientes no bloquean el cierre E03.2; sí deben resolverse al delimitar E03.3. No se solicitan ahora ni se ejecuta esa etapa.

### Contrato objetivo ejecutable y límites

targetOracle es independiente: cuenta predecesores por rango disponible/fecha/ID y selecciona posiciones; no reutiliza sort de la ruta, helper de consulta ni SQL. Se prueba contra secuencias literales, entradas invertidas y tamaños 0/1/6/7/60. Acepta solo page/limit positivos seguros para definir esos ejemplos, sin fijar máximos de negocio ni un comportamiento HTTP inválido.

assertTargetTrace exige selección con valores separados, una transacción RepeatableRead común, un conteo y como máximo una lectura de detalles por lote de IDs, materialización <=limit; página vacía omite detalles. Sus tests usan **trazas inventadas**, incluyendo mutaciones inválidas de aislamiento, interpolación, parámetros, exceso de filas, N+1 e IDs ajenos. No ejecutan la sentencia descriptiva ni demuestran SQL correcto, parametrización de la aplicación o snapshot PostgreSQL. Tampoco cuentan viajes internos del ORM.

Cinco TODO explícitos: equivalencia del futuro handler con oráculo; JSON/reservas/imágenes y límites reales del mock; parametrización/RepeatableRead conectados a implementación; validación de parámetros pendiente; política de categorías pendiente. Aunque TAP imprime `ok ... # TODO`, no se incluyen entre las 63 aprobadas. Los tests BASELINE seguirán siendo caracterización histórica; al cambiar la ruta en E03.3 se deberá separar/adaptar ese adaptador y conectar las assertions objetivo, documentando cada incompatibilidad, sin borrar evidencia ni transformar TODO en aprobados vacíos.

### Clasificación y siguiente alcance

| Resultado | Clasificación |
|---|---|
| Parámetros incoherentes, ausencia de ID, principal tardía y error sin no-store | Comportamiento actual confirmado; defectos/limitaciones previos caracterizados |
| Volumen global y count no coordinado | Comportamiento actual confirmado en simulación; no medición DB |
| Diferencia `[4,2,9]` frente a `[4,9,2]`, SQL/transacción y límite de detalles | Contrato objetivo todavía no implementado |
| Fallos de assertions o cambios para conseguir verde | Ninguno; guard adicional preventivo, sin relajar expectativas |
| Defecto funcional nuevo | Ninguno demostrado por esta etapa |

E03.3 requeriría modificar `app/api/productos/publico/route.ts`, crear `lib/catalogo-publico.ts`, adaptar estos dos archivos de tests para soportar el nuevo límite de dependencias y las trazas de consulta, adaptar `tests/sec01-catalogo.test.cjs`, crear `tests/e033-catalogo-query.test.cjs` y actualizar estos dos documentos. Revisar el alcance exacto de tests antes de ejecutar; no autoriza suites adicionales ni SQL. No prevé cambios a hook, páginas, tarjetas/modal, lib/prisma.ts, política de reservas, esquema o migraciones. Mantener documentación y checkpoints anteriores; rollback solo de archivos/hunks E03 posteriores a un baseline propio, nunca reset global.

## E03.1 — Diagnóstico preservado como antecedente

Fecha: 27/10/2026, America/Cayenne. **Diagnóstico terminado; ninguna implementación autorizada por este documento. E03.2 y E04 no iniciadas.**

## Alcance y evidencia

Revisión estática de `app/api/productos/publico/route.ts`, `app/hooks/useCatalogo.ts`, `prisma/schema.prisma`, `lib/prisma.ts` y `lib/reserva-policy.ts`. Consultas acotadas a páginas, grilla, contrato/selección de portada de ProductoCard y GET de categorías para identificar consumidores. No se auditó ni modificó el modal ni los endpoints administrativos. Se leyeron las instrucciones AGENTS.md y la skill database-api.

Autoridad heredada: encabezados vigentes de [E02-ESTADO](E02-ESTADO.md) y [E02-CONTINUIDAD](E02-CONTINUIDAD.md), [traspaso E03](../../audits/E02-CIERRE.md#checkpoint-breve-para-e03--sin-iniciar-auditoría), sección E03 del [plan de rendimiento](../seguimiento/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md) y DB01/E03 del [plan E00](E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md). No se repitieron auditorías E01/E02/E06. La lectura inicial de los encabezados incluyó accidentalmente algunos bloques históricos contiguos; no se usaron para reabrir etapas ni se releyeron informes históricos completos.

Stack comprobado en package.json/configuración: Next 16.4.3, React 19.2, Prisma declarado ^6.19.0, PostgreSQL y Temporal. README aún describe Next 15; no se tomó como versión vigente. Estructura App Router, lib, prisma y tests. Se inspeccionaron next.config.ts, prisma.config.ts y tsconfig.json como texto, sin ejecutarlos ni cargar variables de entorno. No se consultó el servidor ni la versión/estructura efectiva de producción.

Git inicial: workspace con numerosos cambios previos y archivos sin seguimiento. API pública, schema y ambas bibliotecas no presentan diff; useCatalogo y docs/audits están sin seguimiento, por lo que un diff vacío no significa que no existan cambios. Se revisaron diffs de páginas, grilla y tarjeta que conservan trabajo E01/E02/E06; GET de categorías sin diff. Índice Git sin cambios staged. Solo se crean este informe y E03-ESTADO.md; no se restaura nada desde HEAD.

## Conclusión principal

**DB01/P2 confirmado:** la paginación limita el JSON, pero no la lectura de productos: se materializa toda la categoría y sus imágenes antes de ordenar/recortar. El orden real es por **estado persistido**, no por disponibilidad recalculada según vencimiento. Se recomienda B: seleccionar IDs con rango CASE y LIMIT/OFFSET parametrizados, cargar solo esa página con Prisma y conservar el serializador actual. Es una recomendación de diseño, sin mejora de latencia demostrada.

## Flujo actual y volumen

1. GET público sin identidad en la ruta. `parseInt` para page/limit, categoría literal y cálculo de skip (route.ts:8–19).
2. `Promise.all`: `producto.findMany` de toda la categoría, `createdAt DESC`, selección explícita y relación imagenes ordenada por `orden ASC`, hasta tres por producto; `producto.count` con el mismo filtro (23–50). No hay skip/take a nivel de producto.
3. `.sort` sobre todos los productos: grupo disponible primero y fecha descendente dentro de cada grupo; `.slice(skip, skip + limit)` (53–63).
4. Solo para la página se llama a `reservationTiming`; se eliminan createdAt y campos crudos de reserva del objeto público (64–67).
5. JSON con productos/pagination, éxito con `Cache-Control: no-store`; error genérico 500, sin ese encabezado explícito (73–92). Hay logs de parámetros, cantidades, IDs y objeto de error (14, 69–71, 88).

Sea N el número de productos que coincide con la categoría y M la cantidad de imágenes seleccionadas: se materializan N productos y M ≤ 3N imágenes. Para parámetros válidos, se devuelven P = min(limit, max(0, N − skip)) productos y como máximo 3P imágenes, si las lecturas son consistentes. El hook pide limit=6; el default de la API es 20. Ejemplo exclusivamente aritmético: N=10.000 y página 1/limit=6 implica 10.000 productos materializados para devolver 6, no una medición del catálogo real. Pedir una página fuera de rango también trae N.

El conteo devuelve un número, pero su trabajo interno puede depender de N y del plan. El sort procesa N y la memoria contiene N objetos más sus relaciones; no se asigna un tiempo real ni una complejidad exacta al algoritmo del motor JS. Transferencia DB→aplicación y JSON→navegador son métricas distintas.

Hay dos operaciones Prisma explícitas, no necesariamente dos sentencias SQL: la estrategia de carga de relaciones puede producir lecturas adicionales. No hay bucle de consultas por producto ni N+1 demostrado; reservationTiming es cálculo local. No se capturó SQL generado y no se asegura que el límite anidado evite leer todas las imágenes internamente. La relación imágenes sirve al frontend; lo innecesario confirmado es cargarla para productos descartados. No se seleccionan carrito, usuario ni propietario de reserva. lib/prisma.ts:7–12 reutiliza el cliente en desarrollo y registra error/warn, sin instrumentación de consultas.

## Disponibilidad, reservas y orden exacto

Regla observada (route.ts:56–61): rango 0 si `!estado || estado === 'disponible'`; rango 1 para todo lo demás. Dentro de cada rango, createdAt descendente. Reservados, vendidos y cualquier otro estado no vacío comparten grupo: ordenar alfabéticamente por estado los separaría incorrectamente. Stock no interviene.

En schema.prisma:24 el estado es String obligatorio; permite cadena vacía y no es enum. NULL/undefined pertenecen a la defensa JS, pero no son filas válidas según ese esquema. No se verificaron restricciones reales. No añadir trim, lowercase o equivalencias para estados desconocidos: cambiaría la semántica. El futuro desempate propuesto es **id DESC**, documentado en todas las consultas y pruebas. Actualmente no existe: el sort estable de JS conserva entre empates el orden que recibió, pero PostgreSQL solo recibe createdAt DESC. Por ello no hay un orden histórico único que pueda reproducirse exactamente en empates. Añadir ID es una estabilización explícita, no una igualdad garantizada con cualquier respuesta histórica.

`reservationTiming` (lib/reserva-policy.ts:139–149) no modifica estado, no libera reservas, no toca carritos y no consulta DB:

| Caso | Resultado temporal | Grupo de orden |
|---|---|---|
| Estado diferente de reservado | reservaTiempo=null | Depende solo del estado |
| Reservado, política válida, expiración futura | Tiempo efectivo hasta expiración; descuenta pausas automáticas | 1 |
| Reservado, expiración pasada o igual a now | remainingMs=0; sin pausa automática por expiración | 1, sigue reservado |
| Reservado, pausa manual y saldo presente | Saldo guardado; pause=manual | 1 |
| Política inválida/legacy o dato requerido ausente | remainingMs=0; pause=revision | 1 |
| Reservado en pausa automática, expiración futura | pause=automatica y resumesAt; cómputo con zona horaria/DST | 1 |

La pausa manual tiene precedencia sobre la automática. La política validada devuelve campos conocidos y algoritmo=2; no se exporta el JSON crudo arbitrario. serverNow se calcula por producto con Date.now() por defecto, por lo que puede variar unos milisegundos dentro de una página. Mantener el helper sin trasladar Temporal a SQL. Fechas inválidas podrían provocar una excepción; no hay evidencia de registros reales inválidos. Los cambios persistidos por procesos externos se verán en lecturas posteriores; no se auditó aquí su ejecución. No convertir una reserva vencida en disponible dentro de un CASE: sería una modificación de negocio ajena a esta optimización.

## Contrato y frontend

GET `/api/productos/publico?page=…&limit=…&categoria=…` debe seguir siendo público y sin escritura de cookies/identidad. Respuesta exitosa:

- `productos`: id, nombre, descripcion, precio numérico, imagenUrl, estado, categoria, imagenes (`id`, `url`, `esPrincipal`, `orden`) y reservaTiempo.
- `reservaTiempo`: null o serverNow, expiresAt, remainingMs, pause, resumesAt, policy validada.
- `pagination`: page, limit, total, totalPages=ceil(total/limit), hasMore=`skip + productos.length < total`.
- Categoría vacía válida: productos=[], total=0, totalPages=0, hasMore=false. Página superior a la última: vacía, total conservado, hasMore=false; no redirigir silenciosamente a otra página.
- Éxito no-store; mantener fetch no-store en cliente. Proponer no-store también para errores como endurecimiento explícito, sin cambiar el error genérico 500.

useCatalogo.ts:6,36–85,89–109 usa páginas de seis, valida array/hasMore, descarta solicitudes inactivas o de otra generación, aborta al cambiar categoría/desmontar, bloquea cargas simultáneas, conserva la página hasta el éxito y requiere reintento explícito tras error. Deduplica IDs al agregar páginas, incluyendo duplicados dentro de la respuesta. No consume actualmente total/totalPages, pero eso no autoriza a retirarlos del contrato.

ProductoCard.tsx:98–99 elige principal entre las imágenes recibidas, luego primera imagen, luego imagenUrl. Necesita id/nombre/precio/estado e imágenes/imagenUrl. Ambas páginas usan showStock=false; stock no se devuelve y no debe añadirse por el tipo compartido. Ese tipo también declara createdAt y campos opcionales privados que no forman parte de la respuesta pública: no usarlo para ampliar select. Las páginas pasan el producto al modal; preservar descripcion, categoria, reservaTiempo y hasta tres imágenes sin asumir que el mínimo de la tarjeta sea suficiente para todo el flujo. No se reabre E05.

**Portada:** si la imagen principal tiene orden fuera de las primeras tres, la API no la incluye y la tarjeta usa otra. Es una posibilidad confirmada por estructura de consulta, no un caso productivo constatado. No reducir a take:1. Corregir la selección global de principal cambiaría qué imagen llega y posiblemente la galería inicial: separar esa mejora y su aceptación. En E03 conservar el comportamiento actual; no introducir pérdida adicional de portada ni alterar imágenes en paralelo con la paginación. Empates en `imagenes.orden` también carecen de desempate; cualquier estabilización por ID debe identificarse y probarse por separado.

Home espera las categorías configuradas visibles, no la sesión o el contador. Accesorios solicita la categoría fija `accesorios`. GET de configuración lee todas las categorías por orden; el filtrado visible ocurre en Home. El seed inspeccionado solo declara fimu/perchero; no demuestra que accesorios esté configurada hoy. No sustituir las categorías dinámicas por una lista fija de dos nombres.

## Parámetros y seguridad

| Entrada actual | Comportamiento deducido del código, no ejecutado |
|---|---|
| Ausente o cadena vacía | Defaults page=1, limit=20, categoria=fimu |
| `2abc`, `1.9`, `1e3` | parseInt acepta prefijo: 2, 1, 1; no valida entero completo |
| Cero, negativos | No rechazados; slice usa reglas de índices negativos y metadatos pueden ser incoherentes |
| `limit=0` | Página vacía; totalPages no finito en algunos casos, serializado como null; hasMore puede seguir true |
| No numérico | NaN; puede producir página vacía y números null en JSON |
| Muy grande | Sin cota ni comprobación de entero seguro; puede pedir toda la categoría o perder precisión |
| Categoria desconocida/oculta | Igualdad literal, sin validación contra configuración/visible; puede devolver vacío o productos si existen |

Endurecimiento propuesto para etapa futura: mantener defaults al omitir parámetros; validar representación decimal completa, enteros seguros positivos y producto `(page−1)*limit` seguro. Propuesta revisable de límites: limit 1–100, page 1–100.000; errores 400 genéricos y no-store antes de consultar productos. La cota de página es una política nueva y no demuestra que offsets altos sean baratos; revisarla contra tamaños sintéticos. Definir explícitamente qué hacer con vacíos/repetidos; propuesta compatible para vacíos: defaults, y conservar primera ocurrencia como URLSearchParams.get. Probar signos, espacios, decimales, exponentes y hexadecimal. No truncar o normalizar silenciosamente categorías configuradas.

Para categoria, resolver contra claves de ConfiguracionCategoria y contemplar explícitamente las rutas existentes, en particular accesorios aunque falte fila de configuración. Propuesta: claves configuradas más compatibilidad declarada fimu/accesorios; categoria desconocida 400 es un cambio explícito frente al 200 vacío actual. No interpretar visible=false como autorización privada: hoy solo oculta navegación. Denegar esas categorías directamente sería otro cambio de publicación que requiere decisión propia. Si falla la lectura de configuración, no inventar lista parcial ni éxito vacío; error genérico. Esto puede agregar una consulta acotada a configuración; medirla y no crear caché de stock para compensarla.

No hay evidencia de inyección SQL en el filtro Prisma actual. Riesgos nuevos con SQL: interpolación insegura, SELECT * que exponga compradorInfo/IDs de sesión/usuario, confusión entre nombres Prisma y columnas físicas, tipos numéricos o fechas incompatibles. Mantener lista explícita; tabla `productos`, `createdAt` con comillas por mayúscula y campos de reserva con @map si se consultaran. Parametrizar valores y fijar identificadores/orden en código. No usar concatenación de entradas ni Prisma.raw con datos del request. El catálogo informa; no autoriza una compra: la reserva o el carrito pueden cambiar después de responder. No tocar validaciones de servidor ni confiar en precio/estado del cliente.

La falta de límites constituye riesgo de trabajo amplificado en un endpoint público, no una explotación medida ni un incidente demostrado. Los logs actuales no seleccionan datos de comprador; parámetros libres y errores merecen una revisión acotada para evitar contenido arbitrario o detalles internos. No se afirma exposición de secretos. Invitados no deben adquirir una dependencia de login, sessionId o carrito al paginar.

## Alternativas

### A — Prisma where/orderBy/skip/take

**Una sola findMany convencional no reproduce el orden.** `orderBy: estado` separa reservados y vendidos; `orderBy: createdAt` mezcla disponibles con el resto. El tipo local generado ProductoOrderByWithRelationInput (node_modules/.prisma/client/index.d.ts:8830–8854) no expone un CASE arbitrario. Filtrar solo disponibles perdería productos y cambiaría total.

**Variante equivalente A2, dos grupos:** contar disponibles D y total N; consultar la intersección de la página con cada grupo, ambos por createdAt DESC/id DESC. Para offset O y límite L: cantidad disponible `a=min(L,max(0,D−O))`, skip disponible O si a>0; cantidad restante `b=L−a`, skip del otro grupo `max(0,O−D)`. Ejecutar solo consultas con take>0 y concatenar disponibles/resto. Filtro disponible: estado in ['', 'disponible']; complementario para los demás estados válidos no nulos. NULL exigiría tratamiento propio si el esquema real lo permitiera.

Ventajas: tipado Prisma, sin SQL manual ni cambio de esquema, ≤L productos materializados. Limitaciones: dos conteos y hasta dos findMany con relaciones; aritmética de fronteras y filtros complementarios; precisa snapshot común para que D no cambie entre conteo y lecturas. Complejidad media. Contrato compatible con desempate explícito, reservas intactas. Recomendación: alternativa viable si se prioriza mantener solo ORM; no afirmar que más consultas son necesariamente más lentas. No preferida aquí por los conteos de grupo y las ramas adicionales frente a un CASE fijo.

### B — IDs paginados con SQL parametrizado y detalles Prisma (recomendada)

Diseño, **no ejecutado**: seleccionar exclusivamente IDs de la categoría, ordenar por `CASE WHEN estado IS NULL OR estado IN ('', 'disponible') THEN 0 ELSE 1 END ASC, "createdAt" DESC, id DESC`, aplicar LIMIT y OFFSET enlazados como valores. La rama NULL es defensiva y no implica datos nulos presentes. No usar fechas de reserva para construir el rango.

Luego count con filtro de categoría y un findMany en bloque por IDs, manteniendo el select actual y las imágenes. Reordenar los ≤L detalles con un mapa por ID según la lista SQL: `IN` no conserva el orden. No cargar uno por uno. Con IDs vacíos omitir detalles pero devolver el total real; un count por ventana aislado no resuelve el total de una página vacía. Contar con Prisma evita introducir bigint de COUNT(*) en el JSON.

Agrupar selección, count y detalles en una transacción breve con aislamiento RepeatableRead explícito; usar siempre el cliente transaccional. No suponer que Promise.all o una transacción al aislamiento por defecto fijan la misma instantánea. Esta coherencia es por request; no bloquea ni reserva inventario. Ejecutar el cálculo temporal después de obtener la página; no añadir red ni esperas dentro de la transacción. Un único statement que agregue JSON también sería viable, pero duplicaría serialización/relaciones; no es el primer paso recomendado.

Ventajas: un rango binario legible, sin campos derivados persistidos ni migración, conserva selección Prisma y helper de reservas; transferencias de productos e imágenes acotadas a la página. Limitaciones: tres operaciones de alto nivel más relaciones/transacción; SQL requiere pruebas reales aisladas y revisión de tipos/columnas; CASE puede necesitar ordenar muchas filas internamente y COUNT sigue teniendo costo. Complejidad media y concentrada. Compatible con contrato válido e integración E01; validación estricta y empate por ID son cambios explícitos adicionales.

Riesgos: entre IDs y detalles sin snapshot pueden cambiar categoría/estado o desaparecer filas; con snapshot la respuesta puede quedar antigua inmediatamente tras finalizar la lectura, igual que cualquier listado. No prometer stock reservado. Recomendación fundada en menor lógica de partición que A2, no en una latencia supuesta. Si las mediciones futuras favorecen claramente A2, reconsiderar con la misma matriz de equivalencia.

### C — Cursor, solo futuro

Cursor compuesto por rango, createdAt e id, asociado a categoria y criterio de orden. Un cursor solo por id no representa este orden. Puede evitar el costo creciente de offset para recorridos profundos con un plan adecuado. Limitaciones: no permite saltar directamente a page arbitraria, exige cursor/nextCursor y cambios en useCatalogo; mantener total/totalPages conserva conteo. Complejidad alta respecto del objetivo actual.

La clave rango es mutable: al cambiar estado, un producto puede cruzar el cursor y repetirse u omitirse; también influyen inserciones/borrados. No garantiza una instantánea entre peticiones. Resolverlo estrictamente exigiría versionar/materializar un recorrido o fijar snapshot con costos y frescura distintos. No recomendado en E03 inicial; reconsiderar solo con evidencia de offsets profundos costosos y un contrato nuevo autorizado.

## Concurrencia y estabilidad

ID resuelve empates en un conjunto estático, no cambios del conjunto. Ejemplo conceptual, cuatro productos disponibles y página de dos: orden inicial A,B,C,D; se devuelve A,B. Si A deja de estar disponible, el nuevo orden es B,C,D,A y la página 2 devuelve D,A: C se omite y A se repite. El hook elimina A, pero no recupera C ni actualiza datos del A previo. Si un no disponible se mueve al principio, puede desplazar productos a páginas ya recorridas.

Mantener deduplicación E01, no derivar hasMore del número visible tras deduplicar y no agregar recargas automáticas en bucle. Recargar la página/reiniciar el catálogo permite reconstruir desde página 1; el hook no ofrece hoy un refresh general y cambiar de categoría no equivale a refrescar en segundo plano. No agregar esa UX sin alcance propio. La API actual tampoco usa transacción entre findMany y count: totales/lista pueden observar momentos distintos. RepeatableRead reduce esa incoherencia dentro de una respuesta, no entre páginas. No mantener transacciones abiertas durante el scroll.

## Hallazgos priorizados e índices

| ID / prioridad | Evidencia | Impacto y certeza | Remediación propuesta / esfuerzo / validación |
|---|---|---|---|
| DB01 / P2 | route.ts:23–63 | N productos y relaciones antes del recorte; confirmado estáticamente | B; medio; equivalencia y filas transferidas en laboratorio |
| E03-PAR / P2 | route.ts:9–12,79–80 | Parámetros no acotados/metadatos incoherentes; confirmado por código | Validación explícita; bajo-medio; matriz de entradas |
| E03-ORD / P2 | route.ts:47,54–61 | Sin desempate; orden de empates no garantizado | id DESC; bajo; fixtures con fechas iguales |
| E03-CON / P2 | route.ts:22 y hook:57–65 | Sin snapshot común; desplazamientos entre páginas posibles, no incidente observado | Transacción por request y límites documentados; medio; escenarios de concurrencia |
| E03-IMG / P3, separado | route.ts:34–42; Card:98–99 | Principal fuera del top 3 puede perderse; sin datos productivos | Conservar E03 y evaluar mejora separada; medio; fixture de principal tardía |

Índices declarados: Producto tiene estado, (estado,reservaExpiraEn), createdAt, categoria e IDs de propietario; ProductoImagen tiene productoId y esPrincipal (schema:42–47,61–62). No se certifica que estén aplicados ni que PostgreSQL los utilice. El índice de expiración no representa este orden; estado alfabético tampoco representa el rango binario.

Hipótesis a medir después: compuesto `(categoria, createdAt DESC, id DESC)` puede servir al filtrado/fecha pero no satisfacer todo el CASE; índice de expresión `(categoria, CASE…, createdAt DESC, id DESC)` podría ayudar al orden B, a costo de espacio/escritura y mantenimiento cuando cambia estado. A2 podría beneficiarse de índices parciales por grupo. Para imágenes, `(productoId, orden, id)` solo si se aprueba ese desempate y el SQL generado lo aprovecha. No proponer índices con now()/vencimiento dinámico: no es la regla actual. No crear ninguno antes de comparar planes.

Mejoras **no demostradas**: latencia de endpoint/DB, uso CPU, memoria máxima, ahorro de bytes real, costo de count, ventaja de transacción, índice o CASE frente a A2. Una consulta más corta puede usar peor plan; LIMIT acota el resultado, no necesariamente filas escaneadas/ordenadas. El volumen N, distribución de estados/categorías, pooler/aislamiento efectivo, SQL de relaciones y desviaciones del esquema real permanecen desconocidos.

## Microetapas futuras y archivos exactos

| Etapa propuesta | Alcance y archivos | Riesgo / puerta de salida |
|---|---|---|
| **E03.2 — contrato ejecutable sintético** | Crear `tests/e032-catalogo-contract.test.cjs` y `tests/fixtures/e03-catalogo.cjs`; actualizar estos dos documentos. Usar la ruta vigente con Prisma simulado y un oráculo independiente del orden propuesto; revisar helpers antes de importarlos | Sin cambiar aplicación ni ejecutar SQL; probar caracterización actual y expectativas propuestas separadas, sin falsos verdes. Autorización propia para ejecutar pruebas focalizadas |
| E03.3 — implementación mínima B | Modificar `app/api/productos/publico/route.ts`; crear `lib/catalogo-publico.ts` para parámetros, selección y lectura paginada; adaptar `tests/sec01-catalogo.test.cjs`; crear `tests/e033-catalogo-query.test.cjs`; actualizar docs E03 | Filtros, snapshot, proyección, errores y orden. Revisión explícita de límites/categorías antes de implementar; sin esquema ni consumidor nuevos |
| E03.4 — equivalencia PostgreSQL y medición aislada | Crear `tests/e034-catalogo-postgres.test.cjs` y `docs/audits/E03-VALIDACION.md`; actualizar docs E03 | Solo con autorización posterior de SQL/base aislada y guards. Datos sintéticos, nunca Supabase/proveedores. Si falta un runner seguro, delimitarlo antes de crearlo |
| Cierre E03, tras evidencia | Actualizar E03-ESTADO/ANALISIS y E03-VALIDACION | Documentar resultados/limitaciones, decidir si hay motivo para índices; ningún índice ni E04 implícitos |

No se prevén cambios funcionales en useCatalogo, páginas, ProductoGrid/Card/Modal, lib/prisma.ts, lib/reserva-policy.ts, schema, migraciones, configuración ni endpoints administrativos. Si apareciera una necesidad, se delimita y autoriza aparte. Los paths de tests nuevos son propuestas, no archivos creados en E03.1. No agregar dependencias.

## Pruebas propuestas y aceptación

Pruebas sin proveedores reales, no ejecutadas aquí:

1. Fixture con 0/1/6/7/muchas filas, fechas empatadas, todos disponibles, ninguno disponible y mezcla reservado/vendido/vacío/desconocido; grupos intercalados en fechas. Comparar todas las páginas con un oráculo de rango/fecha/id; registrar la diferencia deliberada de empates respecto del baseline.
2. Límites, página vacía fuera de rango, totales, hasMore y default; entradas negativas/cero/NaN/prefijos/exponentes/enormes/repetidas/vacías. Categorías configuradas nuevas, Unicode, ocultas, accesorios sin configuración, desconocidas y fallo de configuración. Rechazo temprano sin consultar productos.
3. Reservas futuras/vencidas/igual a now, pausa manual/automática, política legacy, cambio de zona/DST y campos faltantes con reloj controlado. Asegurar que ninguna expiración cambia el grupo ni escribe datos; comparar reservaTiempo usando el mismo instante de referencia.
4. Cero/una/múltiples imágenes, principal entre primeras tres y fuera de ellas, orden empatado, fallback imagenUrl. No recortar más ni cambiar portada/galería como efecto colateral.
5. Aserciones de proyección pública, precio numérico, no campos privados, no cookies/identidad, no-store, error 500 genérico, ningún N+1 de detalles. Adaptar stubs antiguos que suponen findMany global sin debilitar assertions de seguridad.
6. Concurrencia sintética: cambio estado/categoría o borrado entre selección/count/detalles; luego cambio entre página 1 y 2. Los mocks comprueban coordinación, **no prueban aislamiento PostgreSQL**. Laboratorio posterior con dos conexiones para verificar snapshot y límites reales; deduplicación no debe presentarse como garantía de completitud.
7. Reutilizar después los casos focalizados E01 existentes: sesión/contador fallan o quedan pendientes, cambio rápido de categorías, respuesta obsoleta, observador repetido y error/reintento de página 2. No repetir E01/E06 completos sin autorización. Conservar fixtures/guards previos y no ejecutar aquí Playwright.
8. Laboratorio PostgreSQL posterior: tamaños crecientes (p. ej. 100/10.000/100.000), distintas proporciones de estados/categorías e imágenes, páginas iniciales/profundas, mismos datos/índices para baseline/A2/B. Registrar EXPLAIN (ANALYZE, BUFFERS) solo cuando se autorice, filas examinadas/devueltas, sentencias de relaciones, tiempos de DB/endpoint, transferencia y memoria de Node. Varias repeticiones comparables, separar caché fría/caliente. No extrapolar resultados de mocks o PGlite a producción.

Aceptación futura: ≤limit productos materializados por la lectura de detalles; sin lista global de productos en aplicación; carga de imágenes restringida a IDs paginados a nivel lógico y SQL generado revisado; mismo filtro/total/contrato y orden salvo ID documentado; helper temporal conservado; categorías configuradas y accesorios funcionan; invitados y E01 intactos; sin campos privados; página vacía con total correcto. No exigir que el motor examine solo limit filas ni declarar ahorro de latencia hasta medir. Verificar precisión de createdAt frente a Date JS si el esquema real difiere del esperado antes de afirmar equivalencia exacta.

Rollback: guardar un baseline específico inmediatamente antes de implementar, incluyendo archivos sin seguimiento; revertir solo los hunks E03 y retirar únicamente archivos nuevos E03 confirmados. No usar reset/checkout global ni restaurar desde HEAD archivos con trabajo E01/E02/E06. Primera implementación sin migraciones: no hay rollback de DB. Ante fallo de orden/contrato/seguridad o regresión medible, detener y volver al baseline E03 conservando evidencia. Cualquier índice posterior exige plan aditivo y reversión propios, sin ejecución productiva implícita.

## Referencias técnicas y verificación de esta etapa

El orden único y el costo potencial de OFFSET están documentados por [PostgreSQL, LIMIT/OFFSET](https://www.postgresql.org/docs/current/queries-limit.html). El soporte de parámetros y las restricciones de identificadores se contrastaron con [Prisma v6, raw queries](https://www.prisma.io/docs/orm/v6/prisma-client/using-raw-sql/raw-queries); los niveles de aislamiento explícitos, con [Prisma v6, transactions](https://www.prisma.io/docs/orm/v6/prisma-client/queries/transactions). Son referencias de diseño; no certifican versión/configuración productiva ni resultados de este proyecto. La limitación de orderBy se verificó además en los tipos generados locales.

Se efectuaron lectura estática, status/diffs y revisión documental. Las huellas SHA-256 de los 16 archivos revisados/relacionados y checkpoint activo coincidieron antes y después de crear los documentos. git diff --check terminó con exit 0 para cambios rastreados; los dos documentos nuevos siguen sin seguimiento y se revisaron como texto. No se ejecutaron SQL, PGlite, Supabase, build, TypeScript, ESLint, Playwright, suites, npm audit, instalaciones, generación Prisma, .env, Cloudinary, uploads, cron, WhatsApp, commit, push ni deploy. Las comprobaciones habituales de AGENTS.md se omiten por la restricción explícita E03.1; no se presentan como aprobadas. Guards y evidencia anterior sin cambios; el checkpoint heredado no se recertifica completo. **Detenerse al terminar este diagnóstico.**
