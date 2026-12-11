> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# RC01 — Versión local preparada para revisión

> Actualización 04/12: ZIP histórico cerrado y verificado. El hallazgo de guardado administrativo fue corregido y validado en [RC02](RC02-GUARDADO-ADMIN-20261204.md), con una entrega nueva y 376 pruebas aprobadas. El informe inferior describe la versión RC01 conservada.

Fecha: **03/12/2026**, America/Cayenne. Estado: **preparación completada, revisión y publicación pendientes**. Base de comparación Git: `8466df0` (Configurar duracion y pausas de reservas). No hubo commit, staging del índice, push, deploy ni operaciones en servicios reales.

## Qué revisar primero

1. Este informe: alcance, resultados y asuntos abiertos.
2. `inventory.tsv`: archivos añadidos, modificados y conservados, tamaño y SHA-256.
3. `changes.patch`: diff del conjunto entregable contra HEAD, incluidos archivos nuevos y fuentes tipográficas binarias.
4. `source/`: copia completa de los archivos seleccionados; `manifest.json` identifica sus hashes y la base Git completa.
5. `validation-summary.json`: correspondencia entre la versión entregada y los archivos probados. Los logs completos permanecen localmente fuera del ZIP.

Paquete final: `output/fimu-review-20261203-r3.zip`; checksum externo: `output/fimu-review-20261203-r3.zip.sha256`. Directorio sin comprimir: `output/review-20261203-r3`. No incluye node_modules ni un build ejecutable; el revisor recibe fuentes, documentación y evidencia resumida.

## Alcance acumulado del cambio

| Área | Cambio observable | Archivos principales |
| --- | --- | --- |
| Catálogo | Carga pública independiente de sesión, reintento, cancelación de peticiones y control de paginación concurrente | app/page.tsx, app/accesorios/page.tsx, app/hooks/useCatalogo.ts |
| Consultas | Orden y paginación en PostgreSQL, parámetros vinculados y snapshot RepeatableRead | app/api/productos/publico/route.ts, lib/catalogo-publico.ts |
| Imágenes y fuentes | Variantes responsive, recuperación de imágenes fallidas, zoom y fuentes locales con licencias | ProductoCard.tsx, ProductoModal.tsx, lib/cloudinary-utils.ts, app/fonts/ |
| Modal y carrito | Polling sin solapamiento, pausa al ocultar pestaña, disponibilidad pública y pertenencia privada al carrito; foco y Escape por capa | ProductoModal.tsx, API disponibilidad y carrito/estado |
| Administración | Widget Cloudinary propio con carga/error/reintento; ajustes de efectos React y eliminación de logs de depuración | CloudinaryUploadWidget.tsx, lib/cloudinary-upload-*, admin/page.tsx, admin/ventas/page.tsx, ReservaConfig.tsx |
| Dependencias | Prisma/client/adapter 7.10.1, deepmerge 8.0.2, adaptación CJS y separación de conexión de CLI/consultas | package.json/lock, prisma.config.ts, schema.prisma, lib/prisma*, scripts operativos |
| Calidad | Fixtures, suites de regresión y laboratorio aislado; instrucciones, estados y bitácoras | tests/, docs/, AGENTS.md |

La carga diferida del modal descartada en E04 no está incorporada. E07/E08 no se presentan como implementados. Los modelos e índices Prisma no cambiaron por esta preparación; no hay una nueva migración SQL que ejecutar.

## Ajustes realizados al preparar la entrega

- `.gitignore`: excluye output, reporte npm-audit, logs de auditoría y resultados Lighthouse. Respaldo y evidencia física conservados. La selección del paquete también descarta `.env*`, configuración privada, dependencias y builds.
- `eslint.config.mjs`: excluye output y permite require sólo en cinco utilidades CJS que carecían de su declaración existente. No se relajaron reglas de aplicación TypeScript.
- `prisma/schema.prisma`: reemplazado un retorno de carro aislado por salto de línea normal. Cambio de formato sin alteración de modelos.
- Dos suites de imágenes admiten `E02_CSS_DIR`; el ejecutor de revisión apunta al CSS del build actual. Se conserva su ruta histórica por defecto.
- Añadidos `scripts/prepare-review.cjs` y `tests/review/run.cjs`, con selección explícita de archivos, manifiesto, diff y validación aislada.

Checkpoint previo a estos ajustes: `output/review-20261203/checkpoint`. El índice Git principal no se modificó.

## Verificación de la versión candidata

Docker sin red, sin socket Docker montado, fuentes seleccionadas y variables sintéticas. Imagen local fijada: `sha256:345e09fedd2af04d1a4c3687183c57035343cd1797ec1cab2642a9c80cf8dcf2`. Node 26.13.0 dentro del laboratorio; la instalación Windows usa Node 22.19.0. El build utilizó next.config.ts sin agregar source maps.

