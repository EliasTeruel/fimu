# ISSUE-020 — Evaluar accesibilidad integral

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de auditoría manual y técnica |
| Prioridad / momento | Antes de certificar experiencia accesible |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Evaluar accesibilidad integral. El entregable esperado es: Matriz con entorno, evidencia y severidad; retest de hallazgos corregidos. No declarar conformidad integral sólo por un scanner automático.

## Por qué está pendiente

Las comprobaciones automáticas y algunos recorridos no cubren login, formularios, administración y todos los dispositivos de asistencia.

## Cuándo abordarlo

Puede iniciar con laboratorio sintético; completar con dispositivos/lector de pantalla y cuentas autorizadas. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Recorrer navegación por teclado, foco, nombres y mensajes accesibles.
2. Probar zoom, contraste, movimiento y formularios con lector de pantalla.
3. Corregir hallazgos reproducibles y revalidar en navegadores acordados.

## Criterios de cierre y validación

- [ ] Matriz con entorno, evidencia y severidad; retest de hallazgos corregidos. No declarar conformidad integral sólo por un scanner automático.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PRUEBAS-MANUALES.md](../PRUEBAS-MANUALES.md)
- [audits/E042-RESERVA-CONFIG-20261204.md](../audits/E042-RESERVA-CONFIG-20261204.md)
- [audits/E05-IMPLEMENTACION.md](../audits/E05-IMPLEMENTACION.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-007: Ejecutar la matriz de recorridos manuales](007-recorridos-manuales.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-020: Evaluar accesibilidad integral. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/020-accesibilidad-integral.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Matriz con entorno, evidencia y severidad; retest de hallazgos corregidos. No declarar conformidad integral sólo por un scanner automático.

Avanzá en este alcance:
1. Recorrer navegación por teclado, foco, nombres y mensajes accesibles.
2. Probar zoom, contraste, movimiento y formularios con lector de pantalla.
3. Corregir hallazgos reproducibles y revalidar en navegadores acordados.

Condición temporal/de acceso: Puede iniciar con laboratorio sintético; completar con dispositivos/lector de pantalla y cuentas autorizadas. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
