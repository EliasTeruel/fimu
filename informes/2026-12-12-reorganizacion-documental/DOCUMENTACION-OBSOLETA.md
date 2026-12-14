> **Registro histórico del 12/12.** La reorganización se ejecutó el 13/12/2026. Consultar el [acta de ejecución](EJECUCION.md) para las rutas y verificaciones posteriores. Las propuestas y estados que siguen corresponden al corte anterior.

# Desactualizaciones, contradicciones y límites

**Preparación definitiva del índice — 12/12/2026, America/Cayenne.** Continuación de la revisión anterior: se reutilizan inventario y categorías, sin repetirlos. Sólo se actualizan los informes de esta carpeta. La ejecución del plan sigue pendiente de aprobación.

## Resolución focal de las cuatro contradicciones

“Resuelta” significa que el texto correcto puede determinarse con evidencia local. No significa que ya se hayan corregido las guías originales ni que se conozca producción.

| Tema | Conclusión que debe prevalecer | Evidencia y límite |
| --- | --- | --- |
| Dependencias — resuelta localmente | Next/eslint-config-next 16.4.5; React 19.2.0; Prisma/client/adapter 7.10.1; effect 3.22.6 con override acotado. | package.json y entradas de package-lock.json concordantes; no se inspeccionó instalación actual ni deployment. No repetir npm audit: cero avisos sigue siendo resultado reportado, no comprobación nueva. |
| WhatsApp — resuelta localmente | Admin se valida primero; POST y expiraciones exigen valor exactamente true para intentar envío. | route.ts:6–9 y reserva-notifications.ts; pruebas locales presentes y log general anterior. No remedia deduplicación/cuotas ni acredita variables/configuración de producción. |
| Validaciones — resuelta por corrida | Build/Prisma/lint/tipos aprobados en security-validation-r1; tests finales 431/431 en security-validation-r3. | r1 tests exit 1; r3 contiene sólo tests exit 0. El runner r3 ejecuta tests raíz + adapter + probes; no build ni todas las *.spec.cjs. No ejecutar nueva suite para cerrar contradicción documental. |
| Candidato — resuelta la identidad local, abierta producción | review-20261212-r2 es candidato local de revisión con 392 archivos cotejados; r15 es ZIP histórico. No hay evidencia suficiente para identificar candidato aprobado para producción, deployment o retorno productivo. | 392/392 hashes del manifiesto r2 coinciden con source y mismas rutas actuales; 391/391 r1 con source. Diferencias r1/árbol: cinco documentos y fixture e052. Existencia e integridad no prueban publicación, ejecución de todos los E2E ni restauración. |

### Trazabilidad local adicional comprobada en esta continuación

HEAD: `9adcf0519789c22bc72257280e87e96c0acbbe54`. Ambos manifiestos del 12/12 usan esa base. La base `8466df...` pertenece a entregas históricas; no sustituye HEAD actual. Los 392 archivos seleccionados en r2 coinciden con el árbol actual; esto no significa que el paquete incluya todos los archivos del repositorio ni los informes de esta carpeta.

Diferencias exactas entre archivos de r1 y mismas rutas actuales:

- [docs/CONTINUIDAD.md](../../docs/CONTINUIDAD.md)
- [docs/MEJORAS.md](../../docs/MEJORAS.md)
- [docs/OPERACION.md](../../docs/OPERACION.md)
- [docs/PENDIENTES.md](../../docs/PENDIENTES.md)
- [docs/audits/SEGURIDAD-20261212.md](../../docs/audits/SEGURIDAD-20261212.md)
- [tests/e052-modal-accessibility.test.cjs](../../tests/e052-modal-accessibility.test.cjs)

El contenido de aplicación y los manifiestos de dependencias seleccionados permanecen iguales entre r1 y r2; cambian documentación y fixture. La ejecución final r3 trabaja sobre /work. No se dispone aquí de una comprobación independiente de todo el árbol /work ejecutado: la relación exacta con el fixture final procede del informe de validación, no de un manifiesto completo de esa ejecución. Preservar esa distinción; no atribuir una nueva validación completa al snapshot r2.

