# Ejecución de la reorganización documental de FIMU

13/12/2026 · Repositorio fimu2025 · HEAD local `9adcf0519789c22bc72257280e87e96c0acbbe54`

**Completada para iniciar la auditoría del árbol local.** Se aplicaron las 27 ediciones aprobadas, incluidas las cuatro consolidaciones. Se trasladó un documento, se retiraron cinco y se ajustaron seis informes de la misma carpeta para mantener el contexto, los enlaces y la fecha de corte. Ninguna operación del plan quedó pendiente.

## Inicio para Claude

Leer en orden [CONTEXTO-PARA-CLAUDE.md](CONTEXTO-PARA-CLAUDE.md), [AGENTS.md](../../AGENTS.md) y [docs/RESERVAS.md](../../docs/RESERVAS.md). Elegir las demás lecturas por módulo en el [índice](README.md). Antes de ejecutar pruebas, consultar OPERACION y las instrucciones del ejecutor correspondiente. Usar las auditorías antiguas como antecedentes con fecha y alcance.

El código local y los manifiestos definen lo implementado en esta copia. La habilitación explícita de WhatsApp no acredita entregas reales. Las comprobaciones y el build de r1 y los 431 tests de r3 pertenecen a ejecuciones distintas. Siguen abiertos, entre otros, la vinculación de perfiles A17-01 y la renovación repetida A17-02. A17-04 tiene alcance parcial. El candidato aprobado, el despliegue efectivo, los proveedores y la recuperación productiva siguen sin verificar.

## Plan ejecutado

- C1. CONTINUIDAD queda como acceso breve. README de docs reúne el estado local, PENDIENTES y la ficha 003 conservan prioridades y aplazamiento de entornos. OPERACION concentra precauciones.

- C2. MEJORAS conserva la cronología, las decisiones y los experimentos descartados. Las evidencias siguen en las auditorías de cada etapa, sin sumar corridas.

- C3. CANDIDATO-Y-RECUPERACION remite a DESPLIEGUE-Y-RECUPERACION. RC03 conserva los antecedentes de r15 y la recuperación ensayada de r12.

- C4. TIPOGRAFIAS conserva la configuración y el mantenimiento. E02-CIERRE conserva la migración y reversión históricas. La procedencia y licencias se consultan en app/fonts.

- E06. `docs/audits/E06-ESTADO.md` → `docs/archivo/auditorias/E06-ESTADO.md`. Se identificó como histórico y se adaptaron sus enlaces y los de sus consumidores.

## Bajas y conservación de contenido

- D1 · `docs/archivo/raiz/QUICKSTART.md` — El README histórico conserva la instalación. PROYECTO y OPERACION sustituyen el arranque genérico.

- D2 · `docs/archivo/raiz/EMPEZAR-AQUI.md` — El README histórico y DEPLOY conservan antecedentes. Se descartaron ejemplos ficticios y el supuesto de obtener permisos de administrador por registro.

- D3 · `docs/archivo/raiz/RESUMEN.md` — El README histórico conserva el diseño inicial. PROYECTO y MEJORAS cubren la evolución. Se descartaron cifras y declaraciones de entrega sin prueba.

- D4 · `docs/archivo/raiz/CHECKLIST.md` — Antes de retirarlo se guardaron y cotejaron seis escenarios en docs/PRUEBAS-MANUALES.md. Quedan pendientes de ejecución. Los criterios transversales se mantienen en la matriz y OPERACION.

- D5 · `docs/audits/E00-TYPECHECK.log` — Log vacío de cero bytes sin seguimiento en Git. El cierre E00 conserva el resultado atribuido al registro histórico y explicita la falta de contenido.

Los cuatro primeros estaban en HEAD. Las menciones históricas a sus nombres no son instrucciones para abrirlos. El análisis de sustitutos y referencias originales queda en PROPUESTA-LIMPIEZA.md. No se comprobaron consumidores externos ni rutas construidas dinámicamente.

### Condiciones transferidas desde CHECKLIST

- M1 · Crear un producto con nombre, descripción, precio, stock e imagen. Comprobar vista previa, guardado, tabla y ficha pública.

- M2 · Editar campos y verificar persistencia y visibilidad tras recargar. Confirmar la eliminación de un producto sintético y comprobar su ausencia en tabla y catálogo.

