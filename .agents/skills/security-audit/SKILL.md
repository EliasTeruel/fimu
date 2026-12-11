---
name: security-audit
description: Usar cuando se investigan vulnerabilidades, autenticación, autorización, datos sensibles y seguridad del checkout.
---

# Auditoría de seguridad de la tienda

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Revisar OWASP Top 10 y riesgos de API: IDOR/BOLA, XSS, CSRF, SSRF, inyección, rate limiting, abuso de reservas, validación de entradas, subida de archivos, secretos y dependencias. Examinar rutas API, Server Actions, middleware y controles de acceso reales. No ejecutar pruebas intrusivas contra producción. Documentar ruta:línea, escenario reproducible seguro, impacto, probabilidad y mitigación. Distinguir confirmado de potencial.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
