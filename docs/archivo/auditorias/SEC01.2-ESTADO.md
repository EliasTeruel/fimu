> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

﻿# SEC01.2 — Estado recuperable

Fecha: 25/10/2026 (America/Cayenne).

## Objetivo
Evaluar las cadenas Prisma/deepmerge-ts y Cloudinary/Zod, su exposición real y alternativas; exclusivamente análisis y documentación.

## Fase actual
Preparación completada; siguiente: fase A, rastrear deepmerge-ts.

## Fases completadas
- Lectura de solicitud, AGENTS.md, skills security-audit y code-review, package.json y revisión de git status.
- Primera lectura de los tres informes solicitados; salida conjunta truncada: falta completar lectura por separado.

## Tareas pendientes
A: deepmerge-ts. B: Zod/Cloudinary. C: alternativas. D: informe y actualización de SEC01.

## Evidencia encontrada
package.json: Prisma ^6.19.0, next-cloudinary ^6.17.5; build ejecuta prisma generate y next build. SEC01.1 documenta 104 pruebas y controles aprobados, no repetidos en esta ejecución.
Git contiene cambios previos en aplicación, configuración, package/lock y documentación, además de archivos no rastreados. Se preservan todos.

## Archivos consultados
AGENTS.md; .agents/skills/security-audit/SKILL.md; .agents/skills/code-review/SKILL.md; package.json; docs/audits/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md; E00-SEGURIDAD-DEPENDENCIAS.md; SEC01-IMPLEMENTACION.md.

## Decisiones tomadas
Solo modificar este estado, SEC01.2-RIESGOS-RESIDUALES.md y la documentación de resultado en SEC01-IMPLEMENTACION.md. No aceptar riesgo en nombre del usuario. No dar SEC01 por cerrada.

## Riesgos y bloqueos
No hay explotación demostrada todavía. Los avisos existentes no equivalen a alcanzabilidad desde rutas públicas. Falta verificar versiones y código vulnerable. Sin bloqueos actuales.

## Próxima acción exacta
Completar lectura de informes por separado, inspeccionar configuración/estructura y dependencias locales; consultar GHSA-ggr8-5vv4-36mx público y persistir fase A antes de B.

## Restricciones vigentes
No dependencias, código funcional, migraciones, commits, push, deploy, producción, npm audit ni envío del árbol privado a servicios externos. No E01. Consultas públicas individuales permitidas. Guardar cada fase inmediatamente. No se puede inferir el saldo de uso de la cuenta.

## Punto de recuperación A — investigación local completada
- Prisma/config instalados 6.19.3; deepmerge-ts 7.1.5 en lock (1424, 3335, 6347) e instalación.
- prisma.config.ts:4 importa prisma/config; package.json:8 ejecuta CLI generate en build. lib/prisma.ts:1 usa @prisma/client para runtime, sin importar configuración CLI.
- @prisma/config/dist/index.js:892–917 carga c12 y deepmerge, pasa merger; deshabilita rc, extensión remota y packageJson. Config local es literal acíclico con URL de entorno como string; no se leyó .env.
- GHSA-ggr8-5vv4-36mx confirmado públicamente: <8.0.0, corregido 8.0.0, requiere ciclos en ramas coincidentes; no se observó ruta pública hacia esta carga. Riesgo residual: fallo de configuración/build si entra un grafo cíclico; tooling no se considera seguro por su categoría.
- Prisma 6.19.3 fija 7.1.5: actualizar dentro de esa versión no corrige. No se ha demostrado una versión 6 posterior corregida. Consulta de registro por PowerShell falló por red; no hubo envío del árbol privado.
- Recomendación preliminar: mantener configuración controlada, aislar CI y revisar parche del propietario; no override mayor a ciegas. Aceptación temporal requiere decisión del usuario.
- Fase actual: B. Próxima acción: rastrear widget, url-loader y Zod, sus entradas y fronteras de autorización; completar verificación pública de versiones si accesible.