- M3 · Probar contraseñas no coincidentes, registro válido, mensaje y confirmación de correo si está configurada. La cuenta común no obtiene rol administrativo.

- M4 · Probar login inválido y válido, redirección y cierre de sesión. Comprobar denegación a invitado y cuenta común, acceso del administrador autorizado y regreso a la tienda.

- M5 · Revisar grilla, precios, stock, imágenes, navegación y tabla administrativa en escritorio, tableta y móvil (1920×1080, 768×1024 y 375×667).

- M6 · En entorno aislado crear tres productos, subir una imagen por producto, editar uno y eliminar otro. Cerrar sesión, revisar el catálogo público e intentar entrar en administración sin sesión.

## Respaldo y cambios previos

Antes de escribir se revisó Git y se verificó el respaldo local `output/respaldo-docs-20261213.json.gz` con SHA-256 `e96f1df4dc8b18dfd6d158e68994d28e6a45638fcb106cfdce1b7066d85b5dfc`. El control automático rechazó la copia íntegra por las URL de ejemplo de los tutoriales. Para evitar duplicarlas se guardaron 36 originales UTF-8 y referencias a cuatro objetos de Git. El respaldo depende de conservar esos objetos locales. Se comprobó la reconstrucción de las 40 entradas por SHA-256.

Para recuperar en una carpeta separada, descomprimir gzip y leer el JSON. Escribir docs por ruta relativa en UTF-8 sin añadir saltos. Para cada entrada de gitRefs, obtener el blob con git cat-file blob usando oid. Sustituir cada salto LF o CRLF en orden por CRLF si crlf en esa posición es verdadero y por LF en caso contrario. Guardar en la ruta p. Comparar cada archivo con hashes antes de usarlo. Para volver al árbol anterior, tener en cuenta la ruta de origen de E06 y separar del original el acta y el destino nuevos.

Estado inicial según git status --short -uall. Las 22 entradas permanecen en el árbol. Nueve conservan idénticos bytes. Los seis documentos con cambios rastreados, el informe de seguridad y seis informes locales recibieron ediciones sobre su versión de trabajo, conservada en el respaldo. No se sustituyeron por las versiones de HEAD.

```text
 M app/api/notificaciones/whatsapp/route.ts
 M docs/CONTINUIDAD.md
 M docs/MEJORAS.md
 M docs/OPERACION.md
 M docs/PENDIENTES.md
 M docs/issues/002-integraciones-proveedores.md
 M docs/issues/004-ci-y-dependencias.md
 M package-lock.json
 M package.json
 M tests/e052-modal-accessibility.test.cjs
 M tests/issue017/probes.test.cjs
?? docs/audits/SEGURIDAD-20261212.md
?? docs/audits/VALIDACION-20261212.md
?? informes/2026-12-12-estado-general/INFORME-GENERAL.md
?? informes/2026-12-12-reorganizacion-documental/CONTEXTO-PARA-CLAUDE.md
?? informes/2026-12-12-reorganizacion-documental/DOCUMENTACION-OBSOLETA.md
?? informes/2026-12-12-reorganizacion-documental/GUIA-DE-DOCUMENTACION.md
?? informes/2026-12-12-reorganizacion-documental/INVENTARIO-DOCUMENTAL.md
?? informes/2026-12-12-reorganizacion-documental/PROPUESTA-LIMPIEZA.md
?? informes/2026-12-12-reorganizacion-documental/README.md
?? informes/2026-12-12-reorganizacion-documental/RESUMEN-EJECUTIVO.md
?? tests/whatsapp-disabled.test.cjs

```

## Validación y límites

- Comparación SHA-256 de 424 rutas de partida. Coinciden 385 y las 33 modificadas son Markdown. Las seis salidas corresponden a E06 y D1–D5. Altas documentales limitadas al destino E06 y a `informes/2026-12-12-reorganizacion-documental/EJECUCION.md`. Respaldo auxiliar fuera del conjunto.

- Sin cambios propios de código, tests ejecutables, configuración, dependencias, esquemas ni migraciones. HEAD y área de preparación sin cambios. git diff --check sin errores. Sin commit ni push.

