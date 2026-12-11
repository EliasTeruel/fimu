# Candidato revisado y recuperación

Actualizado: **04/12/2026**. Revisión local RC03 completada. Destino de esta entrega: **candidato de fuentes review-20261204-r15**, para revisión y posterior integración. No es una versión desplegada ni un instalador.

## Qué se entrega

**E07.1 posterior:** [primera carga](audits/E071-PRIMERA-CARGA-20261204.md) se revisa en snapshot r20; incluye el cambio E04.2 anterior. El ZIP r15 no representa el árbol de trabajo actual. No se renovó la entrega ni su ensayo de recuperación RC03 por esta mejora.

**Cambio posterior:** E04.2 está en el árbol de trabajo y se valida en snapshot r18; [informe](audits/E042-RESERVA-CONFIG-20261204.md). Este ZIP r15 permanece como entrega RC03 anterior y no incluye el nuevo loader. Preparar una nueva entrega antes de publicar el código actual.

- [ZIP r15](../output/fimu-review-20261204-r15.zip) y [SHA-256](../output/fimu-review-20261204-r15.zip.sha256).
- Directorio `output/review-20261204-r15`: source, manifest.json, inventory.tsv, changes.patch, excluded.json, secret-scan.json, validation-summary.json y recovery-summary.json.
- Incluye documentación consolidada y las mejoras descritas en [MEJORAS](MEJORAS.md). El candidato r12 anterior se conserva sin sobrescribir.
- Sin .env, credenciales, node_modules, build ejecutable, bases, respaldos privados ni configuración de proveedores. La búsqueda de secretos es heurística, no una garantía absoluta.

Base del diff: `8466df03105677fe4b4a14b3fe4fdaded3fccf20`. Los archivos nuevos no rastreados se incluyen explícitamente. Las 25 bajas de rutas rastreadas reflejan traslados documentales; las nuevas ubicaciones están en el inventario. No se creó commit ni se cambió el índice Git.

## Qué quedó comprobado

| Control | Resultado / alcance |
| --- | --- |
| Fuentes frente a pruebas | Código, pruebas, dependencias y configuración iguales por SHA-256 al snapshot r13 que pasó 380 pruebas y todos los checks; sólo documentación posterior |
| Diff acumulado | Inventario completo y revisión por áreas; inspección focal de contratos públicos/privados, SQL parametrizado, Prisma/config/scripts y guardado/editor. No es una auditoría nueva de todo el sistema |
| Aplicación del patch | Probada sobre fuentes seleccionadas de HEAD en un directorio descartable; contenido coincide con el candidato, contemplando CRLF/LF |
| Reversión del patch | Probada en la misma copia; recupera byte a byte los archivos seleccionados del baseline y retira las adiciones del ensayo |
| Recuperación de r12 | Reconstruidos exactamente sus 320 archivos fuente desde su manifiesto, sin archivos adicionales; no se inició esa aplicación |
| ZIP | Cada fuente se verifica contra manifiesto; checksum externo identifica el archivo entregado |
| Producción y datos | No se modificaron ni se ensayó una restauración de DB/Auth/Storage/proveedores |

El patch de Git normaliza saltos de línea de algunos archivos. Para comparación de contenido se registran esas diferencias; los hashes del ZIP/source verifican los bytes originales exactos. No cambiar la configuración global de Git para reproducirlo. El ensayo usa core.autocrlf=false sólo en sus comandos.

## Recuperación por grupo de cambio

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

## Pasos ante una incidencia futura

Para el hosting, base, Auth, imágenes y cron, usar la [guía operativa de despliegue y recuperación](DESPLIEGUE-Y-RECUPERACION.md). Es posterior a r15 y no está incluida en ese ZIP; los ensayos locales aquí descritos conservan su alcance original.

1. Identificar versión afectada, síntoma y alcance. Conservar evidencia sin datos sensibles y detener cambios adicionales sobre ese alcance.
2. Verificar hash del artefacto de recuperación y compatibilidad de runtime/configuración/esquema; preservar trabajo y archivos que no pertenezcan a ese artefacto.
3. Reconstruir primero en un directorio aislado. Comparar conjunto de archivos, bajas y hashes. Probar la aplicación con entorno sintético o recursos de prueba autorizados.
4. Si requiere una reversión de despliegue, confirmar el identificador real publicado y el artefacto anterior compatible, autorizar la operación y comprobar después los recorridos afectados.
5. Si hay datos comprometidos, seguir un procedimiento de restauración de datos específico. Restaurar código no restaura pedidos, reservas, Auth ni imágenes externas.

HEAD es sólo la base del patch; contiene código anterior y no está aprobado como versión de retorno. R12 es una referencia local, no se comprobó que coincida con lo publicado. **Versión de despliegue destino, rollback del hosting y restauración de datos siguen pendientes** antes de publicar.

## Cómo revisar el paquete

Comprobar checksum y leer validation-summary/recovery-summary, inventario y diff. Las fuentes se inspeccionan sin iniciar servicios. Para una ejecución, seguir [OPERACION](OPERACION.md). No ejecutar guías archivadas, comandos de migración ni activar cron como parte de abrir este paquete.

Informe con evidencia y límites: [RC03](audits/RC03-CANDIDATO-RECUPERACION-20261204.md).
