# ISSUE-007 — Ejecutar la matriz de recorridos manuales

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pendiente — validación manual |
| Prioridad / momento | Antes de publicar; por recorrido |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Ejecutar la matriz de recorridos manuales. El entregable esperado es: Todas las filas con resultado o impedimento explícito y fallos críticos resueltos antes de certificar la entrega. No marcar idempotencia o pagos como implementados.

## Por qué está pendiente

La suite automática no cubre dispositivos, navegadores, lector de pantalla ni todos los contratos reales.

## Cuándo abordarlo

Con candidato identificado y entorno/cuentas de prueba; lecturas locales aisladas pueden prepararse antes. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Ejecutar cada fila de PRUEBAS-MANUALES.md, incluyendo identidad, permisos, errores, reservas, editor y proveedor.
2. Registrar navegador, dispositivo, versión, resultado y evidencia sin datos personales.
3. Separar fallo, no ejecutado y aprobado, vinculando hallazgos a las fichas correspondientes.

## Criterios de cierre y validación

- [ ] Todas las filas con resultado o impedimento explícito y fallos críticos resueltos antes de certificar la entrega. No marcar idempotencia o pagos como implementados.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [OPERACION.md](../OPERACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md); [ISSUE-002: Validar conexiones y proveedores reales de prueba](002-integraciones-proveedores.md); [ISSUE-020: Evaluar accesibilidad integral](020-accesibilidad-integral.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-007: Ejecutar la matriz de recorridos manuales. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/007-recorridos-manuales.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Todas las filas con resultado o impedimento explícito y fallos críticos resueltos antes de certificar la entrega. No marcar idempotencia o pagos como implementados.

Avanzá en este alcance:
1. Ejecutar cada fila de PRUEBAS-MANUALES.md, incluyendo identidad, permisos, errores, reservas, editor y proveedor.
2. Registrar navegador, dispositivo, versión, resultado y evidencia sin datos personales.
3. Separar fallo, no ejecutado y aprobado, vinculando hallazgos a las fichas correspondientes.

Condición temporal/de acceso: Con candidato identificado y entorno/cuentas de prueba; lecturas locales aisladas pueden prepararse antes. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