- Se verificaron 3778 enlaces relativos Markdown en 153 documentos, incluidos cinco fragmentos. Sin destinos rotos. Se verificaron package.json, docs/audits y los ocho SKILL.md correspondientes a AGENTS.md. No se consultaron enlaces externos.

- Se excluyeron metadatos Git, dependencias instaladas, salidas, copias auxiliares, directorios generados y rutas sensibles. No se ejecutaron lint, typecheck, tests ni build en esta intervención documental. No se accedió a producción ni a proveedores.

- Las 392 rutas del manifiesto review-20261212-r2 coincidían antes de editar. Ahora difieren 32 entradas documentales. El manifiesto y la copia permanecen intactos. Para auditar los textos actualizados usar este árbol y registrar su estado, pues HEAD por sí solo tampoco incluye los cambios locales.

## 27 documentos editados en el orden del plan

- `README.md`
- `docs/README.md`
- `docs/PROYECTO.md`
- `docs/OPERACION.md`
- `docs/PENDIENTES.md`
- `docs/PRUEBAS-MANUALES.md`
- `docs/DESPLIEGUE-Y-RECUPERACION.md`
- `docs/INVENTARIO.md`
- `docs/issues/001-destino-y-recuperacion.md`
- `docs/issues/002-integraciones-proveedores.md`
- `docs/issues/004-ci-y-dependencias.md`
- `docs/issues/017-abuso-seguridad.md`
- `docs/issues/021-renovar-candidato.md`
- `tests/issue017/README.md`
- `docs/audits/SEGURIDAD-20261212.md`
- `docs/audits/README.md`
- `docs/CONTINUIDAD.md`
- `docs/MEJORAS.md`
- `docs/CANDIDATO-Y-RECUPERACION.md`
- `docs/referencias/TIPOGRAFIAS.md`
- `docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md`
- `docs/audits/E02-CIERRE.md`
- `docs/archivo/auditorias/E06-ANALISIS.md`
- `docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md`
- `docs/audits/E06-IMPLEMENTACION.md`
- `docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md`
- `docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md`

## Seis informes ajustados

- `informes/2026-12-12-reorganizacion-documental/CONTEXTO-PARA-CLAUDE.md`
- `informes/2026-12-12-reorganizacion-documental/DOCUMENTACION-OBSOLETA.md`
- `informes/2026-12-12-reorganizacion-documental/INVENTARIO-DOCUMENTAL.md`
- `informes/2026-12-12-reorganizacion-documental/PROPUESTA-LIMPIEZA.md`
- `informes/2026-12-12-reorganizacion-documental/README.md`
- `informes/2026-12-12-reorganizacion-documental/RESUMEN-EJECUTIVO.md`

## Entradas del manifiesto r2 que difieren o fueron retiradas

- `README.md`
- `docs/CANDIDATO-Y-RECUPERACION.md`
- `docs/CONTINUIDAD.md`
- `docs/DESPLIEGUE-Y-RECUPERACION.md`
- `docs/INVENTARIO.md`
- `docs/MEJORAS.md`
- `docs/OPERACION.md`
- `docs/PENDIENTES.md`
- `docs/PROYECTO.md`
- `docs/PRUEBAS-MANUALES.md`
- `docs/README.md`
- `docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md`
- `docs/archivo/auditorias/E06-ANALISIS.md`
- `docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md`
- `docs/archivo/raiz/CHECKLIST.md`
- `docs/archivo/raiz/EMPEZAR-AQUI.md`
- `docs/archivo/raiz/QUICKSTART.md`
- `docs/archivo/raiz/RESUMEN.md`
- `docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md`
- `docs/audits/E02-CIERRE.md`
- `docs/audits/E06-ESTADO.md`
- `docs/audits/E06-IMPLEMENTACION.md`
- `docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md`
- `docs/audits/README.md`
- `docs/audits/SEGURIDAD-20261212.md`
- `docs/issues/001-destino-y-recuperacion.md`
- `docs/issues/002-integraciones-proveedores.md`
- `docs/issues/004-ci-y-dependencias.md`
- `docs/issues/017-abuso-seguridad.md`
- `docs/issues/021-renovar-candidato.md`
- `docs/referencias/TIPOGRAFIAS.md`
- `tests/issue017/README.md`

## 385 rutas conservadas sin cambios dentro del conjunto comparado

