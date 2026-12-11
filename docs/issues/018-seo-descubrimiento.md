# ISSUE-018 — Revisar SEO y descubrimiento del catálogo

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis |
| Prioridad / momento | Según estrategia comercial; antes de cambios de indexación |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Revisar SEO y descubrimiento del catálogo. El entregable esperado es: Inventario de hallazgos y plan medible; si se implementa, validar metadatos y rutas. No prometer posición en buscadores ni indexar administración/carrito.

## Por qué está pendiente

El trabajo reciente se concentró en seguridad, UX y rendimiento; indexación y páginas de producto no tienen una revisión actual documentada.

## Cuándo abordarlo

Auditoría de rutas/metadatos local ahora; validar sitio público sólo con lecturas y confirmar estrategia de URLs. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Revisar títulos, descripción, canonical, sitemap, robots y contenido indexable.
2. Evaluar páginas de producto y datos estructurados según modelo de publicación.
3. Proponer correcciones con casos de URL y contenido sin exponer áreas privadas.

## Criterios de cierre y validación

- [ ] Inventario de hallazgos y plan medible; si se implementa, validar metadatos y rutas. No prometer posición en buscadores ni indexar administración/carrito.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [MEJORAS.md](../MEJORAS.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-008: E07: medir primera carga real y decidir sobre SSR](008-e07-primera-carga.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-018: Revisar SEO y descubrimiento del catálogo. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/018-seo-descubrimiento.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Inventario de hallazgos y plan medible; si se implementa, validar metadatos y rutas. No prometer posición en buscadores ni indexar administración/carrito.

Avanzá en este alcance:
1. Revisar títulos, descripción, canonical, sitemap, robots y contenido indexable.
2. Evaluar páginas de producto y datos estructurados según modelo de publicación.
3. Proponer correcciones con casos de URL y contenido sin exponer áreas privadas.

Condición temporal/de acceso: Auditoría de rutas/metadatos local ahora; validar sitio público sólo con lecturas y confirmar estrategia de URLs. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
