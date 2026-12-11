# ISSUE-008 — E07: medir primera carga real y decidir sobre SSR

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Parcial — análisis con mejora condicionada |
| Prioridad / momento | Después de medir DB, red e imágenes |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

E07: medir primera carga real y decidir sobre SSR. El entregable esperado es: Medición reproducible y decisión explícita: mejora comprobada o experimento descartado. Sin duplicados ni caché compartida de identidad/carrito/admin.

## Por qué está pendiente

E07.1 ya elimina una petición secuencial. Su ensayo simulado no mide LCP real ni costo de DB, y no justifica por sí solo agregar SSR.

## Cuándo abordarlo

Después de obtener un baseline representativo y entorno de prueba; no repetir E07.1. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Medir categorías, primera página, imágenes y LCP con/sin sesión y tamaños móvil/escritorio.
2. Evaluar entrega inicial desde servidor y DTO sólo si el cuello de botella lo justifica.
3. Comparar variantes preservando paginación, disponibilidad, reintentos y navegación.

## Criterios de cierre y validación

- [ ] Medición reproducible y decisión explícita: mejora comprobada o experimento descartado. Sin duplicados ni caché compartida de identidad/carrito/admin.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [audits/E071-PRIMERA-CARGA-20261204.md](../audits/E071-PRIMERA-CARGA-20261204.md)
- [PROYECTO.md](../PROYECTO.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md); [ISSUE-002: Validar conexiones y proveedores reales de prueba](002-integraciones-proveedores.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-008: E07: medir primera carga real y decidir sobre SSR. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/008-e07-primera-carga.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Medición reproducible y decisión explícita: mejora comprobada o experimento descartado. Sin duplicados ni caché compartida de identidad/carrito/admin.

Avanzá en este alcance:
1. Medir categorías, primera página, imágenes y LCP con/sin sesión y tamaños móvil/escritorio.
2. Evaluar entrega inicial desde servidor y DTO sólo si el cuello de botella lo justifica.
3. Comparar variantes preservando paginación, disponibilidad, reintentos y navegación.

Condición temporal/de acceso: Después de obtener un baseline representativo y entorno de prueba; no repetir E07.1. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
