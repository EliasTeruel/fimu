> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E00 — Referencia inicial de rendimiento

> **Índice actualizado — 02/12/2026:** E03 ya dispone de [comparación final de PostgreSQL/Prisma](../../audits/E034-RENDIMIENTO-20261201.md): 600 muestras y 68 planes, con limitaciones de laboratorio. E04 tiene su [seguimiento separado](../auditorias/E04-ESTADO.md); no reutilizar cifras SQL como métricas de navegador. El [registro de pendientes](PROCESOS-Y-MEJORAS-PENDIENTES.md) prevalece para planificar. El contenido E00 inferior conserva la referencia histórica.

> **Actualización de cierre — 24/10/2026:** E00 completada como diagnóstico del alcance autorizado, con limitaciones explícitas. Se procesaron seis Lighthouse,24 navegaciones Chrome y siete escenarios API simulados; axe/teclado, seguridad y validaciones ejecutados. E01 no iniciada. El texto del23/10 que sigue se conserva como **registro histórico de la primera revisión**, cuando faltaba acceso al navegador; sus «pendientes» y «no visitado» no describen la ejecución posterior.
>
> Informe vigente: [E00 — Cierre y plan de optimización](../auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md). Evidencia: [Lighthouse y estadísticas](../auditorias/E00-LIGHTHOUSE-RESUMEN.md), [Playwright](../auditorias/E00-PLAYWRIGHT-RESUMEN.md), [seguridad](../auditorias/E00-SEGURIDAD-DEPENDENCIAS.md).
>
> Lighthouse mediano desktop/mobile: Performance88/96; LCP1,918/1,446 s; TBT0/172 ms. En Chrome instrumentado, primera foto fría6,386/4,643 s; LCP móvil corresponde al título. Confirmados con mocks: bloqueo por sesión, pérdida de página1 al fallar contador, carrera entre categorías y reintentos de scroll ante500. No se modificó código productivo ni datos reales.
>
> TypeScript y44+44 pruebas pasan. Lint conserva2 errores previos; build habitual detenido por Prisma EPERM. Build diagnóstico aislado con webpack y cliente preexistente pasa; no equivale a validar el comando habitual/Turbopack. Siguiente prioridad propuesta: seguridad de dependencias y luego E01, ambas pendientes de autorización.

Fecha de revisión: **23/10/2026** (America/Cayenne). Alcance: únicamente E00 de [ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md](ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md).

**Resultado: revisión estática y protocolo reproducible documentados; mediciones de navegador pendientes por falta de navegador conectado.** No hay una línea base numérica validada. No se ejecutaron Lighthouse ni recorridos visuales y no se calcularon medianas. E01 no fue iniciada.

## Entorno y evidencia disponible

| Dato | Registro real de esta ejecución |
| --- | --- |
| Commit local | `8466df03105677fe4b4a14b3fe4fdaded3fccf20` |
| Árbol de trabajo inicial | Cambios previos en tres documentos de reservas; `AGENTS.md`, `.agents/` y el documento de análisis sin seguimiento. Se conservaron. No había cambios de aplicación reportados por Git. |
| Stack declarado | Next 16.0.7, React 19.2.0, Prisma ^6.19.0, Tailwind ^4; App Router y TypeScript. `README.md` todavía dice Next 15: para esta revisión se tomó `package.json`. |
| Entorno de comprobaciones | Windows, PowerShell, Node v22.19.0, npm 11.1.0 |
| Navegador accesible | `cua.getState()` devolvió `apps: []`, `browsers: []`. Sin superficie conectada para Network, Performance o capturas. Esto no demuestra que no haya navegadores instalados en la máquina. |
| Dispositivo, CPU, navegador/versión de medición | No registrados: no se ejecutó una corrida de navegador. |
| Red, viewport, DPR, caché | No medidos ni configurados. El perfil propuesto abajo no se presenta como ejecutado. |
| Destino previsto | `https://fimu2025.vercel.app/` y `/accesorios`; no visitados durante esta ejecución. Commit del despliegue no verificado. No atribuir al sitio publicado el commit local sin comprobarlo. |
| Herramientas usadas | Lectura local, Git, búsqueda con rg, inventario de navegador, ESLint, TypeScript y Node Test Runner. Consulta de documentación oficial de DevTools para el protocolo. |

