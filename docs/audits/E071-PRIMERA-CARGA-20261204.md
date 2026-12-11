# E07.1 — Quitar una petición secuencial en portada

Fecha: **04/12/2026**, America/Cayenne. Implementación local, sin despliegue.

## Problema y cambio

Antes, la portada esperaba categorías visibles y luego pedía seis productos. Ahora solicita categorías con incluirProductos=1: el servidor selecciona Fimu si está visible, o la primera categoría visible, e incluye primeraPagina en esa categoría. Si no hay categorías visibles no consulta productos. Los consumidores sin ese parámetro conservan el array anterior.

El DTO público se construye en lib/catalogo-response.ts, compartido por el endpoint de productos y esta respuesta inicial. Conserva selección de campos públicos, orden, paginación, límites de imágenes, transacción RepeatableRead y cálculo de reservas. No se agregó caché, identidad ni datos privados a esa respuesta. Categorías y productos se leen en pasos distintos, como antes; no se afirma un snapshot atómico entre ambos ni disponibilidad inmutable después de responder.

useCatalogo consume esa primera página una sola vez, evita pedir nuevamente la página 1 y continúa por la 2. Al cambiar de categoría y volver, consulta datos actuales. Si el servidor no pudo adjuntar productos, el cliente usa la consulta habitual y mantiene sus estados de error/reintento. Los fallos de productos no se transforman en mantenimiento.

## Resultado medido y límites

En el caso exitoso, categorías + primera página pasan de **dos peticiones secuenciales a una**. No se reduce el trabajo SQL; se mueve la misma lectura al handler de categorías. Las categorías tardan en responder lo que demande también la primera página. Si falla esa lectura se incurre en un intento adicional antes del fallback; el mecanismo no promete acelerar fallos del proveedor.

Se alternaron tres muestras por modo con 250 ms simulados por petición. El ejecutor detectó la tarjeta en medianas de 827,7 ms sin primera página incluida y 315,2 ms con ella. **No es una mejora de 512 ms prometida:** incluye esperas de detección del test, fixtures sin costo de DB y condiciones de laboratorio. No mide LCP, imágenes terminadas ni usuarios reales. Evidencia: output/e071-20261204/after-r1/latency.json. La comparación usa el mismo build, alternando la respuesta con y sin primeraPagina; no es un benchmark de dos despliegues históricos.

Se acepta el cambio por eliminar una petición sin duplicar consultas exitosas ni modificar contratos de autorización. SSR queda como evaluación posterior si mediciones reales justifican su costo; no se implementó para esta etapa.

## Verificación

- 26/26 recorridos de navegador aprobados en r19: regresión E01, carga sin depender de sesión/contador, errores/reintentos, categorías ocultas/vacías, navegación, respuestas tardías y los nuevos escenarios iniciales.
- Cinco contratos nuevos del handler: selección de Fimu visible, fallback a primera visible, ninguna visible, consumidor anterior sin carga adicional y fallo de productos conservando categorías.
- Los loaders cerrados de contratos y los laboratorios E03/Prisma se adaptaron para permitir explícitamente la nueva función compartida. La primera suite r19 detectó ese import no registrado; se conserva el fallo y no se relajó el aislamiento. R20 incorpora la corrección de herramientas, sin cambios posteriores en app/lib respecto del navegador validado.
- Resultado completo de r20: output/e071-20261204/review-r2/checks.json. Los benchmarks SQL independientes fueron adaptados, pero no se repitieron mediciones de rendimiento DB: SQL y esquema no cambiaron.

Herramientas: [tests/e071](../../tests/e071/README.md). Recursos reales, TLS, permisos del proveedor y despliegue siguen fuera de esta validación.

## Recuperación y documentación

**Cierre:** r20 aprobó Prisma validate/generate, build, TypeScript, lint y **385/385 pruebas** (cero fallos, canceladas u omitidas). Los 26 recorridos de navegador se registran por separado. Lint informó las cinco advertencias anteriores y una directiva innecesaria del nuevo config de pruebas; esta última se retiró después, sin cambiar su configuración ejecutable. No se repitió la suite por quitar ese comentario. Comprobados 105 documentos sin destinos locales rotos; 84 fuentes app/lib coinciden por hash con las probadas en navegador. Evidencia de integridad: output/e071-20261204/source-docs-check.json, generada antes de retirar ese comentario.

Checkpoint previo: output/e071-20261204 (home, hook y ambos handlers). Recuperar el grupo completo en una copia, incluidos consumidores y función compartida, y repetir contratos; no restaurar toda la página administrativa ni versiones antiguas del proyecto. No requiere migraciones.

Snapshot r20 es la referencia de revisión de código; los documentos posteriores están en docs. El ZIP r15 no incluye E04.2 ni E07.1. No se creó commit, push, publicación ni una nueva entrega ZIP.
