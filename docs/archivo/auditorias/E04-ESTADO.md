> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E04 — Estado recuperable

## Actualización vigente — 04/12/2026

Editor administrativo bajo demanda implementado y validado: [E04.1](../../audits/E041-EDITOR-ADMIN-20261204.md). Doce muestras antes/después: 17.116 bytes iniciales descomprimidos menos y 4.523 comprimidos menos, a costa de 25–40 ms adicionales de mediana al abrir en el laboratorio. Cancelación, foco, fallo/reintento y guardado aprobados; revisión completa 379/379, build/tipos/lint/Prisma aprobados. Candidato revisable r12. Docker volvió a responder tras reiniciar Windows. ReservaConfig y Temporal continúan iniciales, su evaluación queda pendiente. La estrategia descartada para modales públicos sigue descartada; los encabezados inferiores son históricos.

## Actualización vigente — 02/12/2026

**E04.2-A (baseline) completada y limpieza de logs validada localmente. E04 completa sigue abierta.** Se midieron portada/accesorios a 390/1280, tres corridas por grupo, build de producción y caché/prefetch normales en Docker sin red. Se retiraron 21 logs activos de carrito/admin. Resultado final: 128 pruebas de lógica + 38 de navegador, doce corridas, lint/TypeScript/build aprobados. Sólo `app/admin/page.tsx` y `app/carrito/page.tsx` difieren del checkpoint funcional de esta etapa.

La carga diferida **no quedó implementada**: dos variantes experimentales redujeron portada pero empeoraron accesorios. Temporal siguió inicial. Imports originales restaurados; wrapper eliminado de raíz, snapshots conservados. No repetir esa estrategia sin rediseñar/medir consumidores compartidos. Reducción final de logs: 694 bytes iniciales descomprimidos en los escenarios medidos, no una mejora grande de rendimiento.

Informe: [E04-DOCKER-20261202.md](../../audits/E04-DOCKER-20261202.md). Evidencia final `output/e04-20261202/after-r3`, baseline `before-r2`; comparación `output/e04-20261202/comparison.json`. Contenedores propios detenidos; producción intacta. Cola vigente: [Procesos y mejoras pendientes](../seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md). Prioridad siguiente: revisar aceptación temporal de dependencias vencida el 08/11; luego medir editor/configuración y consumidores compartidos. No repetir pruebas verdes sin cambios o evidencia nueva. Los encabezados inferiores son históricos.

## Actualización vigente — 01/12/2026

E03 terminó su validación local, incluida comparación y EXPLAIN: [E034-RENDIMIENTO-20261201.md](../../audits/E034-RENDIMIENTO-20261201.md). E05 también está validada localmente. Docker sin red ya permitió ejecutar build y navegador aislados en E05; el bloqueo histórico por falta de runtime está superado.

**Siguiente trabajo: E04.2-A**, medir el baseline actual de JavaScript/carga y presencia de Temporal antes de modificar imports. Sus métricas todavía no existen: no reutilizar números de E03 (SQL) ni resultados históricos E02 como medición de E04. Revalidar fuentes y aislamiento del contenedor al ejecutar. La carga diferida aún no está implementada; los encabezados inferiores son históricos.

## Actualización vigente — 30/11/2026

E04.2-A y la implementación posterior se posponen; siguen pendientes baseline y aislamiento del árbol completo de procesos. Docker está instalado, aunque el motor no fue accesible en esta revisión. No hay mediciones nuevas ni ahorro demostrado. Se puede avanzar con análisis estático de E05 sin completar este laboratorio.

Estado y próximos pasos: [CONTINUIDAD-20261130.md](CONTINUIDAD-20261130.md). Las referencias inferiores a Docker ausente corresponden al 27/10; se conservan como historia.

## Estado vigente — E04.2-A bloqueada antes de ejecución — 27/10/2026

