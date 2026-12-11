---
name: testing-qa
description: Usar para crear o revisar pruebas y regresiones.
---

# Estrategia de testing y QA

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Inventariar herramientas existentes. Diseñar tests unitarios para cálculos, integración para APIs y autorización, E2E para invitado -> carrito -> reserva, stock agotado, precio alterado, doble clic, expiración, móviles y accesibilidad. Preferir tests deterministas con fixtures; no usar datos reales. Ejecutar solo comandos existentes o aprobados; registrar resultados.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
