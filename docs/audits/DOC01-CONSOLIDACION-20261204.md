# DOC01 — Consolidación documental

Fecha: **04/12/2026**, America/Cayenne. Solicitud: centralizar información relevante, archivar lo obsoleto y consolidar mejoras, pendientes y otros aspectos a analizar.

## Cambios

- Nuevo centro en [docs/README](../README.md), con guías de proyecto, mejoras, pendientes, operación, reservas, pruebas manuales y continuidad.
- README raíz reemplazado por una entrada breve al centro; original preservado.
- 64 documentos reubicados: 63 al archivo histórico y tipografías a referencias. 18 informes técnicos seleccionados permanecen en audits, marcados como evidencia fechada.
- [Inventario](../INVENTARIO.md) de 89 archivos documentales originales, con origen/destino/uso. Las guías nuevas están en su propia sección.
- Enlaces relativos ajustados al mover archivos. Herramientas, harness, licencias, instrucciones de agentes, capturas, SQL y respaldos no se movieron.
- Los pendientes distinguen bloqueos de integración, mejoras locales y análisis propuestos. No se presentan propuestas de pagos, estado antiguo de seguridad ni instrucciones de migración como implementaciones actuales.
- Ajuste necesario en scripts/prepare-review.cjs: acepta archivos rastreados retirados por el traslado, registra deleted en manifiesto/inventario e incluye sus eliminaciones en el patch. Antes fallaba al intentar leer la ruta antigua. Nueva prueba con repositorio sintético comprueba traslado, contenido, bajas y aplicación inversa del diff. No se modificó código de app/lib ni datos.

## Criterio de archivo

Se archivaron instrucciones iniciales con stack viejo o comandos inapropiados para el entorno actual, documentación de reservas fijas, propuestas anteriores a la autorización por cookies, prompts acumulativos y estados intermedios superados. Se conservó evidencia histórica en vez de borrar conclusiones de su fecha. Los informes técnicos retenidos respaldan mejoras, pero sus pendientes antiguos no dirigen el trabajo actual.

| Prioridad | Evidencia | Riesgo | Solución | Validación |
| --- | --- | --- | --- | --- |
| Alta documental | README decía Next.js 15 y guías proponían db push sobre producción | Operar con instrucciones reemplazadas | Archivar originales; operación actual sin ejecución sobre servicios reales | Rutas y contenido de guías revisados |
| Media | Estados acumulativos mezclaban Prisma 6 pendiente, Docker bloqueado y etapas ya terminadas | Repetir tareas o asumir bloqueos inexistentes | Mejoras/pendientes/continuidad como fuentes centrales | Contraste con package, código y últimas evidencias |
| Media | Archivos dispersos y referencias cruzadas | Pérdida de trazabilidad al mover | Inventario, backup con hashes y reparación de enlaces | Verificación documental registrada en output |

## Validación

Verificación documental: 102 documentos comprobados, 89 originales respaldados con hashes, cero destinos locales inexistentes y cero enlaces nuevos rotos. Dos enlaces anteriores a lib/reserva-utils.ts se convirtieron en referencias históricas de archivo retirado. 218 fuentes no documentales anteriores coinciden byte a byte; la única herramienta previa modificada es el empaquetador, con backup independiente. Se añadió una prueba de ese caso. Es un chequeo de destinos locales, no de disponibilidad de webs externas ni de todos los fragmentos/anchors.

La prueba del empaquetador pasó en Windows; snapshot r13 se generó con 335 fuentes y 25 bajas de rutas rastreadas. Su patch completo pasó git apply --check contra el baseline de HEAD, sin aplicarlo. **Revisión completa Docker aprobada: 380/380 pruebas, validate/generate/lint/build/tipos exit 0; cinco advertencias lint anteriores.** Evidencia: [checks](../../output/e041-20261204/review-r2/checks.json). La suite incluye la nueva prueba de empaquetado; app/lib no cambiaron. Sólo se actualizó documentación después de ese snapshot. No se inspeccionaron .env ni servicios productivos y no se ejecutaron migraciones, cron, mensajes, commit del proyecto, push o deploy. El test crea su propio commit sintético en una carpeta temporal ajena al Git del proyecto.

Se conserva el candidato funcional r12 y su ZIP sin sobrescribir; contiene documentación anterior a la consolidación. Las nuevas guías son las fuentes vigentes del árbol de trabajo, no una publicación nueva.

## Evidencia y recuperación

`output/docs-consolidation-20261204/plan.json` registra movimientos y SHA-256 previos; `before/` conserva originales. Los scripts prepare/relink/catalog del mismo directorio documentan la operación; son auxiliares de esta consolidación, no tareas de la aplicación. Revertir sólo estos movimientos/ediciones con el inventario y los respaldos, comprobando cambios posteriores; no usar reset global.