## Punto de recuperación B — completada con límites de versiones
- Único import de next-cloudinary en app/lib/scripts: app/admin/page.tsx:8 (use client en línea 1); widget en 677–733, opciones literales (máximo 10 archivos, 10 MB) y callback secure_url en 226–229.
- app/admin/layout.tsx:7 verifica requireAdmin en servidor. POST productos:51 también. Catálogo/modal/carrito utilizan lib/cloudinary-utils.ts:19, sin SDK ni Zod.
- Hallazgo central: url-loader/dist/index.js:11–31 y 48–65 implementan opciones y callback del widget SIN parse Zod. El mapa de next-cloudinary/dist/index.mjs.map, fuente CldUploadWidget.tsx, confirma esas llamadas. No se identificó entrada de visitante anónimo a validación de colecciones Zod.
- Zod sí está presente en chunk-L3YIXMGG.js (esquemas arrays, por ejemplo 1270 y 1643); safeParse observado valida flags individuales. Presencia/importación no prueba ejecución del parser vulnerable. Código de inicialización puede participar en SSR de componente cliente y en navegador; script/widget interactivo corre en navegador. No se atestó eliminación por tree-shaking ni artefacto productivo.
- Zod 3.25.76 bajo url-loader (^3.22.4) conserva parse de todos los elementos en v3/types.cjs:1768–1832. GHSA-mrhx-c7xc-m3w5 público indica <4.6.6 y parche 4.6.6. Un max del esquema por sí solo no se debe tratar como cota de trabajo; limitar antes del parser si se incorporase una ruta de entrada.
- next-cloudinary 6.19.3 figura en documentación pública; SEC01 registra que conserva url-loader 5.10.4. No hay parche compatible demostrado. Registro público y manifiesto remoto Cloudinary no accesibles en esta sesión; no afirmar inexistencia absoluta de nuevas versiones. Zod 4 no satisface rango ^3.22.4; no aplicar override.
- Sustitución posible: wrapper propio del widget oficial, conservando opciones/eventos/desmontaje, sin url-loader; upload editado ya usa fetch directo. Requiere aprobación y pruebas, no implementado.
- Próxima acción exacta: fase C, comparar las cinco alternativas para cada cadena y guardar recomendación; luego redactar informe D.

## Punto de recuperación C — completada
| Cadena | Actualización compatible | Mitigación | Sustitución | Major | Aceptación temporal |
|---|---|---|---|---|---|
| Prisma/deepmerge | Preferida si propietario publica Prisma 6 con parche; ninguna demostrada en evidencia accesible; complejidad baja/media y regresión media | Config acíclica controlada, CI aislado y recursos acotados; esfuerzo bajo, reduce exposición sin corregir paquete | Reemplazar merger exige fork/backport mantenido; reemplazar ORM es desproporcionado; complejidad/regresión altas | deepmerge 8 por override rompe contrato exacto; Prisma 7 requiere proyecto de migración y verificar transitiva, riesgo alto | Recomendada provisionalmente, solo si usuario acepta; revisión propuesta 08/11/2026 o antes si cambia exposición; riesgo de build permanece |
| Cloudinary/Zod | 6.19.3 no resuelve según SEC01; no candidato soportado corregido demostrado | Mantener opciones estáticas/admin y limitar entradas antes de parse si se agrega; aislamiento cliente no elimina copia vulnerable | Wrapper del widget oficial elimina necesidad de url-loader en uso actual; complejidad/regresión medias; beneficio eliminación de cadena si no hay otros consumidores | Zod >=4.6.6 fuera de rango; migración por propietario/fork requiere adaptar esquemas y contratos, no basta cambiar resolución | Alternativa temporal razonable con revisión 08/11/2026; no aceptación automática |

Pruebas para implementar: lint, typecheck, 94 pruebas existentes y 10 regresiones UI; Prisma generate/build aislados con variables sintéticas; comparación local de todas las copias contra GHSA. Cloudinary: carga/apertura/cierre/reapertura/desmontaje, errores/cancelación, múltiples archivos, edición y persistencia con mocks, límites antes de parse y rechazo admin; catálogo/modal/zoom/carrito invitado. Integración en staging necesitaría autorización independiente, sin usar producción.
Cierre técnico: dependencia corregida soportada o eliminada del lock/instalación y consumidores, pruebas aprobadas, trazabilidad de versiones; aceptación documentada solo cierra tratamiento administrativo, no elimina vulnerabilidad. SEC01 queda abierta.
Próxima acción exacta: redactar SEC01.2-RIESGOS-RESIDUALES.md y actualizar resultado real de SEC01-IMPLEMENTACION.md; verificar enlaces/diff y registrar límites de pruebas.


## Punto de recuperaci?n D ? cierre
- A, B, C y D completadas; informe SEC01.2-RIESGOS-RESIDUALES.md creado y SEC01-IMPLEMENTACION.md actualizado sin borrar historial.
- Lectura de informes completada por secciones tras truncamiento inicial. Consultados adem?s configuraci?n Next/TypeScript/Prisma, schema (cabecera), lib/prisma.ts, admin/layout/page, API productos, lib/api-identity.ts por referencias, helper de im?genes, paquetes instalados y sourcemap del widget.
- Consultas p?blicas: ambos GHSA; manifiesto Prisma tag 6.19.3; documentaci?n Next Cloudinary y gu?a Prisma 7. Registro por shell fall? por red; web registro/manifiesto Cloudinary fall? y versiones Prisma devolvi? 403. No se presume existencia ni ausencia absoluta de parche posterior.
- Confirmado: dos versiones en rangos afectados. No demostrado: explotaci?n p?blica. No aceptado: riesgo residual.
- Pruebas funcionales, lint/typecheck y build no repetidos en auditor?a documental; 104 tests aprobados son antecedente SEC01.1. Verificaci?n documental final: enlaces locales y diff.
- Pr?xima acci?n exacta: decisi?n del usuario seg?n secci?n C del informe; si autoriza implementar, verificar candidato/alcance antes de modificar. SEC01.2 completa con l?mites documentados; SEC01 pendiente.
