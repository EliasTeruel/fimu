# E08.1 — Evitar sesión en lecturas públicas independientes

Fecha: **05/12/2026**, America/Cayenne. Seguimiento vigente en [PENDIENTES](../PENDIENTES.md), sección «Última mejora aplicada».

## Alcance y fundamento

middleware.ts enviaba al flujo updateSession las dos lecturas públicas: GET /api/productos/publico y GET /api/configuracion/categorias. updateSession invoca getUser aunque sus handlers no usan el resultado. Ahora esas combinaciones exactas de método/ruta continúan directamente. No cambian matcher, handlers, DTO, SQL, no-store, páginas ni AuthProvider.

La comparación controlada ejecuta el updateSession real anterior y el middleware actual con un proveedor Auth simulado: una llamada a getUser antes, cero nuevas llamadas después por lectura elegible, tanto para invitado como usuario. No mide red ni latencia de Supabase real; no se atribuye una consulta HTTP a toda llamada getUser. El catálogo sigue necesitando DB y puede fallar por motivos ajenos a Auth.

No se crean excepciones por prefijo; rutas similares y métodos de escritura siguen autenticándose. El layout administrativo y los endpoints conservan comprobación de identidad/rol en servidor. Estas lecturas públicas ya no renuevan cookies; páginas y operaciones de identidad conservan el flujo existente. No se cambia la excepción anterior del cron.

## Validación y evidencia

tests/e081-middleware.test.cjs carga los archivos reales de middleware y sesión con imports permitidos explícitamente, entorno sintético y Auth/NextResponse simulados. Prueba conteos antes/después, fallo de Auth en lecturas públicas, métodos/rutas excluidos, propagación de cookies en rutas normales, invitado redirigido a login y usuario verificado antes de acceder al layout administrativo.

Snapshot review-20261205-r2. Revisión general con tests/e071/lab.cjs, variante review r4, sin red ni secretos. Evidencia: output/e071-20261204/review-r4. La fecha del directorio pertenece al lanzador reutilizado; esta ejecución es del 05/12. Las pruebas de autorización de endpoints forman parte de esa revisión, no se sustituyen por mocks de navegación.

No se ejecutaron servicios externos ni una nueva medición de navegador: no cambia la interfaz; este alcance verifica la decisión del middleware y los contratos de autorización. El comportamiento integrado del hosting/proveedor continúa pendiente.

## Recuperación

**Cierre de validación:** 405/405 pruebas aprobadas (20 nuevas), cero fallos, cancelaciones u omitidas; Prisma validate/generate, build, tipos y lint aprobados. Cinco advertencias lint preexistentes. Verificación de 107 documentos sin destinos locales rotos y 231 fuentes no documentales iguales al snapshot probado, registrada en output/e081-20261205/verification.json. Después de los checks sólo se actualizó documentación.

Retirar únicamente la nueva condición GET de las dos rutas en middleware.ts devuelve el flujo previo. Conservar la excepción bearer del cron. Checkpoint: output/e081-20261205/middleware.before.ts. Repetir las verificaciones pertinentes en copia; no requiere esquema ni migración. No hubo commit, push, despliegue ni nueva entrega ZIP.
