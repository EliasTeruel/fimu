> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# Auditoría E00 — Rendimiento y UX

> **Seguimiento — 24/10/2026:** esta primera auditoría se conserva como histórico. La limitación «sin navegador» se resolvió usando Chrome instalado con Playwright, sin reinstalar herramientas. El [cierre E00 vigente](E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) incorpora seis Lighthouse,24 navegaciones, axe/teclado, siete escenarios simulados, dependencias y validaciones. E00 completa como diagnóstico autorizado con las limitaciones allí detalladas; E01–E08 no iniciadas.
>
> Cambió la evidencia, no los datos reales: Lighthouse88/96 medianos, primera foto fría6,386/4,643 s desktop/mobile bajo el perfil CDP documentado; fallos de catálogo reproducidos en mocks y barreras de teclado confirmadas. TypeScript y88 pruebas pasan; lint sigue fallando por errores previos. Build habitual no validado por Prisma EPERM; compilación aislada webpack sí terminó. La recomendación incorpora seguridad de Next/transitivas antes de E01. Las afirmaciones siguientes sobre ausencia de visitas/build describen solo la primera revisión.

Fecha: 23/10/2026. Commit local: `8466df03105677fe4b4a14b3fe4fdaded3fccf20`. Alcance autorizado: E00, sin optimizaciones ni cambios de datos reales.

Informe y protocolo completos: [RENDIMIENTO-MEDICIONES.md](../seguimiento/RENDIMIENTO-MEDICIONES.md). Skills aplicados: `seo-performance`, `ux-ui-audit` y `code-review` de `.agents/skills/`. Inspeccionados AGENTS, package.json, estructura, configuración, documentación, implementación de catálogo/modal y pruebas existentes.

## Resultado

No hay navegador conectado en la herramienta disponible (`apps: []`, `browsers: []`). Se documentaron métricas pendientes, condiciones propuestas y pasos manuales para tres corridas frías/calientes por escenario. No hay mediciones ni medianas de navegador, tampoco una afirmación sobre el LCP real o la causa dominante de lentitud.

| Prioridad | Evidencia | Impacto / riesgo | Remediación propuesta | Esfuerzo | Verificación |
| --- | --- | --- | --- | --- | --- |
| Alta | `app/page.tsx:67`, `:72`; `app/accesorios/page.tsx:34` | Identidad/contador condicionan productos públicos | E01, con autorización posterior | Medio | Fallos y demoras aislados, conservar identidad de carrito |
| Alta | Portada `:46`, `:57`, `:91`, `:229`; accesorios `:48`, `:134` | Errores sin estado explícito pueden aparentar vacío/carga/mantenimiento | E01: estados y recuperación | Medio | HTTP fallido, red y carreras sin datos reales |
| Media | `ProductoCard.tsx:90`; modal `:462`; presets Cloudinary | Resolución fija/zoom original; bytes desconocidos | Medir antes de E02 | Medio | Transferencia, DPR, nitidez de detalles |
| Media | API pública `:23`, `:54`, `:63` | Lectura completa previa a paginar | Evaluar E03 en base sintética | Medio | Orden, contrato y plan de consulta |
| Media | Portada `:233`, `:252`; `ProductoGrid.tsx:24`; tarjeta `:84` | Geometría, CSS y acceso por teclado requieren revisión | E06 tras E01 | Bajo–medio | CLS, CSS compilado, foco y teclado |

Recomendación provisional: E01 por evidencia de código, sin prometer una mejora medida. Completar antes la referencia numérica para comparaciones. No se iniciaron E01 ni otras etapas.

## Verificación y restricciones

TypeScript pasa; seguridad 44/44 y reservas 44/44 pasan usando mocks/PGlite en memoria. Lint falla por dos errores previos en `.backups/verify-reservas-cron.cjs`, con dos advertencias adicionales. Build no ejecutado; razón y comandos exactos en el informe principal. No se corrigieron hallazgos por estar fuera del alcance autorizado.

No se leyó `.env`, no se accedió a Fimu publicado ni a datos reales, no se modificaron reservas, cookies de usuarios, políticas, zona horaria o cron. No hay capturas/HAR privados, dependencias nuevas, deploy ni migraciones reales. Solo se escribieron los dos informes y la bitácora E00. Reversión: retirar esos documentos nuevos y únicamente la entrada E00, preservando cambios previos.
