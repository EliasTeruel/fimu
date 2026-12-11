> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E03.4-A — Laboratorio PostgreSQL aislado

Fecha: 27/10/2026, America/Cayenne. **Preparación documental concluida; infraestructura bloqueada por Docker no disponible. E03.4-B/C y E04 no iniciadas.** No hay laboratorio ejecutable ni aislamiento certificado todavía.

## Comprobaciones realizadas

Leídos AGENTS.md, encabezados E03-ESTADO/E03-ANALISIS, helper y ruta E03.3, schema.prisma, prisma.config.ts y package.json. Revisados guards E06/E021, validate-isolated.cjs y adaptador E03. Revisados estado Git y checkpoint E03.3. Las seis copias originales del checkpoint coinciden con SHA-256 del manifiesto; contiene el estado anterior a E03.3, no una instantánea de la implementación final. Sin modificar checkpoint ni archivos funcionales.

| Comprobación sin instalar/iniciar | Resultado |
|---|---|
| Get-Command docker / docker-compose | No encontrados en PATH |
| Docker CLI/Desktop en rutas habituales bajo Program Files | Ambos ausentes; no prueba ausencia en todas las ubicaciones posibles |
| Docker Compose | No verificable sin CLI; ejecutable independiente no encontrado |
| Motor/contexto Docker | No consultado ni iniciado; disponibilidad no demostrada |
| psql, postgres, podman | No encontrados en PATH |
| Puertos candidatos 55434 y 55435 | Get-NetTCPConnection no disponible en esta sesión; netstat TCP no mostró entradas coincidentes. No certifica que puedan reservarse ni excluye rangos reservados de Windows; comprobar otra vez antes del arranque |
| Prisma instalado | prisma y @prisma/client 6.19.3, leídos como JSON; package.json declara ^6.19.0 |
| PostgreSQL previsto | Major 16; parche y digest de imagen pendientes de seleccionar y fijar antes de ejecutar |

