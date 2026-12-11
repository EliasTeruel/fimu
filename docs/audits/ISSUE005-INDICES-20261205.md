# ISSUE-005 ? ?ndices de im?genes: an?lisis y protocolo

Fecha: **05/12/2026**, America/Cayenne. Estado: **parcial; validaci?n externa pendiente**. No se consult? una base remota ni se ejecutaron cargas, DDL o nuevas pruebas de aplicaci?n.

## Decisi?n

Conservar E03.5. No crear, quitar ni reemplazar ?ndices con la evidencia disponible. La transferencia acotada est? demostrada en el laboratorio hist?rico; no est? demostrada la presencia del ?ndice ni la distribuci?n del destino real. S?lo considerar una propuesta de cambio despu?s del inventario f?sico y la medici?n representativa acordada. No hay implementaci?n adicional aprobada ni necesaria para este an?lisis.

## Versi?n y contraste del estado actual

Revisi?n del ?rbol local con cambios previos, sobre HEAD `8466df03105677fe4b4a14b3fe4fdaded3fccf20` (HEAD no representa todo el ?rbol). Se preservaron los cambios existentes. No se leyeron archivos .env, credenciales, respaldos ni datos personales.

- `lib/catalogo-publico.ts`: SHA256 `d2259980bcd79c42042aab4ac202d518c6a487842d3c3e8fff3407cb4f42e274`. Coincide con el manifiesto E03.5: consulta parametrizada, LATERAL, orden por orden y LIMIT 3 por producto; m?ximo 100 productos. No reimplementar.
- `prisma/schema.prisma`: SHA256 `7757620bc43b979b13d86c54a45216773e10fc07c2f102b0415a809f74bee5e6`. Coincide con el manifiesto hist?rico; ProductoImagen declara ?ndices separados sobre productoId y esPrincipal. Declaraci?n no demuestra aplicaci?n.
- `tests/e035/baseline-helper.ts`: SHA256 `d3a6b162162edfa8ab0f03c11f98220dbecab78348520633d32d3234afe89d27`, coincide con la referencia hist?rica.
- `tests/e035/benchmark-run.cjs` ya difiere del snapshot hist?rico: incorpora el import de catalogo-response. El diff fue inspeccionado; no se atribuyen mediciones antiguas al runner actual.
- `prisma/migrations/add_indexes.sql` tiene comentada la creaci?n por productoId; el comentario ?ya existe? no es evidencia remota. Adem?s contiene cambios ajenos al alcance, incluida una restricci?n de carrito: no ejecutarlo para comprobar im?genes.
- `prisma/migrations/add_performance_indexes.sql` propone `idx_imagen_producto` sobre (productoId, esPrincipal, orden). No demuestra que exista. Puede servir para filtrar por el primer campo, pero no debe suponerse que resuelve el orden global por orden dentro de un producto, porque esPrincipal est? intercalado y no se filtra. Comparar definiciones completas antes de proponer otro ?ndice.

## Evidencia hist?rica recuperada y comparaci?n

Fuentes: [informe E03.5](E035-IMAGENES-20261204.md), archivos locales summary/samples/plans/environment de `output/e035-20261204/bench-r1`. Se verificaron 600 muestras y 76 planes. Se conserva un [extracto versionable de ocho planes y cuatro escenarios](ISSUE005-EVIDENCIA-20261205.json), con hashes de los originales; s?lo contiene fixtures sint?ticos. No es una captura nueva.

PostgreSQL 16.15 ef?mero sin red, Prisma 7.10.1, Node 26.13.0, una conexi?n; 5 calentamientos y 30 muestras alternadas por variante/escenario. Categor?a bench-images: 1.000 productos, 12 im?genes por producto. environment.json registra el ?ndice B-tree productoId del laboratorio y los ocho planes lo usan. Esto acredita su existencia hist?rica en ese laboratorio, no en producci?n.

