> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01 — Implementación y cierre de recuperación

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: **24/10/2026, America/Cayenne**. Rama `main`; HEAD permanece `8466df03105677fe4b4a14b3fe4fdaded3fccf20`.

**Estado actual (25/10/2026): Implementación local completada; riesgo Prisma aceptado temporalmente; pendiente validación de staging y autorización independiente de publicación.** SEC01.3 eliminó next-cloudinary/url-loader y su Zod 3.25.76 tras probar el wrapper local. ESLint, TypeScript, 111 pruebas y build aislado de 33 páginas pasan. Deepmerge-ts 7.1.5 permanece afectado y aceptado expresamente por el usuario para CLI/configuración/build, con revisión el 08/11/2026; controles de CI remoto todavía requieren verificación del mantenedor. Véase [implementación SEC01.3](SEC01.3-IMPLEMENTACION.md) y [aceptación Prisma](SEC01.3-ACEPTACION-PRISMA.md). No hubo npm audit nuevo, commits, push, deploy, migraciones reales ni avance a E01. La tienda publicada no fue actualizada. Las secciones inferiores conservan el historial y sus pendientes tal como se registraron entonces; el estado vigente es este párrafo y SEC01.3.

## Recuperación y alcance realizado

La [fotografía inicial](SEC01-ESTADO-PENDIENTE.md) se reconstruyó sin modificar archivos. El manifiesto y lock ya pedían Next/eslint-config-next 16.4.3, pero la raíz ejecutaba Next 16.0.7 y la instalación aislada estaba incompleta. Se preservaron respaldos y evidencia anteriores; no se consideraron aprobadas pruebas solo por menciones en informes.

Se completó la instalación existente, se resolvieron transitivas dentro de rangos compatibles y se actualizaron juntos Prisma CLI/cliente a 6.19.3 para obtener Effect corregido sin migrar a Prisma 7. No se aplicó `npm audit fix --force`, overrides de major, downgrade Cloudinary, dependencias funcionales nuevas ni refactor de aplicación. Los paquetes nuevos del lock son transitivas exigidas por los parches de sus propietarios.

El diff funcional de manifiesto atribuible a SEC01 sigue siendo Next y eslint-config-next. Las altas de @axe-core/playwright, @playwright/test y web-vitals son anteriores y se preservan. El lock final incorpora los parches adicionales. La prueba `tests/sec01-catalogo.test.cjs` y las herramientas originales SEC01 ya existían al retomar.

Cambios de esta recuperación: `package-lock.json`; nuevos `tests/sec01-dependencies.test.cjs` y `docs/audits/sec01-tools/recovery-verify.cjs`; corrección de expectativa en `http-smoke.cjs`; los dos informes solicitados y evidencia en `output/sec01`. No se cambió app/lib, esquema, migraciones, middleware, configuración productiva ni los documentos previos de reservas.

## Versiones antes y después

Antes = respaldos `package*.before.json` y node_modules observado al recuperar. Después = lock y paquetes **efectivamente instalados** tanto en raíz como en copia aislada; no solo versiones declaradas. [Verificación íntegra](../../../output/sec01/integrity.recovery.json).

