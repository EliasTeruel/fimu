# Inventario de documentación

## Cambios del 13/12/2026

CONTINUIDAD y CANDIDATO-Y-RECUPERACION se conservan como accesos breves. MEJORAS concentra la cronología. Los anexos de RC03 y E02 conservan recuperación y migración tipográfica. [Acta y detalle de cambios](../informes/2026-12-12-reorganizacion-documental/EJECUCION.md). [Seguridad](audits/SEGURIDAD-20261212.md) y [validación](audits/VALIDACION-20261212.md) del 12/12 son evidencias locales.

- Retirado `docs/archivo/raiz/QUICKSTART.md`. Arranque repetido. [Referencia](PROYECTO.md). Objeto Git `bb27f01682e5acacde5d52b846bf7f579cec7452`.
- Retirado `docs/archivo/raiz/EMPEZAR-AQUI.md`. Instrucciones iniciales reemplazadas. [Referencia](OPERACION.md). Objeto Git `f5bb1e6224f29d98b663cb3cd28d91c187139502`.
- Retirado `docs/archivo/raiz/RESUMEN.md`. Resumen inicial superado. [Referencia](MEJORAS.md). Objeto Git `bf82321b9fcbdb0115d64391b6a28187760453a6`.
- Retirado `docs/archivo/raiz/CHECKLIST.md`. Casos M1–M6 transferidos. [Referencia](PRUEBAS-MANUALES.md). Objeto Git `e6cf8c5123a0b0b32ff7e8af06ffadf43b4b86a1`.
- Retirado `docs/audits/E00-TYPECHECK.log`. Log vacío sin diagnóstico. [Referencia](archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md). Sin objeto en HEAD.

## Registro de la organización anterior

Consolidación: **04/12/2026**. Se reubicaron 64 documentos: 63 en archivo histórico y una referencia de tipografías. No se eliminaron documentos. Los originales previos a ajustar enlaces se conservaron con SHA-256 en output/docs-consolidation-20261204/before y plan.json (locales, no requeridos para navegar estas guías).

## Guías actuales

- [issues/README.md](issues/README.md): índice de las 21 fichas de pendientes con documentación, condiciones y prompts. Incluye el mapa de cobertura; las filas de PENDIENTES enlazan a cada ficha.

- [E08.2](audits/E082-AUTH-PROVIDER-20261205.md): coordinación y pruebas del estado de sesión; seguimiento en [PENDIENTES](PENDIENTES.md).

- [E08.1](audits/E081-MIDDLEWARE-PUBLICO-20261205.md): excepciones GET públicas del middleware; estado central en [PENDIENTES](PENDIENTES.md).

- [OP02](audits/OP02-DEV-CLEAN-20261205.md): corrección de dev:clean y procedimiento de reinicio de desarrollo.

- [E07.1](audits/E071-PRIMERA-CARGA-20261204.md): primera página incluida en categorías, métricas y recuperación; [laboratorio](../tests/e071/README.md).

- [E04.2](audits/E042-RESERVA-CONFIG-20261204.md): ReservaConfig bajo demanda, medición y recuperación; laboratorio [tests/e042](../tests/e042/README.md).

- [DESPLIEGUE-Y-RECUPERACION.md](DESPLIEGUE-Y-RECUPERACION.md): ficha del destino y procedimiento operativo; [registro OP01](audits/OP01-RECUPERACION-OPERATIVA-20261204.md). Verificación remota y ensayo pendientes.

- [CANDIDATO-Y-RECUPERACION.md](CANDIDATO-Y-RECUPERACION.md): entrega revisada r15 y recuperación por cambio; [informe RC03](audits/RC03-CANDIDATO-RECUPERACION-20261204.md).

- [README.md](README.md): Punto de entrada y estados.
- [PROYECTO.md](PROYECTO.md): Funciones, stack, arquitectura y reglas.
- [MEJORAS.md](MEJORAS.md): Mejoras incorporadas y validación.
- [PENDIENTES.md](PENDIENTES.md): Prioridades y nuevos aspectos por analizar.
- [OPERACION.md](OPERACION.md): Laboratorio, entregas y recuperación.
- [RESERVAS.md](RESERVAS.md): Duración, pausas y cron.
- [PRUEBAS-MANUALES.md](PRUEBAS-MANUALES.md): Recorridos pendientes de integración/experiencia.
- [CONTINUIDAD.md](CONTINUIDAD.md): Contexto para retomar.
- [audits/README.md](audits/README.md): Informes que respaldan resultados.
- [referencias/README.md](referencias/README.md): Material de consulta.
- [archivo/README.md](archivo/README.md): Criterio de archivo histórico.

