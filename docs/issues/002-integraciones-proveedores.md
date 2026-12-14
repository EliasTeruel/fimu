# ISSUE-002 — Validar conexiones y proveedores reales de prueba

Actualizado: **13/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Pendiente de integración real. El control local de WhatsApp no certifica RLS, sesiones ni preset. |
| Prioridad / momento | Alta, antes de certificar integración |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Validar conexiones y proveedores reales de prueba. El entregable esperado es: Matriz por proveedor con versión, destino, resultado, evidencia depurada y limpieza de recursos de prueba. Fallos convertidos en acciones concretas.

## Por qué está pendiente

Los mocks y el laboratorio no certifican TLS/pooler, sesiones/RLS, correo ni upload real. Prisma 7 ya está incorporado.

## Cuándo abordarlo

Después de disponer de entornos y cuentas de prueba; no usar localhost como prueba de aislamiento. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Comprobar certificados TLS, pooler, límites y runtime Prisma.
2. Probar Supabase: sesión, renovación, permisos/RLS, hooks y correo sólo con destinatarios de prueba autorizados.
3. Probar Cloudinary: preset, restricciones, errores y subida de un activo sintético.

## Criterios de cierre y validación

- [ ] Matriz por proveedor con versión, destino, resultado, evidencia depurada y limpieza de recursos de prueba. Fallos convertidos en acciones concretas.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [OPERACION.md](../OPERACION.md)
- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [audits/SEC01.3-CONTRATO-CLOUDINARY.md](../audits/SEC01.3-CONTRATO-CLOUDINARY.md)
- [audits/SEC016-PRISMA7-20261203.md](../audits/SEC016-PRISMA7-20261203.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-002: Validar conexiones y proveedores reales de prueba. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/002-integraciones-proveedores.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Matriz por proveedor con versión, destino, resultado, evidencia depurada y limpieza de recursos de prueba. Fallos convertidos en acciones concretas.

Avanzá en este alcance:
1. Comprobar certificados TLS, pooler, límites y runtime Prisma.
2. Probar Supabase: sesión, renovación, permisos/RLS, hooks y correo sólo con destinatarios de prueba autorizados.
3. Probar Cloudinary: preset, restricciones, errores y subida de un activo sintético.

Condición temporal/de acceso: Después de disponer de entornos y cuentas de prueba; no usar localhost como prueba de aislamiento. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.


Ver [parches y alcance del 12/12](../audits/SEGURIDAD-20261212.md) y [validación por corrida](../audits/VALIDACION-20261212.md).
