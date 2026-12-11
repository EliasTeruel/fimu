# ISSUE-011 — Revisar logs, advertencias lint y dependencias sin uso

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pendiente — mantenimiento local |
| Prioridad / momento | Candidato acotado para una próxima mejora |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Revisar logs, advertencias lint y dependencias sin uso. El entregable esperado es: Hallazgos concretos resueltos o justificados con checks pertinentes y documentación del resto. No cambiar navegación/logout o tratamiento de imágenes sólo para bajar el contador de lint.

## Por qué está pendiente

Persisten cinco advertencias lint y falta revisar diagnósticos. OP02 ya corrigió dev:clean; no debe reabrirse ese punto.

## Cuándo abordarlo

Se puede comenzar localmente, eligiendo un hallazgo por vez y preservando semántica. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Inventariar errores/logs para evitar datos personales y secretos.
2. Revisar las cinco advertencias y resolver sólo con comportamiento conservado, sin silenciar reglas por rutina.
3. Comprobar consumidores e imports antes de retirar dependencias y medir cualquier cambio.

## Criterios de cierre y validación

- [ ] Hallazgos concretos resueltos o justificados con checks pertinentes y documentación del resto. No cambiar navegación/logout o tratamiento de imágenes sólo para bajar el contador de lint.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [OPERACION.md](../OPERACION.md)
- [audits/OP02-DEV-CLEAN-20261205.md](../audits/OP02-DEV-CLEAN-20261205.md)
- [MEJORAS.md](../MEJORAS.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-011: Revisar logs, advertencias lint y dependencias sin uso. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/011-diagnosticos-deuda.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Hallazgos concretos resueltos o justificados con checks pertinentes y documentación del resto. No cambiar navegación/logout o tratamiento de imágenes sólo para bajar el contador de lint.

Avanzá en este alcance:
1. Inventariar errores/logs para evitar datos personales y secretos.
2. Revisar las cinco advertencias y resolver sólo con comportamiento conservado, sin silenciar reglas por rutina.
3. Comprobar consumidores e imports antes de retirar dependencias y medir cualquier cambio.

Condición temporal/de acceso: Se puede comenzar localmente, eligiendo un hallazgo por vez y preservando semántica. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