## Documentos anteriores: origen y destino

Los informes retenidos son evidencia de su fecha; el estado actual se lee en MEJORAS/PENDIENTES. Una propuesta archivada puede contener ideas útiles aún no implementadas: se vuelven a analizar, no se ejecutan automáticamente.

| Ubicación anterior | Ubicación actual | Clasificación / uso |
| --- | --- | --- |
| `AGENTS.md` | [AGENTS.md](../AGENTS.md) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `AUDITORIA-TECNICA-FIMU-2025.md` | [docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md](archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md) | Histórico reemplazado; consultar guías actuales |
| `BUGFIX-CRONOMETRO.md` | [docs/archivo/raiz/BUGFIX-CRONOMETRO.md](archivo/raiz/BUGFIX-CRONOMETRO.md) | Histórico reemplazado; consultar guías actuales |
| `CARRITO-USUARIO.md` | [docs/archivo/raiz/CARRITO-USUARIO.md](archivo/raiz/CARRITO-USUARIO.md) | Histórico reemplazado; consultar guías actuales |
| `CHECKLIST.md` | `docs/archivo/raiz/CHECKLIST.md` (retirado) | Histórico reemplazado; consultar guías actuales |
| `COMPONENTES-REUTILIZABLES.md` | [docs/archivo/raiz/COMPONENTES-REUTILIZABLES.md](archivo/raiz/COMPONENTES-REUTILIZABLES.md) | Histórico reemplazado; consultar guías actuales |
| `DEPLOY.md` | [docs/archivo/raiz/DEPLOY.md](archivo/raiz/DEPLOY.md) | Histórico reemplazado; consultar guías actuales |
| `EDITOR-IMAGENES.md` | [docs/archivo/raiz/EDITOR-IMAGENES.md](archivo/raiz/EDITOR-IMAGENES.md) | Histórico reemplazado; consultar guías actuales |
| `EMPEZAR-AQUI.md` | `docs/archivo/raiz/EMPEZAR-AQUI.md` (retirado) | Histórico reemplazado; consultar guías actuales |
| `FLUJO-MULTI-CLIENTE.md` | [docs/archivo/raiz/FLUJO-MULTI-CLIENTE.md](archivo/raiz/FLUJO-MULTI-CLIENTE.md) | Histórico reemplazado; consultar guías actuales |
| `NOTIFICACIONES-WHATSAPP.md` | [docs/archivo/raiz/NOTIFICACIONES-WHATSAPP.md](archivo/raiz/NOTIFICACIONES-WHATSAPP.md) | Histórico reemplazado; consultar guías actuales |
| `PAGOS-MERCADOPAGO.md` | [docs/archivo/raiz/PAGOS-MERCADOPAGO.md](archivo/raiz/PAGOS-MERCADOPAGO.md) | Histórico reemplazado; consultar guías actuales |
| `QUICKSTART.md` | `docs/archivo/raiz/QUICKSTART.md` (retirado) | Histórico reemplazado; consultar guías actuales |
| `README.md` | [docs/archivo/raiz/README.md](archivo/raiz/README.md) | Histórico reemplazado; consultar guías actuales |
| `RESERVAS-30MIN.md` | [docs/archivo/raiz/RESERVAS-30MIN.md](archivo/raiz/RESERVAS-30MIN.md) | Histórico reemplazado; consultar guías actuales |
| `RESUMEN.md` | `docs/archivo/raiz/RESUMEN.md` (retirado) | Histórico reemplazado; consultar guías actuales |
| `TIPOGRAFIAS.md` | [docs/archivo/raiz/TIPOGRAFIAS.md](archivo/raiz/TIPOGRAFIAS.md) | Histórico reemplazado; consultar guías actuales |
| `TROUBLESHOOTING.md` | [docs/archivo/raiz/TROUBLESHOOTING.md](archivo/raiz/TROUBLESHOOTING.md) | Histórico reemplazado; consultar guías actuales |
| `VERIFICAR-RESTRICCIONES.md` | [docs/archivo/raiz/VERIFICAR-RESTRICCIONES.md](archivo/raiz/VERIFICAR-RESTRICCIONES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/ACTIVACION-RESERVAS-PASOS-FINALES.md` | [docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md](archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md` | [docs/archivo/seguimiento/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md](archivo/seguimiento/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md) | Histórico reemplazado; consultar guías actuales |
| `docs/arquitectura/SESIONES-INVITADOS-Y-RESERVAS.md` | [docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md](archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md) | Propuesta histórica; arquitectura y pendientes actuales prevalecen |
| `docs/audits/2026-10-23-E00-rendimiento-ux.md` | [docs/archivo/auditorias/2026-10-23-E00-rendimiento-ux.md](archivo/auditorias/2026-10-23-E00-rendimiento-ux.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/CONTINUIDAD-20261130.md` | [docs/archivo/auditorias/CONTINUIDAD-20261130.md](archivo/auditorias/CONTINUIDAD-20261130.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md` | [docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md](archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E00-DEPENDENCIAS-INVENTARIO.md` | [docs/archivo/auditorias/E00-DEPENDENCIAS-INVENTARIO.md](archivo/auditorias/E00-DEPENDENCIAS-INVENTARIO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E00-LIGHTHOUSE-RESUMEN.md` | [docs/archivo/auditorias/E00-LIGHTHOUSE-RESUMEN.md](archivo/auditorias/E00-LIGHTHOUSE-RESUMEN.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E00-PLAYWRIGHT-RESUMEN.md` | [docs/archivo/auditorias/E00-PLAYWRIGHT-RESUMEN.md](archivo/auditorias/E00-PLAYWRIGHT-RESUMEN.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E00-SEGURIDAD-DEPENDENCIAS.md` | [docs/archivo/auditorias/E00-SEGURIDAD-DEPENDENCIAS.md](archivo/auditorias/E00-SEGURIDAD-DEPENDENCIAS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E01-ANALISIS.md` | [docs/archivo/auditorias/E01-ANALISIS.md](archivo/auditorias/E01-ANALISIS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E01-ESTADO.md` | [docs/archivo/auditorias/E01-ESTADO.md](archivo/auditorias/E01-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E01-IMPLEMENTACION.md` | [docs/audits/E01-IMPLEMENTACION.md](audits/E01-IMPLEMENTACION.md) | Informe fechado; respaldo técnico |
| `docs/audits/E02-ANALISIS.md` | [docs/archivo/auditorias/E02-ANALISIS.md](archivo/auditorias/E02-ANALISIS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E02-CIERRE.md` | [docs/audits/E02-CIERRE.md](audits/E02-CIERRE.md) | Informe fechado; respaldo técnico |
| `docs/audits/E02-CONTINUIDAD.md` | [docs/archivo/auditorias/E02-CONTINUIDAD.md](archivo/auditorias/E02-CONTINUIDAD.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E02-ESTADO.md` | [docs/archivo/auditorias/E02-ESTADO.md](archivo/auditorias/E02-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E02-IMPLEMENTACION.md` | [docs/archivo/auditorias/E02-IMPLEMENTACION.md](archivo/auditorias/E02-IMPLEMENTACION.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E024-S-2026-10-27.md` | [docs/audits/E024-S-2026-10-27.md](audits/E024-S-2026-10-27.md) | Informe fechado; respaldo técnico |
| `docs/audits/E03-ANALISIS.md` | [docs/archivo/auditorias/E03-ANALISIS.md](archivo/auditorias/E03-ANALISIS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E03-ESTADO.md` | [docs/archivo/auditorias/E03-ESTADO.md](archivo/auditorias/E03-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E03-LABORATORIO.md` | [docs/archivo/auditorias/E03-LABORATORIO.md](archivo/auditorias/E03-LABORATORIO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E034-PRISMA-20261201.md` | [docs/audits/E034-PRISMA-20261201.md](audits/E034-PRISMA-20261201.md) | Informe fechado; respaldo técnico |
| `docs/audits/E034-RENDIMIENTO-20261201.md` | [docs/audits/E034-RENDIMIENTO-20261201.md](audits/E034-RENDIMIENTO-20261201.md) | Informe fechado; respaldo técnico |
| `docs/audits/E034-SQL-20261201.md` | [docs/audits/E034-SQL-20261201.md](audits/E034-SQL-20261201.md) | Informe fechado; respaldo técnico |
| `docs/audits/E035-IMAGENES-20261204.md` | [docs/audits/E035-IMAGENES-20261204.md](audits/E035-IMAGENES-20261204.md) | Informe fechado; respaldo técnico |
| `docs/audits/E04-ANALISIS.md` | [docs/archivo/auditorias/E04-ANALISIS.md](archivo/auditorias/E04-ANALISIS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E04-BASELINE.md` | [docs/archivo/auditorias/E04-BASELINE.md](archivo/auditorias/E04-BASELINE.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E04-DOCKER-20261202.md` | [docs/audits/E04-DOCKER-20261202.md](audits/E04-DOCKER-20261202.md) | Informe fechado; respaldo técnico |
| `docs/audits/E04-ESTADO.md` | [docs/archivo/auditorias/E04-ESTADO.md](archivo/auditorias/E04-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E041-EDITOR-ADMIN-20261204.md` | [docs/audits/E041-EDITOR-ADMIN-20261204.md](audits/E041-EDITOR-ADMIN-20261204.md) | Informe fechado; respaldo técnico |
| `docs/audits/E05-DOCKER-20261201.md` | [docs/audits/E05-DOCKER-20261201.md](audits/E05-DOCKER-20261201.md) | Informe fechado; respaldo técnico |
| `docs/audits/E05-ESTADO.md` | [docs/archivo/auditorias/E05-ESTADO.md](archivo/auditorias/E05-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E05-IMPLEMENTACION.md` | [docs/audits/E05-IMPLEMENTACION.md](audits/E05-IMPLEMENTACION.md) | Informe fechado; respaldo técnico |
| `docs/audits/E05-VALIDACION-20261201.md` | [docs/archivo/auditorias/E05-VALIDACION-20261201.md](archivo/auditorias/E05-VALIDACION-20261201.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E06-ANALISIS.md` | [docs/archivo/auditorias/E06-ANALISIS.md](archivo/auditorias/E06-ANALISIS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/E06-ESTADO.md` | [docs/archivo/auditorias/E06-ESTADO.md](archivo/auditorias/E06-ESTADO.md) | Informe fechado; respaldo técnico |
| `docs/audits/E06-IMPLEMENTACION.md` | [docs/audits/E06-IMPLEMENTACION.md](audits/E06-IMPLEMENTACION.md) | Informe fechado; respaldo técnico |
| `docs/audits/RC01-VERSION-REVISABLE-20261203.md` | [docs/audits/RC01-VERSION-REVISABLE-20261203.md](audits/RC01-VERSION-REVISABLE-20261203.md) | Informe fechado; respaldo técnico |
| `docs/audits/RC02-GUARDADO-ADMIN-20261204.md` | [docs/audits/RC02-GUARDADO-ADMIN-20261204.md](audits/RC02-GUARDADO-ADMIN-20261204.md) | Informe fechado; respaldo técnico |
| `docs/audits/SEC01-ESTADO-PENDIENTE.md` | [docs/archivo/auditorias/SEC01-ESTADO-PENDIENTE.md](archivo/auditorias/SEC01-ESTADO-PENDIENTE.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01-IMPLEMENTACION.md` | [docs/archivo/auditorias/SEC01-IMPLEMENTACION.md](archivo/auditorias/SEC01-IMPLEMENTACION.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/sec01-tools/e01-harness.txt` | [docs/audits/sec01-tools/e01-harness.txt](audits/sec01-tools/e01-harness.txt) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `docs/audits/sec01-tools/sec011-harness.txt` | [docs/audits/sec01-tools/sec011-harness.txt](audits/sec01-tools/sec011-harness.txt) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `docs/audits/sec01-tools/sec013-harness.txt` | [docs/audits/sec01-tools/sec013-harness.txt](audits/sec01-tools/sec013-harness.txt) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `docs/audits/SEC01.2-ESTADO.md` | [docs/archivo/auditorias/SEC01.2-ESTADO.md](archivo/auditorias/SEC01.2-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.2-RIESGOS-RESIDUALES.md` | [docs/archivo/auditorias/SEC01.2-RIESGOS-RESIDUALES.md](archivo/auditorias/SEC01.2-RIESGOS-RESIDUALES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.3-ACEPTACION-PRISMA.md` | [docs/archivo/auditorias/SEC01.3-ACEPTACION-PRISMA.md](archivo/auditorias/SEC01.3-ACEPTACION-PRISMA.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md` | [docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md](audits/SEC01.3-CONTRATO-CLOUDINARY.md) | Informe fechado; respaldo técnico |
| `docs/audits/SEC01.3-ESTADO.md` | [docs/archivo/auditorias/SEC01.3-ESTADO.md](archivo/auditorias/SEC01.3-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.3-IMPLEMENTACION.md` | [docs/archivo/auditorias/SEC01.3-IMPLEMENTACION.md](archivo/auditorias/SEC01.3-IMPLEMENTACION.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.4-ESTADO.md` | [docs/archivo/auditorias/SEC01.4-ESTADO.md](archivo/auditorias/SEC01.4-ESTADO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC01.4-PLAN-ENTORNOS.md` | [docs/archivo/auditorias/SEC01.4-PLAN-ENTORNOS.md](archivo/auditorias/SEC01.4-PLAN-ENTORNOS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC015-REVISION-PRISMA-20261202.md` | [docs/archivo/auditorias/SEC015-REVISION-PRISMA-20261202.md](archivo/auditorias/SEC015-REVISION-PRISMA-20261202.md) | Histórico reemplazado; consultar guías actuales |
| `docs/audits/SEC016-PRISMA7-20261203.md` | [docs/audits/SEC016-PRISMA7-20261203.md](audits/SEC016-PRISMA7-20261203.md) | Informe fechado; respaldo técnico |
| `docs/audits/SEC017-INSTALACION-WINDOWS-20261203.md` | [docs/audits/SEC017-INSTALACION-WINDOWS-20261203.md](audits/SEC017-INSTALACION-WINDOWS-20261203.md) | Informe fechado; respaldo técnico |
| `docs/CHECKLIST-CONFIGURACION-RESERVAS.md` | [docs/archivo/seguimiento/CHECKLIST-CONFIGURACION-RESERVAS.md](archivo/seguimiento/CHECKLIST-CONFIGURACION-RESERVAS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/CHECKLIST-PRUEBAS-MANUALES.md` | [docs/archivo/seguimiento/CHECKLIST-PRUEBAS-MANUALES.md](archivo/seguimiento/CHECKLIST-PRUEBAS-MANUALES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/CONFIGURACION-RESERVAS-OPERACION.md` | [docs/archivo/seguimiento/CONFIGURACION-RESERVAS-OPERACION.md](archivo/seguimiento/CONFIGURACION-RESERVAS-OPERACION.md) | Histórico reemplazado; consultar guías actuales |
| `docs/FIMU-LAB-DOCKER-POSTGRES-ACTUALIZADO-20261029.md` | [docs/archivo/seguimiento/FIMU-LAB-DOCKER-POSTGRES-ACTUALIZADO-20261029.md](archivo/seguimiento/FIMU-LAB-DOCKER-POSTGRES-ACTUALIZADO-20261029.md) | Histórico reemplazado; consultar guías actuales |
| `docs/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md` | [docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md](archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/PROCESOS-Y-MEJORAS-PENDIENTES.md` | [docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md](archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/PROMPT-CONFIGURACION-RESERVAS.md` | [docs/archivo/seguimiento/PROMPT-CONFIGURACION-RESERVAS.md](archivo/seguimiento/PROMPT-CONFIGURACION-RESERVAS.md) | Histórico reemplazado; consultar guías actuales |
| `docs/PROMPT-CONTINUIDAD-IA-FIMU-ACTUALIZADO-20261029.txt` | [docs/archivo/seguimiento/PROMPT-CONTINUIDAD-IA-FIMU-ACTUALIZADO-20261029.txt](archivo/seguimiento/PROMPT-CONTINUIDAD-IA-FIMU-ACTUALIZADO-20261029.txt) | Histórico reemplazado; consultar guías actuales |
| `docs/RENDIMIENTO-MEDICIONES.md` | [docs/archivo/seguimiento/RENDIMIENTO-MEDICIONES.md](archivo/seguimiento/RENDIMIENTO-MEDICIONES.md) | Histórico reemplazado; consultar guías actuales |
| `docs/SEGURIDAD-IDENTIDAD-CARRITO.md` | [docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md](archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md) | Histórico reemplazado; consultar guías actuales |
| `docs/TIPOGRAFIAS.md` | [docs/referencias/TIPOGRAFIAS.md](referencias/TIPOGRAFIAS.md) | Referencia vigente de fuentes |
| `tests/e04/README.md` | [tests/e04/README.md](../tests/e04/README.md) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `tests/review/README.md` | [tests/review/README.md](../tests/review/README.md) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |
| `app/fonts/README.md` | [app/fonts/README.md](../app/fonts/README.md) | Ubicación técnica preservada; instrucciones o apoyo de herramientas |

## Excepciones que permanecen junto al código

- [AGENTS.md](../AGENTS.md), [.github/instructions](../.github/instructions/) y [.agents/skills](../.agents/skills/): instrucciones descubiertas por herramientas; no son estados del producto.
- [app/fonts](../app/fonts/): licencias OFL y README de procedencia, conservados junto a los binarios.
- [tests](../tests/): README asociados a ejecutores y fixtures. Los tres harness .txt en docs/audits/sec01-tools también siguen en su ubicación porque los laboratorios los consumen.
- SQL, código, capturas, logs, paquetes y respaldos no se clasificaron como guías obsoletas ni se movieron por su fecha.

El antiguo README raíz se archivó y se creó uno nuevo que enlaza al centro. Las rutas históricas se documentan aquí en texto; los enlaces de navegación apuntan al destino actual.
