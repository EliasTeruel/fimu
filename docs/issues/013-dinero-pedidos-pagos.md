# ISSUE-013 — Analizar dinero, pedidos y pagos

Actualizado: **05/12/2026**.

| Campo | Valor |
| --- | --- |
| Estado | Propuesta de análisis — no fallo confirmado |
| Prioridad / momento | Antes de automatizar cobros |
| Responsable | Por asignar al iniciar |
| Seguimiento central | [PENDIENTES.md](../PENDIENTES.md) |

## Qué es

Analizar dinero, pedidos y pagos. El entregable esperado es: Informe con riesgos demostrados, invariantes, alternativas y plan de migración si corresponde. No activar pagos ni alterar importes productivos por esta ficha.

## Por qué está pendiente

Precio usa Float y la reserva vive en Producto. La guía de Mercado Pago es una propuesta histórica, no una integración activa.

## Cuándo abordarlo

Análisis de modelo ahora; implementación tras decidir necesidades de negocio y alcance. No hay fecha límite acordada; se prioriza por estas condiciones.

## Alcance y pasos

1. Revisar precisión monetaria, moneda, redondeo y snapshot de precio/total.
2. Definir historial de pedido, estados, conciliación e idempotencia con escenarios sintéticos.
3. Diseñar verificación de webhook y tratamiento de reintentos antes de proponer cobros.

## Criterios de cierre y validación

- [ ] Informe con riesgos demostrados, invariantes, alternativas y plan de migración si corresponde. No activar pagos ni alterar importes productivos por esta ficha.
- [ ] Registrar fecha, versión/artefacto, entorno, método, resultados y límites, sin secretos.
- [ ] Actualizar el estado de esta ficha y [PENDIENTES.md](../PENDIENTES.md). Si es análisis, distinguir decisión documentada de implementación pendiente.

## Documentación de apoyo

- [PROYECTO.md](../PROYECTO.md)
- [RESERVAS.md](../RESERVAS.md)
- [archivo/raiz/PAGOS-MERCADOPAGO.md](../archivo/raiz/PAGOS-MERCADOPAGO.md)
- [Reglas del repositorio](../../AGENTS.md) y [operación segura](../OPERACION.md).

## Relaciones con otras fichas

[ISSUE-010: Evitar creación duplicada al reintentar un guardado](010-guardado-idempotente.md)

Los enlaces relacionados no implican bloqueos circulares: las condiciones de inicio están en Cuándo abordarlo. Una revisión puede comenzar aunque otra ficha relacionada siga abierta.

## Prompt para ejecutarlo

Copiar el siguiente bloque cuando se quiera trabajar en esta ficha; crearla no ejecuta sus acciones.

```text
Trabajá en fimu2025 sobre ISSUE-013: Analizar dinero, pedidos y pagos. Leé AGENTS.md, docs/PENDIENTES.md, docs/issues/013-dinero-pedidos-pagos.md, docs/OPERACION.md y las fuentes enlazadas en la ficha. Contrastá el estado actual antes de ejecutar: las mejoras ya cerradas no se vuelven a implementar.

Objetivo: Informe con riesgos demostrados, invariantes, alternativas y plan de migración si corresponde. No activar pagos ni alterar importes productivos por esta ficha.

Avanzá en este alcance:
1. Revisar precisión monetaria, moneda, redondeo y snapshot de precio/total.
2. Definir historial de pedido, estados, conciliación e idempotencia con escenarios sintéticos.
3. Diseñar verificación de webhook y tratamiento de reintentos antes de proponer cobros.

Condición temporal/de acceso: Análisis de modelo ahora; implementación tras decidir necesidades de negocio y alcance. Si falta acceso o una decisión necesaria, completá el trabajo independiente y dejá identificado qué falta; no inventes resultados. En una ficha de análisis, entregá evidencia y recomendación antes de extenderla a una implementación no definida.

Conservá los cambios locales y el carrito de invitados. No leas ni copies .env, credenciales o datos personales. App/build/pruebas en copia aislada sin red y con datos sintéticos según OPERACION.md. No publiques, migres, restaures producción, actives cron ni envíes mensajes reales sin autorización específica. No cierres integraciones por resultados simulados.

Al terminar, actualizá este archivo y el mismo docs/PENDIENTES.md, además de las guías afectadas. Registrá cambios, validación pertinente, evidencia, límites y estado real; no marques completo si resta algún criterio de aceptación.
```

## Registro de avance

- 05/12/2026: ficha creada a partir de documentación vigente. No se ejecutá este pendiente al organizar las issues; el estado y la evidencia previos se describen arriba.
