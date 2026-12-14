# ISSUE-021 — Renovar candidato revisable con las mejoras actuales

Actualizado: **13/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Copia local r2 identificada. Faltan entrega actualizada y ensayo de recuperación. |
| Prioridad / momento | Antes de entregar o publicar código actual |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Renovar candidato revisable con las mejoras actuales. El entregable esperado es: Nuevo candidato/ZIP/checksum verificables y revisión actualizada, con límites claros de recuperación de fuentes frente a recuperación de datos. No hacer commit/push/deploy como consecuencia automática.

## Por qué está pendiente

RC03 verificó el ZIP r15, pero E04.2, E07.1, OP02, E08.1 y E08.2 son posteriores. La carpeta review-20261212-r2 coincidía en 392 archivos seleccionados antes de la reorganización documental. Revisar las diferencias posteriores. Faltan ZIP actualizado y ensayo propio.

## Cuándo abordarlo

Al cerrar el conjunto de mejoras que se quiera revisar; se puede preparar localmente sin publicar. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Seleccionar fuentes actuales con etiqueta nueva y exclusiones de secretos.
2. Revisar diff acumulado, manifiesto, bajas, hashes y correspondencia con la validación.
3. Empaquetar sin sobrescribir r15 y ensayar aplicación/reversión en copias con evidencias.

## Criterios de cierre y validación

- [ ] Nuevo candidato/ZIP/checksum verificables y revisión actualizada, con límites claros de recuperación de fuentes frente a recuperación de datos. No hacer commit/push/deploy como consecuencia automática.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [Ficha vigente](../DESPLIEGUE-Y-RECUPERACION.md) y [RC03 histórico](../audits/RC03-CANDIDATO-RECUPERACION-20261204.md)
- [OPERACION.md](../OPERACION.md)
- [audits/RC03-CANDIDATO-RECUPERACION-20261204.md](../audits/RC03-CANDIDATO-RECUPERACION-20261204.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-021: Renovar candidato revisable con las mejoras actuales. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/021-renovar-candidato.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Nuevo candidato/ZIP/checksum verificables y revisión actualizada, con límites claros de recuperación de fuentes frente a recuperación de datos. No hacer commit/push/deploy como consecuencia automática.

Avanzá en este alcance:
1. Seleccionar fuentes actuales con etiqueta nueva y exclusiones de secretos.
2. Revisar diff acumulado, manifiesto, bajas, hashes y correspondencia con la validación.
3. Empaquetar sin sobrescribir r15 y ensayar aplicación/reversión en copias con evidencias.

Condición temporal/de acceso: Al cerrar el conjunto de mejoras que se quiera revisar; se puede preparar localmente sin publicar. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