| Paquete/cadena | Antes | Después | Resultado |
|---|---|---|---|
| next | 16.0.7 | **16.4.3** | Selección previa preservada, instalación completada |
| eslint-config-next | 16.0.3 | **16.4.3** | Instalada; nuevas reglas revelan incompatibilidad de lint |
| react / react-dom | 19.2.0 | **19.2.0** | Sin cambio; compatible con peers declarados de Next |
| prisma / @prisma/client / @prisma/config | 6.19.0 | **6.19.3** | CLI y cliente coordinados y regenerados; sin DB |
| sharp | 0.34.5 | **0.35.5** | Nativo verificado con conversión local benigna |
| axios ← twilio 5.10.6 | 1.13.2 | **1.20.0** | Twilio directo se conserva |
| follow-redirects | 1.15.11 | **1.16.1** | Dentro del rango del propietario |
| form-data | 4.0.5 | **4.0.6** | Parche |
| qs | 6.14.0 | **6.16.1** | Serialización Twilio verificada con adapter en memoria |
| jws | 3.2.2 | **3.2.3** | Firma válida/alterada verificadas con jsonwebtoken |
| ws ← Supabase 2.81.1 | 8.18.3 | **8.22.0** | SDK directo se conserva; sin sesión Realtime real |
| effect ← @prisma/config | 3.18.4 | **3.21.0** | Actualización soportada por Prisma 6.19.3 |
| defu | 6.1.4 | **6.1.7** | Dentro de rangos de configuración |
| deepmerge-ts | 7.1.5 | **7.1.5** | Pendiente; propietario sigue fijándolo |
| postcss | 8.4.31 bajo Next / 8.5.6 raíz | **8.5.23** | Se elimina la copia antigua de Next |
| nanoid | 3.3.11 | **3.3.20** | Actualización de cadena CSS |
| source-map-js | 1.2.1 | **1.2.2** | Parche |
| zod de Cloudinary | 3.25.76 | **3.25.76** | Pendiente; requiere revisión de cambio mayor |
| zod de tooling | 4.1.12 | **4.6.7** | Separado de la copia Zod 3 |
| next-cloudinary / url-loader | 6.17.5 / 5.10.4 | **Sin cambio** | Última 6.19.3 consultada conserva url-loader 5.10.4/Zod 3; actualizarla no resuelve el aviso |

Tooling compatible adicional: @humanfs/node 0.16.7→0.16.8; ajv 6.12.6→6.15.0; brace-expansion 1.1.12→1.1.21; flatted 3.3.3→3.4.4; js-yaml 4.1.1→4.3.2; minimatch 3.1.2→3.1.5; picomatch 4.0.3→4.0.7 bajo tinyglobby. La actualización previa de Next ya había ajustado Babel, TypeScript-ESLint y otras transitivas. El [inventario completo de cambios](../../../output/sec01/offline-comparison.recovery.json) distingue antes, estado recuperado y final.

Node **22.19.0**. npm en PATH **11.1.0** para resolución/instalación raíz; el runner usa npm **10.9.3** instalado junto a Node para scripts y `ci` aislado. Ambos aceptaron el lock; `npm ls --all` final devuelve **0**, sin dependencias inválidas. No se añadió script typecheck: se ejecutó el compilador local directamente.

## Vulnerabilidades corregidas y pendientes

**Límite esencial:** no se obtuvo un audit nuevo final. La consulta de producción se intentó y falló por red restringida; al solicitar acceso, la revisión automática rechazó `npm audit` porque envía nombres/versiones del árbol privado al registro público. El usuario respondió explícitamente: **«No; usar los informes existentes»**. La consulta queda descartada por esa decisión, no pendiente de permiso; no volver a solicitarla ni enviar el árbol por un mecanismo alternativo. Las consultas de metadatos públicos y descargas sin audit anteriores sí fueron permitidas. Usar informes existentes no implica aceptar automáticamente los riesgos residuales ni aprobar SEC01.

Por eso se compararon **localmente** todas las instancias del lock final con los rangos y GHSA del audit guardado antes de SEC01. Esa comparación es evidencia de corrección de **avisos conocidos**, no una consulta actualizada ni garantía de ausencia de avisos nuevos. [Datos y GHSA por paquete](../../../output/sec01/offline-comparison.recovery.json).

| Estado de evidencia | Resultado |
|---|---|
| Audit producción previo guardado | 19 paquetes afectados: 1 crítico, 16 altos, 2 moderados |
| Audit candidato interrumpido, guardado antes de esta recuperación | 15 paquetes: 0 críticos, 13 altos, 2 moderados; describía el lock, no instalación completada |
| Comparación local final contra rangos anteriores | **13 paquetes dejan los rangos conocidos**, incluidos Next/sharp/axios; **6 conservan coincidencias altas** propagadas desde 2 cadenas |
| Audit producción y completo actualizado | **No ejecutado por decisión del usuario**; usar informes existentes y no presentar conteos offline como resultado de npm actual |

