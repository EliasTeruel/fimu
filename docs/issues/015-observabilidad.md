# ISSUE-015 — Definir observabilidad y respuesta a incidentes

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis y diseño |
| Prioridad / momento | Antes de depender de automatismos sin supervisión |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Definir observabilidad y respuesta a incidentes. El entregable esperado es: Matriz de señales, responsable y acción, más prueba de detección/recuperación cuando se implemente. No prometer monitoreo activo por documentarlo.

## Por qué está pendiente

Cron, DB, Auth y upload pueden fallar fuera del navegador; no hay evidencia actual de alertas operativas verificadas.

## Cuándo abordarlo

Diseño local ahora; activación con responsables, destinos y alcance autorizados. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Definir señales de fallo, latencia y éxito para reservas, DB, sesión y upload.
2. Diseñar umbrales, correlación y logs depurados sin identidad sensible.
3. Preparar procedimientos y probar detección con fallos sintéticos, sin enviar mensajes reales.

## Criterios de cierre y validación

- [ ] Matriz de señales, responsable y acción, más prueba de detección/recuperación cuando se implemente. No prometer monitoreo activo por documentarlo.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [OPERACION.md](../OPERACION.md)
- [RESERVAS.md](../RESERVAS.md)
- [DESPLIEGUE-Y-RECUPERACION.md](../DESPLIEGUE-Y-RECUPERACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-006: Comprobar salud actual del cron de reservas](006-cron-y-reservas.md); [ISSUE-001: Destino publicado, respaldos y recuperación operativa](001-destino-y-recuperacion.md); [ISSUE-016: Analizar privacidad, retención y trazabilidad](016-privacidad-trazabilidad.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-015: Definir observabilidad y respuesta a incidentes. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/015-observabilidad.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Matriz de señales, responsable y acción, más prueba de detección/recuperación cuando se implemente. No prometer monitoreo activo por documentarlo.

Avanzá en este alcance:
1. Definir señales de fallo, latencia y éxito para reservas, DB, sesión y upload.
2. Diseñar umbrales, correlación y logs depurados sin identidad sensible.
3. Preparar procedimientos y probar detección con fallos sintéticos, sin enviar mensajes reales.

Condición temporal/de acceso: Diseño local ahora; activación con responsables, destinos y alcance autorizados. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