| Productos | Filas del scan de im?genes antes ? despu?s | Filas devueltas al driver antes ? despu?s | Mediana de ruta ms antes ? despu?s | p95 de ruta ms antes ? despu?s | Execution Time del plan de im?genes ms antes ? despu?s |
| --- | --- | --- | --- | --- | --- |
| 1 | 12 ? 12 | 12 ? 3 | 1,65 ? 1,85 | 3,11 ? 3,77 | 0,014 ? 0,025 |
| 6 | 72 ? 72 | 72 ? 18 | 2,08 ? 2,28 | 3,03 ? 3,36 | 0,037 ? 0,221 |
| 20 | 240 ? 240 | 240 ? 60 | 3,24 ? 3,08 | 4,67 ? 5,51 | 0,090 ? 0,127 |
| 100 | 1.200 ? 1.200 | 1.200 ? 300 | 5,82 ? 4,72 | 8,05 ? 6,95 | 0,450 ? 0,676 |

En current, el Index Scan devuelve 12 filas por loop, con 1/6/20/100 loops; Sort usa top-N heapsort y Limit devuelve 3 por loop. Las cifras del scan son filas producidas por ese nodo multiplicadas por loops, no un contador exacto de todas las tuplas f?sicas examinadas. No sumar filas de todos los nodos: contar?a las mismas varias veces. Estos planes no muestran filas descartadas por filtro; no se infieren accesos f?sicos de ese silencio. Los buffers del scan son hits 3/18/62/312 en current frente a 3/13/44/217 en baseline, sin shared reads en estos planes calientes.

Execution Time corresponde a un solo replay instrumentado por variante/escenario, no a mediana ni p95. Los tiempos de ruta son las muestras del runner hist?rico, no latencias HTTP del hosting. Las filas DB?driver caen 75%; los bytes HTTP permanecen iguales (670, 3.544, 11.594 y 57.595). No se midieron bytes de protocolo DB; approxDetailJsonBytes no sirve como sustituto comparable. Las seis filas del informe E03.5 concuerdan con summary.json al redondear. No se demuestra una mejora universal de tiempo ni que PostgreSQL examine s?lo tres im?genes.

## Acceso y criterios pendientes

La b?squeda del conector Supabase el 05/12 lo devuelve disponible pero `installed: false`, con una sugerencia previa registrada. No hay herramienta SQL de ese proveedor conectada en esta sesi?n. No se us? prisma.config.ts para conectar: carga dotenv y DIRECT_URL. No se volvi? a solicitar una conexi?n ya pendiente.

Falta identificar el proyecto/esquema y disponer de una sesi?n autorizada de lectura o resultados depurados de un operador. Para el experimento faltan responsable, recurso separado, distribuci?n agregada autorizada (sin IDs, URLs ni personas), fixtures sint?ticos equivalentes, presupuesto de recursos, ventana y l?mites aprobados. ISSUE-003 contin?a pospuesta; no impide consultar metadatos por separado cuando exista acceso.

## Consulta de metadatos preparada, no ejecutada

En sesi?n de lectura del destino identificado, confirmar el esquema antes de sustituir `ESQUEMA_CONFIRMADO`. Una transacci?n breve, sin consultas de filas de negocio ni EXPLAIN ANALYZE. Los timeouts siguientes son topes conservadores propuestos para esta consulta, no l?mites de carga acordados:

```sql
BEGIN READ ONLY;
SET LOCAL statement_timeout = '5s';
SET LOCAL lock_timeout = '1s';
SELECT current_setting('server_version') AS server_version;
SELECT n.nspname AS schema_name, t.relname AS table_name,
       i.relname AS index_name, am.amname AS method,
       x.indisvalid, x.indisready, x.indislive,
       x.indisunique, x.indisprimary, x.indnkeyatts, x.indnatts,
       pg_get_indexdef(i.oid) AS definition,
       pg_get_expr(x.indpred, x.indrelid) AS predicate
FROM pg_catalog.pg_class t
JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace
LEFT JOIN pg_catalog.pg_index x ON x.indrelid = t.oid
LEFT JOIN pg_catalog.pg_class i ON i.oid = x.indexrelid
LEFT JOIN pg_catalog.pg_am am ON am.oid = i.relam
WHERE n.nspname = 'ESQUEMA_CONFIRMADO'
  AND t.relname = 'producto_imagenes'
ORDER BY i.relname;
ROLLBACK;
```

