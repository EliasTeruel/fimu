---
name: code-review
description: Usar para revisar cambios, deuda técnica y coherencia entre documentación y código.
---

# Revisión técnica y documentación

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Revisar bugs, regresiones, legibilidad, complejidad, tipado, duplicación, errores, cobertura y desviaciones entre docs y comportamiento. Reportar primero hallazgos con severidad y archivo:línea, luego preguntas y resumen. Si no hay hallazgos, explicitar riesgos residuales y pruebas pendientes. Actualizar documentación solo con autorización.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
