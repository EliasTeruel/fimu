---
name: nextjs-architecture
description: Usar para revisar App Router, React, límites servidor-cliente y mantenibilidad.
---

# Arquitectura Next.js

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Detectar versión y router antes de recomendar cambios. Revisar server/client components, fetch/caché, revalidación, Server Actions, rutas, boundaries, errores, tipado TypeScript, separación de capas, dependencias y renderizado. Evitar migraciones grandes sin beneficio medible. Señalar rutas y evidencia.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
