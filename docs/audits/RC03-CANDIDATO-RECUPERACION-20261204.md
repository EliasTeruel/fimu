# RC03 — Revisión de candidato y recuperación

Fecha: **04/12/2026**. Alcance autorizado: revisar candidato y recuperación de PENDIENTES, preparar entrega actualizada y documentar resultados. **Completado localmente; no autorizado para publicar.**

## Decisión

Se prepara r15 como candidato revisable de fuentes con la documentación consolidada. La revisión no encontró un nuevo bloqueo de integridad del artefacto dentro del alcance local. Permanecen los controles externos y riesgos conocidos; no se declara que el sitio productivo coincida con este código.

Se revisó el inventario contra Git, las altas no rastreadas y bajas documentales, el diff por áreas y la relación con evidencias E01–E06/SEC01/RC02. La inspección focal incluyó disponibilidad pública y propiedad privada del carrito, proyección del catálogo, parámetros SQL/RepeatableRead, límites de imágenes, adaptación Prisma/configuración/scripts, guardado y cargador del editor. Las mejoras anteriores se conservan; no se incorporan cambios nuevos de aplicación.

El esquema respecto a HEAD elimina las URLs de datasource por la adaptación a Prisma 7; no cambia modelos/índices ni introduce una migración nueva. Los scripts operativos cambiaron para usar el adaptador, pero no se ejecutaron. No se comprobó presencia física del índice ni configuración de la base real.

## Hallazgos y cierre

| Prioridad | Evidencia | Riesgo | Decisión / validación |
| --- | --- | --- | --- |
| Integridad, resuelta | Trabajo acumulado incluye archivos sin seguimiento y 25 rutas retiradas | Un diff sólo de archivos modificados omitiría cambios necesarios | Inventario, patch con altas/binarios/bajas y ensayo completo; todo incluido en candidato |
| Reproducibilidad, documentada | Windows usa CRLF en parte del árbol; Git normaliza texto | Confundir saltos de línea con corrupción o prometer igualdad binaria del patch | Comparación normalizada para contenido; ZIP/source con hash exacto; baseline revertido exacto con configuración local al comando |
| Alta antes de publicar | TLS/pooler, RLS/Auth, Cloudinary, CI e índice real no certificados | Laboratorio no prueba integración externa | Siguen abiertos en PENDIENTES; no impiden entregar fuentes para revisión |
| Alta operativa | No se inspeccionó versión publicada ni backup/restauración de todos los servicios | Elegir retorno de código o datos incompatible | Identificar destino y fallback del despliegue antes de publicar. R12/HEAD no equivalen automáticamente a ese fallback |
| Conocida | POST con respuesta perdida sin idempotencia, cinco advertencias lint y script dev:clean global | Duplicación al reintentar o deuda de mantenimiento | Mantener en cola; no ejecutar dev:clean ni presentar estos puntos como corregidos |

## Ensayos

La preparación r14 guardó el estado previo a esta revisión documental. En una copia de fuentes seleccionadas de HEAD se aplicó el patch y se comparó el resultado con el manifiesto; se revirtió y se verificó la recuperación exacta. En otra copia se reconstruyó r12: conjunto y SHA-256 de sus 320 fuentes, sin archivos adicionales. Los directorios de ensayo están bajo output/rc03-20261204 y no contienen .env ni datos productivos.

El primer intento de reversión encontró diferencia de hash por conversión automática de saltos de línea. Se conservó ese intento y se fijó core.autocrlf=false sólo para los comandos del ensayo. La repetición r14-r2 pasó. No se modificó Git global ni se consideró aprobado el intento inicial. El mismo ensayo se ejecuta sobre el candidato final r15; recovery-summary.json identifica su manifiesto y resultados.

No se repiten build/pruebas de aplicación: hashes de todo archivo ejecutable, dependencias, configuración y pruebas coinciden con r13, que pasó **380/380**, validate/generate/lint/build/tipos exit 0 y cinco advertencias anteriores. La evidencia reutilizada es output/e041-20261204/review-r2. Sólo documentación cambia. No se suman benchmarks/escenarios históricos a esas 380 pruebas.

