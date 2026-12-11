> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E04.1 — Diagnóstico de JavaScript y carga del frontend

Fecha: 27/10/2026 · America/Cayenne. **Diagnóstico estático finalizado; ninguna optimización implementada.** E03.3 permanece implementada; E03.4-B/C sigue bloqueada por Docker según su estado vigente. E04 es una instrucción independiente y no reabre ese laboratorio.

## Alcance y evidencia

Leídos AGENTS.md, package.json, next.config.ts, tsconfig.json, roadmap original (docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md:186–207), cierre E00 (JS01 y aceptación E04), encabezados E01/E02/E03/E06 y fuentes actuales. Stack declarado: Next 16.4.3, React 19.2, App Router. Se inspeccionaron implementaciones locales instaladas de next/dynamic y createBrowserClient, sin ejecutarlas ni consultar proveedores.

El roadmap propone diferir ProductoModal, feedback inmediato, fallo/reintento y medición de primer clic; no habilita automáticamente cambios de identidad (E08), polling/contratos (E05) o primera página en servidor/caché (E07). Los hallazgos antiguos se contrastaron con E01/E02/E03/E06 ya implementadas. Sus métricas históricas no son una línea base comparable del código actual.

No se ejecutaron build, servidor, navegador, Playwright, suites, SQL, instalaciones ni servicios. No se leyeron .env. No se midieron chunks, transferencia comprimida, cobertura, CPU, hidratación o commits React. Toda cifra de ahorro queda **pendiente**, no estimada desde tamaño de archivos o node_modules. No se usaron artefactos antiguos .next como prueba del bundle actual.

## Inventario y grafo cliente

Se encontraron 23 archivos con directiva use client: diez páginas (portada, accesorios, carrito, admin, ventas, login, registro, perfil, cómo comprar y preguntas frecuentes); once componentes (Navbar, ProductoCard, ProductoModal, ReservaClock, ReservaConfig, ReservaPolicySummary, Alert, Confirm, ContactoModal, ImageEditor y CloudinaryUploadWidget); AuthContext y useCatalogo.

RootLayout permanece servidor. AuthProvider como envoltorio cliente no convierte automáticamente los children creados en servidor en módulos cliente. En cambio, importar componentes presentacionales desde una página cliente sí los incorpora a ese grafo aunque no tengan directiva propia: ProductoGrid, skeleton, Spinner y LoadingScreen no son automáticamente islas servidor por carecer de use client.

| Entrada / módulos compartidos por importación | Dependencias alcanzables | Momento de trabajo confirmado |
|---|---|---|
| layout → AuthProvider → lib/supabase/client | @supabase/ssr → supabase-js | Efecto inicial getUser y suscripción de auth; perfil si hay usuario |
| portada/accesorios → ProductoModal | ReservaClock → reserva-policy → @js-temporal/polyfill; sesión, Supabase, Alert, helper de imágenes | Import estático; modal solo montado con producto seleccionado |
| portada/accesorios → cards/grid/useCatalogo/Navbar | React, next/link/navigation, cloudinary-utils; contexto auth | Catálogo tras hidratación; imágenes/fallback y controles |
| carrito → ReservaClock + ContactoModal/Confirm/Alert | Temporal, identidad, next/image, helpers | Carga de carrito, polling; formulario contacto solo al reservar |
| admin → ImageEditor/ReservaConfig/UploadWidget | react-image-crop y CSS; Temporal; loader de script externo | Imports estáticos; editor/config/formulario condicionados por estado |
| ventas → ReservaClock | Temporal y controles administrativos | Carga autorizada y refresco cada 10 s |
| cómo comprar / FAQ → ReservaPolicySummary | reserva-policy/Temporal, Navbar | Fetch de política pública al montar; FAQ maneja acordeón |

