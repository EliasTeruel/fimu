# ISSUE-001 — Destino publicado, respaldos y recuperación operativa

Actualizado: **13/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | En curso. Faltan verificación del destino y ensayo de restauración. |
| Prioridad / momento | Alta, antes de publicar |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Destino publicado, respaldos y recuperación operativa. El entregable esperado es: Ficha remota comprobada, backup recuperable por recurso y ensayo con tiempos, pérdida y reconciliación de reservas registrados. No cerrar sólo por redactar el procedimiento.

## Por qué está pendiente

La guía operativa está preparada, pero faltan deployment actual, retorno elegible y pruebas de restauración. Un respaldo de tablas no demuestra recuperación de Auth ni de imágenes.

## Cuándo abordarlo

Antes de publicar; consultas de metadatos cuando están disponibles las conexiones. Ensayo después de definir recursos separados y alcance autorizado. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Completar proyecto, dominios, deployment y versión de retorno con evidencia fechada.
2. Inventariar cobertura, fechas, retención y custodia de DB, Auth, Storage, Cloudinary y configuración.
3. Acordar responsable, RPO y RTO y ensayar restauración/retorno sin sobrescribir producción.

## Criterios de cierre y validación

- [ ] Ficha remota comprobada, backup recuperable por recurso y ensayo con tiempos, pérdida y reconciliación de reservas registrados. No cerrar sólo por redactar el procedimiento.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [DESPLIEGUE-Y-RECUPERACION.md](../DESPLIEGUE-Y-RECUPERACION.md)
- [Ficha vigente](../DESPLIEGUE-Y-RECUPERACION.md) y [RC03 histórico](../audits/RC03-CANDIDATO-RECUPERACION-20261204.md)
- [audits/OP01-RECUPERACION-OPERATIVA-20261204.md](../audits/OP01-RECUPERACION-OPERATIVA-20261204.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md); [ISSUE-021: Renovar candidato revisable con las mejoras actuales](021-renovar-candidato.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-001: Destino publicado, respaldos y recuperación operativa. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/001-destino-y-recuperacion.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Ficha remota comprobada, backup recuperable por recurso y ensayo con tiempos, pérdida y reconciliación de reservas registrados. No cerrar sólo por redactar el procedimiento.

Avanzá en este alcance:
1. Completar proyecto, dominios, deployment y versión de retorno con evidencia fechada.
2. Inventariar cobertura, fechas, retención y custodia de DB, Auth, Storage, Cloudinary y configuración.
3. Acordar responsable, RPO y RTO y ensayar restauración/retorno sin sobrescribir producción.

Condición temporal/de acceso: Antes de publicar; consultas de metadatos cuando están disponibles las conexiones. Ensayo después de definir recursos separados y alcance autorizado. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
