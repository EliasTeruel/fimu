# ISSUE-009 — E08: medir costos restantes de autenticación y servidor

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Parcial — análisis con mejora condicionada |
| Prioridad / momento | Siguiente análisis local; validación externa posterior |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

E08: medir costos restantes de autenticación y servidor. El entregable esperado es: Antes/después documentado o decisión de no cambiar. Sin ampliar excepciones por prefijo ni tomar isAdmin del cliente como autorización.

## Por qué está pendiente

E08.1 ya exceptúa dos GET públicos y E08.2 coordina sesión/rol. Siguen pendientes costos de páginas, proveedor y DB en condiciones reales.

## Cuándo abordarlo

Baseline aislado primero; medir proveedor después de contar con recursos de prueba. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Comparar invitados y usuarios en páginas y APIs restantes, contando consultas, renovaciones y latencia.
2. Separar costo de middleware, AuthProvider, roles y DB sin registrar tokens.
3. Cambiar sólo un costo demostrado y repetir pruebas de permisos, cookies y sesión.

## Criterios de cierre y validación

- [ ] Antes/después documentado o decisión de no cambiar. Sin ampliar excepciones por prefijo ni tomar isAdmin del cliente como autorización.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [audits/E081-MIDDLEWARE-PUBLICO-20261205.md](../audits/E081-MIDDLEWARE-PUBLICO-20261205.md)
- [audits/E082-AUTH-PROVIDER-20261205.md](../audits/E082-AUTH-PROVIDER-20261205.md)
- [PROYECTO.md](../PROYECTO.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-002: Validar conexiones y proveedores reales de prueba](002-integraciones-proveedores.md); [ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-009: E08: medir costos restantes de autenticación y servidor. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/009-e08-auth-servidor.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Antes/después documentado o decisión de no cambiar. Sin ampliar excepciones por prefijo ni tomar isAdmin del cliente como autorización.

Avanzá en este alcance:
1. Comparar invitados y usuarios en páginas y APIs restantes, contando consultas, renovaciones y latencia.
2. Separar costo de middleware, AuthProvider, roles y DB sin registrar tokens.
3. Cambiar sólo un costo demostrado y repetir pruebas de permisos, cookies y sesión.

Condición temporal/de acceso: Baseline aislado primero; medir proveedor después de contar con recursos de prueba. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