Corregidos frente a evidencia guardada: next, sharp, axios, jws, ws, effect, defu, follow-redirects, form-data, qs, postcss, nanoid y source-map-js. Next 16.4.3 queda fuera de los rangos guardados de GHSA-p293-qw3h-jr36, GHSA-2xp9-vwfh-vxw4, GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr, GHSA-8h8q-6873-q5fj y GHSA-26hh-7cqf-hhc6, entre otros registrados. Sharp 0.35.5 incluye el parche del [aviso oficial de librsvg](https://github.com/lovell/sharp/security/advisories/GHSA-wq5f-xc86-pv6w). Se corroboró la [publicación oficial Next 16.4.3](https://github.com/vercel/next.js/releases/tag/v16.4.3). No se ejecutaron exploits ni se atestó la instalación del despliegue.

| Prioridad / cadena pendiente | Evidencia | Impacto y aplicabilidad | Remediación / esfuerzo / aceptación |
|---|---|---|---|
| P2, alta en inventario: deepmerge-ts 7.1.5 → @prisma/config → prisma | GHSA-ggr8-5vv4-36mx, rango <8.0.0; @prisma/config 6.19.3 sigue fijando 7.1.5 | DoS con objetos cíclicos en ambas ramas. Cadena de configuración/CLI, sin entrada pública hacia ese merge demostrada. No equivale a bypass de autorización de Prisma | Parche soportado del propietario o evaluación específica de major. No forzar deepmerge 8 bajo dependencia exacta 7.1.5. Esfuerzo medio; build/regeneración/tests y audit nuevos. Riesgo residual requiere aceptación explícita si se difiere |
| P2, alta en inventario: zod 3.25.76 → url-loader → next-cloudinary | GHSA-mrhx-c7xc-m3w5, rango <4.6.6. Última Cloudinary 6 consultada conserva cadena Zod 3 | Agotamiento por acumulación de errores ante entradas grandes. Widget en administración, sin endpoint público de parseo libre demostrado por E00. No declarar inalcanzable todo el paquete | Actualización soportada de cadena compatible con Zod 4 o evaluación de reemplazo/major. No aceptar downgrade 5.19.0 automáticamente. Esfuerzo medio/alto; upload/transformaciones en staging y audit. Requiere resolver o aceptar riesgo residual |

Las seis coincidencias son `prisma`, `@prisma/config`, `deepmerge-ts`, `next-cloudinary`, `@cloudinary-util/url-loader` y `zod`: no seis vulnerabilidades independientes. Prisma/config aparecen en producción según clasificación npm previa aunque su ruta relevante sea tooling. Se preserva la distinción entre presencia, aplicabilidad potencial y explotación demostrada.

## Pruebas y resultados reproducibles de la recuperación anterior

Runner: `node docs/audits/sec01-tools/recovery-verify.cjs <modo>`. Cada modo conserva log y `*.recovery.result.json` con comando, inicio/fin y exit. El entorno permite solo variables de sistema seleccionadas y valores sintéticos; no hereda credenciales de servicios. No usa .env real.

| Control | Resultado | Evidencia |
|---|---|---|
| `tsc --noEmit --incremental false` | **Pasa, exit 0** | [typecheck](../../../output/sec01/typecheck.recovery.log) |
| `npm run lint` | **Falla, exit 1: 10 errores, 5 warnings** | [lint](../../../output/sec01/lint.recovery.log), desglose debajo |
| `npm run test:security` | **44/44, exit 0** | [seguridad](../../../output/sec01/security.recovery.log) |
| `npm run test:reservas` | **44/44, exit 0** | [reservas](../../../output/sec01/reservas.recovery.log); PGlite en memoria, ninguna migración real |
| `node --test tests/sec01-catalogo.test.cjs` | **3/3, exit 0** | [catálogo](../../../output/sec01/catalogo.recovery.log) |
| `node --test tests/sec01-dependencies.test.cjs` | **3/3, exit 0** | [transitivas](../../../output/sec01/dependencies.recovery.log); Twilio/qs/Axios sin red, JWS y sharp nativo |
| Prisma generate raíz, config temporal explícita y sintética | **Pasa, cliente 6.19.3** | [generate](../../../output/sec01/generate-root.recovery.log); motor descargado con red autorizada |
| `npm ci --ignore-scripts --no-audit` en copia aislada | **Pasa, exit 0; 452 paquetes** | [instalación](../../../output/sec01/isolated-install.recovery.log); lock sin cambios |
| `npm run build` aislado: `prisma generate && next build` | **Pasa, exit 0; Next 16.4.3/Turbopack; 33/33 páginas** | [build](../../../output/sec01/isolated-build.recovery.log); con Prisma regenerado, no junction ni fallback webpack |
| `node docs/audits/sec01-tools/http-smoke.cjs` | **13/13, exit 0** | [HTTP](../../../output/sec01/http-smoke.recovery.log), [resultados](../../../output/sec01/http-smoke.json) |
| Playwright CLI / Chrome local | **Recorrido sintético verificado** | [resultado](../../../output/sec01/browser.recovery.json), [captura del carrito](../../../output/playwright/sec01-recovery-carrito.png) |
| `npm ls --all --json` | **Exit 0** | [árbol instalado](../../../output/sec01/npm-ls.recovery.json) |
| Audit producción | **Intento inicial bloqueado; no reintentar por decisión del usuario** | [fallo de red](../../../output/sec01/audit-production.recovered.json); rechazo automático y respuesta explícita «No; usar los informes existentes» |
| ESLint de scripts/test nuevos y smoke corregido | **Exit 0** | Comando sobre recovery-verify.cjs, http-smoke.cjs y sec01-dependencies.test.cjs; no se afirma lint global aprobado |
| `git diff --check` e integridad | **Pasan** | [integridad](../../../output/sec01/integrity.recovery.json); solo advertencias CRLF previas |

Total de suites de negocio/contrato/dependencias: **94 tests**. Son comprobaciones distintas de los 13 controles HTTP y la inspección UI; no se inflan los totales mezclando métodos. Los mocks de las suites existentes no prueban por sí solos internals de Next; el build/HTTP/UI aportan cobertura adicional.

**Corrección del smoke heredado:** esperaba 401 en GET /api/productos, pero el código sin cambios permite lectura pública con campos saneados y consulta DB. Con DB sintética desconectada devuelve 500. Se preservó [el intento fallido](../../../output/sec01/http-smoke.incorrect-get-expectation.log) y se corrigió únicamente la prueba para verificar POST /api/productos protegido con 401. No se cambió la API ni se convirtió el 500 en un éxito esperado. La lectura pública se valida con los tests de catálogo/redacción existentes, no contra DB real.

HTTP verifica cuatro páginas, RSC, bootstrap/reuso de cookie HttpOnly/Secure/SameSite, redirección admin, APIs protegidas y rechazo de identidad falsificada. UI verifica ficha, imagen cargada, alta de carrito sin registro, total, confirmación de eliminación, estado vacío de accesorios y error de login simulado. El login genera el 400 previsto por la fixture; no es un fallo de autenticación productiva observado. No se probó una cuenta real ni un pago/reserva real.

El build solo advierte que la convención middleware está deprecada. Su migración a proxy no se inició. La copia aislada usa fuentes idénticas y **el mismo SHA-256 de lock** que la raíz; servicios en 127.0.0.1:9 y notificaciones deshabilitadas. Los primeros intentos de generate/build fallaron por red del sandbox; se conservan en `*.network-blocked.log` y el reintento autorizado pasó. No reapareció EPERM de Prisma ni la incompatibilidad de junction de E00.

## Incompatibilidad de lint detectada en la recuperación anterior

Se detuvo la corrección de aplicación asociada al detectar nuevas reglas de eslint-config-next/react-hooks. **No se suprimieron reglas ni se refactorizaron efectos para conseguir un resultado verde.**

| Ubicación | Hallazgo del nuevo lint | Clasificación |
|---|---|---|
| `.backups/verify-reservas-cron.cjs:1,2` | 2 imports require prohibidos | Fallos anteriores, backup preservado |
| `app/admin/ventas/page.tsx:118,119,120` | Referencias a callbacks antes de declaración | 3 errores react-hooks/immutability nuevos respecto al log previo |
| `app/carrito/page.tsx:137` | Referencia antes de declaración | 1 error react-hooks/immutability nuevo |
| `app/carrito/page.tsx:158` | Memoización existente incompatible con análisis | 1 error react-hooks/preserve-manual-memoization nuevo |
| `app/components/ProductoModal.tsx:45,67` | setState síncrono dentro de efecto | 2 errores react-hooks/set-state-in-effect nuevos |
| `app/components/ReservaConfig.tsx:28` | setState desde reload invocado en efecto | 1 error react-hooks/set-state-in-effect nuevo |

Warnings: imagen de ImageEditor y variable options del middleware ya existían; Navbar añade aviso de navegación vía location, y la fixture browser heredada produce dos avisos de expresión/global. Los **8 errores nuevos son una regresión del control de calidad frente al baseline**, no evidencia por sí mismos de una regresión funcional causada por Next. Fuentes intactas, TypeScript/build y smoke pasan. Se requiere una corrección acotada y validada o una decisión explícita sobre la política de lint antes de aprobar.

Riesgos no cerrados: comportamiento con credenciales reales Supabase/Twilio/Cloudinary; upload administrativo; plataforma nativa Linux de despliegue; cobertura visual móvil completa; avisos nuevos no contenidos en el audit guardado. El smoke benigno de sharp no demuestra resistencia a payloads maliciosos. La ausencia de regresiones en el recorrido probado no certifica todos los flujos.

## Integridad y qué falta para aprobar

La comparación final contra las **213 entradas** del manifiesto previo (incluye rutas equivalentes) sigue mostrando solo package.json y package-lock.json modificados entre esos archivos. Se preservan cambios previos en .gitignore, documentación y dependencias de herramientas. No hay cambios staged ni de HEAD. [Registro final](../../../output/sec01/integrity.recovery.json).

El servidor y Chrome creados para estas pruebas fueron cerrados; 127.0.0.1:3101 dejó de responder. No se terminaron servidores o procesos del usuario. La copia `.next-sec01-validation` queda como artefacto local ignorado. **El `.next` de la raíz no fue reconstruido y no debe confundirse con el build validado**; antes de usar `npm start` o publicar, generar un artefacto con el lock final y el entorno elegido. La instalación raíz sí está actualizada y su cliente Prisma regenerado.

Pendientes de aprobación, en orden:

1. Evaluar el cierre con los informes existentes y la comparación local de GHSA, conforme a la decisión del usuario. No ejecutar un audit nuevo ni mantener una solicitud de autorización abierta. La ausencia de información sobre avisos posteriores sigue siendo una limitación de la evaluación.
2. **Completado en SEC01.1:** los 8 errores nuevos están corregidos, la exclusión específica de backups mantiene intacto el respaldo y las validaciones pasan. Ver la sección siguiente; las cinco advertencias restantes son previas y no bloquean el comando.
3. Resolver las cadenas Zod/deepmerge-ts con una solución soportada o registrar una aceptación explícita y justificada de riesgo residual. No aplicar a ciegas Prisma 7, deepmerge 8 ni downgrade Cloudinary.
4. Antes de una autorización de publicación independiente, verificar artefacto/configuración efectivos del destino, build reproducible con su entorno y regresiones de integración en staging. No se conoce el commit desplegado ni el modo del optimizador administrado; el sitio público no fue actualizado por este trabajo.

Próxima decisión para cerrar SEC01: definir el tratamiento de las cadenas residuales usando la evidencia existente. No hay autorización de audit pendiente. **SEC01 no se considera completa ni habilita SEC01.2/E01 por este cierre.** Los respaldos `output/sec01/package.before.json` y `package-lock.before.json` conservan el baseline anterior a SEC01 con los cambios previos del usuario; cualquier rollback debe ser específico y separado, nunca un reset general del árbol.

## SEC01.1 — Correcciones de ESLint

Fecha: **24/10/2026, America/Cayenne**. Alcance autorizado: los cuatro componentes indicados, exclusión de `.backups` en ESLint y pruebas/documentación de regresión. Skills aplicados: nextjs-architecture, code-review, testing-qa y playwright. **SEC01.1 completa**, con resultados verificados. No se actualizaron dependencias.

### Estado recuperado y causas

Se releyó AGENTS.md, el cierre E00 y los informes SEC01; se revisaron Git, las cinco diferencias, configuración y versiones reales. El [lint inicial de los componentes](../../../output/sec011/lint.before.json) registra los ocho errores de SEC01. Las modificaciones de ventas, modal, configuración y exclusión de backups estaban preparadas, pero no validadas globalmente. El carrito contenía una duplicación accidental de una edición interrumpida y no compilaba. Se conservó el archivo interrumpido en `output/sec011/carrito.interrupted.txt`; antes de retirar su sufijo duplicado se verificó que la primera copia coincidiera con el original más los dos cambios previstos. No se restauró el árbol ni se sobrescribieron cambios del usuario.

| Archivo | Problema y causa | Corrección y orden de ejecución |
|---|---|---|
| `app/admin/ventas/page.tsx` | Tres callbacks usados desde un efecto antes de declararlos; dependencia suprimida anteriormente | Callbacks declarados antes del efecto, `useCallback` con dependencias completas y cliente Supabase estable mediante inicialización de estado. Se retiró la supresión existente de exhaustive-deps. Se conserva verificar usuario/rol → cargar productos/carritos → comprobar expiración → polling cada 10 s |
| `app/carrito/page.tsx` | Callback usado antes de declararlo y memoización que el analizador no preservaba | `cargarCarrito` se declara antes del efecto de identidad, conserva useCallback con sessionId/cliente estable y pasa a ser una dependencia explícita. Se retiró la supresión existente. La lectura asíncrona devuelve datos; sus callbacks then/catch/finally aplican estado y mantienen la promesa esperable por las acciones |
| `app/components/ProductoModal.tsx` | Dos efectos copiaban props/resetearon estado de forma síncrona después del render | Se ajusta el estado del propio componente durante render **solo cuando cambia la referencia de producto o isOpen**, con una guarda que converge. Al cambiar ID se restablecen imagen, carga y pertenencia al carrito antes de confirmar hijos. El polling conserva frecuencia y cleanup; no modifica la guarda de props |
| `app/components/ReservaConfig.tsx` | El efecto inicial llamaba a reload, que fijaba busy/error/message antes de esperar red | busy comienza en true. La carga inicial lee mediante `readPolicy` y actualiza estado al completar la promesa; aborta y descarta resultados al desmontarse. La recarga por botón conserva sus estados síncronos de evento. populate es estable y el efecto declara su dependencia |
| `eslint.config.mjs` | Dos errores históricos en un script de respaldo eran analizados junto al código activo | Exclusión global específica **`.backups/**`**, sin cambiar reglas. Directorio de respaldos ya ignorado por Git y ajeno al runtime. El respaldo original queda idéntico por SHA-256 |

Tras reparar el orden del carrito, ESLint pudo analizar su callback y señaló además `set-state-in-effect` por la ruta catch/finally que podía alcanzarse antes de la primera suspensión. La separación lectura → callbacks de resultado resuelve ese diagnóstico adicional sin timers artificiales, sin supresiones y sin retirar la memoización. El resultado individual final es [cero errores en los cuatro componentes](../../../output/sec011/lint.components.json).

El modal conserva el comportamiento de cambio de props y reapertura sin moverlo a un efecto posterior. El ajuste guardado se basa en el patrón de [ajuste de estado al cambiar props de React](https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes). No es una excepción de ESLint. Se evita además que respuestas tardías de detalle/carrito sobrescriban la nueva selección mediante AbortController y comprobación de cancelación después de leer la respuesta. Se ordena una copia de imágenes para no mutar el array recibido en props. No se cambiaron diseño, accesibilidad, categorías, endpoints ni política de reservas.

En ventas se mantienen **dos lecturas iniciales de productos**: una para mostrar datos y otra tras la comprobación existente de vencimientos. No se confundieron con un bucle ni se rediseñó esa coordinación dentro de SEC01.1. Las pruebas verifican una comprobación de vencimientos y un solo intervalo posterior, y que un render del padre no repita las operaciones. El carrito mantiene la migración lógica de invitado a cuenta únicamente cuando corresponde; en pruebas esa API está simulada y no ejecuta migraciones reales.

### Validación ejecutada

Herramienta reproducible: `node docs/audits/sec01-tools/verify-eslint.cjs <modo>`. No ofrece instalación/actualización de dependencias. Usa variables sintéticas, conserva logs/resultados separados de SEC01 y no carga `.env` real. Los JSON `*.sec011.result.json` registran comando, timestamps y código de salida.

| Comando/control | Resultado | Exit | Evidencia |
|---|---|---:|---|
| `npm run lint` | **Pasa globalmente: 0 errores, 5 warnings previos** | 0 | [lint](../../../output/sec011/lint.sec011.log) |
| `tsc --noEmit --incremental false` | Pasa | 0 | [TypeScript](../../../output/sec011/typecheck.sec011.log) |
| `npm run test:security` | **44/44** | 0 | [seguridad](../../../output/sec011/security.sec011.log) |
| `npm run test:reservas` | **44/44**, incluyendo PGlite en memoria | 0 | [reservas](../../../output/sec011/reservas.sec011.log) |
| `node --test tests/sec01-catalogo.test.cjs` | **3/3** | 0 | [catálogo](../../../output/sec011/catalogo.sec011.log) |
| `node --test tests/sec01-dependencies.test.cjs` | **3/3** | 0 | [dependencias](../../../output/sec011/dependencies.sec011.log) |
| `npm run build` aislado, script habitual Prisma + Next/Turbopack | Pasa, **33/33 páginas**, sin ruta de pruebas | 0 | [build](../../../output/sec011/isolated-build.sec011.log) |
| Playwright, `tests/sec011-hooks.spec.cjs` | **10/10 regresiones UI**, Chrome local | 0 | [log](../../../output/sec011/browser.sec011.log), [resultados JSON](../../../output/sec011/browser.results.json) |
| Revisión del alcance efectivo de ESLint | Backup ignorado; componentes, scripts y tests activos siguen incluidos | 0 | [alcance](../../../output/sec011/eslint-scope.json) |
| Integridad de dependencias/respaldo y fuentes de la copia aislada | Sin cambios de package/lock/respaldo; fuentes iguales a las verificadas | 0 | [hashes](../../../output/sec011/integrity.json) |

**Las 94 pruebas anteriores siguen pasando**; las 10 de navegador son adicionales, total 104. No se presentan advertencias como errores resueltos: permanecen las cinco de ImageEditor, Navbar, middleware Supabase y la fixture browser anterior. No se alteraron archivos fuera del alcance para eliminarlas.

Las regresiones nuevas ejecutan los componentes reales sobre Next en desarrollo, incluido el ciclo adicional de setup/cleanup de efectos de React en desarrollo. Se comprueba estabilidad tras render/polling y no se interpreta una carga inicial cancelada de Strict Mode como una llamada productiva duplicada. Cubren:

1. Cambio de producto con galería en la segunda imagen, respuestas antiguas demoradas y nueva prop del mismo ID.
2. Polling del modal estable, detenido al cerrar/desmontar y restablecido al abrir.
3. Alta desde modal como invitado, lectura del carrito y eliminación confirmada sin login.
4. Migración de carrito de cuenta simulada que no se repite por cambios de estado/render.
5. Carga administrativa tras comprobar rol, intervalo único y cleanup al desmontar.
6. Rechazo de usuario sin rol admin antes de cargar ventas o comprobar vencimientos.
7. Carga inicial de configuración, edición, descarte y guardado solamente al enviar formulario.
8. Error inicial de configuración y recuperación mediante recarga explícita.
9. Fallo de red del carrito: termina loading y el siguiente poll recupera contenido sin bucle.
10. Desmontaje durante carga de configuración y nuevo montaje con valores vigentes.

### Aislamiento, fallos intermedios y límites

El build de producción se ejecuta sobre `.next-sec01-validation` con dependencias ya instaladas e idénticas, DB/Supabase sintéticos y notificaciones deshabilitadas. Los hashes comparan los cuatro componentes entre raíz y copia. La ruta `sec011-test` se prepara **solo dentro de esa copia ignorada** para las pruebas UI y se elimina al terminar; el runner impide un build productivo mientras esa ruta esté presente. No se añadió ninguna ruta de prueba a la aplicación raíz ni se modificaron sus controles administrativos.

Las APIs de carrito, configuración, productos y administración se interceptan en memoria; únicamente el bootstrap de sesión usa el servidor local real, sin DB. La autenticación administrativa es sintética y sirve para probar los efectos del componente. La autorización real de servidor continúa cubierta por las 44 pruebas de seguridad; no se afirma una prueba de integración con una cuenta real. No hubo reservas reales, mensajes, acceso a servicios de producción ni migraciones de datos.

Se detectaron y corrigieron los siguientes fallos durante el trabajo:

- **Edición incompleta propia:** duplicación accidental en carrito con error de parseo al retomar. Reparada antes de validar; no llegó a un build aprobado ni se publicó.
- **Fixtures nuevas incorrectas:** la primera corrida de navegador falló por usar localStorage donde Supabase SSR usa cookies, omitir revision en la política simulada y esperar que una prop persistiera pese a una respuesta inmediata del servidor simulado. Se corrigieron las fixtures según los contratos existentes, conservando [el log fallido](../../../output/sec011/browser.fixture-errors.log). Las corridas posteriores pasan. No se relajaron reglas de aplicación ni controles de acceso para que pasaran.
- **Tipos generados de la ruta temporal:** al repetir el build después de retirar la página de pruebas, `.next/dev/types/validator.ts` todavía la referenciaba y TypeScript terminó con exit 1. Se conservó [el fallo](../../../output/sec011/isolated-build.stale-types.log) y se eliminó únicamente `.next-sec01-validation/.next`, tras comprobar su ruta absoluta. Al reproducir UI → build, limpiar ese directorio generado después de `cleanup-ui`; no afecta fuentes ni el `.next` de la raíz.
- **Red para fuentes públicas:** el build limpio sin caché terminó con exit 1 al descargar Inter, Pacifico y Black Ops One desde Google Fonts en el entorno restringido. Se conservó [el fallo de red](../../../output/sec011/isolated-build.font-network.log) y se repitió el mismo build con acceso de red y las mismas variables sintéticas, sin modificar fuentes ni dependencias.

No se detectaron regresiones funcionales en los escenarios finales probados. El servidor de desarrollo emitió advertencias de descarga de fuentes bloqueada y usó fallback; el build de producción pasó. Sigue el aviso previo de convención middleware deprecada. El servidor de pruebas fue cerrado y la página temporal retirada. No se ejecutó audit por la decisión previa del usuario de usar los informes existentes.

### Cierre de SEC01.1 y pendientes de SEC01

Los ocho errores nuevos están corregidos; los dos errores del respaldo dejan de entrar en el análisis por una exclusión específica, no por editar el respaldo. ESLint global, TypeScript, 94 tests anteriores, 10 nuevas regresiones y build pasan con exit 0. **SEC01.1 está completa.**

Para cerrar SEC01 quedan las cadenas de avisos conocidos **Zod/Cloudinary** y **deepmerge-ts/Prisma**: solución soportada o aceptación explícita y justificada de sus riesgos residuales. La vigencia de la evaluación permanece limitada a los informes existentes por elección del usuario. Antes de publicar se mantienen las verificaciones del artefacto/configuración efectiva y de servicios en staging, con autorización independiente. No se avanzó a SEC01.2 ni E01; no hubo cambios de dependencias, migraciones, commit, push o deploy.


## SEC01.2 ? Resultado del an?lisis residual (25/10/2026)

Fases A?D documentadas en [riesgos residuales](SEC01.2-RIESGOS-RESIDUALES.md), con [estado recuperable](SEC01.2-ESTADO.md). Las menciones anteriores a SEC01.2 no iniciada describen el cierre hist?rico de SEC01.1.

Contin?an deepmerge-ts 7.1.5 y Zod 3.25.76 afectados por los dos GHSA conocidos. El primero participa de configuraci?n Prisma CLI/build; no se encontr? entrada p?blica al merge. El widget administrativo utiliza helpers que no parsean colecciones Zod; cat?logo/modal/carrito usan un helper propio. No se demostr? explotaci?n p?blica ni se certific? inalcanzabilidad absoluta.

Se propone aceptaci?n temporal expl?cita para Prisma con controles de configuraci?n/CI y evaluar sustituci?n del wrapper Cloudinary. No se identific? una actualizaci?n compatible corregida en la evidencia accesible; las consultas actuales de algunos metadatos p?blicos fallaron, por lo que debe revalidarse cualquier candidato antes de implementar. No aplicar overrides mayores ni asumir que Prisma 7 o Cloudinary mayor corrigen autom?ticamente.

No se modificaron dependencias ni c?digo funcional. No se repitieron lint, typecheck, tests o build en esta auditor?a documental; sus resultados aprobados anteriores pertenecen a SEC01.1. Se verificaron enlaces y formato de los documentos nuevos. No hay aceptaci?n de riesgo ni implementaci?n autorizada impl?citamente: **SEC01 permanece abierta**, sin aprobaci?n para publicar ni avance a E01.