La recuperación es de fuentes: no se probó arranque de una versión vieja, downgrade de dependencias, reversión de cada grupo por separado, restauración de DB/Auth/Storage ni operación del hosting. La [matriz por cambio](../CANDIDATO-Y-RECUPERACION.md) define las unidades y pruebas necesarias antes de ejecutar una reversión real.

## Entrega

Destino local: output/review-20261204-r15 y output/fimu-review-20261204-r15.zip, con checksum externo. Source/manifiesto/inventario/patch, exclusiones/escaneo heurístico, resumen de validación y recuperación. R12 y anteriores preservados. Sin build ni node_modules, secretos, respaldos privados o logs completos en el ZIP.

No hubo staging, commit, push, deploy, migraciones, cron, mensajes ni acceso a proveedores. El punto de revisión local queda cerrado; definición del despliegue y recuperación operativa se conserva como pendiente separado.

## Anexo histórico incorporado el 13/12/2026

Extraído de CANDIDATO-Y-RECUPERACION del 04/12. Alcance exclusivo de RC03. La base del patch era 8466df03105677fe4b4a14b3fe4fdaded3fccf20. Se registraron 25 bajas por traslados. La comparación con r13 cubrió código, pruebas, dependencias y configuración. Se ensayaron aplicación y reversión en copia y recuperación de las 320 fuentes de r12, sin arrancar la aplicación ni restaurar datos. Git puede normalizar CRLF/LF. [ZIP histórico](../../output/fimu-review-20261204-r15.zip) y [checksum](../../output/fimu-review-20261204-r15.zip.sha256).

Preparar cualquier reversión como un candidato nuevo, con copia previa y pruebas pertinentes. Nunca aplicar el patch inverso acumulado sobre un árbol de trabajo con cambios posteriores.

| Cambio | Unidad que debe revisarse junta | Referencia / condición antes de revertir |
| --- | --- | --- |
| Editor E04.1 | Import de administración y ImageEditorLoader | Checkpoint output/e041-20261204/checkpoint.json. Revertir sólo el import, no todo admin/page.tsx: conserva la corrección de guardado y cambios posteriores. Probar abrir/guardar/cancelar |
| Imágenes E03.5 | Helper catálogo y fixtures/expectativas de consulta | output/e035-20261204/checkpoint.json. Mantener contrato público y snapshot; repetir contratos SQL/Prisma si cambia la consulta |
| Guardado RC02 | Handler de guardado y pruebas asociadas | output/admin-save-20261204/checkpoint.json. El estado anterior pierde borrador ante error: preferir corrección hacia adelante, no reintroducirlo sin decisión explícita |
| Prisma 7 | package/lock, config/schema, adaptador, cliente generado y scripts operativos | output/prisma7-adoption-20261203/manifest.json. No bajar sólo una dependencia; requiere nueva instalación/generación aislada e integración. No ejecutar migraciones para revertir configuración de runtime |
| Catálogo, grilla, imágenes y modal | Páginas/hooks/componentes/helpers/APIs y pruebas que comparten contratos | Informes E01/E02/E03/E05/E06. No mezclar consumidores viejos con endpoints nuevos; preferir un artefacto completo validado y repetir pruebas de invitado/identidad/disponibilidad |
| Documentación y empaquetado | Traslados/índice/enlaces y tratamiento de bajas en el empaquetador | output/docs-consolidation-20261204/plan.json. R12 es referencia exacta de fuentes anterior a la reorganización; no restaurar documentos viejos como instrucciones vigentes |

Las referencias de checkpoints son locales y no garantizan por sí solas un rollback ejecutable. El ensayo de esta revisión probó recuperación de fuentes completas y reversión del diff, no todas las combinaciones de reversiones parciales ni su arranque contra proveedores reales.
