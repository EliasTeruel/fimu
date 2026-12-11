\set ON_ERROR_STOP on
\pset pager off
BEGIN;
SET LOCAL statement_timeout = '10s';
SET LOCAL lock_timeout = '2s';
DO $$ BEGIN
  IF current_database() <> 'fimu_lab' OR current_user <> 'fimu_lab' THEN
    RAISE EXCEPTION 'Unexpected laboratory identity';
  END IF;
  IF current_setting('server_version_num')::int / 10000 <> 16 THEN
    RAISE EXCEPTION 'Expected PostgreSQL 16';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'e034_20261201') THEN
    RAISE EXCEPTION 'Laboratory schema already exists; do not overwrite';
  END IF;
END $$;
CREATE SCHEMA e034_20261201;
SET LOCAL search_path = e034_20261201, pg_catalog;
CREATE TABLE productos (
  id integer PRIMARY KEY, nombre text NOT NULL, descripcion text,
  precio double precision NOT NULL, stock integer NOT NULL DEFAULT 1,
  "imagenUrl" text, categoria text NOT NULL, estado text NOT NULL,
  "createdAt" timestamp(3) NOT NULL, "updatedAt" timestamp(3) NOT NULL DEFAULT '2026-01-01',
  reserva_politica jsonb, reserva_expira_en timestamp(3),
  reserva_pausada boolean NOT NULL DEFAULT false, reserva_saldo_ms integer
);
CREATE TABLE producto_imagenes (
  id integer PRIMARY KEY, "productoId" integer NOT NULL REFERENCES productos(id),
  url text NOT NULL, "esPrincipal" boolean NOT NULL DEFAULT false,
  orden integer NOT NULL DEFAULT 0, "createdAt" timestamp(3) NOT NULL DEFAULT '2026-01-01'
);
INSERT INTO productos (id,nombre,precio,categoria,estado,"createdAt",reserva_expira_en) VALUES
 (1,'Synthetic 1',100,'fimu','','2026-01-01',NULL),
 (2,'Synthetic 2',100,'fimu','disponible','2026-01-02',NULL),
 (3,'Synthetic 3',100,'fimu','disponible','2026-01-03',NULL),
 (4,'Synthetic 4',100,'fimu','','2026-01-03',NULL),
 (5,'Synthetic 5',100,'fimu','reservado','2026-01-06','2020-01-01'),
 (6,'Synthetic 6',100,'fimu','vendido','2026-01-07',NULL),
 (7,'Synthetic 7',100,'fimu','otro','2026-01-08',NULL),
 (8,'Synthetic 8',100,'fimu','reservado','2026-01-09','2099-01-01'),
 (9,'Synthetic 9',100,'accesorios','disponible','2026-01-10',NULL),
 (10,'Synthetic 10',100,'categoría ñ','disponible','2026-01-10',NULL),
 (11,'Synthetic 11',100,$cat$fimu' OR 1=1 --$cat$,'disponible','2026-01-10',NULL),
 (12,'Synthetic 12',100,'','disponible','2026-01-10',NULL),
 (13,'Synthetic 13',100,'oculta-dinamica','disponible','2026-01-10',NULL);
UPDATE productos SET "imagenUrl" = '/synthetic-fallback.svg' WHERE id = 1;
INSERT INTO producto_imagenes (id,"productoId",url,"esPrincipal",orden) VALUES
 (41,4,'/synthetic-1.svg',false,0),(42,4,'/synthetic-2.svg',false,1),
 (43,4,'/synthetic-3.svg',false,2),(44,4,'/synthetic-4.svg',true,3);
INSERT INTO productos (id,nombre,precio,categoria,estado,"createdAt")
 SELECT 1000+n,'Bulk '||n,100,'bulk','disponible','2026-01-01'::timestamp FROM generate_series(1,1000) n;

-- Both bodies below are inserted from lib/catalogo-publico.ts by prepare.ps1.
PREPARE actual_catalog(text,bigint,bigint) AS
__CATALOG_QUERY__;
CREATE FUNCTION pg_temp.catalog_page(text,bigint,bigint) RETURNS TABLE(id integer)
LANGUAGE SQL STABLE AS $query$
__CATALOG_QUERY__
$query$;
CREATE FUNCTION pg_temp.assert_ids(category text, page_limit bigint, page_offset bigint, expected integer[], label text)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE actual integer[];
BEGIN
  SELECT coalesce(array_agg(id), ARRAY[]::integer[]) INTO actual FROM pg_temp.catalog_page(category,page_limit,page_offset);
  IF actual IS DISTINCT FROM expected THEN
    RAISE EXCEPTION '%: expected %, got %',label,expected,actual;
  END IF;
  RAISE NOTICE 'PASS %', label;
END $$;
SELECT pg_temp.assert_ids('fimu',100,0,ARRAY[4,3,2,1,8,7,6,5],'state rank, createdAt and id tie-break');
SELECT pg_temp.assert_ids('fimu',3,0,ARRAY[4,3,2],'first page');
SELECT pg_temp.assert_ids('fimu',3,3,ARRAY[1,8,7],'page crossing state groups');
SELECT pg_temp.assert_ids('fimu',3,6,ARRAY[6,5],'partial last page');
SELECT pg_temp.assert_ids('fimu',3,9,ARRAY[]::integer[],'empty page');
SELECT pg_temp.assert_ids('fimu',1,0,ARRAY[4],'limit one');
SELECT pg_temp.assert_ids('fimu',1,7,ARRAY[5],'expired reservation keeps persisted rank');
SELECT pg_temp.assert_ids('accesorios',6,0,ARRAY[9],'accessories category');
SELECT pg_temp.assert_ids('categoría ñ',6,0,ARRAY[10],'Unicode category');
SELECT pg_temp.assert_ids($cat$fimu' OR 1=1 --$cat$,6,0,ARRAY[11],'SQL-like text stays a literal parameter');
SELECT pg_temp.assert_ids('oculta-dinamica',6,0,ARRAY[13],'dynamic hidden category');
SELECT pg_temp.assert_ids('missing',6,0,ARRAY[]::integer[],'unknown category');
SELECT pg_temp.assert_ids('fimu',100,9007199254740900,ARRAY[]::integer[],'large safe application offset binds as bigint');
SELECT pg_temp.assert_ids('bulk',1,999,ARRAY[1001],'deep final row');
SELECT pg_temp.assert_ids('bulk',100,1000,ARRAY[]::integer[],'deep empty page');
DO $$ BEGIN
  IF (SELECT count(*) FROM pg_temp.catalog_page('bulk',100,0)) <> 100 THEN RAISE EXCEPTION 'limit 100 failed'; END IF;
  RAISE NOTICE 'PASS maximum application limit 100';
  IF (SELECT count(*) FROM productos WHERE categoria='fimu') <> 8 THEN RAISE EXCEPTION 'count failed'; END IF;
  RAISE NOTICE 'PASS category count excludes unrelated products';
  IF (SELECT count(*) FROM producto_imagenes WHERE "productoId"=4) <> 4 THEN RAISE EXCEPTION 'images fixture failed'; END IF;
  IF (SELECT array_agg(id) FROM (SELECT id FROM producto_imagenes WHERE "productoId"=4 ORDER BY orden LIMIT 3) q) <> ARRAY[41,42,43] THEN RAISE EXCEPTION 'image ordering failed'; END IF;
  RAISE NOTICE 'PASS physical image names and first-three ordering; late principal remains excluded';
  IF (SELECT "imagenUrl" FROM productos WHERE id=1) <> '/synthetic-fallback.svg' THEN RAISE EXCEPTION 'fallback failed'; END IF;
  RAISE NOTICE 'PASS fallback-only product retained';
END $$;
EXECUTE actual_catalog('fimu',3,0);
EXECUTE actual_catalog($cat$fimu' OR 1=1 --$cat$,6,0);
SELECT current_database(),current_user,current_setting('server_version') AS version;
-- This microstage persists no schema, tables or fixture rows.
ROLLBACK;
SELECT NOT EXISTS (SELECT 1 FROM pg_namespace WHERE nspname='e034_20261201') AS schema_absent_after_rollback;
