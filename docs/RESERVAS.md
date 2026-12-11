# Reservas y horarios

Guía vigente consolidada el 04/12/2026. Describe el comportamiento del código; no afirma qué valores tiene hoy la tienda.

## Configurar como administrador

En `/admin` → Configuración → Reservas y horarios se eligen duración, pausa diaria y zona IANA. La duración debe equivaler a minutos enteros entre 1 y 10.080; por ejemplo, 1,5 horas. La zona acordada es America/Argentina/Buenos_Aires. Revisar el resumen y ejemplo antes de guardar. Descartar cambios recupera los valores cargados. Si otro administrador guardó primero, recargar la configuración vigente antes de editar de nuevo.

La configuración afecta nuevas reservas. Cada reserva conserva su política y versión de cálculo. Agregar otro producto renueva las reservas vigentes del propietario con su política anterior; el producto nuevo usa la vigente. Las pausadas manualmente, vencidas o pendientes de revisión no se renuevan implícitamente.

No existe una regla universal actual de «siempre 30 minutos» ni de «siempre tres horas». Treinta minutos y pausa 23:00–10:00 fueron valores iniciales de la migración, no una lectura de la configuración remota actual.

## Cómo se descuenta el tiempo

La pausa automática se repite diariamente. Sólo se descuenta tiempo fuera de ese intervalo, según la zona configurada. Inicio inclusivo y fin exclusivo. Ejemplo con 30 minutos y pausa 21:00–12:00: reservar a las 20:50 vence al día siguiente a las 12:20. Si el saldo se agota exactamente al comienzo de la pausa, vence en ese instante.

Pausar manualmente conserva el saldo efectivo y suspende el vencimiento. Reanudar calcula el nuevo vencimiento; si sigue la pausa automática, todavía no descuenta. El alcance sobre varias reservas depende de la identidad verificada del propietario, no de que dos compradores escriban el mismo nombre.

## Reservas antiguas y confirmación

Los registros anteriores a la política configurable pueden necesitar revisión administrativa. No se inventan vencimientos ni se liberan automáticamente por faltar información. En Ventas se puede revisar y asignar un nuevo plazo, cancelar explícitamente o registrar la venta externa según corresponda. Confirmar normalmente requiere una reserva vigente e interpretable.

El servidor valida disponibilidad, propiedad y transición. El reloj del navegador usa una referencia temporal del servidor y no autoriza operaciones. Una confirmación administrativa no implica validación automática por una pasarela de pagos.

## Limpieza y notificaciones

La ruta autenticada de cron libera reservas vencidas. La activación y dos respuestas HTTP 200 están registradas el 23/10; falta comprobar su salud actual y un vencimiento controlado sin abrir Ventas. No activar otra tarea ni repetir migraciones sin consultar el estado existente.

Revisión del 05/12: [ISSUE-006, evidencia y protocolo](audits/ISSUE006-CRON-20261205.md). El código conserva política por reserva, pausa manual y escritura condicionada por versión; estas garantías locales no certifican el despliegue. Ventas también invoca limpieza al inicializar y el worker local es otra vía: excluir ambos durante la observación del cron. Una respuesta HTTP 200 sin reservas liberadas no prueba un vencimiento; el estado SQL succeeded tampoco acredita por sí solo el éxito HTTP.

Las notificaciones dependen de configuración explícita; la integración de WhatsApp debe probarse en recursos autorizados. Las pruebas locales usan notificaciones desactivadas o simuladas. No se enviaron mensajes en la consolidación.

## Referencias

- Código: [política](../lib/reserva-policy.ts), [servicio](../lib/reserva-service.ts), [configuración UI](../app/components/ReservaConfig.tsx), [API cron](../app/api/cron/reservas/route.ts).
- [Matriz manual actual](PRUEBAS-MANUALES.md) y [pendientes operativos](PENDIENTES.md).
- Evidencia histórica: [activación de octubre](archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md), [bitácora](archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md). Sus instrucciones de instalación no deben repetirse automáticamente.