| Artefacto | SHA-256 comprobado |
| --- | --- |
| [output/review-20261212-r1/manifest.json](../../output/review-20261212-r1/manifest.json) | d5930a59bcee8d719452661088ea07a2bfdba71c7553d02764018a0d16d29e6d |
| [output/review-20261212-r2/manifest.json](../../output/review-20261212-r2/manifest.json) | 4b2c8bd7fa1cc0586deb7de51476938722249910f0e285da8473c555788e07c2 |
| [output/security-validation-20261212-r1/checks.json](../../output/security-validation-20261212-r1/checks.json) | 129f187d828d31a78fbba0782c3bdd0a7cbe8e39c7ffd9113115b06f75492eaf |
| [output/security-validation-20261212-r3/checks.json](../../output/security-validation-20261212-r3/checks.json) | 81f4a0df131f8de347d1cf9952e0418518bbdda7fcc476e7295fd1cd05360c72 |
| [output/security-validation-20261212-r3/tests.log](../../output/security-validation-20261212-r3/tests.log) | 256a7a71822595701945cd2857f69673bbe980b6265c6933715d382685c1a844 |

### Qué sigue abierto

Versión/runtime/flags desplegados, identidad de candidato aprobado para publicar, dominio/deployment real, retorno elegible, RLS/grants/TLS, preset, cron y restauración: **NO VERIFICADOS**. La evidencia local no puede resolverlos. No se consultaron servicios, secretos ni credenciales. Las guías originales todavía contienen los textos contradictorios porque modificarlas no está autorizado en esta etapa.


Fecha de corte: **12/12/2026, America/Cayenne**. Repositorio analizado: `fimu2025/`. HEAD local: `9adcf0519789c22bc72257280e87e96c0acbbe54`; hay cambios sin commit. Propuesta documental: no se ejecutan movimientos ni eliminaciones.

Este registro contrasta afirmaciones relevantes; no constituye una auditoría integral nueva. “No observado” significa inspección estática, salvo mención expresa de un resultado ya existente. No se comprobó ningún servicio remoto ni se ejecutó aplicación, build, tests o migraciones.

## O01 — docs/PROYECTO.md y docs/CONTINUIDAD.md

- **Afirmación:** Next 16.4.3 como versión actual.
- **Evidencia disponible:** package.json y package-lock.json declaran Next/eslint-config-next 16.4.5; Prisma 7.10.1.
- **Estado verificable:** Desactualizado para árbol local; versión remota NO VERIFICADA.
- **Recomendación:** Actualizar versiones desde manifiestos, sin repetir instrucciones de instalación.

## O02 — docs/OPERACION.md; docs/PRUEBAS-MANUALES.md; docs/audits/ISSUE017-ABUSO-20261205.md

- **Afirmación:** POST WhatsApp no consulta el interruptor; el final de OPERACION afirma corrección.
- **Evidencia disponible:** app/api/notificaciones/whatsapp/route.ts:6 valida admin y :7 exige valor true antes de parsear cuerpo/importar Twilio; lib/reserva-notifications.ts ya tiene opt-in. tests/whatsapp-disabled.test.cjs y probe I017-05 contienen regresión.
- **Estado verificable:** Fallo antiguo de omisión del interruptor no observado en código actual. No comprobado en producción; deduplicación/cuotas siguen sin verse en handler.
- **Recomendación:** Actualizar guías/ficha 017; conservar auditoría 05/12 como histórica y enlazar corrección parcial.

## O03 — docs/README.md; docs/CONTINUIDAD.md; docs/OPERACION.md

- **Afirmación:** Última revisión 417/417, E08.2 o E07.1; anexos dicen 431/431.
- **Evidencia disponible:** output/security-validation-20261212-r1/checks.json: validate/generate/lint/build/types exit 0 y tests exit 1. r3/checks.json: tests exit 0; r3/tests.log: 431 pass, 0 fail/skipped/cancelled.
- **Estado verificable:** Registros locales del 12/12 comprobados; no se reejecutaron pruebas. No atribuir el build a r3 ni el éxito de tests a r1.
- **Recomendación:** Un único estado final con fecha y enlaces; conservar historia de fallos separada.

## O04 — docs/audits/SEGURIDAD-20261212.md; docs/PRUEBAS-MANUALES.md; bloques del 11/12 en MEJORAS/PENDIENTES

