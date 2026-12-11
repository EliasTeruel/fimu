# ISSUE-016 — Analizar privacidad, retención y trazabilidad

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis — decisiones de negocio |
| Prioridad / momento | Antes de ampliar recolección o analítica |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Analizar privacidad, retención y trazabilidad. El entregable esperado es: Inventario y política propuesta con decisiones pendientes, controles y pruebas sintéticas. No borrar usuarios o registros reales ni presentar asesoramiento legal como confirmado.

## Por qué está pendiente

El proyecto maneja contactos y acciones administrativas; falta una definición explícita de mínimos, retención, acceso/borrado y trazabilidad.

## Cuándo abordarlo

Inventario estructural ahora; requisitos legales cuando se confirme jurisdicción y alcance comercial. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Mapear campos, finalidad, acceso y ubicaciones sin extraer datos reales.
2. Proponer retención, borrado y registro de acciones con minimización de datos.
3. Identificar decisiones legales y de negocio que requieren validación, usando fuentes oficiales vigentes cuando corresponda.

## Criterios de cierre y validación

- [ ] Inventario y política propuesta con decisiones pendientes, controles y pruebas sintéticas. No borrar usuarios o registros reales ni presentar asesoramiento legal como confirmado.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [OPERACION.md](../OPERACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-016: Analizar privacidad, retención y trazabilidad. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/016-privacidad-trazabilidad.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Inventario y política propuesta con decisiones pendientes, controles y pruebas sintéticas. No borrar usuarios o registros reales ni presentar asesoramiento legal como confirmado.

Avanzá en este alcance:
1. Mapear campos, finalidad, acceso y ubicaciones sin extraer datos reales.
2. Proponer retención, borrado y registro de acciones con minimización de datos.
3. Identificar decisiones legales y de negocio que requieren validación, usando fuentes oficiales vigentes cuando corresponda.

Condición temporal/de acceso: Inventario estructural ahora; requisitos legales cuando se confirme jurisdicción y alcance comercial. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