Esto es un grafo de fuentes, **no un mapa de chunks emitidos**. Compartir un import no prueba duplicación ni agrupación en un único archivo. React/runtime, AuthProvider/Supabase, Navbar, helpers y Temporal son candidatos a chunks comunes; resolver por manifiestos de build y Network futuros. Navegación/prefetch de enlaces visibles, especialmente carrito y páginas informativas que también alcanzan Temporal, puede descargar código aunque el modal sea diferido. Separar precarga de rutas, carga inicial necesaria y descarga por interacción antes de atribuir ahorro.

No se detectaron imports next/dynamic en app/lib actuales. react-easy-crop está declarado pero no apareció importado allí: candidato a revisión de dependencia, no evidencia de bytes enviados. ImageEditor usa react-image-crop, no react-easy-crop. Prisma/dotenv/Twilio aparecen en rutas de servidor; los imports type de Prisma/ReservationTiming no prueban carga runtime del navegador. No hay evidencia estática de que Prisma o Twilio estén en el bundle público. No eliminar paquetes en E04 por intuición.

## Hallazgos priorizados

P2 = oportunidad relevante sin fallo crítico de disponibilidad confirmado; P3 = secundaria/condicional. Impacto es cualitativo potencial. C = hecho de código; H = beneficio o coste pendiente de medición.

| ID / prioridad | Evidencia y archivos | Impacto / esfuerzo / riesgo | Recomendación y validación |
|---|---|---|---|
| JS01 / P2 | C: app/page.tsx:5 y accesorios/page.tsx:4 importan ProductoModal; este importa ReservaClock:4; reserva-policy.ts:1 importa Temporal | Alto potencial público / bajo–medio / medio por primer clic | Diferir modal desde frontera cliente compartida; comprobar chunks/CPU y apertura fría. H: cuánto Temporal sale de inicial, dados otros consumidores/prefetch |
| JS02 / P2 | C: layout.tsx:4,21 y AuthContext.tsx:18–75 hacen auth global; Navbar consume contexto | Alcance global / medio–alto / alto por identidad | Medir antes de mover proveedor o diferir SDK. No incluir reforma de auth en primer cambio E04; Supabase permanece alcanzable aun difiriendo modal |
| JS03 / P2 | C: admin/page.tsx:6,15 importa ReservaConfig e ImageEditor; render condicional en :464/:502 y :861; ImageEditor.tsx:4–5 carga crop/CSS | Medio administrativo / bajo–medio / medio | Dynamic para editor y configuración solo al abrir, con loading/error. No quitar autorización servidor de admin/layout.tsx |
| JS04 / P2 | C: ProductoModal.tsx:191–193 registra producto/imágenes en render; :243 registra payload; carrito/page.tsx:125–129,542 registra URL/datos/ítems; admin/page.tsx:161,187 registra objetos | Menos ruido y datos en consola / bajo / bajo–medio | Retirar logs de objetos/identificadores, conservar códigos de error útiles sin payload. No afirmar fuga observada de datos reales; el camino de logging sí está confirmado |
| JS05 / P3 | C: como-comprar/page.tsx:1 marca cliente sin estado propio; FAQ combina texto constante con useState; ambos usan Navbar y ReservaPolicySummary | Bajo–medio / medio / bajo–medio | Mantener contenido estable en servidor y pequeñas islas interactivas. No SSR del catálogo ni caché de reservas en esta microetapa |
| JS06 / P3 | C: páginas mapean todas las cards al cambiar estado; ProductoCard no memoizado; modal ordena imágenes por render y touchMove escribe estado | Coste depende de tamaño/interacción / bajo–medio / medio | Perfil React primero; considerar memo en cards con referencias estables y refs para gesto si las trazas justifican. No añadir memo a todo ni virtualizar listado |
| JS07 / P3 | C: ReservaClock.tsx:30 crea timer cada segundo incluso en ramas null/manual/revision; carrito/ventas pueden montar muchos relojes | Medio con muchas reservas / medio / alto en semántica temporal | Medir cantidad de timers y CPU. Evaluar evitar timers en estados inmutables como cambio separado con pruebas temporales; no reescribir cálculos ni sustituir Temporal |
| JS08 / P3 | C: carrito/page.tsx:10 importa ContactoModal, render condicional :749; admin UploadWidget carga script al montar, dentro de showForm | Bajo–medio específico / medio / medio–alto | Medir antes de dividir formulario pequeño; carga por intención del widget solo si compensa. Mantener lifecycle/reintento SEC01.3. No es carga externa global del catálogo |
| JS09 / P3 | C: fonts.ts/layout importan tres fuentes; Pacifico se usa en MantenimientoScreen.tsx:41 con font-accent | Recurso global, no JS / medio / medio visual | Medir descarga/uso antes de acotar Pacifico. No es fuente sin uso: mantenimiento la necesita. Preservar reparación de URL/preload E02.4-U |
| JS10 / P3, E05/E07 | C: portada espera categorías antes de activar useCatalogo; modal refresca detalle completo cada 10 s; carrito también consulta cada 10 s | Posible espera y trabajo / medio–alto / alto | Registrar waterfall y visibilidad/concurrencia. E04 no cambia endpoints, frecuencia, caché, identidad o SSR de datos |

