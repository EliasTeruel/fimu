> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

﻿# SEC01.3 — Estado recuperable

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: 25/10/2026, America/Cayenne.
Fase actual: **7 completada; fases 0–7 finalizadas**. Archivo creado antes de modificar código y actualizado por checkpoints. Estado vigente: implementación local completada; riesgo Prisma aceptado temporalmente; pendiente staging y autorización independiente de publicación.

## Autorización y restricciones
Usuario autoriza aceptación temporal Prisma hasta revisión 08/11/2026, reemplazo local del widget Cloudinary, retiro de dependencia tras pruebas y QA. No npm audit, producción, credenciales reales, migraciones reales, commit/push/deploy ni E01. No retirar next-cloudinary antes de aprobar pruebas del reemplazo.

## Completado
Reconstrucción/baseline, aceptación Prisma, contrato/tests previos, wrapper, pruebas con dependencia instalada, retiro, regresión y build, cierre. Se preservaron cambios previos del usuario. Evidencia completa en SEC01.3-IMPLEMENTACION.md y output/sec013.

## Pendiente
Solo acciones posteriores fuera de esta ejecución: staging con cuenta/configuración de prueba autorizada; comprobación de controles del CI remoto por mantenedor; revisión Prisma el 08/11/2026; publicación con autorización independiente. No reinstalar ni repetir uninstall.

## Evidencia y comandos
Git status/diff exitosos; lectura opcional de este archivo antes de crearlo devolvió exit 1 por inexistencia. Baseline histórico SEC01.1: 94+10 pruebas y 33 páginas, no resultados actuales.

## Archivos modificados
app/admin/page.tsx; nuevos app/components/CloudinaryUploadWidget.tsx, lib/cloudinary-upload-widget.ts, lib/cloudinary-upload-options.ts; package.json y package-lock.json; tests/sec013-cloudinary.spec.cjs y config; runner, harness e integridad sec013 en docs/audits/sec01-tools; documentación SEC01.3 y resumen SEC01. Logs y respaldos en output/sec013. Ningún endpoint ni esquema modificado.

## Decisiones, riesgos y bloqueos
Pruebas actuales: lint 0 errores/5 warnings, typecheck, 94 tests y 17 UI, generate y build 33/33: exit 0. npm ls exit 0. Ocho paquetes retirados sin cambios de versión restantes; Zod 4.6.7 tooling conservado. Integridad de 84 archivos raíz/copia comprobada. Sin bloqueo local. Persisten integración real de Cloudinary/preset/CSP, controles remotos CI y deepmerge afectado temporalmente aceptado. Fallos intermedios y sus resoluciones se conservan debajo.

## Próxima acción exacta
Leer SEC01.3-IMPLEMENTACION.md y definir validación independiente de staging. No ejecutar cambios productivos ni E01. Las instrucciones de próxima acción en checkpoints inferiores son históricas, ya completadas.

## Checkpoint 0 y 1
Fase 0 completada. Baseline histórico y tests existentes verificados: authorization, reservas*, sec01-catalogo, sec01-dependencies y sec011-hooks (10 UI). Lecturas E00/SEC01/SEC01.2 disponibles en contexto y relectura dirigida del estado/cierre; configuración y flujos inspeccionados. Git preservado. Respaldos package/lock/admin guardados en output/sec013 antes de implementación.
Fase 1 completada: SEC01.3-ACEPTACION-PRISMA.md registra autorización del usuario, responsable y revisión 08/11/2026. CI remoto, recursos y política de secretos no atestados; sin cambios de infraestructura. Config versionada y sin HTTP; no invocación CLI en app/lib observada.
Fase 2 en curso: contrato escrito en SEC01.3-CONTRATO-CLOUDINARY.md; falta preparar tests/harness antes de sustituir. Próxima acción: preparar pruebas reproducibles y wrapper local. No se ha retirado dependencia.

## Checkpoint fase 2 completada
Contrato y pruebas preparadas ANTES del wrapper: SEC01.3-CONTRATO-CLOUDINARY.md, tests/sec013-cloudinary.spec.cjs, tests/sec013-playwright.config.cjs y docs/audits/sec01-tools/sec013-harness.txt. Aún no ejecutadas: import local previsto no existe todavía. Mock responde script oficial y red externa; no uploads reales. Se detectó que agregarImagen verifica duplicados fuera del updater: revisar ante eventos múltiples sin ampliar alcance.
Próxima acción exacta: implementar loader/wrapper tipados, mantener opciones; ejecutar pruebas antes de uninstall. Documentación oficial Cloudinary consultada y accesible.

## Checkpoint fase 3 — implementación preparada
Wrapper y loader creados; opciones extraídas sin cambio; admin usa botón local con loading/error/reintento. Dependencia sigue instalada. TypeScript pasó tras renombrar backup a .txt (el backup .tsx había entrado en include global y fallado por imports relativos). Primer intento de edición por shell falló por quoting sin modificar admin; repetido correctamente. Lint detectó refs en render-prop: reemplazado por botón propio reutilizable, sin supresión. Próxima acción: runner aislado y pruebas de fase 4; aún no retirar dependencia.

