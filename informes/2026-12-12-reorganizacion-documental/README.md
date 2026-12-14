# Índice definitivo para la auditoría de Claude

**Actualizado el 13/12/2026.** [Ejecución documental](EJECUCION.md) completada. El material técnico y los resultados de laboratorio corresponden al corte del 12/12.

## Empezar con tres documentos

1. [CONTEXTO-PARA-CLAUDE.md](CONTEXTO-PARA-CLAUDE.md): mapa técnico, cuatro contradicciones resueltas localmente, riesgos conocidos y límites de evidencia.
2. [AGENTS.md](../../AGENTS.md): reglas de trabajo y restricciones del repositorio.
3. [docs/RESERVAS.md](../../docs/RESERVAS.md): reglas de negocio centrales, con la excepción de renovación repetida explicada en el contexto.

Con esto Claude puede comenzar la inspección de código. No necesita leer inicialmente las 21 fichas ni el archivo histórico. Antes de ejecutar cualquier prueba/comando, debe consultar OPERACION y el README del runner: es una condición operativa, no otra lectura general previa. El índice no autoriza ejecución, cambios de código ni acciones remotas.

## Distribución de los 53 documentos activos ya inventariados

| Propósito de lectura | Cantidad |
| --- | --- |
| Inicial | 2 |
| Consulta por módulo | 30 |
| Referencia operativa | 14 |
| Historial y trazabilidad | 7 |

Esta distribución describe cuándo leer, sin repetir ni cambiar categorías A–E. Dos de los 53 son lectura inicial; el tercer documento inicial es el contexto ya generado. Las licencias siguen activas y obligatorias: “trazabilidad” no significa “obsoleto”.

### Inicial

| Documento | Cuándo leer / motivo |
| --- | --- |
| [AGENTS.md](../../AGENTS.md) | Reglas de trabajo, límites y conservación de cambios; obligatorio al comenzar. |
| [docs/RESERVAS.md](../../docs/RESERVAS.md) | Contrato temporal central del negocio; leer salvedad sobre renovación por repetición en CONTEXTO. |

### Consulta por módulo

| Documento | Cuándo leer / motivo |
| --- | --- |
| [.agents/skills/code-review/SKILL.md](../../.agents/skills/code-review/SKILL.md) | Método especializado de code-review; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/database-api/SKILL.md](../../.agents/skills/database-api/SKILL.md) | Método especializado de database-api; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/ecommerce-business/SKILL.md](../../.agents/skills/ecommerce-business/SKILL.md) | Método especializado de ecommerce-business; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/nextjs-architecture/SKILL.md](../../.agents/skills/nextjs-architecture/SKILL.md) | Método especializado de nextjs-architecture; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/security-audit/SKILL.md](../../.agents/skills/security-audit/SKILL.md) | Método especializado de security-audit; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/seo-performance/SKILL.md](../../.agents/skills/seo-performance/SKILL.md) | Método especializado de seo-performance; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/testing-qa/SKILL.md](../../.agents/skills/testing-qa/SKILL.md) | Método especializado de testing-qa; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [.agents/skills/ux-ui-audit/SKILL.md](../../.agents/skills/ux-ui-audit/SKILL.md) | Método especializado de ux-ui-audit; leer sólo si se aplica ese método. No describe funcionalidades implementadas. |
| [docs/issues/005-indice-imagenes.md](../../docs/issues/005-indice-imagenes.md) | ISSUE-005 — Comprobar índice de imágenes y distribución real; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/008-e07-primera-carga.md](../../docs/issues/008-e07-primera-carga.md) | ISSUE-008 — E07: medir primera carga real y decidir sobre SSR; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/009-e08-auth-servidor.md](../../docs/issues/009-e08-auth-servidor.md) | ISSUE-009 — E08: medir costos restantes de autenticación y servidor; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/010-guardado-idempotente.md](../../docs/issues/010-guardado-idempotente.md) | ISSUE-010 — Evitar creación duplicada al reintentar un guardado; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/011-diagnosticos-deuda.md](../../docs/issues/011-diagnosticos-deuda.md) | ISSUE-011 — Revisar logs, advertencias lint y dependencias sin uso; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/012-otros-costos-frontend.md](../../docs/issues/012-otros-costos-frontend.md) | ISSUE-012 — Perfilar otros costos de frontend; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/013-dinero-pedidos-pagos.md](../../docs/issues/013-dinero-pedidos-pagos.md) | ISSUE-013 — Analizar dinero, pedidos y pagos; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/014-inventario-concurrencia.md](../../docs/issues/014-inventario-concurrencia.md) | ISSUE-014 — Analizar integridad de inventario y concurrencia; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/016-privacidad-trazabilidad.md](../../docs/issues/016-privacidad-trazabilidad.md) | ISSUE-016 — Analizar privacidad, retención y trazabilidad; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/017-abuso-seguridad.md](../../docs/issues/017-abuso-seguridad.md) | ISSUE-017 — Revisar abuso y seguridad de integración; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/018-seo-descubrimiento.md](../../docs/issues/018-seo-descubrimiento.md) | ISSUE-018 — Revisar SEO y descubrimiento del catálogo; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/019-conversion-venta.md](../../docs/issues/019-conversion-venta.md) | ISSUE-019 — Analizar conversión y operación de venta; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/020-accesibilidad-integral.md](../../docs/issues/020-accesibilidad-integral.md) | ISSUE-020 — Evaluar accesibilidad integral; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/README.md](../../docs/issues/README.md) | Buscar la ficha correspondiente sin leer las 21. |
| [docs/PENDIENTES.md](../../docs/PENDIENTES.md) | Elegir alcance y fichas; los riesgos prioritarios ya figuran en CONTEXTO. |
| [docs/PROYECTO.md](../../docs/PROYECTO.md) | Ampliar arquitectura y mapa de archivos; Next actual está resuelto en CONTEXTO/manifiestos. |
| [docs/README.md](../../docs/README.md) | Índice general; estado actualizado el 13/12. |
| [docs/referencias/README.md](../../docs/referencias/README.md) | Encontrar referencia de tipografías cuando se auditen assets/UI. |
| [README.md](../../README.md) | Entrada al repositorio; navegación opcional, sin contexto adicional obligatorio. |
| [tests/e04/README.md](../../tests/e04/README.md) | Auditoría de carga JavaScript y experimentos E04. |
| [tests/e042/README.md](../../tests/e042/README.md) | Auditoría del loader/formulario ReservaConfig. |
| [tests/e071/README.md](../../tests/e071/README.md) | Auditoría de primera página, categorías y latencia simulada. |

