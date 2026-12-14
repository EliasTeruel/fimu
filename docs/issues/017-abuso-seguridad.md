# ISSUE-017 — Revisar abuso y seguridad de integración

Actualizado: **13/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Abierta. A17-01 y A17-02 pendientes. A17-04 parcial. |
| Prioridad / momento | Antes de publicar nuevas superficies sensibles |
| Responsable | Auditoría local: Codex; decisiones de remediación y proveedores: por asignar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Revisar abuso y seguridad de integración. El entregable esperado es: Informe con evidencia, severidad, exposición y correcciones priorizadas. No alterar protecciones o ejecutar ataques sobre producción.

## Por qué está pendiente

La autorización local no certifica configuración del proveedor, límites de abuso ni resistencia de uploads y notificaciones.

## Cuándo abordarlo

Lectura y pruebas locales ahora; pruebas externas sólo en destinos autorizados y con carga acotada. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Revisar cookies, orígenes/CSRF y contratos de identidad.
2. Analizar límites de peticiones, uploads, notificaciones y recuperación de cuentas.
3. Producir pruebas mínimas de hallazgos sin tráfico abusivo ni datos ajenos.

## Criterios de cierre y validación

- [x] Informe con evidencia local, severidad, exposición y correcciones priorizadas. No se alteraron protecciones ni se ejecutaron ataques sobre producción.
- [x] Registrar fecha, versión/artefacto, entorno, método, resultados y límites locales, sin secretos.
- [x] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Decisión de análisis separada de implementación pendiente.
- [ ] Completar evidencia externa autorizada: cookies efectivas, límites Auth/hosting, recuperación, restricciones del preset y controles de notificación. No certificar proveedores con mocks.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [OPERACION.md](../OPERACION.md)
- [audits/SEC01.3-CONTRATO-CLOUDINARY.md](../audits/SEC01.3-CONTRATO-CLOUDINARY.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-002: Validar conexiones y proveedores reales de prueba](002-integraciones-proveedores.md); [ISSUE-003: Separar desarrollo, pruebas y producción](003-separacion-entornos.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-017: Revisar abuso y seguridad de integración. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/017-abuso-seguridad.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Informe con evidencia, severidad, exposición y correcciones priorizadas. No alterar protecciones o ejecutar ataques sobre producción.

Avanzá en este alcance:
1. Revisar cookies, orígenes/CSRF y contratos de identidad.
2. Analizar límites de peticiones, uploads, notificaciones y recuperación de cuentas.
3. Producir pruebas mínimas de hallazgos sin tráfico abusivo ni datos ajenos.

Condición temporal/de acceso: Lectura y pruebas locales ahora; pruebas externas sólo en destinos autorizados y con carga acotada. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Estado por hallazgo al 13/12/2026

A17-01 (alta de perfiles) y A17-02 (renovación repetida) siguen abiertos. A17-03 requiere comprobar navegador y métodos con escritura. A17-04 tiene [interruptor verificado en código local](../audits/SEGURIDAD-20261212.md). Cuotas y deduplicación siguen abiertas. A17-05 (imágenes) y A17-06 (errores internos) siguen pendientes. Sin certificación remota.

## Registro histórico de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
- 05/12/2026: [informe de auditoría](../audits/ISSUE017-ABUSO-20261205.md) y [probes aislados](../../tests/issue017/README.md). Prioridad alta: alta de perfiles sin identidad verificada y renovación de reservas sin producto nuevo. También se documentan defensa CSRF incompleta, opt-out no compartido en WhatsApp, límites de imágenes y detalles de errores. Las condiciones y límites de cada evidencia constan en el informe; no se afirmó toma de cuentas ni explotación productiva.
- Decisión: no cambiar protecciones durante esta ficha de análisis. Proponer correcciones pequeñas con criterios de regresión, preservando invitados y permisos existentes. Supabase/Vercel siguen sin conectar; faltan recursos separados y alcance para ensayos externos. No hubo lectura de secretos, publicación, migraciones, uploads, correos ni mensajes reales. Resultados finales y hashes: [evidencia](../audits/ISSUE017-EVIDENCIA-20261205.json).
- Validación nueva: Docker sin red, snapshot r4 con Prisma/lint/build/tipos aprobados y 417/417 pruebas generales; r5 con 8/8 probes y lint dirigido aprobado tras corregir un stub (fallo original conservado). Cinco advertencias lint previas. 204 fuentes no documentales coinciden con r5; sin cambios funcionales. El éxito de los probes reproduce hallazgos, no demuestra que estén corregidos.
