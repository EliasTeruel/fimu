---
name: database-api
description: Usar para revisar esquema, endpoints, transacciones, consistencia y permisos.
---

# Datos, API y persistencia

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Identificar ORM y base de datos reales. Revisar constraints, índices, migraciones, transacciones para stock/reservas, paginación, validación de payload, errores seguros, aislamiento de datos y acceso a registros. No ejecutar migraciones destructivas ni cambiar esquema productivo sin aprobación. Proponer rollback.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
