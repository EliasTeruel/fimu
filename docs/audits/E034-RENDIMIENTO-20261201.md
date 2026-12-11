> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E03.4-C — Comparación y planes SQL — 01/12/2026

## Resultado y decisión

**Medición local completada: diez escenarios, 600 muestras y 68 planes EXPLAIN ANALYZE.** Ambas rutas devolvieron JSON público idéntico en todos los escenarios y muestras. No se modificó código funcional ni se crearon índices.

La implementación actual limita la materialización de productos al tamaño de página y mejora notablemente los escenarios medianos/grandes de este laboratorio. No es universalmente más rápida: para 60 productos la mediana aumentó aproximadamente cuatro milisegundos. Se conserva esta regresión como tradeoff observado, sin introducir otra estrategia de consulta ni afirmar que sea aceptable para cualquier SLA.

E03 queda validada localmente en sus etapas SQL, Prisma/concurrencia y medición. Esto no autoriza publicación ni predice tiempos de producción. Próximo frente: baseline E04.2-A de JavaScript/carga diferida con la aplicación actual, antes de cambiar imports.

## Método

- PostgreSQL 16.15, Prisma 6.19.3, Node 26.13.0 Linux. Host reportado: Intel i7-1165G7. PostgreSQL limitado a 1 CPU/768 MiB; ejecutor a 2 CPU/2 GiB. Datos en tmpfs de 512 MiB.
- Dos contenedores nuevos sin red, socket Unix compartido, sin listeners TCP, sin .env ni credenciales del proyecto. Identidad y marcador exclusivos comprobados. Mismo aislamiento que E03.4-B y fuentes verificadas por SHA256.
- Misma base y un cliente Prisma con pool de **una conexión** para ambas variantes; sin escritores concurrentes durante el benchmark. No se mide la paralelización que Promise.all podría obtener con otro tamaño de pool.
- Fuente anterior: `BASELINE_SOURCE` congelada en `tests/fixtures/e03-catalogo.cjs`, extraída mediante JSON.parse sin ejecutar el fixture. Se guardó texto exacto y hash. Fuente actual: ruta `app/api/productos/publico/route.ts` y helper `lib/catalogo-publico.ts` reales. Ambas usan Prisma real, NextResponse real y la política real de reservas.
- Reloj de serialización congelado a 2026-10-27T12:00:00Z. Fechas de productos únicas para evitar comparar empates indefinidos de la versión anterior. Logs de consola del baseline silenciados en el adaptador; no se cobra ese costo a la versión antigua.
- Cinco calentamientos por variante/escenario y treinta muestras por variante, alternando el orden anterior/actual en cada par. 100 calentamientos y 600 muestras finales. Veinte primeras llamadas guardadas aparte; **no son cold starts controlados**, pues la base/proceso pueden estar calientes de escenarios anteriores.
- Mediana, p95 empírico, mínimo, máximo y desviación estándar guardados. El p95 de 30 observaciones no es una estimación robusta de colas productivas. Escenarios ejecutados en bloques, sin control de otros procesos del host.
- Tiempo desde invocar GET hasta recibir Response, incluyendo Prisma, orden/transformación y JSON.stringify de NextResponse; Request se prepara antes. Parsear el JSON de respuesta/assertions se hace fuera de la ventana. No incluye HTTP de red, servidor Next en ejecución, TLS, navegador ni proveedor remoto.
- Instrumentación de materialización y EXPLAIN separados de las 600 muestras. No se suman tiempos EXPLAIN para explicar la mediana de la ruta. La serialización JSON adicional registrada es una sola observación diagnóstica por variante, no otro benchmark estadístico.

## Datos y tiempos finales

Fixtures totales: 8.073 productos y 30.184 imágenes, incluidas las fixtures previas de contrato. Categorías medidas: 60, 1.000 y 5.000 productos con tres imágenes cada uno; otra de 1.000 productos con doce imágenes cada uno. Nombres/URLs/descripciones sintéticos; sin descargas de imágenes. Tablas mínimas, solo PK, sin índices secundarios; ANALYZE ejecutado tras insertar fixtures.

| Categoría / escenario | Límite / página | Anterior mediana / p95 (ms) | Actual mediana / p95 (ms) |
|---|---:|---:|---:|
| 60, primera | 6 / 1 | 8,48 / 13,29 | 12,33 / 17,72 |
| 1.000, primera | 6 / 1 | 37,42 / 58,04 | 12,58 / 18,71 |
| 5.000, primera | 6 / 1 | 166,61 / 185,04 | 12,64 / 16,02 |
| 5.000, intermedia | 20 / 125 | 155,42 / 164,60 | 9,95 / 14,82 |
| 5.000, profunda | 100 / 50 | 156,36 / 165,71 | 13,38 / 14,46 |
| 5.000, vacía | 6 / 835 | 177,68 / 200,98 | 7,65 / 9,88 |
| 1.000 × 12 imágenes | 1 / 1 | 59,62 / 66,72 | 8,01 / 12,11 |
| 1.000 × 12 imágenes | 6 / 1 | 56,74 / 80,70 | 11,37 / 15,48 |
| 1.000 × 12 imágenes | 20 / 1 | 51,74 / 56,45 | 8,24 / 11,31 |
| 1.000 × 12 imágenes | 100 / 1 | 56,38 / 72,86 | 13,49 / 19,13 |

