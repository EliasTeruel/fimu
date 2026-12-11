# Operación, validación y entregas

Revisión documental: 05/12/2026. Esta guía describe el procedimiento vigente; no certifica la configuración actual de servicios externos.

## Antes de ejecutar algo

El entorno local fue informado como compartido con producción; no se inspeccionaron secretos en esta consolidación. **Abrir localhost no aísla la base ni los proveedores.** No ejecutar app, build, migraciones o workers con el entorno raíz para una prueba improvisada. No imprimir ni empaquetar .env, credenciales o datos personales.

La vía usada para validar es una copia permitida de fuentes en Docker sin red, con URLs/claves sintéticas y servicios simulados o PostgreSQL descartable. No se monta el socket Docker. Los informes detallan sus límites. Las pruebas de integración externa necesitan recursos de prueba definidos y alcance autorizado.

**Notificaciones, revisión ISSUE-017 (05/12):** `RESERVA_WHATSAPP_ENABLED=false` inhibe la notificación de expiración, pero el POST administrativo `/api/notificaciones/whatsapp` no consulta esa opción. Hasta corregirlo, el aislamiento debe incluir ausencia de credenciales reales, proveedor simulado y red bloqueada; no confiar sólo en el flag. El [informe de abuso](audits/ISSUE017-ABUSO-20261205.md) contiene evidencia, límites y propuestas; no autoriza cambios de proveedor ni tráfico productivo.

## Qué herramientas usar

Comandos desde la raíz del repositorio, en PowerShell. Las etiquetas son ejemplos y deben estar libres: las herramientas preservan evidencia previa.

| Necesidad | Herramienta / ejemplo | Efecto |
| --- | --- | --- |
| Comprobar motor Docker | `docker ps` | Sólo lista contenedores; no valida la aplicación |
| Preparar una copia revisable | `node scripts/prepare-review.cjs review-20261204-r20` | Selecciona fuentes, excluye secretos/artefactos, genera manifiesto y diff. No publica ni ejecuta app |
| Revisión completa aislada | `node tests/e041/lab.cjs review-20261204-r20 review r2` | Crea contenedor sin red; validate/generate/lint/build/types y suite general. Verifica aislamiento y versiones |
| Ensayo de editor | [tests/e041/](../tests/e041/) | Variantes before/after, navegador y comparación. El rol se simula sólo en el layout de la copia; no usar como certificación de auth |
| DB y catálogo | [tests/e035/](../tests/e035/) | Laboratorio PostgreSQL descartable y benchmark; consultar [E03.5](audits/E035-IMAGENES-20261204.md) antes de repetir |
| Detalle del proceso revisable | [tests/review/README.md](../tests/review/README.md) | Alcance del ejecutor de revisión |
| Probes de abuso e integración | [tests/issue017/README.md](../tests/issue017/README.md) | Reproduce hallazgos con dobles de Auth/DB/Twilio en Docker sin red; verde describe el comportamiento observado, no seguridad corregida |

El ejecutor actual depende de una imagen Docker local identificada por digest y de evidencias del laboratorio existente. No es una instalación universal para una máquina vacía ni un pipeline CI certificado. Si faltan imagen/dependencias, reconstruir el laboratorio con el procedimiento revisado y sin copiar secretos; no sustituirlo por ejecutar la aplicación contra producción.

En Windows usar `npm.cmd` cuando la política de PowerShell bloquee npm.ps1. Node 22.19.0/npm 11.1.0 quedaron comprobados en la instalación anterior. El último Docker usó Node 26.13.0; [engines y scripts](../package.json) son la referencia del código.

## Docker/WSL bloqueado

El 04/12 Docker volvió a responder después de que el usuario reinició Windows. No se borraron imágenes o volúmenes. Si vuelve a ocurrir: guardar trabajo, cerrar Docker y recuperar WSL; si los comandos de WSL también quedan colgados, reiniciar Windows desde Inicio → Reiniciar. Verificar después `wsl --list --verbose` y `docker ps` antes de lanzar pruebas. No usar factory reset, eliminar distribuciones o borrar volúmenes como primer paso. No detener contenedores ajenos ni todos los procesos Node.

Esta es la incidencia observada, no una promesa de que todos los errores de Docker tengan la misma causa. Para actualizar WSL o diagnosticar un error distinto, consultar documentación oficial vigente y registrar versiones/error sin secretos.

## Base, reservas y servicios

Prisma CLI obtiene su conexión de DIRECT_URL y el runtime usa DATABASE_URL con el adaptador PostgreSQL. Los valores no deben aparecer en documentación ni logs. La migración configurable de reservas fue registrada como aplicada el 23/10; no repetirla por leer una guía antigua.

Los scripts `verify:env`, `reservas:check`, `reservas:cron:status` consultan servicios; no son comprobaciones offline. `reservas:migrate`, `reservas:cron:activate`, `prisma:push` y workers pueden alterar datos o procesos. Revisar destino, necesidad y autorización antes de ejecutarlos. La consolidación no ejecutó ninguno.

