# Laboratorio ReservaConfig (E04.2)

Desde la raíz, preparar una etiqueta libre con scripts/prepare-review.cjs. Ejecutar `node tests/e042/lab.cjs <snapshot> before rN`, luego `after rN`, y comparar con `node tests/e042/compare.cjs before-rN after-rN`. Para validar fuentes sin modificaciones de laboratorio usar la variante `review`.

El lanzador sólo monta fuentes permitidas de la copia y salida local, usa imagen local por digest, Docker sin red, variables sintéticas y ningún socket Docker. No ejecutar measure.cjs o run.cjs contra el entorno raíz. No sobrescribir etiquetas ni resultados anteriores.

La variante before sustituye únicamente el import del loader por ReservaConfig original. Ambas variantes de medición habilitan sourcemaps y sustituyen el layout administrativo por uno sin consulta DB dentro de la copia. Auth y APIs de navegador se simulan; no certifica permisos del proveedor. La suite general de review conserva layout, endpoints y autorización originales.

Se comparan seis muestras por variante (390 y 1280 px): JS inicial y apertura del panel. Se comprueba que la configuración no se solicita hasta abrir, cierre durante descarga sin montaje tardío, reapertura, error de chunk/reintento/foco, error de lectura/recarga, conflicto de guardado con borrador conservado y descarte tras guardar. Las imágenes de evidencia se guardan en el directorio del ensayo.

Para atribuir diferencias de tiempos ejecutar variantes secuencialmente, sin builds concurrentes. Bytes y presencia de módulos son el criterio principal; el laboratorio no representa latencia de dispositivos/redes reales. Temporal tiene consumidores compartidos: no atribuir automáticamente todo su tamaño a ReservaConfig.
