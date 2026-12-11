# ISSUE-006 — Comprobar salud actual del cron de reservas

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | En curso — análisis local documentado; estado remoto y vencimiento pendientes |
| Prioridad / momento | Operativa, antes de confiar en vencimientos automáticos |
| Responsable | Análisis local: Codex; acceso y ensayo operativo: por asignar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Comprobar salud actual del cron de reservas. El entregable esperado es: Estado fechado y vencimiento automático registrado; incidencias con causa y acción. No repetir migraciones ni activar un segundo cron.

## Por qué está pendiente

La activación del 23/10 y dos HTTP 200 son históricos. Falta comprobar la ejecución actual sin depender de abrir Ventas.

## Cuándo abordarlo

Primero lectura de estado; vencimiento controlado en entorno autorizado con datos sintéticos. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Inspeccionar tarea existente, destino, horario y últimas ejecuciones sin recrearla.
2. Probar un vencimiento sin abrir administración, contemplando política y pausa.
3. Comprobar un único ejecutor y ausencia de liberaciones o notificaciones indebidas.

## Criterios de cierre y validación

- [ ] Estado fechado y vencimiento automático registrado; incidencias con causa y acción. No repetir migraciones ni activar un segundo cron.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [x] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [RESERVAS.md](../RESERVAS.md)
- [OPERACION.md](../OPERACION.md)
- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md); [ISSUE-015: Definir observabilidad y respuesta a incidentes](015-observabilidad.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-006: Comprobar salud actual del cron de reservas. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/006-cron-y-reservas.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Estado fechado y vencimiento automático registrado; incidencias con causa y acción. No repetir migraciones ni activar un segundo cron.

Avanzá en este alcance:
1. Inspeccionar tarea existente, destino, horario y últimas ejecuciones sin recrearla.
2. Probar un vencimiento sin abrir administración, contemplando política y pausa.
3. Comprobar un único ejecutor y ausencia de liberaciones o notificaciones indebidas.

Condición temporal/de acceso: Primero lectura de estado; vencimiento controlado en entorno autorizado con datos sintéticos. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
- 05/12/2026: [análisis y protocolo operativo](../audits/ISSUE006-CRON-20261205.md), con [manifiesto de evidencia local](../audits/ISSUE006-EVIDENCIA-20261205.json). Contrastados cron, worker, limpieza de Ventas, política, pausa, protección de transiciones y notificaciones con pruebas históricas. Decisión: conservar implementación y activación histórica; no migrar ni crear tareas.
- Acceso comprobado: Supabase/Vercel sin conectar, solicitudes previas pendientes. No se ejecutó `reservas:cron:status` porque carga .env y no cubre historial/HTTP. Consultas depuradas y matriz sintética preparadas, no ejecutadas. Faltan destino/deployment y lectura autorizada, inventario de ejecutores, correlación de ejecuciones/HTTP y recurso sintético separado con ventana acordada. Estado remoto, vencimiento autónomo y ausencia de efectos indebidos siguen sin certificar. Sin cambios de app, carrito o esquema; no hubo nueva ejecución de build/tests ni mensajes reales.