PostgreSQL 16 figura entre los soportados por [Prisma ORM v6](https://www.prisma.io/docs/orm/v6/reference/supported-databases), documentación oficial consultada. Esto confirma compatibilidad declarada, no el funcionamiento local del motor, sus librerías, pool o transacciones.

Por instrucción del usuario, al faltar Docker se detiene la preparación de infraestructura: **no se crean Compose, scripts de arranque, SQL ni fixtures ejecutables**. Se crean únicamente este documento y el encabezado de estado.

Alternativas, todas pendientes de nueva autorización: habilitar una instalación Docker ya existente fuera de PATH si el usuario indica su ubicación; instalar Docker Desktop con backend Linux en otra etapa; usar una VM local descartable con PostgreSQL 16 y aislamiento equivalente. PostgreSQL nativo en un directorio exclusivo requeriría controles nuevos de servicio/puertos/borrado y no será sustitución automática. No usar una base ya existente, Supabase, PGlite ni un servicio remoto como atajo.

## Diseño propuesto, no implementado

Carpeta futura `tests/e034/`:

| Archivo propuesto | Responsabilidad |
|---|---|
| compose.lab.yaml | PostgreSQL y red privada, imagen fijada por digest, tmpfs, límites de recursos |
| lab-manifest.json | Identidad esperada, imagen/digest, puerto, base, hashes de fuentes; sin contraseña |
| lab-control.cjs | Entorno limpio, control de ciclo de vida y preflight; acciones explícitas y sin autoarranque |
| destination-guard.cjs | Verificación previa a conexión y habilitación de operaciones por fases |
| destination-guard.test.cjs | Casos negativos sin red, incluyendo host/puerto/base/identificador y metadatos Docker incorrectos |
| schema.lab.sql | DDL mínimo revisado, nunca migraciones productivas |
| fixtures.cjs | Datos deterministas generados; sin lectura de datos existentes |
| catalog-postgres.test.cjs | Adaptador cerrado de fuentes reales, dos conexiones y pruebas de snapshot |
| benchmark.cjs | Comparación controlada y planes; habilitación independiente posterior |

No existen por esta etapa; los nombres son un contrato propuesto para implementar/revisar antes de E03.4-B. Evidencia futura en output/e034, sin incluir contraseñas, URLs completas o entorno heredado.

PostgreSQL local: proyecto exclusivo `fimu-e034-lab`, base descartable `fimu_e034_lab`, publicación exacta `127.0.0.1:55434:5432`; no usar 0.0.0.0, IPv6, host networking, servicios del host ni cambio automático al puerto alternativo. Puerto 55435 solo sería alternativa explícitamente revisada en manifiesto/configuración/guard.

Usar imagen oficial PostgreSQL 16 de variante fijada y digest inmutable. Nada de latest ni descargas implícitas: la imagen debe estar disponible localmente; obtenerla requeriría permiso aparte para descarga del registro. Red dedicada internal, sin servicios externos; comprobar aislamiento real en Docker Desktop antes de aprobar ejecución. Datos PostgreSQL en tmpfs exclusivo (incluida la ruta PGDATA de la variante elegida), sin bind mounts, volúmenes existentes, socket Docker ni directorios del usuario. Sin extensiones de red, FDW, dblink, herramientas de proveedor ni privilegios de host. Recursos limitados y sin reinicio automático. No publicar herramientas administrativas.

Crear credenciales sintéticas aleatorias por ejecución, exclusivas del laboratorio: rol bootstrap y rol de pruebas con permisos mínimos sobre el esquema de pruebas. No imprimir contraseñas ni reutilizar usuarios/contraseñas de otras instalaciones. No habilitar trust para conexiones de clientes. Construir URL internamente a partir de constantes validadas y secreto sintético; pasar datasource explícito al PrismaClient aislado. Nunca tomar DATABASE_URL/DIRECT_URL ni otras variables de la sesión. Subproceso con lista mínima explícita de variables del sistema, sin heredar NODE_OPTIONS, PG*, proxies ni configuración de proveedores.

No importar `lib/prisma.ts`, no ejecutar CLI Prisma ni `prisma.config.ts`: este último llama a dotenv.config(). El futuro adaptador debe impedir cualquier lectura de .env incluso por dependencias; revisar el cliente generado y sus rutas de carga antes de permitir su importación. Si no se puede demostrar, bloquear ejecución y diseñar cliente aislado en otra etapa. No levantar Next ni cargar autenticación, Cloudinary o WhatsApp.

## Guard de destino: denegar antes de SQL

El guard no existe aún. Requisitos de implementación y aceptación:

1. Antes de conectar: manifiesto con versión y campos exactos; rechazar faltantes, extensiones inesperadas y cambios de hash. Parsear URL sin registrarla: protocolo postgresql, host literal 127.0.0.1, puerto 55434, base fimu_e034_lab, rol esperado, sin fragmentos, hosts alternativos, sockets Unix ni parámetros que cambien destino. Parámetros de timeout/pool solo por allowlist. Rechazar localhost, IPv6, hosts DNS, codificaciones ambiguas y valores heredados.
2. Antes de cualquier SQL: consultar solo el motor Docker local validado por named pipe; rechazar contextos remotos, DOCKER_HOST heredado y túneles. Crear identidad aleatoria por ejecución, conservar ID completo de contenedor devuelto por creación y nonce en manifiesto temporal/control de arranque. Inspeccionar por ID exacto: etiquetas, nonce, imagen/digest, proyecto, red internal, publicación loopback y puerto exactos, tmpfs, ausencia de otros montajes/redes/privilegios. Confirmar identidad configurada en archivo de arranque dentro del contenedor mediante lectura no SQL. No basta nombre de contenedor o de variable.
3. Solo con preflight completo, habilitar conexión. Primera operación SQL permitida será una atestación de solo lectura (base/usuario/versión/identidad de cluster configurada por nonce). No ejecutar DDL, fixtures ni consulta de catálogo antes de comprobarla. El nonce debe provenir del arranque verificado por Docker, no fijarse en la sesión cliente para hacer pasar la prueba. Diferenciar puerto del host 55434 de puerto interno PostgreSQL 5432. Cualquier discrepancia cierra conexiones y falla; sin fallback.
4. Bootstrap permitido únicamente sobre el contenedor recién creado y vacío, después de atestación. Crear marcador de laboratorio de solo lectura para el rol de pruebas, con nonce y versión de fixtures. Cada nuevo cliente vuelve a validar preflight y marcador; mantener checks ante reinicio/reemplazo del contenedor. Separar capacidades bootstrap, lectura, escritura concurrente y limpieza; nunca ofrecer SQL arbitrario como argumento de CLI.
5. Defensa adicional obligatoria para el proceso que ejecuta Prisma: restricción de salida a nivel SO/sandbox a 127.0.0.1:55434, denegando resto de red y lectura de .env. El motor nativo puede eludir parches de net/fetch de Node. Si no se puede establecer y comprobar esta restricción en Windows, bloquear ejecución; revisar como alternativa un runner aislado en contenedor con solo fuentes revisadas y red privada, lo que requeriría cambiar formalmente su allowlist de destino. No asumir que la red internal del servidor aísla al runner del host.

Pruebas negativas previas sin red: cada campo incorrecto, contenedor sustituido, nonce ajeno, digest distinto, puerto ocupado/reservado, montaje o red adicional, contexto remoto, parámetros extra, guard ausente, lectura dotenv y ausencia de restricción de red. Deben fallar antes de abrir conexión o emitir SQL. Revalidar justo antes de cada fase para reducir carreras; no se promete protección ante un administrador host malicioso.

Guards existentes: E06 bloquea transportes JS; E021 abre solo IPC del build y no sirve para PostgreSQL. validate-isolated contiene modos install/build/start y variables sintéticas para otros fines: no reutilizar su ejecutor. El fixture E03 permite únicamente imports revisados y Prisma simulado; sirve de patrón de carga de fuentes, no de firewall del motor real. Todos permanecen sin cambios.

## Esquema mínimo y fixtures futuros

DDL manual de laboratorio con nombres físicos del schema: productos y producto_imagenes. Productos: id entero PK, nombre/descripcion, precio double precision, imagenUrl, categoria, estado NOT NULL, createdAt timestamp(3), reserva_politica jsonb, reserva_expira_en timestamp(3), reserva_pausada boolean y reserva_saldo_ms entero; incluir updatedAt/stock y campos privados sintéticos si se usan en fixtures para comprobar exclusión. Imágenes: id entero PK, productoId entero FK real, url, esPrincipal boolean, orden entero y createdAt timestamp(3). No insertar reservadoPorUsuarioId ficticio con FK a un usuario inexistente; no se necesitan usuarios/carritos/configuración de categorías para esta ruta. No copiar directamente productoId=999 del fixture simulado: enlazar cada imagen a su producto real.

Solo PK necesarias para identidad/FK en el esquema mínimo; **sin índices secundarios nuevos ni optimizaciones**. Registrar esta diferencia respecto de índices existentes en schema.prisma: resultados del mínimo no representan rendimiento de producción. Replicar índices existentes requeriría alcance posterior explícito; no cambiar aplicación ni schema productivo.

Semilla determinista y reloj congelado 2026-10-27T12:00:00Z para serialización de reservas, sin alterar reloj del servidor. Casos: estado vacío/disponible, reservado, vendido y desconocido; fechas empatadas e IDs desordenados; fimu/accesorios/oculta/Unicode/dinámicas y categoría literal con caracteres SQL; categorías sin filas. Tamaños 0/1/6/7/60/1000 y volumen grande acotado por recursos, sin crecimiento ilimitado. Imágenes 0/1/3/4, empate en orden, principal tardía y fallback relativo ficticio, nunca descargar URLs. Reservas futuras/vencidas/en el instante, pausas manuales/automáticas y política legacy.

## Plan de comparación futura

Baseline: fuente congelada E03.2 con huella verificada, adaptada al cliente aislado; E03.3: helper/ruta reales con imports cerrados y datasource explícito. No reimplementar el algoritmo optimizado en el benchmark. Mismos datos, reloj, conexión, configuración y proyección. Comparar JSON por ID, orden cuando no hay empates y oráculo id DESC para ruta nueva; los cambios autorizados de parámetros/empates/no-store no son regresiones del baseline.

Medir por separado productos detallados materializados (baseline N, nueva <=limit), IDs, imágenes, bytes aproximados, llamadas Prisma y SQL reales emitidos. Instrumentar eventos query de Prisma incluyendo BEGIN/COMMIT/control de aislamiento y consultas internas de relación; no confundir tres llamadas de aplicación con tres sentencias SQL. No registrar URL/credenciales ni parámetros en bruto. Informar diferencias de conteo con página vacía.

Latencia: carga inicial fuera de ventana; warmup documentado (5), luego 30 muestras por escenario alternando baseline/nueva, mediana/p95 y dispersión; separar cold start, DB y serialización. Páginas inicial/intermedia/profunda/vacía, limit 1/6/20/100. Sin concurrencia durante benchmark de latencia. Registrar versión/digest, hardware/recursos, cardinalidad y ausencia de índices secundarios.

EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) ejecuta consultas: solo tras permiso explícito posterior. Analizar selección IDs, count y SQL real de detalles/imágenes del baseline y nueva ruta con valores sintéticos enlazados; registrar filas, filtros, sort, buffers hit/read, planificación y ejecución. No deducir mejora por texto SQL ni extrapolar tmpfs a producción. No crear índices.

