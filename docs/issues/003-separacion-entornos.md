# ISSUE-003 — Separar desarrollo, pruebas y producción

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pospuesto por el propietario — requiere retomar decisión |
| Prioridad / momento | Alta, previo a escrituras de integración |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Separar desarrollo, pruebas y producción. El entregable esperado es: Diseño aprobado y entorno de prueba identificado, con conexiones verificadas y sin reutilizar datos o credenciales productivas. Documentar si la decisión sigue pospuesta.

## Por qué está pendiente

El entorno local fue informado como compartido con producción. La separación se pospuso el 25/10; Docker sin red evita tocar proveedores pero no los valida.

## Cuándo abordarlo

Diseño y consulta de recursos ahora; creación de recursos o cambios reales cuando el propietario retome la decisión y se conozca su costo. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Inventariar destinos y referencias de configuración sin leer ni copiar secretos.
2. Proponer recursos separados, datos sintéticos, costos, acceso y ciclo de vida.
3. Definir notificaciones desactivadas, restricciones de red y verificación inequívoca del destino.

## Criterios de cierre y validación

- [ ] Diseño aprobado y entorno de prueba identificado, con conexiones verificadas y sin reutilizar datos o credenciales productivas. Documentar si la decisión sigue pospuesta.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [OPERACION.md](../OPERACION.md)
- [CONTINUIDAD.md](../CONTINUIDAD.md)
- [DESPLIEGUE-Y-RECUPERACION.md](../DESPLIEGUE-Y-RECUPERACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-003: Separar desarrollo, pruebas y producción. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/003-separacion-entornos.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Diseño aprobado y entorno de prueba identificado, con conexiones verificadas y sin reutilizar datos o credenciales productivas. Documentar si la decisión sigue pospuesta.

Avanzá en este alcance:
1. Inventariar destinos y referencias de configuración sin leer ni copiar secretos.
2. Proponer recursos separados, datos sintéticos, costos, acceso y ciclo de vida.
3. Definir notificaciones desactivadas, restricciones de red y verificación inequívoca del destino.

Condición temporal/de acceso: Diseño y consulta de recursos ahora; creación de recursos o cambios reales cuando el propietario retome la decisión y se conozca su costo. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
