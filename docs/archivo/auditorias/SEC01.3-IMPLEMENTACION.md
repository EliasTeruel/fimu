> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01.3 — Remediación local y resultados

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: **25/10/2026, America/Cayenne**. Fases 0–7 completadas.

**Implementación local completada; riesgo Prisma aceptado temporalmente; pendiente validación de staging y autorización independiente de publicación.** La tienda publicada no fue actualizada. No se avanzó a E01.

## Alcance y archivos

Se sustituyó el único consumidor activo de next-cloudinary: el selector de imágenes de administración. La integración local conserva las opciones, el callback consumido por el formulario y los flujos de imágenes existentes/edición/persistencia. No se modificaron esquema, APIs, autenticación, catálogo, carrito ni reservas. Los cambios anteriores visibles en Git se preservaron.

| Archivo | Cambio |
|---|---|
| [app/admin/page.tsx](../../../app/admin/page.tsx) | Import y botón local; opciones extraídas; deshabilitado mientras carga o se sube una edición |
| [CloudinaryUploadWidget.tsx](../../../app/components/CloudinaryUploadWidget.tsx) | Componente cliente tipado, estado/error/reintento, instancia por montaje y descarte de callbacks tardíos |
| [cloudinary-upload-widget.ts](../../../lib/cloudinary-upload-widget.ts) | Loader compartido por documento; validación mínima de success y URL HTTPS |
| [cloudinary-upload-options.ts](../../../lib/cloudinary-upload-options.ts) | Opciones anteriores extraídas sin cambio de valores |
| [package.json](../../../package.json), [package-lock.json](../../../package-lock.json) | Retiro de next-cloudinary y siete entradas transitivas; ninguna dependencia añadida ni versión restante actualizada |
| [sec013-cloudinary.spec.cjs](../../../tests/sec013-cloudinary.spec.cjs), [config](../../../tests/sec013-playwright.config.cjs) | Siete pruebas UI nuevas y ejecución conjunta de las diez existentes en Chrome local |
| [harness](../../audits/sec01-tools/sec013-harness.txt), [runner](../../audits/sec01-tools/verify-sec013.cjs), [integridad](../../audits/sec01-tools/sec013-integrity.cjs) | Validación aislada, entorno sintético, logs independientes y comprobación reproducible de fuentes/lock |
| Documentación | [Contrato](../../audits/SEC01.3-CONTRATO-CLOUDINARY.md), [aceptación Prisma](SEC01.3-ACEPTACION-PRISMA.md), [estado](SEC01.3-ESTADO.md), este informe y actualización de SEC01 |

Respaldos previos específicos de esta fase: output/sec013/package.before.json, package-lock.before.json y admin.before.txt. No utilizar reset global para revertir: package/lock y otros archivos ya tenían trabajo anterior.

## Contrato anterior y nuevo

El wrapper anterior cargaba el script mediante next/script, preparaba opciones y llamaba al callback del widget. El nuevo loader carga la misma URL oficial una vez por documento, comparte la promesa entre montajes y conserva el script tras desmontar. Un fallo terminal retira el script fallido y permite reintento explícito; no se inicia una segunda carga mientras la primera siga pendiente. No accede a window/document durante la importación SSR.

La instancia se crea al pulsar el botón, se reutiliza al cerrar/reabrir y se destruye al desmontar. El cleanup maneja la promesa de destroy y marca la instancia como descartada antes de destruirla. El callback vigente se actualiza sin recrear el widget en cada render del formulario. No se incorporaron SDK, Zod ni otras dependencias.

Se preservan maxFiles=10, multiple, tamaño 10 MB, dimensiones 2000×2000, formatos jpg/jpeg/png/webp, fuentes local/url/camera, textos y paleta. Son restricciones del widget: **no equivalen a validación backend ni a cuota total de imágenes por producto**. No se inspeccionó el preset real. El formulario consume únicamente info.secure_url; el wrapper ahora comprueba evento/objeto/string y URL HTTPS sin credenciales embebidas y entrega solo ese dato. No almacena metadatos externos no consumidos.

Los errores de carga/subida se presentan con mensajes genéricos, sin mostrar el payload externo. Cancelación/cierre no añaden imágenes ni borran éxitos anteriores. El upload de imagen editada continúa usando el fetch multipart existente. Se probaron creación, múltiples éxitos, orden, imagen principal y conservación de id/posición al editar.

