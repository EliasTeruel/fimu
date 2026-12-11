# ISSUE-012 — Perfilar otros costos de frontend

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Por analizar — mejora condicionada |
| Prioridad / momento | Según medición posterior |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Perfilar otros costos de frontend. El entregable esperado es: Perfil y comparación reproducibles, con decisión de incorporar o descartar. No eliminar Pacifico ni añadir memoización por intuición.

## Por qué está pendiente

No todo costo de renders, páginas informativas o fuentes fue medido. Editor y ReservaConfig ya se difieren; diferir modales públicos empeoró accesorios.

## Cuándo abordarlo

Después de seleccionar una ruta y un síntoma medible, sin repetir experimentos descartados. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Perfilar renders, descarga de módulos y fuentes en rutas concretas.
2. Probar una variante con baseline comparable y revisar apertura, foco y errores.
3. Conservar sólo cambios que mejoren el objetivo sin desplazar un costo mayor a otro recorrido.

## Criterios de cierre y validación

- [ ] Perfil y comparación reproducibles, con decisión de incorporar o descartar. No eliminar Pacifico ni añadir memoización por intuición.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [audits/E041-EDITOR-ADMIN-20261204.md](../audits/E041-EDITOR-ADMIN-20261204.md)
- [audits/E042-RESERVA-CONFIG-20261204.md](../audits/E042-RESERVA-CONFIG-20261204.md)
- [audits/E04-DOCKER-20261202.md](../audits/E04-DOCKER-20261202.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

No hay otra ficha obligatoria para iniciar la revisión local. Ver las condiciones de alcance anteriores.

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-012: Perfilar otros costos de frontend. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/012-otros-costos-frontend.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Perfil y comparación reproducibles, con decisión de incorporar o descartar. No eliminar Pacifico ni añadir memoización por intuición.

Avanzá en este alcance:
1. Perfilar renders, descarga de módulos y fuentes en rutas concretas.
2. Probar una variante con baseline comparable y revisar apertura, foco y errores.
3. Conservar sólo cambios que mejoren el objetivo sin desplazar un costo mayor a otro recorrido.

Condición temporal/de acceso: Después de seleccionar una ruta y un síntoma medible, sin repetir experimentos descartados. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