RepeatableRead: dos clientes/conexiones independientes A/B y barreras deterministas, sin sleeps. A inicia transacción y selecciona IDs; B cambia estado, inserta/elimina producto o modifica imagen y confirma; A continúa count/detalles y debe observar snapshot anterior consistente. Una nueva petición tras commit ve cambios B. Verificar nivel de aislamiento y conexiones distintas; test control ReadCommitted debe evidenciar diferencia bajo la misma coordinación. Decorar cliente transaccional en adaptador para barreras sin modificar helper. Mantener timeout acotado, rollback/disconnect en finally y capturar fallos. Snapshot dentro de una petición no garantiza estabilidad entre páginas distintas.

## Comandos previstos, NO ejecutados

Contrato futuro del controlador (archivos aún inexistentes):

```powershell
node tests/e034/lab-control.cjs preflight
node --test tests/e034/destination-guard.test.cjs
node tests/e034/lab-control.cjs create --authorize-e034-b
node tests/e034/lab-control.cjs attest
node tests/e034/lab-control.cjs bootstrap --authorize-e034-b
```

El controlador deberá ejecutar Compose con archivo/proyecto explícitos, entorno limpio y carga automática de .env deshabilitada, sin pull/build implícitos. Preflight no conecta a PostgreSQL; create no debe reutilizar contenedores existentes. attest habilita exclusivamente SQL de identificación tras validación Docker. bootstrap aplica solo DDL/fixtures revisados. Las banderas no sustituyen autorización humana. Pruebas reales/benchmark/EXPLAIN corresponden a autorización posterior delimitada, no se inician como parte del arranque. Limpieza futura también por controlador, verificando ID/nonce y deteniendo/eliminando exclusivamente el contenedor descartable; nunca prune ni eliminación global.

