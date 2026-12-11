# ISSUE-005 — Comprobar índice de imágenes y distribución real

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pendiente — validación externa |
| Prioridad / momento | Alta, antes de prometer rendimiento real |
| Responsable | An?lisis local: Codex; acceso y ensayo externo: por asignar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Comprobar índice de imágenes y distribución real. El entregable esperado es: Evidencia del índice y planes, decisión documentada y, sólo si corresponde, propuesta de cambio sin índices duplicados.

## Por qué está pendiente

E03.5 limita filas transferidas y declara índice de productoId; no está comprobada su presencia física ni el plan con la distribución real autorizada.

## Cuándo abordarlo

Consulta de metadatos cuando haya acceso de lectura; cargas y experimentos después de preparar datos y recursos de prueba. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Consultar índices efectivos sin crearlos.
2. Capturar planes con volumen/distribución representativos y límites de carga acordados.
3. Comparar filas examinadas, transferidas y tiempos con los informes E03.5.

## Criterios de cierre y validación

- [ ] Evidencia del índice y planes, decisión documentada y, sólo si corresponde, propuesta de cambio sin índices duplicados.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [x] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [audits/E035-IMAGENES-20261204.md](../audits/E035-IMAGENES-20261204.md)
- [PROYECTO.md](../PROYECTO.md)
- [OPERACION.md](../OPERACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-005: Comprobar índice de imágenes y distribución real. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/005-indice-imagenes.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Evidencia del índice y planes, decisión documentada y, sólo si corresponde, propuesta de cambio sin índices duplicados.

Avanzá en este alcance:
1. Consultar índices efectivos sin crearlos.
2. Capturar planes con volumen/distribución representativos y límites de carga acordados.
3. Comparar filas examinadas, transferidas y tiempos con los informes E03.5.

Condición temporal/de acceso: Consulta de metadatos cuando haya acceso de lectura; cargas y experimentos después de preparar datos y recursos de prueba. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.

- 05/12/2026: contrastado E03.5 con c?digo/schema actuales y evidencia hist?rica (600 muestras, 76 planes). [An?lisis, comparaci?n y protocolo](../audits/ISSUE005-INDICES-20261205.md), con [extracto verificable](../audits/ISSUE005-EVIDENCIA-20261205.json). Decisi?n: conservar E03.5 y no crear ?ndices hasta inventario f?sico y medici?n representativa. El scan hist?rico sigue obteniendo 12 im?genes por producto y transfiere 3; no equivale a leer s?lo 3 filas f?sicas.
- Acceso: Supabase disponible pero sin conectar; solicitud previa pendiente. No se consultaron metadatos remotos. Faltan destino/esquema y lectura autorizada, distribuci?n agregada, recursos sint?ticos separados y l?mites acordados. Consulta y protocolo preparados, no ejecutados. No hay cambios de app/esquema/carrito ni nuevos resultados de build/pruebas. La ficha permanece abierta; el criterio de fecha/entorno/resultados externo a?n no est? satisfecho.
