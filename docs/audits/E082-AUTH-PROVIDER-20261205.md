# E08.2 — Coordinar sesión y rol en AuthProvider

Fecha: **05/12/2026**, America/Cayenne. Estado y pendientes centralizados en [PENDIENTES](../PENDIENTES.md).

## Hallazgo y cambio

AuthProvider tenía dos caminos independientes para consultar /api/usuarios: getUser inicial y onAuthStateChange. No abortaba consultas ni comprobaba si el usuario seguía siendo el mismo al recibir el rol. Una respuesta administrativa antigua podía actualizar isAdmin tras un cambio/cierre de sesión. Esto afecta la interfaz; no se demostró un bypass de los permisos del servidor.

lib/auth-session-sync.ts coordina ambas entradas y publica user/isAdmin/loading como un estado conjunto. La identidad de la consulta pendiente invalida resultados antiguos incluso si abort no detiene el transporte. Un evento Auth invalida el getUser inicial atrasado; stop cancela la consulta y retira la suscripción. El cierre explícito también puede limpiar el estado aunque no llegue un evento de salida.

Se comparte únicamente una consulta en curso para el mismo ID. Los eventos posteriores a su finalización revalidan el rol: no hay caché indefinida. Durante una nueva verificación se muestra isAdmin=false. Fallos de red/HTTP y valores de rol distintos del booleano true no conceden privilegios visuales. No se imprimen respuestas ni errores del proveedor con información personal.

La callback de Auth no espera promesas. Las operaciones protegidas mantienen los handlers y comprobaciones del servidor sin cambios; no se agregan excepciones de middleware ni se altera el endpoint de usuarios.

## Evidencia

tests/e082-auth-state.test.cjs ejecuta la coordinación real con Auth y fetch simulados: invitado, arranque/evento superpuestos, prioridad de evento sobre getUser tardío, salida durante consulta, cambio de identidad, respuesta tras abort, desmontaje, limpieza explícita, errores HTTP/red/rol inválido, revalidación posterior y fallo de Auth inicial. Incluye un transporte que ignora abort para comprobar el descarte real, no sólo la señal.

El escenario superpuesto emite una sola consulta de rol. No se atribuye un porcentaje de ahorro general: eventos separados todavía consultan y no se midió latencia real. El flujo anterior contenía dos invocaciones independientes; esta etapa no ejecuta un benchmark del proveedor.

Snapshot review-20261205-r3. Revisión con tests/e071/lab.cjs, variante review r5; evidencia output/e071-20261204/review-r5. Docker sin red, variables sintéticas y fuentes seleccionadas. No se conectó con producción. El directorio mantiene la fecha del lanzador; la ejecución es del 05/12.

## Recuperación y límites

**Resultado:** 417/417 pruebas aprobadas, incluidas 12 nuevas; cero fallos, canceladas u omitidas. Prisma validate/generate, build, TypeScript y lint aprobados; cinco advertencias lint preexistentes. Verificados 108 documentos sin destinos locales rotos y 233 fuentes no documentales iguales al snapshot probado (output/e082-20261205/verification.json). Sólo se actualizó documentación después de la revisión. No se ejecutó una nueva prueba visual de navegador.

Checkpoint anterior: output/e082-20261205/AuthContext.before.tsx. Si se retira la mejora, revisar juntos el proveedor y el nuevo coordinador; evitar reintroducir la carrera conocida. No requiere migraciones ni dependencias. El ZIP r15 no incluye este cambio. No hubo commit, push ni despliegue.

Los tests controlan la coordinación, no el comportamiento completo de Supabase, varias pestañas o redes reales. Las mediciones externas de E08 y las validaciones de proveedores permanecen abiertas en el documento central.
