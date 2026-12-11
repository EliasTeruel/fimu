> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# RC02 — Guardado administrativo y entrega actualizada

> Actualización posterior del 04/12: el guardado conserva esta corrección; la entrega vigente incorpora también [E03.5, imágenes acotadas](E035-IMAGENES-20261204.md). El ZIP RC02 se conserva como versión anterior.

Fecha: **04/12/2026**, America/Cayenne. **Corrección local completada y validada.** Resuelve el hallazgo de guardado identificado en RC01. Sin cambios en producción, conexiones reales, migraciones, cron, commit ni push.

## Comportamiento corregido

Antes, POST/PUT de productos podían responder 400/403/500 y la administración vaciaba el formulario y anunciaba éxito. Ahora `app/admin/page.tsx` comprueba `response.ok` antes de limpiar el formulario, recargar productos y mostrar éxito.

Una respuesta HTTP fallida muestra un error, conserva los cambios y libera el botón para reintentar. Un fallo de red conserva igualmente el formulario y avisa que el resultado no pudo confirmarse: puede haber llegado al servidor aunque se haya perdido la respuesta, por lo que se recomienda comprobar la lista antes de repetir. No se implementó idempotencia de creación ni se garantiza ausencia de duplicados ante una respuesta perdida.

No se muestra el cuerpo arbitrario de errores del servidor ni se registra el objeto de error en esta operación. Se mantienen rutas POST/PUT, payload, autorización del servidor y mensajes de éxito existentes. Cambio funcional limitado al handler de guardado.

## Validación

Diez pruebas nuevas en `tests/admin-save.test.cjs` ejecutan el handler real extraído por AST, con límites HTTP/estado simulados: creación y edición ante 400, 403, 500, fallo de red, reintento con el mismo borrador y guardado correcto. También comprueban restablecimiento del estado ocupado y contrato de la petición. No sustituyen una prueba manual del formulario renderizado contra proveedores reales.

Ejecución completa en Docker sin red, fuentes seleccionadas y configuración sintética; imagen fijada de RC01. Evidencia: `output/review-20261204-r1/results`.

| Comprobación | Resultado |
| --- | --- |
| Prisma validate y generate | Exit 0 |
| Build | Exit 0 |
| TypeScript | Exit 0 |
| Lint completo | Exit 0; 0 errores y 5 advertencias de mantenimiento existentes |
| Pruebas | **376 aprobadas en una ejecución**, 0 fallidas, canceladas u omitidas |
| Diff del archivo funcional | Sin errores de espacios |

## Entrega y reversión

Se cerró el ZIP histórico de RC01, con sus 306 archivos fuente verificados por hash: `output/fimu-review-20261203-r3.zip`. Conserva el estado anterior a esta corrección y no se sobrescribe.

**Entrega vigente:** `output/fimu-review-20261204-r2.zip`, checksum `.zip.sha256` y directorio `output/review-20261204-r2`. Contiene fuentes seleccionadas, inventario, diff contra HEAD, manifiesto y resumen de validación. El resumen comprueba que el código coincide con el snapshot probado; las diferencias posteriores son documentación. No contiene dependencias, configuraciones privadas, respaldos ni logs completos de laboratorio.

Checkpoint específico: `output/admin-save-20261204/checkpoint/page.tsx`, con hashes en checkpoint.json y diff en change.patch. Para revertir sólo esta corrección, comprobar que no existan cambios posteriores y restaurar ese archivo; retirar la prueba nueva si se abandona el comportamiento corregido. No usar git reset sobre el trabajo acumulado.

Próximo paso: revisión del paquete actualizado y controles de proveedor/TLS/pooler/CI con recursos de prueba autorizados antes de decidir publicación. La corrección local no certifica las integraciones externas.
