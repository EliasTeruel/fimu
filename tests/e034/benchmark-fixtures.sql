-- Bounded synthetic categories; unique dates avoid the baseline's undefined ties.
INSERT INTO productos(id,nombre,descripcion,precio,categoria,estado,"createdAt")
SELECT base+n,'Benchmark '||n,repeat('Synthetic description ',8),100+(n%50),category,
 CASE WHEN n%5=0 THEN 'reservado' WHEN n%7=0 THEN 'vendido' ELSE 'disponible' END,
 '2026-01-01'::timestamp+n*interval '1 second'
FROM (VALUES (100000,60,'bench-small'),(200000,1000,'bench-normal'),
 (300000,5000,'bench-large'),(400000,1000,'bench-images')) AS sizes(base,total,category)
CROSS JOIN LATERAL generate_series(1,total) n;
INSERT INTO producto_imagenes(id,"productoId",url,"esPrincipal",orden)
SELECT p.id*20+n,p.id,'/synthetic/'||p.id||'-'||n||'.svg',n=1,n
FROM productos p
CROSS JOIN LATERAL generate_series(1,CASE WHEN p.categoria='bench-images' THEN 12 ELSE 3 END) n
WHERE p.categoria LIKE 'bench-%';
ANALYZE productos;
ANALYZE producto_imagenes;