- **Afirmación:** Docker apagado, build/suite pendientes, seguido en otros documentos por validación completada.
- **Evidencia disponible:** Checks r1 y tests r3 anteriores; el fixture local incluye useNativeDialog.
- **Estado verificable:** Bloqueo histórico superado según artefactos de laboratorio; estado actual de Docker NO VERIFICADO. Navegador integral sigue pendiente.
- **Recomendación:** Actualizar estado sin borrar la cronología de fallo/fixture.

## O05 — docs/CANDIDATO-Y-RECUPERACION.md; docs/DESPLIEGUE-Y-RECUPERACION.md; docs/issues/021-renovar-candidato.md

- **Afirmación:** r15 presentado como candidato vigente; base 8466df... y trabajo sin commit.
- **Evidencia disponible:** HEAD actual 9adcf051...; existen carpetas review-20261212-r1/r2, r2 contiene source/manifest/inventory/patch. r15 sigue presente.
- **Estado verificable:** r15 es una entrega histórica. La continuación comprobó igualdad de los 392 archivos seleccionados de r2 con source/manifiesto y rutas actuales; no certifica el conjunto completo del repositorio ni rollback productivo. Ver resolución focal al inicio. No se certificó producción ni todo el árbol ejecutado en /work.
- **Recomendación:** Una ficha actual de candidato y referencia histórica a RC03; no llamar HEAD a la vieja base del diff.

## O06 — docs/archivo/raiz/QUICKSTART.md; EMPEZAR-AQUI.md; CHECKLIST.md

- **Afirmación:** Registrarse/iniciar sesión permite acceder a administración.
- **Evidencia disponible:** POST app/api/usuarios/route.ts:40 fuerza isAdmin=false; lib/api-identity.ts requireAdmin exige rol desde DB; app/admin/layout.tsx aplica control.
- **Estado verificable:** No representa provisión actual de administrador. Alta de perfil aún acepta identidad del cuerpo.
- **Recomendación:** Retirar guías redundantes, documentar provisión autorizada de rol en OPERACION cuando exista evidencia.

## O07 — docs/archivo/raiz/RESERVAS-30MIN.md; BUGFIX-CRONOMETRO.md

- **Afirmación:** Duración fija de 30 minutos y ejemplos con vencimiento atravesando la pausa sin descontarla.
- **Evidencia disponible:** lib/reserva-policy.ts durationMinutes/validatePolicy limita 1..10080 minutos, addEffectiveTime descuenta pausa; servicio guarda política. docs/RESERVAS explica ejemplo 20:50 +30 con pausa 21:00–12:00 =>12:20.
- **Estado verificable:** Reglas fijas y ejemplos antiguos no válidos para configuración general. Valores remotos NO VERIFICADOS.
- **Recomendación:** Conservar historia; usar RESERVAS y código para reglas actuales.

## O08 — docs/RESERVAS.md; docs/audits/ISSUE017-ABUSO-20261205.md

- **Afirmación:** La guía explica renovación al agregar otro producto; el issue advierte renovación por repetición sin nuevo producto.
- **Evidencia disponible:** app/api/ventas/reservar/route.ts:31 incluye IDs pedidos y reservas propias; :49 calcula plazo completo desde now sin requerir created>0.
- **Estado verificable:** La omisión de la guía no elimina A17-02: la implementación aún permite la extensión descrita. No se reprodujo explotación remota.
- **Recomendación:** Añadir límite conocido y mantener ficha 017 abierta; definir regla de reintentos y tope con propietario.

## O09 — docs/PROYECTO.md y auditoría ISSUE017

- **Afirmación:** Identidad verificada en servidor, pero alta de perfiles exceptuada.
- **Evidencia disponible:** POST usuarios no llama verifiedUser y usa email/supabaseId del cuerpo; GET sí verifica identidad. isAdmin queda false.
- **Estado verificable:** A17-01 todavía observable estáticamente. No prueba toma de cuenta ni escalada admin.
- **Recomendación:** No generalizar que todas las rutas validan identidad; mantener excepción explícita y pruebas requeridas.

## O10 — docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md; docs/audits/RC02-GUARDADO-ADMIN-20261204.md

- **Afirmación:** El contrato antiguo dice que guardado no comprueba response.ok; RC02 reporta arreglo.
- **Evidencia disponible:** app/admin/page.tsx:241 comprueba !response.ok en guardado; tests/admin-save.test.cjs. POST productos usa create sin clave de idempotencia explícita.
- **Estado verificable:** Omisión response.ok ya no observada localmente; idempotencia sigue siendo cuestión distinta abierta.
- **Recomendación:** Conservar SEC01.3 por contrato, enlazar RC02 y ISSUE-010; no reabrir mismo arreglo ni cerrar duplicados.