No se leyó `.env`, no se enviaron solicitudes a Fimu ni se realizaron escrituras sobre datos reales. No se ejecutó `next dev`, ni se usaron artefactos `.next` existentes como prueba del despliegue actual. No se instalaron herramientas, dependencias o analítica.

## Cobertura y métricas

`NM` significa **no medido**, nunca cero. `NA` significa que una condición no aplica y debe justificarse al ejecutar, por ejemplo categoría oculta o producto sin segunda foto. No reemplazar una corrida ausente por una estimación.

| Recorrido | Invitado nuevo / frío (3 corridas) | Invitado recurrente / caliente (3 corridas) | Usuario autenticado frío / caliente | Evidencia actual |
| --- | --- | --- | --- | --- |
| Portada, sin scroll inicial | NM | NM | NM / NM | Código local |
| Accesorios, navegación directa | NM | NM | NM / NM | Código local |
| Cambio Fimu → Perchero | NM | NM | NM / NM | Código local; visibilidad publicada no comprobada |
| Scroll hasta la segunda página | NM | NM | NM / NM | Código local; existencia de página 2 no comprobada |
| Primera apertura de modal y cambio de imagen | NM | NM | NM / NM | Código local |
| Primera apertura de zoom | NM | NM | NM / NM | Código local |

| Medida | Antes: fría / caliente | Después | Cómo se completará |
| --- | --- | --- | --- |
| LCP y elemento responsable | NM / NM | No aplica: sin optimización | Traza de carga; registrar el elemento real, incluso si es un título |
| CLS de carga y del recorrido | NM / NM | No aplica | Registrar por separado ambas ventanas de observación |
| Apertura de modal / cambio de foto / zoom | NM / NM | No aplica | Milisegundos desde interacción hasta feedback y hasta imagen pintada; laboratorio, no INP de campo |
| Primera tarjeta y primera imagen útil | NM / NM | No aplica | Desde inicio de navegación, con viewport fijo y sin scroll; si quedan fuera de pantalla, informar esa condición |
| Documento y API: TTFB / total | NM / NM | No aplica | Network Timing; misma ruta, categoría, página y límite |
| Bytes de imágenes iniciales / zoom | NM / NM | No aplica | Transferidos y tamaño de recurso separados; origen de caché, dimensiones y DPR |
| JavaScript inicial transferido / ejecución | NM / NM | No aplica | Network para bytes; Performance para ejecución del hilo principal, con ventana definida |
| Solicitudes antes de productos / al abrir modal | NM / NM | No aplica | Conteo y dependencias observadas en Network, separados por identidad |

No se conoce el LCP real, el peso efectivo de las fotos ni los chunks iniciales. Tres corridas de laboratorio tampoco equivaldrían al percentil 75 de usuarios reales. Un GET cronometrado desde terminal no resolvería estas ausencias y no se ejecutó como sustituto.

## Cadenas identificadas en código, todavía sin waterfall observado

