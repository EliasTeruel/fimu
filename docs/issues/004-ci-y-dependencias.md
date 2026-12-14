# ISSUE-004 — Checks reproducibles de CI y revisión de dependencias

Actualizado: **13/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Parches locales del 12/12 registrados. CI reproducible y nueva consulta de dependencias pendientes. |
| Prioridad / momento | Alta, antes de publicar |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Checks reproducibles de CI y revisión de dependencias. El entregable esperado es: Pipeline/configuración revisable con checks reproducidos y resultado remoto cuando exista acceso. Registrar vulnerabilidades aplicables o límites de revisión; no reabrir Prisma 7 como migración.

## Por qué está pendiente

No se encontró workflow en el inventario anterior y los controles remotos no se inspeccionaron. El laboratorio depende de una imagen local por digest.

## Cuándo abordarlo

Puede comenzar con inspección y preparación local; activar controles remotos una vez definido repositorio, plataforma y permisos. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Revisar workflows y protección remota actuales antes de afirmar que faltan.
2. Preparar validación reproducible desde un checkout limpio con lock, Node, Prisma, lint, tipos, tests y build.
3. Consultar avisos oficiales actuales y clasificar exposición real, sin actualizar dependencias indiscriminadamente.

## Criterios de cierre y validación

- [ ] Pipeline/configuración revisable con checks reproducidos y resultado remoto cuando exista acceso. Registrar vulnerabilidades aplicables o límites de revisión; no reabrir Prisma 7 como migración.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [OPERACION.md](../OPERACION.md)
- [PROYECTO.md](../PROYECTO.md)
- [audits/SEC017-INSTALACION-WINDOWS-20261203.md](../audits/SEC017-INSTALACION-WINDOWS-20261203.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-004: Checks reproducibles de CI y revisión de dependencias. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/004-ci-y-dependencias.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Pipeline/configuración revisable con checks reproducidos y resultado remoto cuando exista acceso. Registrar vulnerabilidades aplicables o límites de revisión; no reabrir Prisma 7 como migración.

Avanzá en este alcance:
1. Revisar workflows y protección remota actuales antes de afirmar que faltan.
2. Preparar validación reproducible desde un checkout limpio con lock, Node, Prisma, lint, tipos, tests y build.
3. Consultar avisos oficiales actuales y clasificar exposición real, sin actualizar dependencias indiscriminadamente.

Condición temporal/de acceso: Puede comenzar con inspección y preparación local; activar controles remotos una vez definido repositorio, plataforma y permisos. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.


Ver [parches y alcance del 12/12](../audits/SEGURIDAD-20261212.md) y [validación por corrida](../audits/VALIDACION-20261212.md).