## O11 — docs/archivo/auditorias/SEC015-REVISION-PRISMA-20261202.md y aceptación temporal SEC01.3

- **Afirmación:** Prisma 6.19.3/deepmerge pendiente; aceptación con revisión 08/11.
- **Evidencia disponible:** package.json: prisma/client/adapter 7.10.1; lib/prisma.ts/lib/prisma-adapter.cjs usan adapter-pg; lock y config locales.
- **Estado verificable:** Versiones anteriores reemplazadas localmente; aceptación antigua no concede autorización actual. Auditoría de vulnerabilidades actual NO EJECUTADA.
- **Recomendación:** Archivar decisiones; no presentar riesgo antiguo como exposición confirmada de versión actual.

## O12 — docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md y bitácora

- **Afirmación:** Cron activado/verificado y problema sólo-al-abrir-Ventas resuelto.
- **Evidencia disponible:** Documentan dos HTTP 200 de octubre sin reservas vencidas. API cron ejecuta expireReservations; GET ventas/cancelar también limpia; scripts/worker existen.
- **Estado verificable:** Antecedente remoto documental, no salud actual ni prueba de vencimiento controlado.
- **Recomendación:** Conservar ambas bitácoras; ISSUE-006 exige correlación job/HTTP/transición sin otros ejecutores.

## O13 — docs/archivo/raiz/PAGOS-MERCADOPAGO.md; RESUMEN.md

- **Afirmación:** Guía de integración y proyecto completo pueden interpretarse como pago automático implementado.
- **Evidencia disponible:** Sin dependencia Mercado Pago en package.json ni ruta webhook/pago en inventario app/api; adminTransition confirma venta, no pasarela.
- **Estado verificable:** Propuesta, no funcionalidad local encontrada. No se inspeccionaron servicios externos.
- **Recomendación:** Mantener propuesta histórica; explicar reserva y venta administrativa sin afirmar cobro automático.

## O14 — docs/archivo/raiz/TROUBLESHOOTING.md y OP02

- **Afirmación:** Matar todos los Node y retirar lock; antiguo dev:clean hacía limpieza agresiva.
- **Evidencia disponible:** package.json dev y dev:clean ejecutan next dev; OPERACION prescribe detener sólo instancia propia.
- **Estado verificable:** Problema del script antiguo ya no observado; receta histórica no vigente.
- **Recomendación:** Conservar incidente, no repetir instrucciones generales de cierre de procesos.

## O15 — docs/archivo/raiz/TIPOGRAFIAS.md; docs/referencias/TIPOGRAFIAS.md

- **Afirmación:** Kitck/Clean Sans/Day Dream o instrucciones específicas de un build de octubre.
- **Evidencia disponible:** app/fonts.ts importa next/font/local y carga Manrope/Inter/Pacifico. Guía actual contiene también runner/checkpoints históricos.
- **Estado verificable:** Familias vigentes verificadas; comprobaciones tipográficas históricas no repetidas.
- **Recomendación:** Mantener uso actual y procedencia; consolidar bitácora en E02 existente y no ejecutar runner antiguo a ciegas.

## O16 — docs/INVENTARIO.md; scripts/prepare-review.cjs

- **Afirmación:** Inventario llamado completo y paquete revisable como contexto de documentación.
- **Evidencia disponible:** Inventario DOC01 no incluye todos los informes nuevos ni auxiliares. allowedTop en prepare-review.cjs:20 no incluye informes; :26 excluye JSON de audits.
- **Estado verificable:** Estos siete entregables NO se incluyen automáticamente con el empaquetador actual.
- **Recomendación:** Entregar a Claude CONTEXTO explícitamente; revisar allowlist sólo en una tarea futura autorizada, sin modificar script ahora.

## O17 — docs/issues/014-inventario-concurrencia.md; comentario en prisma/schema.prisma:79

- **Afirmación:** Comentario habla de restricción única compuesta del carrito.
- **Evidencia disponible:** Modelo CarritoItem declara índices, no @@unique ni check de exclusividad; SQL físico no consultado. Producto conserva stock y estado global; confirmar resta una unidad, marcar-vendido no usa esa misma resta.
- **Estado verificable:** Comentario no prueba constraint ni semántica multistock; integridad remota NO VERIFICADA.
- **Recomendación:** No mover esquema como documento histórico; aclarar reglas de stock y revisar SQL en ISSUE-014.