Las pruebas de handlers verifican 401/403 y que requireAdmin preceda consultas de negocio, junto con el layout administrativo. El harness permite montar el componente cliente solo dentro de la copia ignorada; **no sustituye autorización real ni se incluye en el build**. No se añadieron rutas al árbol raíz.

API oficial consultada antes de implementar: [guía del widget](https://cloudinary.com/documentation/upload_widget) y [referencia](https://cloudinary.com/documentation/upload_widget_reference). Staging debe verificar el comportamiento real del script administrado por Cloudinary, separado de los mocks locales.

## Tratamiento de los avisos conocidos

### Cloudinary/Zod: cadena eliminada localmente

Tras aprobar 17/17 pruebas de navegador con el reemplazo y la dependencia todavía instalada, se ejecutó:

```text
npm.cmd uninstall next-cloudinary --offline --ignore-scripts --no-audit --no-fund
```

Exit **0**, ocho entradas retiradas: next-cloudinary, @cloudinary-util/types, @cloudinary-util/url-loader, sus copias anidadas de util y Zod 3.25.76, @cloudinary-util/util raíz, @cloudinary/transformation-builder-sdk y @cloudinary/url-gen. [Comparación de lock/instalación](../../../output/sec013/dependency-removal.json). No hay imports activos en app/lib/scripts de los paquetes retirados. Se podó la copia aislada con npm prune offline/ignore-scripts/no-audit/no-fund, exit 0, y se comprobó igualdad de lockfiles.

**GHSA-mrhx-c7xc-m3w5 tratado mediante eliminación de esa cadena**, no mediante actualización ciega de Zod. Permanece Zod **4.6.7**, utilizado por eslint-config-next → eslint-plugin-react-hooks y zod-validation-error. Está fuera del rango <4.6.6 del aviso conocido en SEC01.2; no se afirma ausencia de otros avisos. npm ls --all --json devuelve **0**, sin dependencias inválidas. No se ejecutó npm audit ni se envió el árbol a servicios externos.

### Prisma: aceptación temporal autorizada

Permanece deepmerge-ts **7.1.5**, vía Prisma/config **6.19.3**, afectado por GHSA-ggr8-5vv4-36mx. [Aceptación expresa y controles](SEC01.3-ACEPTACION-PRISMA.md), responsable propietario/mantenedor FIMU, revisión **08/11/2026**, anticipada ante parche soportado, nueva entrada o incidente.

Verificado: configuración literal sin HTTP/ciclos observados, archivo versionado, ausencia de invocación del CLI en endpoints revisados y ejecución local aislada con variables sintéticas. Pendiente del mantenedor: protecciones de rama, cuotas/timeouts y política de secretos del CI remoto. El runner local añade timeout de 10 minutos a los comandos finitos; no equivale a una cuota de memoria o aislamiento del proveedor. No se cambiaron infraestructura ni permisos. La aceptación no comprende una futura ruta pública, no declara parcheado el paquete y no autoriza Prisma 7/overrides.

## Verificación ejecutada sobre el estado final

Runner: `node docs/audits/sec01-tools/verify-sec013.cjs <modo>`. Cada modo conserva log y JSON con comando, fecha UTC y exitCode en output/sec013. La tabla referencia los resultados actuales posteriores al retiro; las pruebas históricas SEC01.1 no se contaron como ejecución nueva.

| Control | Resultado / exit | Evidencia |
|---|---|---|
| npm run lint | 0 errores, 5 warnings previos / **0** | [log](../../../output/sec013/lint.sec013.log) |
| tsc --noEmit --incremental false | Aprobado / **0** | [log](../../../output/sec013/typecheck.sec013.log) |
| npm run test:security | **44/44**, incluye permisos servidor/layout / **0** | [log](../../../output/sec013/security.sec013.log) |
| npm run test:reservas | **44/44**, PGlite en memoria / **0** | [log](../../../output/sec013/reservas.sec013.log) |
| Tests SEC01 catálogo | **3/3** / **0** | [log](../../../output/sec013/catalogo.sec013.log) |
| Tests SEC01 dependencias | **3/3** / **0** | [log](../../../output/sec013/dependencies.sec013.log) |
| Chrome local, Playwright | **17/17: 10 SEC01.1 + 7 nuevas** / **0** | [log](../../../output/sec013/browser.sec013.log), [JSON](../../../output/sec013/browser.results.json) |
| prisma generate aislado | Cliente 6.19.3 generado / **0** | [log](../../../output/sec013/generate.sec013.log) |
| npm run build aislado | Prisma + Next/Turbopack, **33/33 páginas** / **0** | [log](../../../output/sec013/isolated-build.sec013.log) |
| npm ls --all --json | Sin árbol inválido / **0** | [log local](../../../output/sec013/tree.sec013.log) |
| Integridad | **84 archivos** raíz/copia iguales, lock idéntico, ocho paquetes ausentes en ambas instalaciones / **0** | [JSON](../../../output/sec013/integrity.json) |
| git diff --check / documentos | Sin errores de whitespace; enlaces locales verificados / **0** | [verificación](../../../output/sec013/final-verification.json) |

**111 pruebas aprobadas** (94 existentes + 17 UI). No se suman build, lint ni checks estáticos al total.

Las siete nuevas pruebas cubren: opciones/carga única/reapertura/desmontaje y callback tardío; fallo/reintento del script; desmontaje durante carga; cancelación/error y success inválido; edición de producto con múltiples archivos; creación con un archivo y cancelación; edición real de imagen en canvas con upload/persistencia simulados. La ruta de red de las fixtures responde el script, imágenes, optimizador y API en memoria, y aborta destinos no previstos; no sube archivos reales ni utiliza cuentas reales.

### Problemas intermedios y límites

- Un comando inicial de edición falló por quoting en PowerShell, sin editar admin. El backup .tsx entró en typecheck y falló por imports relativos; se renombró a .txt. Ninguno persistió en la validación final.
- ESLint detectó acceso potencial a refs mediante render-prop. Se sustituyó ese diseño por un botón propio, sin desactivar reglas.
- Primera corrida UI: tres fallos de fixture (alert del anunciador Next y nombre incorrecto del botón Actualizar). [Log conservado](../../../output/sec013/browser.fixture-errors.log). Se corrigieron selectores contra la UI real, sin relajar condiciones.
- La primera fixture dejaba pasar /_next/image: el optimizador intentó resolver URLs sintéticas de Cloudinary y devolvió 500. La fixture final intercepta también ese endpoint y usa un PNG generado localmente. No hubo archivos subidos, datos de clientes ni credenciales reales; no se presenta la primera corrida como aislamiento completo.
- JSON del primer reporter quedó bajo tests/output; se preservó en output/sec013 y se corrigió a ruta absoluta.
- Build limpio inicial: **exit 1** por red bloqueada hacia Google Fonts. [Log](../../../output/sec013/isolated-build.font-network.log) y resultado preservados; mismo comando/entorno con acceso a fuentes públicas pasó. No se cambiaron tipografías ni fuentes de aplicación.
- Siguen los cinco warnings previos de lint y el aviso de middleware deprecado. El script remoto/preset/CSP, carga desde cámara/URL y experiencia real del proveedor requieren staging autorizado; mocks no los certifican.
- API existente no replica límites del widget; UI de guardado existente no comprueba response.ok. Son límites preexistentes documentados en el contrato, fuera de esta sustitución; no se declaran corregidos.

La copia aislada excluye .env, usa DB/Supabase en 127.0.0.1:9 y notificaciones deshabilitadas. El runner rechaza .env y páginas fixture antes del build. Se retiraron ambas páginas temporales y se detuvo el servidor propio. El `.next` raíz no se reconstruyó: no confundirlo con el artefacto validado en `.next-sec01-validation`.

## Próximo paso exacto

Solicitar/definir una validación independiente en staging con configuración no productiva del proveedor: apertura, selección local/URL/cámara, límites del preset, errores, edición y persistencia con cuenta de pruebas autorizada; comprobar controles pendientes de CI. No ejecutar ahora. Mantener revisión Prisma el 08/11/2026 y antes si cambia exposición. Publicar exige autorización independiente y artefacto construido con el lock final. No hubo commits, push, deploy, migraciones reales ni avance a E01.
