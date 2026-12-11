# E07.1 — Primera página junto a categorías

Laboratorio Docker sin red, con fuentes seleccionadas por scripts/prepare-review.cjs y credenciales sintéticas. Desde la raíz: `node tests/e071/lab.cjs review-20261204-r20 review rN` para checks generales; variante `after` para navegador. Usar sufijos libres: se preserva la evidencia anterior. No ejecutar la app contra el entorno raíz.

La variante de navegador añade únicamente app/e01-test en su copia para el escenario de desmontaje; conserva el layout y no consulta proveedores. Ejecuta tests/e01-catalogo.spec.cjs con endpoints interceptados. Los contratos del handler se prueban aparte en e071-initial-catalog.test.cjs; los mocks de navegador no certifican DB/hosting reales.

La comparación alterna tres muestras por modo en el mismo build: respuesta de categorías sin primeraPagina (ruta de fallback) frente a respuesta con primeraPagina. Se simulan 250 ms por petición de categorías/productos. Se cuentan solicitudes y se mide desde el inicio de categorías hasta que el ejecutor detecta la tarjeta visible; este tiempo incluye espera del ejecutor y no es LCP ni una predicción de producción. El resultado robusto es una petición secuencial menos, no el porcentaje de tiempo observado.

Escenarios nuevos: primera página sin petición duplicada, continuación desde página 2, cambio y retorno a categoría con consulta fresca, categoría por defecto oculta/página vacía, error de página 2 y reintento sin perder la primera. Se conserva la regresión E01 completa.