## Riesgos, autorizaciones y cierre

| Prioridad | Evidencia / bloqueo | Próxima acción | Esfuerzo |
|---|---|---|---|
| P1 | Docker/Compose no disponibles | Usuario habilita herramientas o autoriza instalación en etapa separada; no instalar ahora | Medio |
| P1 | prisma.config carga dotenv; engine real fuera de guards JS | Implementar/revisar carga aislada y restricciones SO antes de SQL | Medio |
| P1 | Guard/identidad aún son diseño | Implementar y aprobar casos negativos antes del arranque | Medio |
| P2 | Puerto no reservado, imagen sin digest | Revalidar puertos/contexto y fijar digest/parche local | Bajo |
| P2 | Red internal/publicación Desktop no probadas | Verificar loopback y ausencia de salida; bloquear si fallan | Medio |
| P2 | Sin medición real, esquema mínimo sin índices secundarios | Reportar límites; no certificar rendimiento productivo | Medio |

Autorización necesaria para B: aprobar herramientas/imagen (y descarga separada si falta), configuración concreta con digest/recursos/puerto, implementación de guards y aislamiento SO, creación/arranque del contenedor y base descartable, SQL limitado de atestación/DDL/fixtures y limpieza exclusiva. No autoriza bases existentes, producción, índices ni benchmark/EXPLAIN por inferencia. Las condiciones deben ser revisables antes de solicitar permiso final de ejecución.

No se ejecutaron SQL, CLI Prisma, seed, contenedores, servidores, instalaciones, build, Playwright ni tests; no son necesarios para estos dos cambios Markdown. No se leyeron .env ni se imprimieron credenciales. Sin commit/push/deploy. E03.3 conserva su validación histórica (120 tests), no recertificada aquí. **Detenerse y esperar autorización; B/C/E04 no iniciadas.**