1. **Portada:** montaje → `getSessionId()` → POST `/api/sesion` → estado `sessionId` → GET de productos y GET de contador en paralelo → resolución de ambos mediante `Promise.all` → parseo y actualización de productos → render → solicitudes de imágenes. Evidencia: `app/page.tsx:38`, `:67`, `:72`, `:83`; `lib/session.ts:7`. La consulta de categorías arranca por otro efecto (`app/page.tsx:45`) y puede cambiar la categoría inicial (`:52`). No se ha contado cuántas solicitudes produce realmente esa combinación.
2. **Accesorios:** montaje → sesión → GET `/api/productos/publico?page=1&limit=6&categoria=accesorios` → productos → imágenes. Evidencia: `app/accesorios/page.tsx:28`, `:34`, `:39`. No tiene el `Promise.all` con contador de la portada.
3. **Modal:** al montar/abrir, GET `/api/productos/<producto>` inmediato y repetición cada 10 s (`ProductoModal.tsx:48`). En paralelo: sesión → `auth.getUser()` → perfil si autenticado → GET de carrito (`:76`, `:78`, `:83`, `:92`). `AuthContext.tsx:26` también consulta usuario y después perfil. La llamada a `getUser()` no prueba por sí sola un viaje remoto en cada caso.
4. **Deduplicación de sesión:** `lib/session.ts` comparte solo la promesa en curso; la elimina en `finally`. No mantiene una promesa resuelta para todas las aperturas posteriores. Una apertura posterior puede volver a pedir sesión. La cookie HttpOnly se mantiene: no confundir petición repetida con creación de otra identidad.
5. **Imágenes:** tarjetas con preset Cloudinary de hasta 400×400, modal hasta 800×800; ambas usan `unoptimized`. Zoom usa la URL almacenada (`ProductoModal.tsx:462`). Son transformaciones configuradas, no dimensiones descargadas medidas. `quality={100}` no demuestra el peso ni la calidad efectiva del recurso servido.
6. **Scroll:** observador con `threshold: 0.1`, sin `rootMargin`; pide página siguiente al intersectar (`app/page.tsx:107`, `:124`; `app/accesorios/page.tsx:64`, `:81`). El control no incluye explícitamente `cargando`. La existencia de duplicados o mezcla de resultados requiere reproducción, no se afirma como observada.

En servidor, `lib/supabase/middleware.ts:32` invoca `getUser()` y la API pública hace `findMany` de la categoría más `count`, luego `sort/slice` en memoria (`app/api/productos/publico/route.ts:23`, `:49`, `:54`, `:63`). Esto describe trabajo potencial; no separa tiempos de autenticación, base o infraestructura. No se atribuye lentitud a Vercel, región o plan.

## Hallazgos priorizados y siguiente etapa

La prioridad expresa impacto funcional probable y orden de remediación; no es una clasificación de vulnerabilidades ni una magnitud de mejora medida.

| Prioridad | Evidencia | Impacto / riesgo | Propuesta pendiente | Esfuerzo estimado | Validación necesaria |
| --- | --- | --- | --- | --- | --- |
| Alta — E01 | Guardas de sesión y `Promise.all` descritos arriba | Sesión fallida deja la carga sin avanzar; contador pendiente bloquea procesar productos; rechazo de red cae al catch conjunto | Independizar catálogo de identidad/contador; conservar validación del carrito | Medio | En entorno aislado, retrasar/fallar sesión y contador y comprobar productos, reintento e identidad |
| Alta — E01 | `app/page.tsx:46`, `:57`, `:81`, `:91`, `:229`; accesorios `:43`, `:48`, `:134` | Errores pueden acabar como vacío, mantenimiento o carga pendiente; falta feedback específico | Estados diferenciados y protección frente a respuestas antiguas | Medio | Fallos HTTP/red, categoría inicial oculta y cambio rápido; sin escrituras reales |
| Media — medir E02 | `ProductoCard.tsx:90`, `:95`, `:97`; `cloudinary-utils.ts:80`, `:89`; modal `:462` | Tamaño fijo y original de zoom pueden transferir resolución inadecuada; peso desconocido | Comparar variantes y detalle visual antes de cambiar imágenes | Medio | Bytes/currentSrc/dimensiones en viewport y DPR fijos; textura y defectos conservados |
| Media — medir E03 | API pública `:23`, `:54`, `:63` | Trabajo de DB y memoria crece con la categoría aunque JSON esté paginado | Paginar en DB conservando orden y contrato | Medio | Base aislada sintética, plan de ejecución, empates y estados; no pruebas de volumen publicadas |
| Media — E06 después de E01 | Portada `:233`, `:252`; `ProductoGrid.tsx:24`; `ProductoSkeleton.tsx:23` | Geometría distinta entre skeleton/tarjeta y clases interpoladas; CLS/CSS efectivo no comprobados | Alinear geometría y verificar clases compiladas | Bajo–medio | Layout real y CLS en móvil/tablet/escritorio |
| Media — E06, alcance futuro | `ProductoCard.tsx:84` | Contenedor `div` con onClick, sin semántica/foco de botón en ese elemento; apertura por teclado requiere revisión | Control accesible sin cambiar diseño | Bajo | Tab, Enter/Espacio y retorno de foco tras cerrar; no se declara auditoría WCAG completa |
| Pendiente de medición — E04/E05/E08 | Import estático de modal; polling; contexto y middleware | Coste inicial, repetición y autenticación sin cuantificar | Instrumentar antes de ampliar alcance | Variable | Chunks realmente iniciales, tiempo de ejecución, solicitudes por apertura; timings del servidor |