### Referencia operativa

| Documento | Cuándo leer / motivo |
| --- | --- |
| [.github/instructions/instrucciones.instructions.md](../../.github/instructions/instrucciones.instructions.md) | Instrucción específica de herramienta; aplicable si se utiliza esa integración. |
| [docs/DESPLIEGUE-Y-RECUPERACION.md](../../docs/DESPLIEGUE-Y-RECUPERACION.md) | Auditar entrega, destino y recuperación; campos remotos pendientes no equivalen a inexistencia. |
| [docs/issues/001-destino-y-recuperacion.md](../../docs/issues/001-destino-y-recuperacion.md) | ISSUE-001 — Destino publicado, respaldos y recuperación operativa; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/002-integraciones-proveedores.md](../../docs/issues/002-integraciones-proveedores.md) | ISSUE-002 — Validar conexiones y proveedores reales de prueba; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/003-separacion-entornos.md](../../docs/issues/003-separacion-entornos.md) | ISSUE-003 — Separar desarrollo, pruebas y producción; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/004-ci-y-dependencias.md](../../docs/issues/004-ci-y-dependencias.md) | ISSUE-004 — Checks reproducibles de CI y revisión de dependencias; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/006-cron-y-reservas.md](../../docs/issues/006-cron-y-reservas.md) | ISSUE-006 — Comprobar salud actual del cron de reservas; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/007-recorridos-manuales.md](../../docs/issues/007-recorridos-manuales.md) | ISSUE-007 — Ejecutar la matriz de recorridos manuales; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/015-observabilidad.md](../../docs/issues/015-observabilidad.md) | ISSUE-015 — Definir observabilidad y respuesta a incidentes; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/issues/021-renovar-candidato.md](../../docs/issues/021-renovar-candidato.md) | ISSUE-021 — Renovar candidato revisable con las mejoras actuales; consultar al comenzar ese trabajo, no toda la cola de antemano. |
| [docs/OPERACION.md](../../docs/OPERACION.md) | Obligatoria antes de ejecutar cualquier prueba o comando; usar correcciones de WhatsApp/build/candidato del contexto. |
| [docs/PRUEBAS-MANUALES.md](../../docs/PRUEBAS-MANUALES.md) | Diseñar recorridos autorizados; no interpretar casillas o listas como pruebas ejecutadas. |
| [tests/issue017/README.md](../../tests/issue017/README.md) | Distinguir probes de auditoría de regresiones de seguridad; leer antes de reproducirlos. |
| [tests/review/README.md](../../tests/review/README.md) | Preparar laboratorio y comprender qué cubre la suite general; leer antes de ejecutarla. |

### Historial y trazabilidad

