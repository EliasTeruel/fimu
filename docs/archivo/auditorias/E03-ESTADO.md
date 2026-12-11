> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E03 — Estado recuperable

## Actualización vigente — E03.5 completada — 04/12/2026

Imágenes acotadas a tres por producto en SQL, sin cambios de schema ni índices del proyecto. 379 pruebas de aplicación, 19 contratos reales PostgreSQL y comparación antes/después con 600 muestras/76 planes aprobados. Misma respuesta pública; 75 % menos filas de imágenes transferidas en fixtures de doce fotos, con costo adicional pequeño en páginas pequeñas. Ver [E035-IMAGENES-20261204.md](../../audits/E035-IMAGENES-20261204.md) para límites, evidencia, entrega y rollback. Las cifras inferiores son históricas y usan otro baseline/índices.

## Actualización vigente — E03.4-C completada — 01/12/2026

**E03 validada localmente:** SQL A, Prisma/concurrencia B y comparación/EXPLAIN C ejecutados. C: diez escenarios, 600 muestras finales y 68 planes; JSON público equivalente. Primera página de 5.000: mediana 166,61 → 12,64 ms; de 60: 8,48 → 12,33 ms. Sin índices secundarios ni red: resultados de laboratorio, no promesa productiva. No hubo cambios funcionales.

Informe vigente: [E034-RENDIMIENTO-20261201.md](../../audits/E034-RENDIMIENTO-20261201.md). Evidencias finales `output/e034c-20261201-r3/`; intento anterior conservado por captura de eventos SQL tardíos. Confirmado exceso de filas de imágenes en lotes, con excepción de página de un producto. Contenedores detenidos exit 0; producción intacta. Próximo frente: E04.2-A, baseline de JavaScript/carga diferida antes de cambiar imports. Certificación productiva y medición con índices representativos no incluidas.

## Actualización vigente — E03.4-B completada — 01/12/2026

**19 pruebas con Prisma real aprobadas.** Helper y schema actuales, PostgreSQL 16.15/Prisma 6.19.3, dos conexiones físicas y barreras sin sleeps. RepeatableRead conserva snapshot ante cambio, inserción, eliminación e imágenes; ReadCommitted demuestra las inconsistencias esperadas. Página poblada: cuatro SELECT/siete sentencias; vacía: dos SELECT/cinco sentencias.

Informe: [E034-PRISMA-20261201.md](../../audits/E034-PRISMA-20261201.md). Se observó consulta de relación de imágenes sin LIMIT SQL por producto aunque Prisma devuelve tres; medir su costo en E03.4-C. No hubo cambios funcionales ni benchmark. Dos contenedores nuevos sin red y DB en tmpfs, ahora detenidos; laboratorio previo intacto. Siguiente: comparación/mediciones/EXPLAIN antes de E04. Los encabezados inferiores son históricos.

## Actualización vigente — 01/12/2026

**E03.4-A completada: 19 comprobaciones SQL aprobadas en PostgreSQL 16.15, con consulta extraída del helper actual.** Esquema y datos sintéticos creados dentro de una transacción y revertidos; ausencia del esquema confirmada desde otra conexión. Laboratorio devuelto a estado detenido, volumen intacto. Sin cambios funcionales ni producción.

Informe y límites: [E034-SQL-20261201.md](../../audits/E034-SQL-20261201.md). Sigue pendiente el adaptador real de Prisma, concurrencia RepeatableRead/ReadCommitted y mediciones/EXPLAIN. No se declara E03.4 completa ni mejora de rendimiento. Próxima microetapa: integración Prisma aislada con dos conexiones coordinadas. Los bloqueos y solicitudes de autorización históricos inferiores ya no describen E03.4-A; el usuario indicó continuar tras cerrar E05 local.

## Actualización vigente — 30/11/2026

E03.3 sigue implementada localmente; SQL real, concurrencia, EXPLAIN y latencia siguen sin validar. La guía del 29/10 registra Docker/PostgreSQL instalados y conexión sintética comprobada: el bloqueo histórico por ausencia de Docker quedó superado. Hoy se confirmó CLI 29.9.2, pero no se pudo acceder al motor ni verificar contenedor/volumen. No se arrancó ni recreó infraestructura.