## O18 — docs/issues/017-abuso-seguridad.md; tests/issue017/README.md

- **Afirmación:** Correcciones aún propuestas; ocho probes verdes podrían interpretarse como seguridad resuelta.
- **Evidencia disponible:** Probe I017-05 ahora espera control WhatsApp; los restantes documentan perfiles, renovación, origen, imágenes y errores. GET ventas/cancelar sigue mutando; productos GET expone details.
- **Estado verificable:** Remediación parcial. Prueba verde puede confirmar una conducta riesgosa; CSRF de navegador y configuración remota no comprobados.
- **Recomendación:** Registrar estado por hallazgo y tipo de prueba; no cerrar ficha entera por total 431.

## O19 — docs/OPERACION.md; docs/audits/ISSUE005-INDICES-20261205.md

- **Afirmación:** Texto contiene signos ? en lugar de acentos (índices, análisis, sesión).
- **Evidencia disponible:** Los caracteres están en los archivos UTF-8 leídos; no son solamente un efecto de la terminal.
- **Estado verificable:** Defecto de legibilidad documental; no determina validez de la consulta SQL.
- **Recomendación:** Corregir codificación sólo tras autorización, sin reescribir hallazgos históricos.

## O20 — docs/audits/e00-tools/analyze-inputs.py; summarize-browser.py frente a archivo histórico

- **Afirmación:** Generadores escriben E00-LIGHTHOUSE-RESUMEN.md/E00-PLAYWRIGHT-RESUMEN.md en docs/audits, aunque informes ya están en docs/archivo/auditorias.
- **Evidencia disponible:** Destinos codificados OUT/AUDIT; instrucciones/código no movidos en DOC01.
- **Estado verificable:** Ejecutarlos puede recrear nombres de informes en otra carpeta. No se ejecutaron.
- **Recomendación:** Registrar como herramienta histórica; acordar destino nuevo por corrida antes de reutilizar, fuera de esta tarea.

## Referencias para contrastar

- [package.json](../../package.json)
- [package-lock.json](../../package-lock.json)
- [lib/api-identity.ts](../../lib/api-identity.ts)
- [lib/reserva-policy.ts](../../lib/reserva-policy.ts)
- [lib/reserva-service.ts](../../lib/reserva-service.ts)
- [app/api/usuarios/route.ts](../../app/api/usuarios/route.ts)
- [app/api/ventas/reservar/route.ts](../../app/api/ventas/reservar/route.ts)
- [app/api/ventas/cancelar/route.ts](../../app/api/ventas/cancelar/route.ts)
- [app/api/cron/reservas/route.ts](../../app/api/cron/reservas/route.ts)
- [app/api/notificaciones/whatsapp/route.ts](../../app/api/notificaciones/whatsapp/route.ts)
- [app/admin/page.tsx](../../app/admin/page.tsx)
- [prisma/schema.prisma](../../prisma/schema.prisma)
- [scripts/prepare-review.cjs](../../scripts/prepare-review.cjs)
- [docs/audits/VALIDACION-20261212.md](../../docs/audits/VALIDACION-20261212.md)
- [docs/audits/SEGURIDAD-20261212.md](../../docs/audits/SEGURIDAD-20261212.md)

## Afirmaciones que no se elevan a hechos actuales

Cero vulnerabilidades npm es la consulta histórica reportada el 12/12, no una auditoría nueva ni ausencia de vulnerabilidades propias. Mediciones SQL/Lighthouse/E2E pertenecen a sus snapshots y fixtures. Instalación Windows de diciembre no demuestra dependencias instaladas actualmente. Cron activado en octubre, conexión pasada a Supabase y percepción del propietario no identifican deployment, RLS, presets, TLS, backups ni salud actual. Todas esas cuestiones permanecen **NO VERIFICADAS remotamente**.

El control de enlaces detectó cero destinos locales inexistentes entre los enlaces Markdown reconocidos de documentos principales. Persisten referencias textuales antiguas, destinos ignorados que faltarían en otro checkout y generación de rutas históricas (O16/O20). No se verificaron enlaces externos ni anclas internas.
