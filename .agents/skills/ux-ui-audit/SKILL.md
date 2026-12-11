---
name: ux-ui-audit
description: Usar para evaluar navegación, usabilidad móvil, formularios, diseño y accesibilidad.
---

# Auditoría UX/UI y accesibilidad

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Revisar recorrido inicio -> catálogo -> ficha -> carrito -> reserva/checkout; estados vacío/carga/error/éxito; consistencia visual, responsive, teclado, foco, contraste, etiquetas y WCAG 2.2 AA como referencia. Priorizar fricciones por frecuencia, gravedad y esfuerzo. Proponer cambios con criterios de aceptación medibles y capturas si hay entorno visual disponible.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
