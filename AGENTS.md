# Instrucciones globales para Codex — tienda virtual

## Objetivo
Mejorar seguridad, UX, calidad y rendimiento sin romper funcionalidades existentes.

## Reglas obligatorias
1. Inspeccionar package.json, estructura, configuración y documentación antes de asumir tecnologías.
2. No modificar código durante una auditoría salvo autorización explícita.
3. Antes de implementar, describir alcance, archivos, riesgos y plan de verificación.
4. Respetar navegación y carrito de invitados; no exigir registro salvo requisito explícito.
5. Validar autorizaciones en servidor, nunca confiar en IDs, precios ni roles enviados por cliente.
6. Nunca exponer secretos, tokens, datos personales o variables privadas en logs o frontend.
7. Cambios pequeños, reversibles, con pruebas y documentación; no agregar dependencias sin justificar.
8. No ejecutar migraciones destructivas ni comandos de producción sin aprobación.
9. Priorizar hallazgos por severidad, impacto, evidencia y esfuerzo; no afirmar vulnerabilidades sin evidencia.
10. Para cada cambio: ejecutar lint, typecheck, tests y build disponibles; indicar si algo no se pudo correr.

## Flujo
Descubrir -> auditar -> proponer -> pedir autorización -> implementar -> probar -> documentar.
Guardar auditorías en docs/audits con fecha, hallazgos, evidencia, prioridad y plan de remediación.

## Skills disponibles
security-audit, ux-ui-audit, ecommerce-business, nextjs-architecture, testing-qa, database-api, seo-performance, code-review.