| Documento | Cuándo leer / motivo |
| --- | --- |
| [app/fonts/inter/OFL.txt](../../app/fonts/inter/OFL.txt) | Licencia activa de distribución; consultar ante cambios de fuentes. No es obsoleta ni eliminable. |
| [app/fonts/manrope/OFL.txt](../../app/fonts/manrope/OFL.txt) | Licencia activa de distribución; consultar ante cambios de fuentes. No es obsoleta ni eliminable. |
| [app/fonts/pacifico/OFL.txt](../../app/fonts/pacifico/OFL.txt) | Licencia activa de distribución; consultar ante cambios de fuentes. No es obsoleta ni eliminable. |
| [app/fonts/README.md](../../app/fonts/README.md) | Procedencia, bytes y hashes de assets; consultar al cambiar o auditar tipografía. |
| [docs/archivo/README.md](../../docs/archivo/README.md) | Localizar antecedentes, nunca convertir sus comandos en instrucciones actuales. |
| [docs/audits/README.md](../../docs/audits/README.md) | Localizar informe de etapa y alcance de pruebas, bajo demanda. |
| [docs/INVENTARIO.md](../../docs/INVENTARIO.md) | Trazar rutas antiguas y traslados DOC01; no hace falta leer para entender la app. |

## Consulta adicional fuera de los 53 activos

| Tema | Documentación |
| --- | --- |
| Estado de validación y corrección WhatsApp | [docs/audits/VALIDACION-20261212.md](../../docs/audits/VALIDACION-20261212.md) y [docs/audits/SEGURIDAD-20261212.md](../../docs/audits/SEGURIDAD-20261212.md); resultados locales fechados. |
| Seguridad de aplicación | [docs/audits/ISSUE017-ABUSO-20261205.md](../../docs/audits/ISSUE017-ABUSO-20261205.md); leer A17-04 junto con la corrección del 12/12, y restantes hallazgos con código actual. |
| Cron e índices | [docs/audits/ISSUE006-CRON-20261205.md](../../docs/audits/ISSUE006-CRON-20261205.md) y [docs/audits/ISSUE005-INDICES-20261205.md](../../docs/audits/ISSUE005-INDICES-20261205.md); protocolos, no verificaciones remotas nuevas. |
| Cronología de mejoras | [docs/MEJORAS.md](../../docs/MEJORAS.md); consulta histórica selectiva, cronología consolidada. |
| Tipografía | [docs/referencias/TIPOGRAFIAS.md](../../docs/referencias/TIPOGRAFIAS.md); bitácora histórica en E02. |
| Recuperación local histórica | [docs/CANDIDATO-Y-RECUPERACION.md](../../docs/CANDIDATO-Y-RECUPERACION.md) y [docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md](../../docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md); r15/r12 no equivalen a retorno de producción. |

## Historia y trazabilidad bajo demanda

- Identidad y propiedad: [docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md](../../docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md).
- Reservas/migración/cron: [docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md](../../docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md) y [docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md](../../docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md).
- Alternativas de sesiones/OTP: [docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md](../../docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md); propuesta, no descripción implementada.
- Decisiones de frontend: [docs/audits/E04-DOCKER-20261202.md](../../docs/audits/E04-DOCKER-20261202.md); preservar experimento descartado. SQL/imágenes: [docs/audits/E034-RENDIMIENTO-20261201.md](../../docs/audits/E034-RENDIMIENTO-20261201.md) y [docs/audits/E035-IMAGENES-20261204.md](../../docs/audits/E035-IMAGENES-20261204.md).

## Contradicciones y riesgos

La resolución local de dependencias, WhatsApp, corridas de validación y candidato está en [DOCUMENTACION-OBSOLETA](DOCUMENTACION-OBSOLETA.md). Las guías se actualizaron el 13/12. No hay evidencia suficiente sobre versión desplegada, candidato aprobado para publicar, variables remotas ni retorno productivo.

Riesgos conocidos prioritarios: alta de perfiles desde datos del cliente y renovación repetida de reservas; después GET mutante/CSRF por comprobar en navegador, cuotas/deduplicación de notificaciones, metadatos de imágenes y errores internos. Revisar también integridad física/stock, idempotencia, RLS, preset, TLS, cron y recuperación. El contexto distingue observación de código, probes anteriores y exposición remota no demostrada; no hay nueva declaración de vulnerabilidad crítica.

## Registro de la reorganización

- [RESUMEN-EJECUTIVO](RESUMEN-EJECUTIVO.md): decisiones y pendientes.
- [PROPUESTA-LIMPIEZA](PROPUESTA-LIMPIEZA.md): plan aprobado y ejecutado según el acta.
- [GUIA-DE-DOCUMENTACION](GUIA-DE-DOCUMENTACION.md): mantenimiento futuro.
- [INVENTARIO-DOCUMENTAL](INVENTARIO-DOCUMENTAL.md): inventario anterior conservado; no leerlo entero antes de auditar. Las 1.875 evidencias auxiliares por revisar no forman parte del paquete inicial.

Adjuntar explícitamente contexto e índice a Claude: prepare-review actualmente excluye informes/. No cambiar allowlist, empaquetador ni snapshots como parte de este plan documental.

