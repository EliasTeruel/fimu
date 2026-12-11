# ISSUE-019 — Analizar conversión y operación de venta

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis de negocio |
| Prioridad / momento | Cuando se acuerden objetivos y medición |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Analizar conversión y operación de venta. El entregable esperado es: Embudo y métricas acordados, hipótesis priorizadas y plan de validación. No instalar trackers ni automatizar cobros por esta ficha.

## Por qué está pendiente

No hay medición actual de abandono/éxito de compra que permita priorizar mejoras de conversión.

## Cuándo abordarlo

Definición del embudo ahora; instrumentación después de decidir privacidad y métricas. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Definir pasos catálogo, ficha, carrito, reserva y confirmación con estados inequívocos.
2. Revisar mensajes de error, tiempos de reserva y claridad de la operación.
3. Diseñar eventos mínimos, éxito y abandono sin enviar contactos o datos sensibles.

## Criterios de cierre y validación

- [ ] Embudo y métricas acordados, hipótesis priorizadas y plan de validación. No instalar trackers ni automatizar cobros por esta ficha.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [RESERVAS.md](../RESERVAS.md)
- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-016: Analizar privacidad, retención y trazabilidad](016-privacidad-trazabilidad.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-019: Analizar conversión y operación de venta. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/019-conversion-venta.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Embudo y métricas acordados, hipótesis priorizadas y plan de validación. No instalar trackers ni automatizar cobros por esta ficha.

Avanzá en este alcance:
1. Definir pasos catálogo, ficha, carrito, reserva y confirmación con estados inequívocos.
2. Revisar mensajes de error, tiempos de reserva y claridad de la operación.
3. Diseñar eventos mínimos, éxito y abandono sin enviar contactos o datos sensibles.

Condición temporal/de acceso: Definición del embudo ahora; instrumentación después de decidir privacidad y métricas. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