**Recomendación provisional: E01**, por dependencias y manejo de errores confirmados en código. Completar la línea base visual antes de comparar mejoras; todavía no se puede decidir que imágenes, JS o API sean el coste dominante. E02/E03 conservan su lugar de evaluación posterior, sin adelantar implementaciones. E01 requiere una nueva autorización del usuario.

## Protocolo manual exacto para completar E00

### Preparación y perfil fijo

1. Usar Chrome estable en un perfil exclusivo sin extensiones, sin sesión administrativa. Anotar versión exacta, sistema operativo, CPU/RAM, alimentación, fecha/hora con zona, URL y commit **del despliegue** obtenido de su información de publicación. Si no se conoce, consignar desconocido; no sustituirlo por el HEAD local.
2. Abrir DevTools con `Ctrl+Shift+I` y desacoplarlo para no cambiar el área de página. Activar Device Toolbar, modo Responsive, viewport **390×844 CSS px**, **DPR 2**, zoom 100 %. Mantener orientación y emulación idénticas. Este es el perfil propuesto, aún no utilizado.
3. Definir un perfil de red personalizado **1.600 kbit/s de descarga, 750 kbit/s de subida, 150 ms de latencia**; CPU **4× slowdown**. Mantener el mismo equipo y esos valores en todas las corridas. Registrar también la conexión física; la emulación no elimina variabilidad externa.
4. En Network activar grabación y columnas Method, Status, Type, Initiator, Size y Time; limpiar la lista al iniciar cada corrida. En Performance activar Screenshots. No guardar cookies, bodies ni capturas con identidad. Network y Performance permiten revisar solicitudes y ejecución respectivamente ([Network](https://developer.chrome.com/docs/devtools/network/reference), [Performance](https://developer.chrome.com/docs/devtools/performance)).
5. Abrir exclusivamente portada, accesorios y controles de catálogo/modal/zoom. No abrir carrito, perfil, administración, checkout o WhatsApp; no agregar ni reservar. Usar el producto de prueba visual elegido sin modificarlo. La sesión invitada normal solo emite/reutiliza cookie según `guestSession()` local; no requiere crear filas para esta medición. Si el despliegue difiere de ese comportamiento, detener y verificar antes de continuar.

### Frío, caliente e identidad

6. Para cada ruta de entrada (`/` y `/accesorios`) realizar **tres pares frío/caliente**, secuenciales, sin paralelismo ni recarga automática. Dejar al menos 30 s entre pares y el modal cerrado durante la pausa. No repetir indefinidamente si falla: registrar el fallo. No es una prueba de carga.
7. **Frío / nuevo invitado:** comenzar cada par en un contexto de prueba nuevo sin cookies de Fimu. Vaciar caché HTTP del perfil exclusivo antes de navegar; dejar `Disable cache` **desmarcado** para que esa corrida pueda poblarla. Mantener DevTools abierto. No borrar el perfil habitual del usuario. Esta condición no garantiza CDN, DNS, TLS, servidor o base fríos.
8. **Caliente / invitado recurrente:** después de terminar el recorrido frío, conservar su contexto, cookies y caché; repetir la misma ruta con recarga normal, sin hard reload y con `Disable cache` desmarcado. Confirmar el origen memory/disk/network por recurso. Las APIs `no-store` siguen pudiendo consultar servidor: no llamar a toda la página «cacheada». Estas dos condiciones representan visitas diferentes; no atribuir toda diferencia únicamente a caché.
9. **Autenticado:** mantener una serie separada, con una cuenta de prueba ordinaria ya disponible en un entorno aislado y sin compradores reales. No crear una cuenta ni iniciar sesión real como paso implícito de E00. Mantener autenticación en ambos estados y vaciar solo caché HTTP antes de frío; repetir caliente conservándola. Registrar el entorno y no mezclar sus medianas con producción. Sin esa sesión disponible, dejar NM, como en esta ejecución. Invitado recurrente no equivale a autenticado.

### Recorrido por corrida

10. Con Network limpio, iniciar grabación de carga en Performance y navegar a la ruta de entrada. **Durante 10 s desde navigationStart no interactuar ni hacer scroll**. Guardar el LCP de esa ventana, su elemento y CLS inicial. Si al terminar no hay productos, registrar timeout/estado visible; no introducir una cifra de éxito. Esta ventana fija también define JS inicial y solicitudes iniciales.
11. Medir primera tarjeta pintada (excluye skeleton) y primera foto útil pintada con el filmstrip. Si están fuera del viewport inicial, registrar «fuera de pantalla» y medir aparte desde el primer scroll; no desplazar la página antes de terminar la ventana LCP. Registrar resolución temporal del filmstrip: no reportar precisión de milisegundo si no la ofrece.
12. Al terminar esa ventana, desplazar **600 CSS px por paso**, con 1 s entre pasos, hasta la primera tarjeta. Abrir siempre el mismo producto público de la categoría, con una segunda foto si existe. Anotar una referencia pública o alias reproducible, no identidad de comprador. Medir primer feedback y primera imagen del modal por separado. Cambiar una sola imagen; abrir zoom de esa imagen, esperar su pintura y cerrarlo. Cerrar también el modal. No esperar con modal abierto para generar polling adicional; si tarda más de 10 s, separar las peticiones periódicas en el registro.
13. Continuar el scroll, con los mismos pasos, hasta activar **solo una página adicional**; detenerse al verla o a los 10 s sin resultado. Registrar disparo de página 2, respuesta y primera tarjeta nueva. Si `hasMore` es falso, anotar NA; no inventar productos ni modificar categorías.
14. Solo en portada, volver al inicio y pulsar **VER PERCHERO** si está visible. Registrar desde clic hasta primera tarjeta y foto de la categoría destino, así como solicitudes de la transición. Si está oculta, NA; no cambiar la configuración real. No efectuar cambios rápidos/fallos inducidos en producción como parte de esta referencia.
15. Detener Performance y Network; registrar duración total del recorrido y CLS final con su ventana. Cada entrada a `/accesorios` se mide como navegación directa independiente; no mezclarla con una transición cliente desde portada. Repetir exactamente los pasos y el producto por cada par; si el catálogo cambia, anotar la variación y no declarar comparabilidad perfecta.

### Extracción, privacidad y mediana

16. Para documento y API de página 1 con `limit=6`, tomar inicio, Waiting/TTFB, final y duración de Network Timing. Registrar categoría y página; preservar esas claves públicas y omitir valores de identidad. Para TTFB de navegación, usar una definición consistente (`responseStart - startTime`) y distinguirlo de la fase Waiting de Network. Esos tiempos incluyen red/servidor y no aíslan por sí solos DB o middleware.
17. En cada frontera (primera tarjeta y primeros 2 s tras clic de modal), contar solicitudes iniciadas y listar método, ruta anonimizada, inicio y final relativos. Usar Initiator para contrastar las cadenas estáticas. Separar auth de terceros, imágenes, API, documento y JS. No asumir un número fijo por la cantidad de fetch escritos en código.
18. Para las fotos visibles en la primera pantalla, identificar sus recursos y sumar **bytes transferidos** y **tamaño de recurso** por separado; registrar también imágenes descargadas inicialmente pero fuera de pantalla. En Elements inspeccionar `currentSrc`, `naturalWidth`, `naturalHeight` y tamaño CSS del elemento; asociarlo por alias al recurso de Network. Repetir para modal y zoom, anotando transferencia adicional y tamaño completo, incluso si el recurso procede de caché. Si una API de timing no expone bytes cross-origin, marcar desconocido; no interpretar cero como descarga gratis.
19. Para JavaScript inicial, sumar transferencias de recursos de script iniciados en la ventana inicial de 10 s; documentar este límite. En la misma selección de Performance registrar Scripting y tareas largas del hilo principal, y revisar evaluación de scripts en el árbol de llamadas. Tamaño en disco, descarga y tiempo de ejecución son métricas diferentes. Registrar la latencia del clic y del pintado de imagen como mediciones de laboratorio; no etiquetarlas INP de campo.
20. Transcribir solo datos agregados a la tabla inferior. No guardar HAR o trazas crudas en el repositorio: incluso una exportación «sanitized» puede conservar query strings o respuestas privadas. Reemplazar parámetros `sessionId`, `usuarioId`, `supabaseId`, IDs privados y URLs firmadas por marcadores; excluir headers Cookie/Set-Cookie/Authorization, cuerpos, contactos y tokens. Capturas solo de catálogo público sin overlays privados; si no puede garantizarse la limpieza, guardar únicamente agregados.
21. Por cada combinación de ruta/acción, identidad, caché y métrica, registrar R1/R2/R3. Ordenar los **tres valores válidos** y tomar el central. Con menos de tres válidos, mediana pendiente y fallo documentado. No mezclar acciones ni usar promedios de medianas. «Después» queda pendiente hasta una etapa autorizada y medida bajo condiciones equivalentes.

Plantilla de transcripción (duplicar por métrica; una fila no representa una corrida ejecutada):

| Ruta / acción | Identidad | Caché | Métrica y unidad | R1 | R2 | R3 | Mediana | Condiciones / evidencia anonimizada |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pendiente | Pendiente | Pendiente | Pendiente | NM | NM | NM | NM | Registrar entorno, hora, commit publicado, perfil y ventana |

## Comprobaciones ejecutadas y límites

| Comprobación | Resultado |
| --- | --- |
| `npm.cmd run lint` | **Falla**, salida 1: dos errores `@typescript-eslint/no-require-imports` en `.backups/verify-reservas-cron.cjs:1` y `:2`; dos advertencias en `ImageEditor.tsx:159` y `lib/supabase/middleware.ts:18`. Archivos no modificados por E00. Aviso adicional de datos antiguos de baseline-browser-mapping; no se actualizó dependencia. |
| `node node_modules/typescript/bin/tsc --noEmit --incremental false` | **Pasa**, salida 0, sin diagnósticos ni emisión incremental. No hay script `typecheck` declarado. |
| `npm.cmd run test:security` | **44/44 pasan**. Fixtures con auth, cookies y Prisma simulados. El mensaje `Database unavailable` corresponde al fallo sintético probado, no a una conexión real. |
| `npm.cmd run test:reservas` | **44/44 pasan**, incluidos subtests; mocks y migración sobre PGlite en memoria con datos sintéticos. No aplica la migración a la base real. |
| Build de producción | **No ejecutado**: cambio documental sin medición de navegador disponible; el script genera Prisma y artefactos Next. No se considera validado el build ni el CSS/chunks compilados. |
| Recorridos, LCP, CLS, imágenes, JS y autenticado | **No ejecutados**, por la limitación de navegador indicada. No se añadieron tests de rendimiento ni se generó Lighthouse. |

PowerShell rechazó inicialmente `npm.ps1` por firma; se usó `npm.cmd`, sin alterar la política del sistema. Las suites existentes verifican lógica aislada, no tiempos ni comportamiento visual publicado. No se consultó ni activó cron: se conserva el estado previamente confirmado por el usuario, sin afirmar una nueva comprobación operativa.

## Entrega y reversión

Cambios de E00: este informe, [registro de auditoría](../auditorias/2026-10-23-E00-rendimiento-ux.md) y entrada añadida a la bitácora del documento de análisis. Ningún archivo de aplicación, configuración, dependencia o dato real fue modificado. No requiere deploy ni migración. Para revertir, retirar únicamente estos dos documentos nuevos y la entrada E00; conservar todo contenido anterior, especialmente el documento de análisis que ya existía sin seguimiento.

Estado: **E00 documentada con limitación; referencia numérica pendiente. E01 pendiente de autorización.** La casilla E00 del plan permanece sin marcar para no presentar como completadas las mediciones.