## Checkpoint fases 3 y 4 completadas
Componente local integrado. Opciones extraídas preservadas, callback externo validado a URL HTTPS y eventos tardíos descartados. Lint global exit 0 (5 warnings previos), TypeScript exit 0; security 44/44, reservas 44/44, catálogo 3/3, dependencias 3/3 exit 0. Browser: 10 regresiones anteriores + 7 Cloudinary = 17/17 exit 0, antes de retirar dependencia. Evidencia output/sec013/*.sec013.log/result.json y browser.pre-removal.json/log.
Fallos intermedios: selectores de fixture confundían alert de Next con propio y nombre Actualizar Producto (real: Actualizar). Corregidos, log browser.fixture-errors.log preservado. Primera fixture no interceptaba /_next/image, que intentó resolver URLs sintéticas y falló; corregida para responder imágenes localmente sin pasar al servidor. No credenciales, archivos ni datos reales. JSON Playwright inicialmente quedó en tests/output/sec013: copia preservada y ruta del reporter corregida a absoluta.
Fase 5 autorizada por 17/17: próximo paso comprobar ausencia imports activos y npm uninstall next-cloudinary --offline --ignore-scripts --no-audit --no-fund, inspeccionar diff y árbol. No aplicar audit ni actualizaciones colaterales.

## Checkpoint fase 5 completada
npm uninstall next-cloudinary --offline --ignore-scripts --no-audit --no-fund: exit 0, 8 paquetes retirados. output/sec013/dependency-removal.json: sin versiones/entradas restantes cambiadas, sin paquetes añadidos; desaparecen next-cloudinary, url-loader y su Zod 3.25.76 del lock y del filesystem. Zod 4.6.7 de tooling permanece; deepmerge 7.1.5 permanece aceptado temporalmente. npm ls --all --json exit 0, sin dependencias inválidas. Búsqueda app/lib/scripts sin consumidores retirados.
Siguiente fase 6: sincronizar copia aislada y podar dependencias con lock final; repetir UI/QA y generate/build sin rutas fixture. Servidor propio detenido (Ctrl-C, exit 1 esperado de parada). No modificar instalación raíz adicionalmente.

## Checkpoint fase 6 — regresión aprobada, build pendiente
Tras retiro, prune offline de copia aislada exit 0 (8 paquetes), lock SHA-256 coincide con raíz. Lint exit 0 (5 warnings previos); typecheck exit 0; 94 tests anteriores y 17 UI (10 anteriores + 7 nuevas) exit 0. Evidencia final output/sec013/browser.results.json y logs por modo. Total hasta aquí: 111 pruebas, sin sumar controles estáticos.
Servidor propio detenido antes de cleanup. Fixtures sec011/sec013 retiradas por runner; caché generado .next de copia aislada eliminado tras verificar ruta absoluta para evitar tipos de páginas temporales. Root .next intacto. Próximo paso exacto: prisma generate aislado y build habitual aislado; si falla red conservar log y reintentar únicamente build con mismas variables sintéticas.

## Checkpoint build ambiental
prisma generate aislado exit 0. Build habitual aislado exit 1 por descargas bloqueadas de Google Fonts (Inter/Pacifico/Black Ops One), no por compilación del wrapper. Logs preservados en isolated-build.font-network.*. Próxima acción: reintentar mismo runner build con red ampliada únicamente para fuentes públicas, entorno sintético idéntico. No cambiar fuentes ni dependencias para eludir el fallo.

## Checkpoint fase 6 completada
Build reintentado con acceso a fuentes públicas: exit 0, 33/33 páginas. Prisma generate exit 0. No fixtures en build. Fallo ambiental previo conservado. npm ls exit 0; todas las pruebas/regresiones aprobadas (111). sec013-integrity.cjs verifica fuentes raíz/copia, lock idéntico, eliminación efectiva de 8 paquetes en ambas instalaciones, resultados exit 0 y ausencia de páginas temporales. Runner reforzado para rechazar ambas fixtures en build y cualquier archivo .env en copia aislada.
Próxima acción exacta: crear informe SEC01.3-IMPLEMENTACION.md, actualizar resumen SEC01 y estado, verificar enlaces/diff; dejar pendiente staging y publicación independiente.

## Checkpoint fase 7 completada
SEC01.3-IMPLEMENTACION.md creado; resumen SEC01 actualizado con estado vigente y referencias. Aceptación Prisma expresa hasta revisión 08/11/2026. Resultado: implementación local completada, pendiente staging/publicación independiente. Se preservan los registros históricos. Reporte JSON mal ubicado trasladado a output/sec013/browser.mislocated.json; no se borraron evidencias ajenas.
Estado final de comandos: 111 pruebas, lint/typecheck/generate/build/npm ls e integridad exit 0; build 33/33. Fallo inicial de build por fuentes y fixtures intermedias conservados, resueltos. Validación documental y de whitespace registrada en output/sec013/final-verification.json. No fixtures públicas ni servidor propio pendiente.
