# ISSUE-014 — Analizar integridad de inventario y concurrencia

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis — validación |
| Prioridad / momento | Antes de aumentar carga o cambiar stock/reservas |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Analizar integridad de inventario y concurrencia. El entregable esperado es: Resultados reproducibles y hallazgos con severidad y evidencia; propuesta de corrección cuando exista defecto. No declarar integridad total a partir de pocos mocks.

## Por qué está pendiente

Hay pruebas de transiciones, pero no certificación de todas las restricciones físicas, duplicados de carrito o carga representativa.

## Cuándo abordarlo

Revisión de esquema local primero; ensayos de concurrencia en DB descartable o entorno separado. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Inspeccionar restricciones e índices efectivos sin migrarlos.
2. Probar compras/reservas simultáneas, duplicados de carrito y cambios concurrentes de stock/precio.
3. Comparar invariantes de propietario, disponibilidad y conflictos.

## Criterios de cierre y validación

- [ ] Resultados reproducibles y hallazgos con severidad y evidencia; propuesta de corrección cuando exista defecto. No declarar integridad total a partir de pocos mocks.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [RESERVAS.md](../RESERVAS.md)
- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md); [ISSUE-005: Comprobar índice de imágenes y distribución real](005-indice-imagenes.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-014: Analizar integridad de inventario y concurrencia. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/014-inventario-concurrencia.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Resultados reproducibles y hallazgos con severidad y evidencia; propuesta de corrección cuando exista defecto. No declarar integridad total a partir de pocos mocks.

Avanzá en este alcance:
1. Inspeccionar restricciones e índices efectivos sin migrarlos.
2. Probar compras/reservas simultáneas, duplicados de carrito y cambios concurrentes de stock/precio.
3. Comparar invariantes de propietario, disponibilidad y conflictos.

Condición temporal/de acceso: Revisión de esquema local primero; ensayos de concurrencia en DB descartable o entorno separado. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
