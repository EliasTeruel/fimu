---
name: ecommerce-business
description: Usar para revisar catálogo, precios, promociones, stock, carrito invitado y reservas.
---

# Lógica de negocio e-commerce

## Procedimiento
1. Leer AGENTS.md y detectar stack y rutas relevantes.
2. Delimitar alcance, requisitos y criterios de aceptación.
3. Inspeccionar implementación real y pruebas existentes.
4. Verificar que precio, descuento, stock y total se recalculan del lado servidor. Revisar expiración y concurrencia de reservas, idempotencia, estados, duplicación de pedidos, abandono y recuperación de carrito, persistencia anónima con token opaco y rotación, vinculación opcional a usuario y privacidad. Nunca identificar al invitado solo por IP o fingerprint. Definir invariantes y casos límite.
5. Entregar hallazgos en tabla: prioridad, evidencia, riesgo, solución, esfuerzo, validación.
6. Guardar informe en docs/audits/ si se solicita; no cambiar código sin permiso.

## Resultado esperado
Resumen ejecutivo, hallazgos priorizados, acciones concretas, riesgos de regresión y plan de pruebas.
