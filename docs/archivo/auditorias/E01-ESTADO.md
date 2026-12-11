> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E01 — Estado recuperable

Fecha: 25/10/2026, America/Cayenne.

## Fase actual
Fases 0–7 completadas. **E01 implementada y validada localmente. Pendiente autorización independiente para publicación.** Los checkpoints inferiores conservan el desarrollo histórico.

## Objetivo
Cierre documental SEC01 y E01: independencia del catálogo, concurrencia y recuperación de paginación en portada y accesorios. Solo desarrollo y validación local aislada.

## Archivos modificados
app/page.tsx, app/accesorios/page.tsx, app/hooks/useCatalogo.ts; tests/e01-catalogo.spec.cjs y e01-playwright.config.cjs; runner verify-e01.cjs, e01-harness.txt y e01-integrity.cjs; tres informes E01 y notas en seis informes SEC01/E00. Detalle y enlaces en E01-IMPLEMENTACION.md. Cambios anteriores en Git preservados; package/lock y fuentes SEC01 anteriores no son cambios E01.

## Avances
Corregidos bloqueos por sesión/contador, respuestas obsoletas, mezcla de categorías, página prematura y bucles ante 500. Reintentos explícitos, visibilidad de categorías y carrito invitado preservados. Cierre documental SEC01 registrado; separación de entornos pospuesta.

## Pruebas realizadas
133/133 aprobadas: seguridad 44, reservas 44, catálogo 3, dependencias 3, hooks 10, Cloudinary 7, E01 22. Baseline E01 original: 18 fallos reproducidos y 4 controles aprobados. Lint 0 errores/5 warnings anteriores; TypeScript, Prisma generate y build 33/33 exit 0; integridad 85 archivos y lock sin cambios; diff --check exit 0. Evidencias en output/e01.

## Fallos encontrados
Sin fallos funcionales pendientes de E01. Lint intermedio del hook corregido sin desactivar reglas. Dev aislado usó fallback de Google Fonts; build final pasó con caché disponible. Incidencias y límites descritos en E01-IMPLEMENTACION.md.

## Riesgos pendientes
Prisma/deepmerge aceptado hasta revisión 08/11/2026; integración Cloudinary/proveedor/CI pendientes; entornos pospuestos. Cinco warnings anteriores y middleware deprecado permanecen. No se midió rendimiento productivo ni se certificaron proveedores reales. Sin bloqueo local E01.

## Próxima acción exacta
Leer E01-IMPLEMENTACION.md y output/e01/integrity.json para revisar el cierre. No iniciar E02 ni publicar. Esperar alcance/autorización independiente para la siguiente etapa o publicación; conservar revisión Prisma del 08/11/2026. Para reproducir, usar verify-e01.cjs y sus variables sintéticas, nunca npm run dev sobre servicios reales.

## Checkpoint fases 1 y 2
Decisión vigente agregada a seis informes preservando historia. Matriz previa en E01-ANALISIS.md. Próxima acción: preparar runner y tests; ejecutar baseline rojo antes de modificar app.

## Checkpoint fase 3 completada
15 pruebas E01 ejecutadas antes de corregir: 12 fallidas y 3 aprobadas (output/e01/browser.before.json). Reproducidos sesión, contador con rechazo de red, respuesta obsoleta, página prematura y falta de recuperación. HTTP 500 del contador no bloquea: control aprobado. Desmontaje/remontaje y navegación por tres categorías ya pasan en la observación DOM; no se inventa defecto adicional. Respaldos home.before.txt/accessories.before.txt guardados. Próxima acción exacta: implementar hook de solicitudes y conectar ambas páginas; mantener APIs/identidad sin cambios; repetir las mismas pruebas.

## Checkpoint fase 4 completada / fase 5 en curso
Cambios: app/page.tsx, app/accesorios/page.tsx y app/hooks/useCatalogo.ts. Solicitudes por generación, AbortController y descarte aunque transporte ignore abort, exclusión síncrona, página completada solo tras éxito, error/reintento explícito y reset por categoría. Contador separado, categorías con error recuperable y respeto de visibilidad. APIs/carrito/reservas intactos.

Primera corrida funcional: 32/32 (15 E01 + 17 anteriores). Lint reveló actualización detectada como síncrona desde efecto; resuelta separando callbacks de respuesta y estados derivados de categoría/eventos, sin supresión. Lint final provisional: 0 errores, 5 warnings previos. TypeScript provisional pasó.

Cinco controles adicionales ejecutados sobre copia original respaldada: 4 fallos / 1 aprobado (browser.extra-before.json). Observer real produjo 21 peticiones de página 2 en 350 ms; contador pendiente retrasó productos; categoría oculta y mantenimiento aún solicitaban productos. Error tardío de paginación ya pasaba como control. Copia aislada sincronizada de nuevo con implementación final; ejecutando 37 UI. Próxima acción exacta: confirmar 37 pruebas, correr 94 Node/TypeScript; detener servidor propio, retirar fixtures, generate y build aislados. No servicios reales.

## Checkpoint fase 5 completada / fase 6 en curso
37/37 UI aprobadas: 20 E01 + 10 hooks + 7 Cloudinary. Node: seguridad 44, reservas 44, catálogo 3, dependencias 3; total final 131 aprobadas, 0 fallidas. Lint 0 errores/5 warnings previos, TypeScript sin emisión exit 0 y git diff --check exit 0. Evidencia en output/e01. Próxima acción exacta antes de operación extensa: detener exclusivamente servidor aislado propio (sesión 40363), retirar tres fixtures, eliminar solo tipos/caché dev generados en copia aislada si referencian fixtures; ejecutar generate/build con entorno sintético. Si necesita red externa o credenciales, registrar bloqueo sin usar servicios productivos.

## Checkpoint fase 6 completada
Prisma generate aislado exit 0 (6.19.3). Build aislado exit 0: 33/33 páginas, sin fixtures. Advertencia previa de middleware deprecado. Servidor propio detenido; eliminadas solo tres páginas temporales y directorios generados .next/dev y .next/types dentro de la copia, con comprobación absoluta de destino. .next raíz intacto. No se necesitaron instalaciones, escalaciones ni credenciales. Próxima acción: comprobar integridad raíz/copia, registrar resultados y límites en E01-IMPLEMENTACION.md, cerrar checkpoint y verificar documentación/diff.

## Checkpoint fase 7 — cierre
Se reforzaron dos escenarios: tres categorías configuradas rápidas y página 2 exitosa obsoleta. Ambos fallaron contra originales respaldados y pasaron después; corrida final 39/39 UI, total 133/133. Se retiraron nuevamente fixtures, se detuvo el segundo servidor propio y se repitió build: 33/33 exit 0. Informe final creado con causas, cambios, pruebas antes/después, aislamiento, incidencias, límites y próximos pasos. Sin producción, .env, cambios de dependencias, commit/push/deploy ni E02.