Se pospone E03.4 para continuar con análisis estático de E05. No equivale a aprobar la consulta para publicación. Estado y próximos pasos: [CONTINUIDAD-20261130.md](CONTINUIDAD-20261130.md). Los encabezados inferiores son históricos.

## Estado vigente — E03.4-A documental terminada; infraestructura bloqueada — 27/10/2026

America/Cayenne. **Docker CLI y Compose no disponibles en PATH; Docker ausente en las rutas habituales comprobadas. Se detuvo la preparación de infraestructura.** No se crearon configuraciones ejecutables ni se inició Docker. E03.4-B/C y E04 no iniciadas.

Creado [E03-LABORATORIO.md](E03-LABORATORIO.md): comprobaciones de herramientas, diseño PostgreSQL 16 local, aislamiento/identidad previa a SQL, archivos propuestos tests/e034, fixtures, plan de comparación y comandos futuros no ejecutados. Prisma/client instalados 6.19.3; compatibilidad declarada de PostgreSQL 16 verificada en documentación oficial v6, sin prueba local. Puertos 55434/55435 sin entradas coincidentes en netstat; Get-NetTCPConnection no disponible. Disponibilidad de enlace/reservas de puerto pendiente.

Revisados guards E06/E021, ejecutor aislado SEC01, adaptador E03 y configuración Prisma. prisma.config.ts carga dotenv: no usarlo para laboratorio. Guards JS no aíslan por sí solos al motor nativo. El futuro guard debe comprobar destino literal, Docker local, ID completo/nonce/digest, red/montajes/puerto y después atestación SQL limitada; bloquear ante cualquier discrepancia. Restricción de red a nivel SO para el runner pendiente de implementar/verificar.

Checkpoint E03.3: seis copias originales verificadas contra SHA-256, intactas. E03.3 permanece implementada con resultado histórico 120 aprobadas/0 pendientes; no se repitieron pruebas ni se certificó PostgreSQL. E03-ANALISIS.md conserva el informe histórico de implementación, sin cambios en esta microetapa.

Próximo paso requiere herramientas disponibles y autorización explícita para E03.4-B: archivos/guards revisados, imagen fijada (descarga separadamente autorizada si hiciera falta), aislamiento probado, creación/arranque y SQL de atestación/esquema/fixtures exclusivamente descartables. Benchmark/EXPLAIN/concurrencia no iniciados. Alternativas documentadas; ninguna ejecutada.

Únicos cambios: nuevo E03-LABORATORIO.md y este encabezado. Sin .env, SQL, servicios, contenedores/servidores, instalaciones/dependencias, código funcional, build, Playwright, suites, commit/push/deploy. Cambios locales previos preservados. **Detenerse y esperar autorización.**

## Historial E03.3 — conservado

## Estado vigente — E03.3 completada localmente — 27/10/2026

America/Cayenne. **Ruta paginada por IDs implementada y validada sintéticamente. E03.4 y E04 no iniciadas.** Prevalece este encabezado sobre la historia inferior.

Aplicación: ruta pública modificada y nuevo lib/catalogo-publico.ts. SQL etiquetado parametrizado selecciona IDs por categoría literal, CASE disponible/vacío, createdAt DESC e id DESC; LIMIT/OFFSET enlazados. Selección, count y un findMany por IDs dentro de RepeatableRead usando solo cliente transaccional. Página vacía omite detalles. Se restaura orden SQL y calcula reservationTiming fuera de transacción. Select, imágenes (hasta tres por orden), fallback, reservas y acceso invitado conservados.

Cambios deliberados: gramática decimal estricta, page/limit positivos seguros, limit <=100, offset seguro, 400 genérico para inválidos; defaults 1/20 para ausentes/vacíos y primera ocurrencia para repetidos. Sin cota fija de page ni allowlist de categorías. No-store también en 400/500; sin logs de datos internos. Desempate id DESC explícito.