Para [ISSUE-006](issues/006-cron-y-reservas.md), usar el [protocolo de lectura y ensayo](audits/ISSUE006-CRON-20261205.md). `reservas:cron:status` carga .env incluso en modo consulta y no verifica historial ni respuestas HTTP; no usarlo si está prohibido leer secretos locales. El GET autenticado de cron ejecuta escrituras y `--activate` lo invoca: no son healthchecks de sólo lectura. No exportar comandos de cron, cabeceras, Vault ni cuerpos de respuestas ajenas. Consultar metadatos depurados por acceso autorizado; verificar destino y deployment sin secretos. La búsqueda por nombre no prueba ausencia de otros ejecutores.

El 05/12 se contrastaron fuentes y resultados históricos, sin acceso remoto nuevo. El ensayo requiere recursos separados, fixtures sintéticos, notificaciones externas desactivadas y ventana acordada. No abrir Ventas durante la observación: inicia una limpieza adicional. No arrancar worker junto al cron ni activar otro scheduler para suplir acceso faltante. Registrar política guardada, pausa, vencimiento, ejecución/HTTP correlacionados y cambios de estado/carrito; dejar la ficha abierta mientras falte esa evidencia.

Desde el 05/12, `dev:clean` es un alias compatible de `dev`: ambos ejecutan `next dev`. No termina procesos ni elimina archivos; el nombre antiguo se conserva para no romper comandos conocidos. Preferir `npm.cmd run dev`. Para reiniciar una instancia, detenerla con Ctrl+C en la terminal que la inició y volver a arrancar con el entorno autorizado. Si hay un puerto o lock ocupado, identificar su instancia antes de intervenir: no matar todos los Node ni eliminar locks a ciegas. Este alias tampoco aísla proveedores; para pruebas seguir usando el laboratorio descrito arriba. [Cambio OP02](audits/OP02-DEV-CLEAN-20261205.md).

## Preparar y publicar son pasos distintos

La [guía de despliegue y recuperación operativa](DESPLIEGUE-Y-RECUPERACION.md) reúne la ficha del destino, cobertura de backups, procedimiento ante incidentes y criterios del ensayo. Está preparada; falta verificar los recursos reales y ensayar la recuperación antes de cerrar ese pendiente.

1. Revisar el cambio, conservar checkpoint y seleccionar fuentes sin datos privados.
2. Ejecutar validación apropiada y guardar versión, entorno, resultados y limitaciones.
3. Generar inventario/diff/hashes y comprobar que el paquete coincide con lo probado.
4. Resolver los [requisitos previos a publicación](PENDIENTES.md), definir rollback y revisar el resultado concreto.
5. Publicar sólo dentro del alcance autorizado; después comprobar la versión desplegada y los recorridos previstos.

El candidato vigente para revisión es **r15**, con documentación consolidada y [recuperación por cambio](CANDIDATO-Y-RECUPERACION.md). R12 sigue intacto como referencia anterior. Se ensayó aplicación/reversión del patch y recuperación exacta de fuentes r12 en copias; no una restauración productiva. No usar git reset/clean sobre el trabajo acumulado.

## Evidencia y conservación

Última revisión local: E07.1, snapshot r20 y laboratorio [tests/e071](../tests/e071/README.md). Se usa el mismo aislamiento; la comparación de latencia tiene respuestas simuladas y no certifica hosting/DB. El ZIP r15 no contiene E04.2 ni E07.1.

E04.2 es posterior a r15 y tiene snapshot de validación r18, sin ZIP nuevo. El laboratorio [tests/e042](../tests/e042/README.md) compara la carga de ReservaConfig y verifica errores/foco/guardado. Sus mocks no reemplazan la validación de proveedores.

Los informes en audits son versionables. output y .backups son locales e ignorados: su presencia no está garantizada en otra computadora. Un archivo de respaldo no demuestra por sí mismo que la restauración funciona. No mover respaldos con usuarios/contactos al repositorio ni al archivo documental.

## Comprobar ?ndices de im?genes ? ISSUE-005

Seguir el [an?lisis y protocolo del 05/12](audits/ISSUE005-INDICES-20261205.md): primero metadatos en sesi?n de lectura del destino confirmado, sin crear ?ndices ni leer filas de negocio. La consulta preparada incluye definici?n y validez; un nombre o una declaraci?n Prisma no acreditan presencia f?sica. No ejecutar los SQL hist?ricos de migraciones como diagn?stico: contienen cambios ajenos al alcance.

Supabase sigue sin conectar en la revisi?n del 05/12. EXPLAIN ANALYZE y agregaciones de distribuci?n requieren recursos y presupuesto acordados; el ensayo usa copia sin red y fixtures sint?ticos representativos. Los topes del protocolo son una propuesta, no un acuerdo. Los planes E03.5 conservados son hist?ricos, no certifican producci?n. No lanzar el laboratorio para sustituir el acceso faltante ni a?adir un ?ndice equivalente bajo otro nombre. Estado central: [PENDIENTES](PENDIENTES.md), [ficha 005](issues/005-indice-imagenes.md).