La diferencia no escala de forma monótona con el límite: costo fijo, caché, planificación y ruido del host afectan resultados. No inferir un umbral exacto para cambiar de estrategia a partir de estas cuatro cardinalidades.

## Materialización y consultas

Primera página de 5.000: la versión anterior materializa 5.000 productos y 15.000 imágenes en Prisma, frente a seis productos y 18 imágenes en la actual. La representación JSON de los detalles materializados pasó de 3.416.178 a 4.105 bytes. **Es una aproximación de objetos recibidos por el código JS, no memoria heap ni bytes del protocolo PostgreSQL.** El JSON público fue idéntico: 3.544 bytes en ambas versiones; no hubo ahorro del payload HTTP en ese escenario.

Consultas por llamada instrumentada, excluyendo las barreras del instrumento:

- Anterior: tres SELECT, sin transacción explícita.
- Actual con productos: cuatro SELECT + BEGIN/SET ISOLATION/COMMIT = siete sentencias.
- Actual vacía: dos SELECT + BEGIN/SET ISOLATION/COMMIT = cinco sentencias, cero detalles e imágenes.

La primera captura tuvo eventos query tardíos que mezclaban algunas fronteras (dos/cuatro SELECT en baseline). Se conserva en `output/e034c-20261201/` y **no se usa para los conteos finales**. Se añadió una consulta marcador y se espera su evento antes y después de cada captura; los marcadores quedan fuera del benchmark y de los planes. La repetición r2 corrigió esa captura. En r3 se limitó el reloj fijo al módulo de reservas, conservando Date nativo en el comparador anterior para evitar un sobrecosto artificial. Los dos intentos previos se conservan. La repetición final `output/e034c-20261201-r3/` exige tres SELECT en cada baseline y cuatro/dos en la actual. Las 600 muestras finales provienen íntegramente de r3.

## Hallazgos de EXPLAIN

1. **Imágenes:** con seis productos de doce imágenes, la consulta agrupada devuelve 72 filas y Prisma expone solo 18. Con cien devuelve 1.200 y expone 300. No se aplica límite SQL por producto en esos lotes. Con un único producto Prisma sí emite LIMIT y el plan devuelve tres filas. No afirmar un exceso universal para cualquier página.
2. **OFFSET:** la primera página usa top-N heapsort; la profunda y la vacía ordenan los 5.000 candidatos con quicksort. Evitar materializar detalles fuera de página no elimina el trabajo de ordenar/recorrer candidatos ni count. Los tiempos individuales de selección de IDs están en plan-overview.json; son planes con instrumentación, no percentiles.
3. **Count:** hace escaneo secuencial de productos en este esquema mínimo. El costo sigue existiendo aun cuando la página está vacía.
4. **Detalles:** búsqueda de productos por PK mediante Index Scan. Imágenes usan Seq Scan + Sort: para la primera página grande devolvieron 18 y filtraron las otras 30.166 filas. **El schema de la aplicación declara índices secundarios, incluido productoId; este laboratorio no los reproduce.** No extrapolar ese escaneo al esquema productivo ni recomendar un índice duplicado.
5. Los planes inspeccionados usaron buffers compartidos calientes y ordenamientos en memoria. No son medidas de lectura fría de disco. Planes JSON completos incluyen buffers, filas, planificación y ejecución de las consultas capturadas.

Prioridades posteriores: si se decide optimizar más la base, repetir con los índices ya declarados y cardinalidades representativas; medir galerías grandes antes de proponer LATERAL/window functions o cambiar estrategia de relaciones. No cambiar conteo, cursor, índices ni contrato de imágenes incidentalmente.

## Reproducción y cierre

```powershell
$env:FIMU_LAB_RUN_ID='20261201-r3'
node tests/e034/prisma-lab.cjs prepare --benchmark
node tests/e034/prisma-lab.cjs run --benchmark
node tests/e034/benchmark-report.cjs
```

Para repetir, elegir un RUN_ID nuevo: el controlador rechaza directorios/recursos existentes y conserva los intentos previos. Solo acepta letras minúsculas, números y guiones. El esquema y usuario internos conservan el nombre de la fixture de B; cada ejecución tiene contenedores/socket/marcador distintos.

Archivos añadidos: `benchmark-fixtures.sql`, `benchmark-run.cjs`, `benchmark-report.cjs`. `prisma-lab.cjs` ahora admite `--benchmark` y sufijo de ejecución; su modo B sigue disponible. Ningún archivo de aplicación, schema productivo o dependencia cambió.

Evidencias finales: `output/e034c-20261201-r3/{summary,samples,plans,plan-overview,environment}.json`, `comparison.md`, hashes/fuentes en `input/`, baseline congelada, logs y códigos de salida. Parámetros de SQL permanecen en memoria para replay; no se guardan en el informe de eventos. No hubo .env, producción, migraciones, servicios externos, commit, push ni deploy.

Sintaxis CJS, diff y ESLint focalizado aprobados (exit 0); Next avisó por ausencia de pages/app en la copia mínima de herramientas. TypeScript/build de la aplicación no se repitieron porque sus fuentes no cambiaron. Prisma generate sí se ejecutó en el contenedor. Ambos contenedores r3 terminaron exit 0 y están detenidos; datos tmpfs desaparecidos. Se conservaron contenedores/socket para inspección sin prune ni tocar el laboratorio persistente.