### Carga inicial y trabajo posterior

Portada monta AuthProvider, lanza categorías y sesión→contador por efectos independientes. useCatalogo espera categorías visibles, pero **no espera contador ni auth**: E01 ya corrigió esa barrera. Accesorios activa catálogo directamente. getSessionId comparte solo la promesa en curso y la libera en finally; llamadas sucesivas pueden consultar sesión de nuevo, sin implicar por sí solas una duplicación simultánea.

El modal no está montado antes de seleccionar producto: su polling, lectura de carrito, ResizeObserver y reloj no se ejecutan en la carga inicial. El problema JS01 es su alcanzabilidad estática, no polling de un modal cerrado. Al abrir ejecuta refresco inmediato y cada 10 s; cancela al cerrar/cambiar. No tiene exclusión explícita de peticiones superpuestas ni pausa por visibilidad; cuantificar y abordar en E05, sin retirar protecciones E02.

Zoom es UI local dentro del modal, sin librería de zoom importada. `fullscreen &&` monta ImagenModal para zoom; E02 ya aplaza esa imagen y mide dimensiones/DPR. Separar otro chunk de zoom puede introducir una segunda espera y poco ahorro: no primera recomendación. Galería y swipe son código del propio modal.

ReservaClock tiene estado propio: su tick no obliga por sí mismo a renderizar todas las cards o la página padre. Actualizar producto por polling sí puede renovar timing y reiniciar el efecto del reloj. No se ha medido deriva ni CPU. AuthContext crea objeto value/logout en cada render: puede propagar a consumidores; no demuestra render de todo el árbol. createClient se invoca en render en algunos lugares, pero la implementación instalada de @supabase/ssr/src/createBrowserClient.ts:99–108 devuelve el singleton por defecto en navegador. **No se confirma creación de un cliente nuevo ni bucle de efectos por cada render.**

useCatalogo conserva referencias de productos anteriores al anexar y abrirModal usa useCallback; esto favorece una futura prueba acotada de memo, no garantiza ganancia. El coste del sort de pocas imágenes puede ser menor que administrar otra caché. La copia del listado/Set al paginar crece con N, pero preserva deduplicación E01: no eliminarla por microoptimización.

## Límites cliente/servidor e hidratación

Primera opción: wrapper cliente pequeño para apertura del modal, import diferido declarado a nivel de módulo y montaje solo con selección vigente. La implementación instalada next/dist/shared/lib/app-dynamic.js y lazy-dynamic/loadable.js usa React.lazy/Suspense, con ssr true por defecto y loading separado. loading no sustituye captura de rechazo: diseñar boundary/error/reintento y comprobar cómo se recupera una promesa de import rechazada; un simple remount no garantiza nueva descarga. No imponer ssr:false sin necesidad demostrada.