| Verificación | Resultado y evidencia |
| --- | --- |
| Prisma validate y generate | Exit 0; review-20261203-r2/results |
| Build de producción | Exit 0; 33 rutas generadas; misma configuración de aplicación |
| TypeScript | Exit 0 |
| Lint completo | Exit 0, **0 errores y 5 advertencias**; review-20261203/lint-final.log |
| Suites Node y navegador existentes | **366 aprobadas** en conjunto: 333 en la primera ejecución y 33 en repetición dirigida; sin omitir casos fallidos |
| Formato del diff | git diff --check aprobado con reconocimiento de CRLF |
| Selección y búsqueda de secretos | Sin coincidencias en reglas de claves privadas/JWT/tokens del texto seleccionado; es una comprobación heurística, no una certificación de ausencia de todo secreto |
| Integridad de entrega | Manifiesto SHA-256; verificación de archivos frente al snapshot probado y del ZIP extraído lógicamente |

Incidencias de preparación conservadas: r1 omitía schema y TTF en su lista de extensiones, corregido antes del build válido. r2 encontró 15 errores lint de require en utilidades CJS; el ajuste final los resuelve. Las 33 pruebas de imágenes de r2 fallaron al preparar fixtures por una ruta de CSS histórica, no por una aserción de producto; se corrigió la entrada y se repitieron completas, 33/33. Un ajuste inicial demasiado amplio de lint produjo advertencias por directivas redundantes y se restringió a cinco archivos. No se ocultan estos intentos bajo un resultado único.

No se repitieron benchmarks ni integración PostgreSQL real de SEC01.6: los contratos funcionales no cambiaron en esta preparación. Sus resultados históricos se enlazan en [SEC01.6](SEC016-PRISMA7-20261203.md), sin contarlos dentro de las 366 pruebas actuales. Las pruebas navegador actuales cubren componentes/fixtures; no sustituyen una compra real completa contra proveedores.

## Hallazgos y asuntos para la revisión

| Prioridad | Evidencia | Riesgo | Acción propuesta | Esfuerzo | Validación |
| --- | --- | --- | --- | --- | --- |
| P2, preexistente | app/admin/page.tsx:334–354 hace fetch y muestra éxito sin comprobar response.ok; también documentado en SEC01.3-CONTRATO-CLOUDINARY | Un 4xx/5xx puede vaciar el formulario y anunciar guardado exitoso | Conservar borrador y mostrar error si falla POST/PUT; fuera de esta preparación | Bajo | Simular 400/403/500 y verificar formulario, error y reintento |
| P2, previo a publicación | Prisma 7 validado con DB sintética; TLS/pooler de Supabase no verificados | Configuración de conexión real incompatible o capacidad insuficiente | Verificar certificados, pool y permisos con recurso de pruebas autorizado | Medio | Integración controlada y medición de conexiones |
| P2, previo a publicación | Preset/controles reales Cloudinary, RLS/sesión Supabase y CI no atestados | Las simulaciones no prueban configuración externa | Completar controles de proveedor y CI | Medio | Evidencia específica de cada servicio |
| P3, mantenimiento | Cinco advertencias lint: img del editor, navegación de Navbar, dos de fixture histórico y parámetro middleware sin uso | Deuda de mantenimiento; no son cinco fallos funcionales demostrados | Resolver por módulos en una mejora posterior | Bajo | Lint y pruebas del comportamiento afectado |

La revisión de este turno se centró en selección de archivos, cambios de API/identidad, catálogo, polling/foco, imágenes, dependencias y reproducibilidad de pruebas. No equivale a una nueva auditoría exhaustiva de todas las rutas preexistentes. No se atribuyen mejoras de rendimiento a esta tarea de empaquetado.

## Reversión y siguiente paso

Para revertir sólo esta preparación, restaurar .gitignore, eslint.config.mjs, schema.prisma y las dos suites E022 desde el checkpoint, previa comparación con cambios posteriores. Los nuevos scripts y documentos pueden retirarse individualmente si se descarta la entrega. No usar git reset sobre los cambios acumulados.

Para revertir Prisma, usar el checkpoint SEC01.6 y el respaldo de dependencias SEC01.7 juntos. Para revertir el conjunto funcional, revisar changes.patch contra la base indicada en una copia aparte; HEAD no representa por sí solo el estado comprobado de producción.

Siguiente paso recomendado: revisar y resolver el comportamiento de guardado administrativo, y completar controles de integración autorizados antes de decidir publicación. Preparar la versión no otorga aprobación para desplegar ni ejecutar scripts operativos.