America/Cayenne. **Autorización E04.2-A recibida; no se pudo demostrar aislamiento de red para motores nativos, procesos hijos y navegador. No se ejecutó build, servidor ni navegador.** Guards JavaScript revisados insuficientes para probar esa frontera; Docker no disponible en ubicaciones comprobadas, consulta del firewall denegada (0x80041003) y WSL sin distribución verificada. Se aplicó la condición explícita de parada de la solicitud, sin instalaciones ni cambios de firewall.

Creado [E04-BASELINE.md](E04-BASELINE.md) y `output/e042a/`: checkpoint de 142 archivos con SHA-256/estado Git previo, diez huellas de referencias E02/E03, preflight/versiones, protocolo propuesto, métricas vacías y verificación de integridad. Playwright 1.64.1 instalado; Chrome 155.0.8059.85 localizado por metadatos, sin lanzarlo. Runner ejecutable y fixtures E04 pendientes; protocolo no validado. Cero corridas, ninguna mediana ni ahorro declarado. Temporal alcanzable estáticamente; presencia en chunks iniciales/diferidos no medida.

Próximo paso: habilitar un laboratorio con egress denegado para todo el árbol de procesos y navegador, verificarlo y terminar E04.2-A antes de autorizar/implementar E04.2-B. No usar dev ni métricas históricas como sustituto. Sin cambios funcionales, configuración productiva, .env, proveedores, SQL, instalaciones, suites generales, commit/push/deploy. E02/E03 y sus checkpoints preservados. **E04.2-A bloqueada, no completada; detenerse aquí.**

## Historial E04.1 — conservado, no vigente

## Estado vigente — E04.1 diagnóstico terminado — 27/10/2026

America/Cayenne. **Solo diagnóstico estático y documentación. Ninguna optimización, build, prueba o medición de navegador ejecutada. E04.2 y posteriores no iniciadas.**

Creado [E04-ANALISIS.md](E04-ANALISIS.md): inventario de 23 archivos use client, grafo de imports compartidos, diez hallazgos priorizados, candidatos dynamic, render/hidratación, impacto E01/E02/E03/E06, plan por microetapas, aceptación y rollback. Leídos AGENTS.md, roadmap E04 original, stack/configuración y fuentes actuales.

Principal JS01/P2 confirmado: portada/accesorios importan estáticamente ProductoModal → ReservaClock → reserva-policy → Temporal. El modal solo se monta al seleccionar, por lo que sus efectos no ejecutan al inicio. Ahorro de bytes/CPU pendiente de medir; prefetch y otros consumidores pueden mantener Temporal descargado. AuthProvider global mantiene Supabase alcanzable aunque se difiera modal.

Otros candidatos: ImageEditor/react-image-crop y ReservaConfig en admin; logs de objetos en modal/carrito/admin; contenido informativo con fronteras cliente amplias. Memo/timers requieren perfil. Zoom ya se monta bajo demanda; fuentes locales reparadas en E02 y Pacifico usada en mantenimiento. No evidencia de Prisma/Twilio en bundle público ni de un nuevo cliente Supabase por render (singleton navegador confirmado en código instalado).

Siguiente paso propuesto: **E04.2-A, baseline de producción aislada**, únicamente tras autorización expresa para preparación/build/navegador y guard sintético revisado. Luego E04.2-B modal diferido con feedback inmediato, cancelación, fallo/reintento y comparación primer clic. No cambiar useCatalogo, DTO API, caché, reservas, auth o SSR del catálogo por inferencia. Microetapas adicionales son propuestas, no permiso de implementación.

E03.3 implementada; E03.4-B/C sigue bloqueada por Docker. No se modificaron sus documentos ni checkpoints; este diagnóstico no reabre laboratorio ni certifica PostgreSQL. E01/E02/E06 conservan invariantes y resultados históricos, sin nuevas ejecuciones.

Únicos archivos creados: este estado y E04-ANALISIS.md. Huellas de app/lib/tests, configuración y documentos/checkpoint E03 verificadas sin cambios durante la escritura. Sin código funcional, .env, proveedores reales, SQL/migraciones, instalaciones, build, Playwright, suites, commit/push/deploy. **Detenerse al finalizar el diagnóstico.**