El wrapper necesita mostrar feedback inmediato, permitir cancelar mientras descarga y evitar abrir producto anterior si el usuario cambia/cierra. No ejecutar import() en efecto inicial ni precargar todos los chunks al montar. Precarga por foco/hover solo si medición de primer clic lo requiere, considerando teclado/táctil y coste móvil. Mantener chunk compartido entre ambas entradas sin dos implementaciones divergentes.

Client Components pueden producir HTML inicial en servidor; use client no significa ausencia de SSR. Conservar estados iniciales deterministas (modal cerrado, menú cerrado, skeleton/categoría estable) y medición DOM en efectos. No mover window/performance/ResizeObserver a inicializadores que corran en servidor. ReservaClock inicializa texto de timing; diferencias de Intl/zona/runtime deben probarse si se mueve el reloj a nuevos límites. No se observó un error de hidratación real en esta auditoría.

Los resets durante render de useCatalogo y ProductoModal están condicionados por cambios de fuente y protegen contra datos/imágenes antiguos; no catalogarlos como bucles infinitos ni eliminarlos sin regresión. Extraer DTO mediante import type puede aclarar contratos sin arrastrar UI, pero no atribuir ahorro a un tipo que el compilador ya borra. Serverizar toda la portada y su consulta corresponde a E07 y puede afectar TTFB/refetch; no usarlo como atajo para JS01.

## Impacto en etapas previas

| Etapa | Invariantes a preservar |
|---|---|
| E01 | Catálogo independiente de contador/identidad, abortos, bloqueo de paginación concurrente, deduplicación, categorías rápidas y reintento sin bucle. Cambiar import del modal no debe tocar useCatalogo |
| E02 | Contain, tamaños y variantes, fallback foto→placeholder→texto, claves por producto/índice/URL y eventos tardíos, zoom solo al activar, ResizeObserver y fuentes locales. No precargar fotos con la precarga del chunk |
| E03 | Endpoint/DTO y no-store intactos; limit 6 del consumidor compatible; no agregar caché ni consultas. PostgreSQL real pendiente no impide medir frontend con respuestas sintéticas, pero no certifica backend |
| E06 | Grilla 2/3/4, geometría skeleton, teclado/foco de tarjetas, feedback de carga, movimiento reducido y responsive. Loading del modal no debe mover catálogo ni dejar foco sin destino |
| SEC01/E05 | Autorización en servidor y carrito invitado intactos. Semántica/foco/Escape del modal tiene deuda previa documentada: no presentar E04 como cierre de accesibilidad total; nuevas capas de loading/error deben ser operables |

## Microetapas propuestas — requieren autorización nueva

1. **E04.2-A, baseline aislada actual:** preparar copia/guard e inventario de fuentes; build de producción solo con permiso y entorno sintético revisado, sin ejecutar el script prisma generate contra configuración raíz. Capturar manifiestos/rutas y módulos, JS transferido/comprimido y ejecutado, cobertura, long tasks/CPU, waterfall y React Profiler. Navegador y API/proveedores simulados, sin datos reales. Tres corridas mínimo por ruta, caché fría y caliente separadas; viewport/red/CPU iguales. Diferenciar prefetch automático y actividad posterior, no desactivarlo silenciosamente para mejorar el número.
2. **E04.2-B, modal diferido mínimo:** solo portada/accesorios, wrapper cliente y pruebas específicas. Feedback/cancelación/error/reintento; preservar ProductoModal interno inicialmente. Medir bytes/CPU inicial y primera apertura. Precarga por intención como experimento posterior, no requisito automático.
3. **E04.3, logs acotados:** retirar logs de objetos/payload de modal y, si autorizado, carrito/admin. No cambiar solicitudes, controles o errores útiles. Verificar ausencia de datos en consola con fixtures sintéticos identificables.
4. **E04.4, splits administrativos condicionados:** editor crop/configuración; revisar CSS diferido, primera apertura, cancelación y loader Cloudinary con mocks. ContactoModal solo si se demuestra beneficio. Cada cambio separado y reversible.
5. **E04.5, islas y render condicional:** como-comprar servidor + Navbar/política cliente; FAQ con acordeón pequeño. Memo/timers solo tras perfil y cobertura de reservas. Fuentes como experimento independiente si el análisis lo justifica. No rediseñar auth ni catálogo servidor.
6. **E04.6, cierre comparativo:** repetir escenarios/mediciones autorizados y regresiones pertinentes; documentar ganancias y costes, conservar mejoras solo si aceptación satisfecha. E05/E07/E08 y laboratorio E03 no se inician por inferencia.

