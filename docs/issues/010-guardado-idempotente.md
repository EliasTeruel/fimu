# ISSUE-010 — Evitar creación duplicada al reintentar un guardado

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pendiente — diseño e implementación |
| Prioridad / momento | Mejora local de fiabilidad |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Evitar creación duplicada al reintentar un guardado. El entregable esperado es: Una operación lógica crea como máximo un producto y repite una respuesta coherente. Documentar migración/recuperación si cambia esquema; no confiar sólo en deshabilitar un botón.

## Por qué está pendiente

RC02 conserva borradores ante fallo, pero un POST confirmado cuya respuesta se pierde puede crear un segundo producto al reintentar.

## Cuándo abordarlo

Diseño y pruebas sintéticas disponibles ahora; cualquier cambio de persistencia real requiere plan de migración y entorno separado. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Definir clave de operación, alcance por usuario, hash de payload, caducidad y persistencia.
2. Implementar atomicidad y respuesta repetible para la misma operación, con conflicto si cambia el payload.
3. Probar concurrencia, respuesta perdida, reinicio de proceso y reintento conservando borrador.

## Criterios de cierre y validación

- [ ] Una operación lógica crea como máximo un producto y repite una respuesta coherente. Documentar migración/recuperación si cambia esquema; no confiar sólo en deshabilitar un botón.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [audits/RC02-GUARDADO-ADMIN-20261204.md](../audits/RC02-GUARDADO-ADMIN-20261204.md)
- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [PROYECTO.md](../PROYECTO.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-010: Evitar creación duplicada al reintentar un guardado. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/010-guardado-idempotente.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Una operación lógica crea como máximo un producto y repite una respuesta coherente. Documentar migración/recuperación si cambia esquema; no confiar sólo en deshabilitar un botón.

Avanzá en este alcance:
1. Definir clave de operación, alcance por usuario, hash de payload, caducidad y persistencia.
2. Implementar atomicidad y respuesta repetible para la misma operación, con conflicto si cambia el payload.
3. Probar concurrencia, respuesta perdida, reinicio de proceso y reintento conservando borrador.

Condición temporal/de acceso: Diseño y pruebas sintéticas disponibles ahora; cualquier cambio de persistencia real requiere plan de migración y entorno separado. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