- `.agents/skills/code-review/SKILL.md`
- `.agents/skills/database-api/SKILL.md`
- `.agents/skills/ecommerce-business/SKILL.md`
- `.agents/skills/nextjs-architecture/SKILL.md`
- `.agents/skills/security-audit/SKILL.md`
- `.agents/skills/seo-performance/SKILL.md`
- `.agents/skills/testing-qa/SKILL.md`
- `.agents/skills/ux-ui-audit/SKILL.md`
- `.github/instructions/instrucciones.instructions.md`
- `.gitignore`
- `AGENTS.md`
- `app/accesorios/page.tsx`
- `app/admin/layout.tsx`
- `app/admin/page.tsx`
- `app/admin/ventas/page.tsx`
- `app/api/carrito/count/route.ts`
- `app/api/carrito/estado/[id]/route.ts`
- `app/api/carrito/migrar/route.ts`
- `app/api/carrito/route.ts`
- `app/api/carrito/[id]/route.ts`
- `app/api/configuracion/categorias/route.ts`
- `app/api/configuracion/reservas/publico/route.ts`
- `app/api/configuracion/reservas/route.ts`
- `app/api/cron/reservas/route.ts`
- `app/api/notificaciones/whatsapp/route.ts`
- `app/api/productos/publico/route.ts`
- `app/api/productos/route.ts`
- `app/api/productos/[id]/disponibilidad/route.ts`
- `app/api/productos/[id]/route.ts`
- `app/api/sesion/route.ts`
- `app/api/test-db/route.ts`
- `app/api/usuarios/route.ts`
- `app/api/usuarios/[id]/route.ts`
- `app/api/ventas/cancelar/route.ts`
- `app/api/ventas/confirmar/route.ts`
- `app/api/ventas/disponible/route.ts`
- `app/api/ventas/expirar/route.ts`
- `app/api/ventas/marcar-vendido/route.ts`
- `app/api/ventas/pausar/route.ts`
- `app/api/ventas/regularizar/route.ts`
- `app/api/ventas/reservar/route.ts`
- `app/carrito/page.tsx`
- `app/como-comprar/page.tsx`
- `app/components/Alert.tsx`
- `app/components/CloudinaryUploadWidget.tsx`
- `app/components/Confirm.tsx`
- `app/components/ContactoModal.tsx`
- `app/components/ImageEditor.tsx`
- `app/components/ImageEditorLoader.tsx`
- `app/components/LoadingScreen.tsx`
- `app/components/MantenimientoScreen.tsx`
- `app/components/Navbar.tsx`
- `app/components/ProductoCard.tsx`
- `app/components/ProductoGrid.tsx`
- `app/components/ProductoModal.tsx`
- `app/components/ProductoSkeleton.tsx`
- `app/components/ReservaClock.tsx`
- `app/components/ReservaConfig.tsx`
- `app/components/ReservaConfigLoader.tsx`
- `app/components/ReservaPolicySummary.tsx`
- `app/components/Spinner.tsx`
- `app/contexts/AuthContext.tsx`
- `app/favicon.ico`
- `app/fonts/inter/Inter-variable.ttf`
- `app/fonts/inter/OFL.txt`
- `app/fonts/manrope/Manrope-variable.ttf`
- `app/fonts/manrope/OFL.txt`
- `app/fonts/pacifico/OFL.txt`
- `app/fonts/pacifico/Pacifico-Regular.ttf`
- `app/fonts/README.md`
- `app/fonts.ts`
- `app/globals.css`
- `app/hooks/useCatalogo.ts`
- `app/hooks/useNativeDialog.ts`
- `app/layout.tsx`
- `app/login/page.tsx`
- `app/page.tsx`
- `app/perfil/page.tsx`
- `app/preguntas-frecuentes/page.tsx`
- `app/registro/page.tsx`
- `docs/archivo/auditorias/2026-10-23-E00-rendimiento-ux.md`
- `docs/archivo/auditorias/CONTINUIDAD-20261130.md`
- `docs/archivo/auditorias/E00-DEPENDENCIAS-INVENTARIO.md`
- `docs/archivo/auditorias/E00-LIGHTHOUSE-RESUMEN.md`
- `docs/archivo/auditorias/E00-PLAYWRIGHT-RESUMEN.md`
- `docs/archivo/auditorias/E00-SEGURIDAD-DEPENDENCIAS.md`
- `docs/archivo/auditorias/E01-ANALISIS.md`
- `docs/archivo/auditorias/E01-ESTADO.md`
- `docs/archivo/auditorias/E02-ANALISIS.md`
- `docs/archivo/auditorias/E02-CONTINUIDAD.md`
- `docs/archivo/auditorias/E02-ESTADO.md`
- `docs/archivo/auditorias/E02-IMPLEMENTACION.md`
- `docs/archivo/auditorias/E03-ANALISIS.md`
- `docs/archivo/auditorias/E03-ESTADO.md`
- `docs/archivo/auditorias/E03-LABORATORIO.md`
- `docs/archivo/auditorias/E04-ANALISIS.md`
- `docs/archivo/auditorias/E04-BASELINE.md`
- `docs/archivo/auditorias/E04-ESTADO.md`
- `docs/archivo/auditorias/E05-ESTADO.md`
- `docs/archivo/auditorias/E05-VALIDACION-20261201.md`
- `docs/archivo/auditorias/SEC01-ESTADO-PENDIENTE.md`
- `docs/archivo/auditorias/SEC01-IMPLEMENTACION.md`
- `docs/archivo/auditorias/SEC01.2-ESTADO.md`
- `docs/archivo/auditorias/SEC01.2-RIESGOS-RESIDUALES.md`
- `docs/archivo/auditorias/SEC01.3-ACEPTACION-PRISMA.md`
- `docs/archivo/auditorias/SEC01.3-ESTADO.md`
- `docs/archivo/auditorias/SEC01.3-IMPLEMENTACION.md`
- `docs/archivo/auditorias/SEC01.4-ESTADO.md`
- `docs/archivo/auditorias/SEC01.4-PLAN-ENTORNOS.md`
- `docs/archivo/auditorias/SEC015-REVISION-PRISMA-20261202.md`
- `docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md`
- `docs/archivo/raiz/BUGFIX-CRONOMETRO.md`
- `docs/archivo/raiz/CARRITO-USUARIO.md`
- `docs/archivo/raiz/COMPONENTES-REUTILIZABLES.md`
- `docs/archivo/raiz/DEPLOY.md`
- `docs/archivo/raiz/EDITOR-IMAGENES.md`
- `docs/archivo/raiz/FLUJO-MULTI-CLIENTE.md`
- `docs/archivo/raiz/NOTIFICACIONES-WHATSAPP.md`
- `docs/archivo/raiz/PAGOS-MERCADOPAGO.md`
- `docs/archivo/raiz/README.md`
- `docs/archivo/raiz/RESERVAS-30MIN.md`
- `docs/archivo/raiz/TIPOGRAFIAS.md`
- `docs/archivo/raiz/TROUBLESHOOTING.md`
- `docs/archivo/raiz/VERIFICAR-RESTRICCIONES.md`
- `docs/archivo/README.md`
- `docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md`
- `docs/archivo/seguimiento/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md`
- `docs/archivo/seguimiento/CHECKLIST-CONFIGURACION-RESERVAS.md`
- `docs/archivo/seguimiento/CHECKLIST-PRUEBAS-MANUALES.md`
- `docs/archivo/seguimiento/CONFIGURACION-RESERVAS-OPERACION.md`
- `docs/archivo/seguimiento/FIMU-LAB-DOCKER-POSTGRES-ACTUALIZADO-20261029.md`
- `docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md`
- `docs/archivo/seguimiento/PROMPT-CONFIGURACION-RESERVAS.md`
- `docs/archivo/seguimiento/PROMPT-CONTINUIDAD-IA-FIMU-ACTUALIZADO-20261029.txt`
- `docs/archivo/seguimiento/RENDIMIENTO-MEDICIONES.md`
- `docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md`
- `docs/audits/DOC01-CONSOLIDACION-20261204.md`
- `docs/audits/DOC02-ISSUES-20261205.md`
- `docs/audits/E00-BUILD.log`
- `docs/audits/E00-DEPENDENCIAS-EXTRAIDO.json`
- `docs/audits/E00-FILES-BEFORE.json`
- `docs/audits/E00-LIGHTHOUSE-EXTRAIDO.json`
- `docs/audits/E00-LINT.log`
- `docs/audits/E00-NEXT-BUILD.log`
- `docs/audits/E00-NEXT-WEBPACK.log`
- `docs/audits/E00-RESERVAS-TESTS.log`
- `docs/audits/E00-SECURITY-TESTS.log`
- `docs/audits/e00-tools/analyze-inputs.py`
- `docs/audits/e00-tools/browser-diagnostics.cjs`
- `docs/audits/e00-tools/build-isolated.cjs`
- `docs/audits/e00-tools/dependency-inventory.py`
- `docs/audits/e00-tools/summarize-browser.py`
- `docs/audits/e00-tools/verify-artifacts.py`
- `docs/audits/E00-VERIFICACION-FINAL.json`
- `docs/audits/E01-IMPLEMENTACION.md`
- `docs/audits/E024-S-2026-10-27.md`
- `docs/audits/E034-PRISMA-20261201.md`
- `docs/audits/E034-RENDIMIENTO-20261201.md`
- `docs/audits/E034-SQL-20261201.md`
- `docs/audits/E035-IMAGENES-20261204.md`
- `docs/audits/E04-DOCKER-20261202.md`
- `docs/audits/E041-EDITOR-ADMIN-20261204.md`
- `docs/audits/E042-RESERVA-CONFIG-20261204.md`
- `docs/audits/E05-DOCKER-20261201.md`
- `docs/audits/E05-IMPLEMENTACION.md`
- `docs/audits/e05-tools/docker-browser.cjs`
- `docs/audits/e05-tools/docker-diagnose.cjs`
- `docs/audits/e05-tools/docker-integration.cjs`
- `docs/audits/e05-tools/docker-run.cjs`
- `docs/audits/e05-tools/no-network.cjs`
- `docs/audits/e05-tools/run-docker.ps1`
- `docs/audits/e05-tools/validate.cjs`
- `docs/audits/E071-PRIMERA-CARGA-20261204.md`
- `docs/audits/E081-MIDDLEWARE-PUBLICO-20261205.md`
- `docs/audits/E082-AUTH-PROVIDER-20261205.md`
- `docs/audits/ISSUE005-EVIDENCIA-20261205.json`
- `docs/audits/ISSUE005-INDICES-20261205.md`
- `docs/audits/ISSUE006-CRON-20261205.md`
- `docs/audits/ISSUE006-EVIDENCIA-20261205.json`
- `docs/audits/ISSUE017-ABUSO-20261205.md`
- `docs/audits/ISSUE017-EVIDENCIA-20261205.json`
- `docs/audits/lighthouse/fimu2025-desktop-1.json`
- `docs/audits/lighthouse/fimu2025-desktop-2.json`
- `docs/audits/lighthouse/fimu2025-desktop-3.json`
- `docs/audits/lighthouse/fimu2025-mobile-1.json`
- `docs/audits/lighthouse/fimu2025-mobile-2.json`
- `docs/audits/lighthouse/fimu2025-mobile-3.json`
- `docs/audits/npm-audit-production-2026-10-23.json`
- `docs/audits/OP01-RECUPERACION-OPERATIVA-20261204.md`
- `docs/audits/OP02-DEV-CLEAN-20261205.md`
- `docs/audits/RC01-VERSION-REVISABLE-20261203.md`
- `docs/audits/RC02-GUARDADO-ADMIN-20261204.md`
- `docs/audits/sec01-tools/browser-fixtures.js`
- `docs/audits/sec01-tools/e01-harness.txt`
- `docs/audits/sec01-tools/e01-integrity.cjs`
- `docs/audits/sec01-tools/e021-build-guard.cjs`
- `docs/audits/sec01-tools/e06-network-guard.cjs`
- `docs/audits/sec01-tools/http-smoke.cjs`
- `docs/audits/sec01-tools/recovery-verify.cjs`
- `docs/audits/sec01-tools/sec011-harness.txt`
- `docs/audits/sec01-tools/sec013-harness.txt`
- `docs/audits/sec01-tools/sec013-integrity.cjs`
- `docs/audits/sec01-tools/validate-isolated.cjs`
- `docs/audits/sec01-tools/verify-e01.cjs`
- `docs/audits/sec01-tools/verify-e021.cjs`
- `docs/audits/sec01-tools/verify-e06.cjs`
- `docs/audits/sec01-tools/verify-e062-layout.cjs`
- `docs/audits/sec01-tools/verify-e062.cjs`
- `docs/audits/sec01-tools/verify-e063-layout.cjs`
- `docs/audits/sec01-tools/verify-e063.cjs`
- `docs/audits/sec01-tools/verify-e064-layout.cjs`
- `docs/audits/sec01-tools/verify-e064.cjs`
- `docs/audits/sec01-tools/verify-e065-layout.cjs`
- `docs/audits/sec01-tools/verify-e065.cjs`
- `docs/audits/sec01-tools/verify-eslint.cjs`
- `docs/audits/sec01-tools/verify-sec013.cjs`
- `docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md`
- `docs/audits/SEC016-PRISMA7-20261203.md`
- `docs/audits/SEC017-INSTALACION-WINDOWS-20261203.md`
- `docs/audits/VALIDACION-20261212.md`
- `docs/issues/003-separacion-entornos.md`
- `docs/issues/005-indice-imagenes.md`
- `docs/issues/006-cron-y-reservas.md`
- `docs/issues/007-recorridos-manuales.md`
- `docs/issues/008-e07-primera-carga.md`
- `docs/issues/009-e08-auth-servidor.md`
- `docs/issues/010-guardado-idempotente.md`
- `docs/issues/011-diagnosticos-deuda.md`
- `docs/issues/012-otros-costos-frontend.md`
- `docs/issues/013-dinero-pedidos-pagos.md`
- `docs/issues/014-inventario-concurrencia.md`
- `docs/issues/015-observabilidad.md`
- `docs/issues/016-privacidad-trazabilidad.md`
- `docs/issues/018-seo-descubrimiento.md`
- `docs/issues/019-conversion-venta.md`
- `docs/issues/020-accesibilidad-integral.md`
- `docs/issues/README.md`
- `docs/referencias/README.md`
- `docs/RESERVAS.md`
- `eslint.config.mjs`
- `informes/2026-12-12-estado-general/INFORME-GENERAL.md`
- `informes/2026-12-12-reorganizacion-documental/GUIA-DE-DOCUMENTACION.md`
- `lib/api-identity.ts`
- `lib/auth-session-sync.ts`
- `lib/auth.ts`
- `lib/catalogo-publico.ts`
- `lib/catalogo-response.ts`
- `lib/cloudinary-upload-options.ts`
- `lib/cloudinary-upload-widget.ts`
- `lib/cloudinary-utils.ts`
- `lib/prisma-adapter.cjs`
- `lib/prisma.ts`
- `lib/reserva-notifications.ts`
- `lib/reserva-policy.ts`
- `lib/reserva-service.ts`
- `lib/session.ts`
- `lib/supabase/client.ts`
- `lib/supabase/middleware.ts`
- `lib/supabase/server.ts`
- `middleware.ts`
- `next-env.d.ts`
- `next.config.ts`
- `npm-audit.json`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `prisma/migrations/add_categoria.sql`
- `prisma/migrations/add_configuracion_categorias.sql`
- `prisma/migrations/add_configuracion_reservas.sql`
- `prisma/migrations/add_indexes.sql`
- `prisma/migrations/add_pausa_reserva.sql`
- `prisma/migrations/add_performance_indexes.sql`
- `prisma/migrations/add_reservado_por_fields.sql`
- `prisma/migrations/remove_carrito_unique.sql`
- `prisma/schema.prisma`
- `prisma.config.ts`
- `public/file.svg`
- `public/globe.svg`
- `public/next.svg`
- `public/product-placeholder.svg`
- `public/vercel.svg`
- `public/window.svg`
- `scripts/activar-cron-reservas-supabase.sql`
- `scripts/apply-reservas-migration.cjs`
- `scripts/check-reservas-migration.cjs`
- `scripts/configure-reservas-cron.cjs`
- `scripts/prepare-review.cjs`
- `scripts/reservas-worker.cjs`
- `scripts/verify-environment.cjs`
- `tests/admin-save.test.cjs`
- `tests/authorization.test.cjs`
- `tests/cloudinary-utils.test.cjs`
- `tests/e01-catalogo.spec.cjs`
- `tests/e01-playwright.config.cjs`
- `tests/e021-contracts.test.cjs`
- `tests/e021-images.config.cjs`
- `tests/e021-images.spec.cjs`
- `tests/e022b-product-card.test.cjs`
- `tests/e022c-product-card.test.cjs`
- `tests/e023a-product-modal.test.cjs`
- `tests/e023b-product-modal.test.cjs`
- `tests/e024-integration.config.cjs`
- `tests/e024-integration.spec.cjs`
- `tests/e032-catalogo-contract.test.cjs`
- `tests/e033-catalogo-query.test.cjs`
- `tests/e034/benchmark-fixtures.sql`
- `tests/e034/benchmark-report.cjs`
- `tests/e034/benchmark-run.cjs`
- `tests/e034/prepare.cjs`
- `tests/e034/prisma-lab.cjs`
- `tests/e034/prisma-run.cjs`
- `tests/e034/sql-contract.template.sql`
- `tests/e034/start-postgres.sh`
- `tests/e035/baseline-helper.ts`
- `tests/e035/benchmark-run.cjs`
- `tests/e035/integration.cjs`
- `tests/e035/lab.cjs`
- `tests/e035-images.test.cjs`
- `tests/e04/chromium.cjs`
- `tests/e04/chunks.cjs`
- `tests/e04/lab.cjs`
- `tests/e04/measure.cjs`
- `tests/e04/README.md`
- `tests/e04/report.cjs`
- `tests/e04/run.cjs`
- `tests/e041/compare.cjs`
- `tests/e041/lab.cjs`
- `tests/e041/measure.cjs`
- `tests/e041/run.cjs`
- `tests/e042/compare.cjs`
- `tests/e042/lab.cjs`
- `tests/e042/measure.cjs`
- `tests/e042/README.md`
- `tests/e042/run.cjs`
- `tests/e051-modal-polling.test.cjs`
- `tests/e052-modal-accessibility.test.cjs`
- `tests/e053-modal-routes.test.cjs`
- `tests/e054-cart-cookie.test.cjs`
- `tests/e06-layout.spec.cjs`
- `tests/e06-playwright.config.cjs`
- `tests/e062-e01.config.cjs`
- `tests/e062-layout.config.cjs`
- `tests/e063-e01.config.cjs`
- `tests/e063-layout.config.cjs`
- `tests/e063-skeleton.spec.cjs`
- `tests/e064-a11y.spec.cjs`
- `tests/e064-e01.config.cjs`
- `tests/e064-layout.config.cjs`
- `tests/e065-e01.config.cjs`
- `tests/e065-layout.config.cjs`
- `tests/e071/lab.cjs`
- `tests/e071/playwright.config.cjs`
- `tests/e071/README.md`
- `tests/e071/run.cjs`
- `tests/e071-initial-catalog.test.cjs`
- `tests/e081-middleware.test.cjs`
- `tests/e082-auth-state.test.cjs`
- `tests/fixtures/e03-catalogo.cjs`
- `tests/helpers.cjs`
- `tests/issue017/probes.test.cjs`
- `tests/issue017/run.cjs`
- `tests/prepare-review.test.cjs`
- `tests/prisma7/adapter.test.cjs`
- `tests/prisma7/download.cjs`
- `tests/prisma7/install.cjs`
- `tests/prisma7/integration.cjs`
- `tests/prisma7/lab.cjs`
- `tests/prisma7/prepare.cjs`
- `tests/prisma7/prisma-adapter.cjs`
- `tests/prisma7/reservations.cjs`
- `tests/reservas-extremos.test.cjs`
- `tests/reservas-migration.test.cjs`
- `tests/reservas.test.cjs`
- `tests/review/README.md`
- `tests/review/run.cjs`
- `tests/sec01-catalogo.test.cjs`
- `tests/sec01-dependencies.test.cjs`
- `tests/sec011-hooks.spec.cjs`
- `tests/sec011-playwright.config.cjs`
- `tests/sec013-cloudinary.spec.cjs`
- `tests/sec013-playwright.config.cjs`
- `tests/sec015-prisma-review.cjs`
- `tests/whatsapp-disabled.test.cjs`
- `tsconfig.json`
- `tsconfig.tsbuildinfo`