No se proponen dependencias ni herramientas externas nuevas. Si hacen falta analizadores adicionales, justificar e instalar solo con autorización separada; manifiestos/Network y profiler bastan para iniciar atribución.

## Pruebas futuras y criterios de aceptación

- Importación: chunk de modal no solicitado antes de interacción en escenario sin prefetch que lo alcance; en navegación normal documentar todo lo descargado y por qué. Confirmar destino de Temporal y no duplicación runtime de React/Temporal mediante grafo emitido. Si prefetch conserva Temporal, informar ahorro residual real, no prometer eliminación completa.
- Modal: abrir frío/caliente, doble clic, cerrar durante descarga, seleccionar A/B antes de resolución, cambiar categoría/navegar, chunk lento/404 y reintento; sin reapertura tardía ni estado mezclado. Feedback visible en el siguiente frame útil, cancelación por teclado disponible. Comparar p50/p95 de apertura con la misma muestra; no aceptar regresión sostenida fuera de la variación baseline sin decisión explícita sobre presupuesto.
- Funcionalidad: invitado y autenticado, contador fallido/lento, catálogo y scroll/categorías, agregar carrito con permiso real validado en servidor simulado, estados reservado/vendido; polling/abortos conservados. No iniciar reservas/notificaciones reales.
- Imágenes: suites focalizadas existentes e022b/e022c/e023a/e023b y e024 cuando se autoricen; cero fotos/zoom extra al precargar JS, resolución/fallback/eventos tardíos iguales, cerrar/reabrir y foto vacía.
- Responsive/accesibilidad: regresiones E01/E06 y controles SEC01 pertinentes en móvil/tablet/escritorio; foco/scroll/loading/error, sin nuevo CLS atribuible al wrapper. No atribuir deudas previas del modal a este cambio ni ignorar regresiones nuevas.
- Administración/carrito si entran en alcance: autorización denegada/permitida, editor/cancelación/CSS, widget con error/reintento/desmontaje y proveedor simulado; contacto/reserva no se envía dos veces. Verificar snapshots de política, pausas/DST/expiración si se cambia reloj.
- Aceptación de rendimiento: reducir bytes iniciales requeridos y/o trabajo main-thread de forma reproducible contra baseline actual; reportar ambas métricas y total tras primera apertura. Sin umbral de KB o porcentaje inventado. Tres corridas mínimo y más muestras si la variación impide concluir; no usar un único Lighthouse ni desarrollo como resultado de producción.
- Tras implementación autorizada: lint/TypeScript, tests focalizados y build aislado según alcance, con permiso explícito para lo que está prohibido en E04.1. No reutilizar los verdes E01/E02/E03/E06 como tests ejecutados hoy.

## Rollback y cierre

Antes de implementar, crear checkpoint nuevo del alcance sobre el árbol local actual y huellas de pruebas/docs; nunca restaurar desde HEAD ni sobrescribir E03. Para modal, revertir únicamente wrapper/imports y sus cambios de prueba a la copia inmediatamente anterior; para admin/islas/logs, rollback separado. Preservar trabajo posterior mediante diff revisado; sin git reset/checkout global/clean. No hay migración ni cambio de datos que revertir.

Entregables exclusivos E04.1: E04-ANALISIS.md y E04-ESTADO.md. Verificación documental: rutas/imports/condiciones contrastadas con fuentes; hashes de app/lib/tests, configuración y documentos/checkpoint E03 comparados alrededor de la escritura documental. No modificados. Sin recertificación de otras evidencias históricas. **Diagnóstico terminado; implementación y mediciones pendientes de autorización. Detenerse aquí.**