Adaptados fixture E03, contrato E03.2 y SEC01; creada suite E03.3. **120 pruebas aprobadas, 0 fallos, 0 TODO y 0 omitidas**: 52 baseline congelado, 16 oráculo/contrato objetivo, 49 consulta E03.3, 3 SEC01. Los cinco TODO se sustituyeron por assertions de la implementación real simulada. TypeScript noEmit/incremental false y ESLint focalizado: exit 0. Detalle de comandos, correcciones iniciales y límites en E03-ANALISIS.md. Evidencias: output/e033/tests.tap y tests-stderr.log.

Checkpoint propio: output/e033/checkpoint-20261027, con copias, huellas SHA-256, estado Git y diff previo del alcance. No se alteró checkpoint anterior ni trabajo local ajeno. Baseline anterior embebido en fixture, ejecutable sin depender de output.

Pendiente de laboratorio real: SQL/binding, snapshot bajo concurrencia, compatibilidad del pool, planes, coste de OFFSET/count, latencia y número de consultas internas Prisma para imágenes. El mock valida llamadas de aplicación y contrato, no PostgreSQL. Persisten cambios posibles entre páginas y principal tardía fuera de las tres imágenes.

**Condiciones para E03.4:** nueva autorización explícita, PostgreSQL aislado definido y datos sintéticos; diseñar comprobación SQL/transacciones y mediciones antes de proponer índices. No conectar servicios ni iniciar E03.4/E04 desde esta etapa.

Sin .env, bases de datos, servicios reales, SQL/PGlite, build, Playwright, suites generales, migraciones, instalaciones, npm audit, cambios de schema/índices, uploads/cron/WhatsApp, commit/push/deploy. **Detenerse aquí.**

## Historial E03.2 — conservado, no vigente

## Estado vigente — E03.2 completada — 27/10/2026

America/Cayenne. **Contrato ejecutable sintético terminado; aplicación sin cambios. E03.3 y E04 no iniciadas.** Este encabezado sustituye el estado E03.1 inferior, conservado como historia.

Creado `tests/fixtures/e03-catalogo.cjs`: fixtures, Prisma simulado, adaptador cerrado de ruta/política reales con reloj fijo y oráculo independiente. Creado `tests/e032-catalogo-contract.test.cjs`: baseline y objetivo claramente separados. Actualizados únicamente E03-ANALISIS.md y este documento.

Único comando de validación: `node --test tests/e032-catalogo-contract.test.cjs`. **63 ejecutadas/aprobadas, 0 fallos y 5 TODO sin implementar; 68 casos registrados, 2 suites, exit 0.** Baseline 52/52; verificaciones del oráculo/diferencia/validador sintético 11/11. Dos ejecuciones del mismo comando: ambas 63/5; la segunda tras reforzar guardas para impedir que un acceso denegado se confunda con un 500 esperado. No se relajaron assertions. Advertencia experimental de Node por borrado nativo de tipos; sin compilador/typecheck ni archivos emitidos.

Caracterizados grupos/fechas/empates, categorías configuradas/ocultas/Unicode/dinámicas/accesorios/desconocidas, páginas/metadatos, proyección pública, imágenes/fallback, reservas futuras/vencidas/manuales/automáticas/legacy, acceso sin sesión, no-store y errores. Matriz de 23 casos page/limit y matriz de categorías con compatibilidad en [E03-ANALISIS.md](E03-ANALISIS.md).

Los verdes caracterizan defectos existentes: lectura global antes del recorte, parámetros inválidos aceptados, empate dependiente de entrada, principal tardía ausente y errores sin no-store explícito. **No certifican optimización ni contrato objetivo de la ruta.** Oráculo independiente fija rango/fecha/id DESC; validador de trazas sintéticas define detalle <=limit, lote sin N+1 y parametrización/RepeatableRead. Cinco TODO mantienen visible lo pendiente de implementación/decisión.

Pendiente antes de E03.3: aprobar gramática/cotas/errores de parámetros, vacíos/repetidos y categorías ocultas/desconocidas/accesorios sin configuración. No se imponen límites 100/100000, status 400 ni allowlist. Reservas vencidas no se reclasifican; portada y JSON se preservan. Offset puede omitir/repetir ante cambios de estado; simulación no prueba aislamiento real ni planes/latencia PostgreSQL.

