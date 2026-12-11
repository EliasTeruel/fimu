# OP01 — Preparación de destino y recuperación operativa

Fecha: **04/12/2026**, America/Cayenne. Estado: **preparación documental realizada; pendiente verificación remota y ensayo**. Alcance autorizado: avanzar el punto correspondiente de PENDIENTES y actualizar documentación.

## Resultado

Creada [DESPLIEGUE-Y-RECUPERACION](../DESPLIEGUE-Y-RECUPERACION.md) con ficha de destino, versión publicada y retorno, configuración, cobertura por proveedor, procedimiento de incidente y acta de ensayo. Actualizados índice, inventario, operación, candidato, mejoras, pendientes y continuidad. Sin cambios funcionales ni modificación del paquete r15.

## Evidencia y límites

- El repositorio identifica históricamente fimu2025.vercel.app. No permite determinar deployment ID, Git SHA publicado, retorno elegible, plan ni backups actuales.
- Se consultó documentación oficial de Vercel, Supabase y Cloudinary; fuentes enlazadas en la guía. Las capacidades del proveedor no prueban que estén habilitadas en esta cuenta.
- Se sugirieron conexiones Vercel y Supabase; el usuario indicó que las conectará. Instalar/conectar y disponer de las herramientas es distinto de prometer acceso. No se inspeccionaron secretos, respaldos ni datos de clientes.
- No se publicó, modificó cron, restauró una base ni creó un entorno remoto. La separación de entornos sigue pendiente.
- Validación pertinente: comprobación local de enlaces y preservación de fuentes funcionales mediante el verificador documental existente. Lint, tipos, suite y build no se repiten para esta edición exclusivamente documental; los 380 casos aprobados pertenecen a la revisión r13 referida por RC03, no a esta etapa.
- Resultado del verificador: 106 documentos, cero destinos locales faltantes, 89 originales conservados y 218 fuentes no documentales sin cambios respecto de su referencia. Evidencia local: output/docs-consolidation-20261204/verification.json; el empaquetador tiene su excepción previa documentada en ese verificador.

## Qué falta para cerrar

Completar la ficha con evidencia remota, identificar retorno compatible y cobertura real de backups, acordar responsables/RPO/RTO y aprobar el ensayo en recursos separados autorizados. Mantener abierto el punto de PENDIENTES hasta entonces. El procedimiento no sustituye la prueba de restauración.
