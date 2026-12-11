# Issues de FIMU

Actualizado: **05/12/2026**. Hay **21 fichas**, una por trabajo pendiente único. [PENDIENTES.md](../PENDIENTES.md) sigue siendo la cola central; aquí está el detalle ejecutable, no una lista con prioridades independientes. Son archivos locales, no tickets creados en GitHub u otra plataforma.

## Cómo usarlas

1. Elegir una ficha en el índice o desde PENDIENTES.
2. Leer qué es, por qué, cuándo, alcance y criterios de cierre.
3. Copiar su bloque Prompt para ejecutarlo. Cada prompt identifica la ficha y exige leer el contexto vigente.
4. Al avanzar, actualizar estado y registro de esa misma ficha y la fila de PENDIENTES. No renumerar IDs ni borrar una ficha cerrada: conservar el resultado y su evidencia.

Las fichas de análisis son preguntas por resolver, no defectos confirmados. Las de integración necesitan servicios autorizados; el laboratorio no valida proveedores reales. Ninguna tiene fecha límite ni responsable asignados por esta organización.

## Publicación, operación e integración

| Ficha | Trabajo | Estado | Cuándo priorizar |
| --- | --- | --- | --- |
| [ISSUE-001](001-destino-y-recuperacion.md) | Destino publicado, respaldos y recuperación operativa | En curso — validación externa | Alta, antes de publicar |
| [ISSUE-002](002-integraciones-proveedores.md) | Validar conexiones y proveedores reales de prueba | Pendiente — validación externa | Alta, antes de certificar integración |
| [ISSUE-003](003-separacion-entornos.md) | Separar desarrollo, pruebas y producción | Pospuesto por el propietario — requiere retomar decisión | Alta, previo a escrituras de integración |
| [ISSUE-004](004-ci-y-dependencias.md) | Checks reproducibles de CI y revisión de dependencias | Pendiente — implementación y verificación | Alta, antes de publicar |
| [ISSUE-005](005-indice-imagenes.md) | Comprobar índice de imágenes y distribución real | Pendiente — validación externa | Alta, antes de prometer rendimiento real |
| [ISSUE-006](006-cron-y-reservas.md) | Comprobar salud actual del cron de reservas | Pendiente — operación | Operativa, antes de confiar en vencimientos automáticos |
| [ISSUE-007](007-recorridos-manuales.md) | Ejecutar la matriz de recorridos manuales | Pendiente — validación manual | Antes de publicar; por recorrido |
| [ISSUE-021](021-renovar-candidato.md) | Renovar candidato revisable con las mejoras actuales | Pendiente — preparación local | Antes de entregar o publicar código actual |

## Mejoras y mediciones locales

| Ficha | Trabajo | Estado | Cuándo priorizar |
| --- | --- | --- | --- |
| [ISSUE-008](008-e07-primera-carga.md) | E07: medir primera carga real y decidir sobre SSR | Parcial — análisis con mejora condicionada | Después de medir DB, red e imágenes |
| [ISSUE-009](009-e08-auth-servidor.md) | E08: medir costos restantes de autenticación y servidor | Parcial — análisis con mejora condicionada | Siguiente análisis local; validación externa posterior |
| [ISSUE-010](010-guardado-idempotente.md) | Evitar creación duplicada al reintentar un guardado | Pendiente — diseño e implementación | Mejora local de fiabilidad |
| [ISSUE-011](011-diagnosticos-deuda.md) | Revisar logs, advertencias lint y dependencias sin uso | Pendiente — mantenimiento local | Candidato acotado para una próxima mejora |
| [ISSUE-012](012-otros-costos-frontend.md) | Perfilar otros costos de frontend | Por analizar — mejora condicionada | Según medición posterior |

## Otros aspectos por analizar

| Ficha | Trabajo | Estado | Cuándo priorizar |
| --- | --- | --- | --- |
| [ISSUE-013](013-dinero-pedidos-pagos.md) | Analizar dinero, pedidos y pagos | Propuesta de análisis — no fallo confirmado | Antes de automatizar cobros |
| [ISSUE-014](014-inventario-concurrencia.md) | Analizar integridad de inventario y concurrencia | Propuesta de análisis — validación | Antes de aumentar carga o cambiar stock/reservas |
| [ISSUE-015](015-observabilidad.md) | Definir observabilidad y respuesta a incidentes | Propuesta de análisis y diseño | Antes de depender de automatismos sin supervisión |
| [ISSUE-016](016-privacidad-trazabilidad.md) | Analizar privacidad, retención y trazabilidad | Propuesta de análisis — decisiones de negocio | Antes de ampliar recolección o analítica |
| [ISSUE-017](017-abuso-seguridad.md) | Revisar abuso y seguridad de integración | Propuesta de auditoría — no vulnerabilidad confirmada | Antes de publicar nuevas superficies sensibles |
| [ISSUE-018](018-seo-descubrimiento.md) | Revisar SEO y descubrimiento del catálogo | Propuesta de análisis | Según estrategia comercial; antes de cambios de indexación |
| [ISSUE-019](019-conversion-venta.md) | Analizar conversión y operación de venta | Propuesta de análisis de negocio | Cuando se acuerden objetivos y medición |
| [ISSUE-020](020-accesibilidad-integral.md) | Evaluar accesibilidad integral | Propuesta de auditoría manual y técnica | Antes de certificar experiencia accesible |

## Orden orientativo para empezar

- **Sin acceso externo:** 011 para mantenimiento acotado; 010 para diseño de idempotencia; 004 para preparar checks; 021 para renovar una entrega cuando se congele su alcance. Son opciones, no un cambio del orden acordado en PENDIENTES.
- **Antes de integración externa:** retomar 003, luego validar 002, 005 y 006 según alcance; 001 cierra recuperación sólo con ensayo real autorizado.
- **Antes de publicar:** candidato 021, requisitos operativos pertinentes y matriz 007; las fichas de análisis se priorizan según riesgo/negocio, no todas bloquean automáticamente un despliegue.
- **Rendimiento restante:** 008 y 009 requieren nuevas mediciones; no repetir E07.1, E08.1 ni E08.2 ya implementadas.

## Cobertura y depuración

Las 7 filas operativas y 5 filas locales de PENDIENTES tienen una ficha cada una. De las 9 filas de análisis, recuperación/respaldos apunta a 001 porque ya forma parte de ese trabajo; las otras 8 tienen ficha propia. Se añade 021 porque CANDIDATO-Y-RECUPERACION y DESPLIEGUE-Y-RECUPERACION exigen renovar el candidato posterior a r15: **7 + 5 + 8 + 1 = 21**.

No se reabren E04.1, E04.2, E07.1, OP02, E08.1, E08.2 ni RC03 local. Los informes anteriores y el archivo histórico explican decisiones, pero sus viejos pendientes no se suman sin contrastarlos con MEJORAS. Las filas de la matriz manual son escenarios de 007, no tickets duplicados; accesibilidad especializada se desarrolla en 020.

## Mantenimiento

PENDIENTES conserva resumen, prioridad y última mejora; cada ficha conserva alcance, prompt, criterios y evidencia de su trabajo. Al cambiar el alcance actualizar ambos en la misma entrega, junto con este índice si cambia estado o título. Un archivo cerrado permanece identificable y sale de la cola abierta con enlace a su cierre.