Próximo alcance posible, **solo mediante instrucción E03.3**: ruta pública + nuevo lib/catalogo-publico.ts; adaptar fixtures/test E03.2 y tests/sec01-catalogo.test.cjs; nuevo tests/e033-catalogo-query.test.cjs y actualización documental. Revisar imports/guardas antes de conectar el nuevo módulo. No iniciar SQL real, índices, E04 ni cambios en consumidores por inferencia.

Aislamiento: no importa PrismaClient/configuración/env, no usa helper antiguo con require abierto; Node evalúa fuentes confiables revisadas con imports explícitos, Temporal→jsbi local y sin acceso a proveedores. Guardas nuevas verificadas, anteriores sin cambios. Sin SQL/PGlite, servicios, .env, build, tsc, ESLint, Playwright, suites generales, npm audit, instalaciones, uploads/cron/WhatsApp, commit/push/deploy. Checkpoints y evidencia anteriores conservados. **Detenerse aquí.**

## Historial E03.1 — no es la instrucción vigente

## Estado vigente — E03.1 completada — 27/10/2026

America/Cayenne. **Diagnóstico exclusivamente documental terminado. E03.2 y E04 no iniciadas.** No se implementó código funcional, SQL, índices, esquema ni configuración.

Entregables: [E03-ANALISIS.md](E03-ANALISIS.md) y este estado. El informe contiene flujo, evidencia, contrato, reservas, validación, alternativas A/A2/B/C, concurrencia, seguridad, pruebas sintéticas, archivos futuros, aceptación y rollback.

Hallazgo principal **DB01/P2 confirmado estáticamente**: findMany materializa todos los productos de la categoría y hasta tres imágenes por producto antes de sort/slice. useCatalogo pide seis por página. Cantidad productiva, planes y mejoras de tiempo no medidos.

Recomendación: **B, IDs con CASE + LIMIT/OFFSET parametrizados y detalles Prisma en bloque**, manteniendo select y reservationTiming; selección/count/detalles en snapshot RepeatableRead por petición. Rango por estado persistido: vacío/disponible primero; resto junto por createdAt DESC; proponer id DESC para empates. A simple no expresa el rango; A2 por dos grupos es viable pero agrega conteo/fronteras. Cursor queda para el futuro.

Riesgos que deben conservarse visibles:

- Vencimiento no equivale a disponibilidad: el helper no cambia estado ni libera reservas. Reordenar por expiración alteraría negocio.
- ID estabiliza conjunto estático; cambios entre páginas pueden omitir/repetir productos. E01 deduplica, pero no recupera omitidos ni actualiza duplicados.
- Parámetros sin límites; endurecerlos cambia casos inválidos y requiere definir límites/errores. Categorías dinámicas, ocultas y accesorios sin configuración necesitan compatibilidad expresa.
- Portada principal fuera de primeras tres puede omitirse hoy. No reducir imágenes ni corregir galería incidentalmente en E03.
- No publicar campos privados ni depender de sesión; conservar contrato, no-store y guards de useCatalogo. SQL más corto no prueba mayor velocidad.

**Próxima microetapa exacta propuesta: E03.2 — contrato ejecutable sintético**, solo tras instrucción específica. Crear `tests/e032-catalogo-contract.test.cjs` y `tests/fixtures/e03-catalogo.cjs`; caracterizar la ruta actual con Prisma simulado y separar el oráculo propuesto con desempate ID; actualizar docs E03. Sin implementación funcional ni SQL; autorizar expresamente solo sus pruebas focalizadas y revisar aislamiento de helpers. No iniciar E03.3/E04 por inferencia.

Trabajo previo preservado: numerosos cambios locales y archivos sin seguimiento, incluidos useCatalogo y docs/audits. E02 permanece cerrada; sus estados «E03 no iniciada» describen el traspaso anterior, sin necesidad de reescribirlos. Checkpoint técnico heredado `output/e024/resume-4/source-checkpoint.json` intacto; guards/evidencia no modificados ni recertificados íntegramente.

Verificación E03.1: revisión de texto, Git y huellas de los archivos revisados/checkpoint. No SQL, servicios reales, build, TypeScript, ESLint, Playwright ni suites; no .env, instalaciones, npm audit, proveedores, cron, commit/push/deploy. No se reutilizan resultados E02 como aprobación de una futura implementación E03. **Detenerse aquí.**
