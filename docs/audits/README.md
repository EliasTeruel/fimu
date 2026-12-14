# Informes técnicos y evidencia

Son registros fechados de implementación y validación, no varias listas vigentes de pendientes. La síntesis actual está en [MEJORAS](../MEJORAS.md) y las acciones en [PENDIENTES](../PENDIENTES.md).

| Tema | Informes |
| --- | --- |
| Catálogo y grilla | [E01](E01-IMPLEMENTACION.md), [E06 implementación](E06-IMPLEMENTACION.md), [E06 cierre](../archivo/auditorias/E06-ESTADO.md) |
| Imágenes y fuentes | [E02 cierre](E02-CIERRE.md), [comprobación de fuentes](E024-S-2026-10-27.md) |
| SQL y datos del catálogo | [SQL](E034-SQL-20261201.md), [Prisma](E034-PRISMA-20261201.md), [rendimiento](E034-RENDIMIENTO-20261201.md), [imágenes acotadas](E035-IMAGENES-20261204.md) |
| Modal y editor | [E05 implementación](E05-IMPLEMENTACION.md), [E05 Docker](E05-DOCKER-20261201.md), [E04 experimentos públicos](E04-DOCKER-20261202.md), [editor bajo demanda](E041-EDITOR-ADMIN-20261204.md) |
| Dependencias y proveedores | [Prisma 7](SEC016-PRISMA7-20261203.md), [instalación Windows](SEC017-INSTALACION-WINDOWS-20261203.md), [contrato Cloudinary](SEC01.3-CONTRATO-CLOUDINARY.md) |
| Entregas y guardado | [RC01](RC01-VERSION-REVISABLE-20261203.md), [RC02](RC02-GUARDADO-ADMIN-20261204.md) |
| Revisión y recuperación | [RC03](RC03-CANDIDATO-RECUPERACION-20261204.md) |
| Recuperación operativa | [OP01: preparación y verificaciones pendientes](OP01-RECUPERACION-OPERATIVA-20261204.md) |
| Documentación | [Consolidación](DOC01-CONSOLIDACION-20261204.md) |
| Configuración bajo demanda | [E04.2 ReservaConfig y Temporal](E042-RESERVA-CONFIG-20261204.md) |
| Primera carga | [E07.1 categorías y primera página](E071-PRIMERA-CARGA-20261204.md) |
| Arranque de desarrollo | [OP02: dev:clean sin cierre global](OP02-DEV-CLEAN-20261205.md) |
| Autenticación y costo de servidor | [E08.1: middleware público](E081-MIDDLEWARE-PUBLICO-20261205.md) |
| Estado de sesión en cliente | [E08.2: AuthProvider](E082-AUTH-PROVIDER-20261205.md) |
| Fichas de pendientes | [DOC02: issues y prompts](DOC02-ISSUES-20261205.md) |

Las carpetas de herramientas dentro de audits permanecen aquí porque otros ejecutores las usan. No son manuales de producción. Los baselines y estados reemplazados se encuentran en [archivo](../archivo/README.md). Los enlaces a output/.backups son evidencias locales y pueden no existir en otro checkout; no deben publicarse respaldos privados para hacerlos resolubles.

## Evidencia local del 12/12/2026

- [Seguridad](SEGURIDAD-20261212.md) documenta WhatsApp y versiones, con proveedores pendientes.
- [Validación](VALIDACION-20261212.md) separa los controles de r1 de las pruebas de r3 y especifica límites E2E.