Cero filas exige revisar destino/permisos/nombre de tabla; no concluye ?sin ?ndice?. Fila de tabla con ?ndice NULL distingue tabla visible sin ?ndices. Comparar columnas clave y orden, m?todo, predicado, expresiones, INCLUDE, opclasses/collations y validez; el nombre no basta. `IF NOT EXISTS` por nombre no evita equivalentes con otro nombre. Guardar fecha, alias no secreto del destino, versi?n y salida revisada; un ?ndice inv?lido no se considera disponible para consultas.

## Protocolo de planes y l?mites por acordar

1. Obtener ?nicamente agregados autorizados: n?mero de productos e im?genes, proporci?n de productos sin im?genes, histograma 0/1/2/3/4?12/>12 im?genes, mediana/p95/m?ximo por producto y distribuci?n por categor?as anonimizadas, p?ginas habituales y profundas. Las agregaciones tambi?n consumen recursos: acordar su presupuesto antes de ejecutarlas. No usar pg_stats con valores frecuentes que puedan contener URLs ni exportar filas reales.
2. Preparar una copia permitida seg?n OPERACION, PostgreSQL descartable sin red, datos sint?ticos que reproduzcan esos agregados y tama?os de URL sint?ticos; registrar semilla, cardinalidades, versiones, estad?sticas e inventario de ?ndices. El runner existente crea ?ndices s?lo en su laboratorio: inspeccionarlo antes de reutilizarlo; no es una herramienta de metadatos remotos.
3. Propuesta pendiente de acuerdo: un cliente, concurrencia 1, PostgreSQL 1 CPU/768 MiB y runner 2 CPU/4 GiB (topes hist?ricos), 5 calentamientos y 30 muestras alternadas por variante, m?ximo 10 escenarios/600 muestras y 76 planes, 5 s por sentencia y 10 min totales. Detener ante timeout, error, memoria agotada o destino/aislamiento incorrecto, sin reintentos autom?ticos. Registrar qui?n aprueba topes, ventana y recursos; adaptar cardinalidades a los agregados antes de empezar.
4. Comparar baseline congelado y helper actual con iguales datos, ?ndices, proyecci?n, transacci?n RepeatableRead y par?metros. Incluir 1/6/20/100 productos, p?gina vac?a/profunda, pocos y muchos hijos, sesgo y empates. Para empates conservar el contrato sin desempate; no declarar regresi?n por un subconjunto arbitrario distinto ni a?adir un desempate silenciosamente.
5. Capturar SELECT reales y par?metros exclusivamente sint?ticos mediante el runner en la copia; `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` ejecuta la consulta y queda restringido al recurso de prueba aprobado. Registrar estimaciones frente a actual rows ? loops, descartes, buffers, sorts/spills, planning/execution time; contar filas ra?z DB?driver separadas de bytes HTTP. No sumar buffers inclusivos de padres e hijos. Medir ruta sin EXPLAIN por separado, mediana/p95 y muestras, con mismas condiciones de cach? y sin forzar planes.
6. Comparar con la tabla hist?rica sin extrapolar a producci?n; publicar evidencia depurada y l?mites. Si se acredita falta de ?ndice ?til, elaborar propuesta espec?fica. Si un ?ndice adecuado ya existe, no crear duplicado. S?lo si el sort resulta material, evaluar como hip?tesis un B-tree (productoId, orden) contra ?ndices existentes, coste de escritura/tama?o y p?ginas peque?as; no hay DDL autorizado en este informe. No eliminar el ?ndice anterior por presumir redundancia.

## Validaci?n de este avance

Lectura est?tica de c?digo, schema, migraciones, runners y documentaci?n; hashes contrastados con manifest hist?rico, diff del runner, recuentos de planes/muestras y m?tricas del extracto. Documentaci?n y enlaces locales revisados. Sin cambios funcionales: lint, typecheck, tests y build no ejecutados; sus resultados anteriores no se presentan como validaci?n nueva. SQL de metadatos revisado est?ticamente, pendiente de ejecuci?n; no certifica acceso ni esquema f?sico. El cierre sigue bloqueado por metadatos efectivos y planes representativos nuevos con l?mites acordados.

Referencias t?cnicas consultadas: [EXPLAIN y loops](https://www.postgresql.org/docs/16/using-explain.html), [?ndices y orden](https://www.postgresql.org/docs/16/indexes-ordering.html), [validez de ?ndices](https://www.postgresql.org/docs/16/catalog-pg-index.html).
