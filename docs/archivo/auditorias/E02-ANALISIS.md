> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E02.1 — Auditoría de imágenes y baseline

Fecha: 26/10/2026, America/Cayenne. **Solo diagnóstico, sin optimizaciones funcionales.**

## 1. Alcance y evidencia

Inspeccionados AGENTS.md, skills seo-performance/testing-qa/Playwright, package.json, estructura app/lib/public/tests, next.config.ts, cambios Git y documentos E00-CIERRE-Y-PLAN-DE-OPTIMIZACION, E06-IMPLEMENTACION, E06-ESTADO y SEC01.3-CONTRATO-CLOUDINARY. Stack instalado: Next 16.4.3, React 19.2.0, Playwright existente y sharp transitivo existente. No se instalaron paquetes.

El árbol ya contenía implementaciones SEC01/E01/E06 y trabajo ajeno. La auditoría evalúa ese árbol, no HEAD ni el despliegue. Los 85 hashes del cierre E06 coinciden con las fuentes auditadas y la copia aislada. E06 212/212 y build 33/33 son antecedentes; no se cuentan como ejecuciones de E02.

Evidencia nueva: [baseline y síntesis](../../../output/e021/summary.json), ocho `baseline-{viewport}-{dpr}.json`, [resultados de navegador](../../../output/e021/results.json), [contratos](../../../output/e021/contracts.log), [preflight](../../../output/e021/preflight.json), [probes](../../../output/e021/route-probes.json). No se consultaron URLs de imágenes reales ni datos productivos.

## 2. Inventario completo de imágenes de producto

La búsqueda de `next/image`, `<img`, presets y usos de imágenes en app/lib encuentra ocho instancias de Next/Image y un img de edición. No existe una galería pública independiente: el carrusel está dentro de ProductoModal. Los indicadores son botones, no miniaturas descargadas.

| Superficie / evidencia | Origen y selección | Caja y atributos | Procesamiento efectivo |
|---|---|---|---|
| ProductoCard.tsx:66,88; portada y accesorios vía ProductoGrid | Principal → primera imagen del array → imagenUrl → /placeholder.png | fill, cuadrada, contain; sizes declarado `(max-width: 768px) 50vw, 25vw`; primeras 4 priority, restantes lazy | unoptimized; Cloudinary helper 400×400 c_fit q80 f_webp; URL no reconocida pasa directa |
| ProductoModal.tsx:124,292; carrusel | Orden ascendente de `orden`, comienza índice 0; fallback imagenUrl; array vacío oculta carrusel | fill; h-80=320, ancho máximo 672, contain y padding16; sizes declarado 100vw/50vw; lazy | unoptimized; helper 800×800 c_fit q85 f_webp; solo imagen seleccionada montada |
| ProductoModal.tsx:478; zoom | URL almacenada de la imagen seleccionada | fill, viewport completo, contain, sizes 100vw, quality100, lazy por defecto | unoptimized; descarga directa sin transformación adicional. Puede ser original o una URL ya transformada almacenada; quality100 no recodifica nada |
| carrito/page.tsx:244,620 | Principal si existe; luego imagenUrl; fallback /placeholder.jpg | fill,96×96,cover,lazy; sin sizes | unoptimized; thumbnail200×200,c_fill,q70,WebP. Recorte de thumbnail existente, distinto del contrato contain del catálogo |
| admin/page.tsx:636; galería de edición | imagen.url de cada foto | fill,alto96,ancho de columna de grilla3; contain; sin sizes | Optimizador Next predeterminado; origen sin preset nuevo |
| admin/page.tsx:755–768; miniatura de listado | Principal → primera del array → imagenUrl; sin imagen muestra 📦 | fill,64×64,contain,padding4; sin sizes | Optimizador Next predeterminado; origen sin preset nuevo |
| admin/ventas/page.tsx:445 y486; dos listados | Principal → imagenUrl → /placeholder.jpg | fill,96×96,cover; sin sizes ni priority, lazy por defecto | unoptimized; URL almacenada directa, sin preset. Que el hostname sea Cloudinary no prueba optimización |
| ImageEditor.tsx:34–80,159 | imageUrl seleccionada en admin | img nativo,crossOrigin anonymous; maxWidth100%,maxHeight viewport−300; sin width/height/srcset/sizes/loading | Original almacenado directo; canvas usa tamaño del recorte visual; exporta JPEG0.95. Sin Next ni transformación de delivery |

Los ocho Next/Image usan fill, no width/height explícitos. Las cajas padre reservan geometría. `fullSize`1200,c_limit,q90,f_auto y `avatar`100,c_fill,q75,WebP están definidos pero sin consumidores encontrados. `thumbnail` solo se usa en carrito. No hay precarga explícita de todas las fotos del carrusel.

El widget de subida tiene maxFiles10,10 MB,2000×2000,formatos jpg/jpeg/png/webp, unsigned y cropping=false. Estos son límites del cliente, no prueba del tamaño de archivos históricos ni del preset real. La edición entrega Blob y admin hace multipart al proveedor: solo inspección estática; no se ejecutó upload ni guardado. SEC01.3 describe ese contrato.

## 3. Flujo actual y configuración

Catálogo público → JSON de productos → elegir URL → helper construye string → Next/Image con unoptimized → navegador descarga directamente. En las rutas que sí reconocen `/upload/`, se anteponen w/h/c/q/f y `fl_progressive,fl_lossy`. `c_fit` conserva proporción: 400×400 es un límite solicitado, no promesa de imagen cuadrada; fixture portrait devuelve320×400 y landscape400×240.

El helper reconoce `url.includes('cloudinary.com')` y exige exactamente una división `/upload/`. No analiza hostname, no normaliza transformaciones ya presentes y no transforma URLs Cloudinary de tipo fetch. Ante una URL ya transformada agrega otro segmento: puede encadenar recortes o escalados previos; no se puede reconstruir detalle ya eliminado. La prueba de hostname confirma modificación incorrecta de `https://cloudinary.com.example.invalid/image/upload/photo.jpg` sin realizar red. No se afirma vulnerabilidad explotable.

next.config.ts permite al optimizador **https://res.cloudinary.com**, sin limitar cuenta/path. No hay loader personalizado, deviceSizes/imageSizes/qualities/formats propios ni localPatterns. El código instalado de Next (`get-img-props.js:94–129`) confirma que unoptimized elimina srcset y sizes. Los atributos sizes escritos en Card/Modal/zoom no llegan al DOM medido. Las restricciones remotePatterns corresponden al loader optimizado; no constituyen una allowlist de descargas directas en img/unoptimized.

En admin, fill sin sizes produce `sizes=100vw` y candidatos640,750,828,1080,1200,1920,2048,3840 con `/_next/image?url=...&w=...&q=75`. Contrato comprobado con funciones del Next instalado, sin llamar al endpoint. Una miniatura de64 px anuncia así el ancho de pantalla. Next selecciona/recodifica el origen cuando se solicita, pero no se midió el servidor de imágenes ni su caché. Locales optimizables pasarían igualmente por Next; SVG/data/blob tienen excepciones propias del framework.

Next predeterminado ofrece WebP, quality75; no está activado AVIF. Cloudinary presets públicos fuerzan WebP, no f_auto. `fl_progressive` no demuestra visualización progresiva de WebP; `fl_lossy` tampoco garantiza «pérdida mínima» pese al comentario del helper. No se verificaron formatos reales de proveedor ni ahorro de bytes productivo.

Errores: Card, zoom, carrito, miniaturas/admin/ventas no incorporan recuperación onError. Modal solo cambia `imagenesCargadas` al completar la carga, no al fallar ni al cambiar de índice. Un404 inicial mantiene el spinner; después de una carga exitosa, una siguiente imagen no reinicia ese indicador. No hay fallback visible de error. Falta tanto public/placeholder.png como public/placeholder.jpg. Editor captura errores al guardar el canvas, no ofrece recuperación específica de carga de imagen/CORS.

## 4. Baseline reproducible: laboratorio local

Build E06 de producción aislado, mismos85 hashes, Chrome headless, altura900, viewports390/768/1280/1920 y DPR1/2. Una navegación/contexto nuevo por combinación, sin throttling ni caché HTTP real (la interceptación de Playwright deshabilita caché). No es Lighthouse, CrUX ni percentil de usuarios. Sin emulación de dispositivo físico.

Se usan18 productos sintéticos,12 iniciales+6 de página2, tres fotos por producto. Raster local generado con sharp: cuadrado1600×1600,portrait1600×2000,landscape2000×1200, patrón geométrico de líneas y superficies sólidas. Representa proporciones y detalle de alta frecuencia, no la complejidad visual/compresión de una prenda real. WebP80/85 se genera localmente para simular400/800; JPEG95 representa el archivo almacenado. No reproduce codecs, flags, metadatos, red, CDN, caché ni costos de Cloudinary.

Las URLs son exclusivamente loopback: `/fixtures/cloudinary.com/image/upload/...`. El texto en el path activa el helper actual; no es un dominio de proveedor. Cada respuesta es fulfill en memoria, nunca llega al servidor. Esa elección se apoya además en la prueba independiente del helper con URL de Cloudinary sintética como string, sin fetch.

Secuencia: primera carga hasta12 tarjetas y primera imagen decodificada; ventana350 ms; scroll al final y esperar18 tarjetas; abrir Fixture0; cambiar a imagen2 portrait; abrir zoom. Cada fase registra todas las imágenes, src/currentSrc/srcset/sizes/loading/fetchPriority, naturalWidth/Height, caja, superficie pintada calculada por contain, DPR, visibilidad, complete, solicitudes nuevas y ResourceTiming. El snapshot es una ventana de observación, no un instante exacto de pintura.

### Solicitudes y bytes por fase

Resultados iguales para las ocho combinaciones de este ensayo; cifras **solo de las fixtures**. Los bytes de payload son el buffer entregado por fulfill; ResourceTiming reporta esos bytes más300 por recurso en transferSize, no paquetes reales medidos en cable.

| Fase | Recurso solicitado | Intrínseca | Solicitudes nuevas | Payload fixture | transferSize reportado |
|---|---|---|---:|---:|---:|
| Inicial | 12 variantes w400,q80,WebP | 4×400²,4×320×400,4×400×240 | 12 | 173384 B | 176984 B |
| Paginación | 6 variantes w400,q80,WebP | 2 de cada proporción | 6 | 86692 B | 88492 B |
| Apertura modal | synthetic-0,w800,q85,WebP | 800×800 | 1 | 48170 B | 48470 B |
| Cambio de imagen | synthetic-1,w800,q85,WebP | 640×800 | 1 | 55510 B | 55810 B |
| Zoom | synthetic-1.jpg sin nuevo preset | 1600×2000 | 1 | 536212 B | 536512 B |

Total21 solicitudes de imágenes y899968 B de payload por recorrido. Cero URLs idénticas repetidas en el recorrido medido; tarjeta/modal del mismo recurso y modal/zoom de otro recurso son **variantes distintas**, no duplicación idéntica. Volver atrás/reabrir con caché real no está certificado. No se puede concluir que haya descargas duplicadas en producción.

Primeras4 imágenes sin lazy;8 con lazy. Aun así las12 se solicitan antes del scroll: el lazy nativo anticipa imágenes cercanas y no significa «solo dentro del viewport». Las6 de página2 se montan/solicitan al paginar; no se reinicia priority para ellas porque el índice es global. No hay solicitudes800 ni originales antes del modal/zoom. Normal: cero pageerrors y errores de imágenes; las URLs locales de prefetch a carrito/login/ayuda se abortan intencionalmente. Fallos404 únicamente en pruebas negativas.

### Relación con LCP y estabilidad

En la ventana inicial, LCP observado: H2 en390 (272/160 ms para DPR1/2), IMG en768 (296/336),1280(320/432),1920(384/328). Son tiempos de laboratorio con API instantánea, imágenes sintetizadas, cachés de recursos locales y sin latencia simulada; no sirven para afirmar mejora o rendimiento productivo. Después de interacción LCP deja de representar las imágenes del modal/zoom; su carga se observa por decodificación, no por LCP.

Suma de layout-shift sin recentInput:0 inicial en las ocho combinaciones; después de paginar0,07667 a390;0,00818/0,06463 a768 para DPR1/2;0,048875 a1280;0,03258 a1920. Salvo768, coinciden ambos DPR en corrida final. **No es CLS de sesión**: se suman entradas sin implementar ventanas de sesión, se realiza scroll programático y la página2 tiene6 ítems frente al skeleton de carga. No se capturaron fuentes de cada desplazamiento; no atribuir esa suma a imágenes ni declararla regresión E06. Cajas de imagen reservadas cuadradas; la evidencia no demuestra que cambiar formato reduzca CLS. Una medición válida de CLS productivo queda fuera del aislamiento autorizado.

## 5. Matriz de resolución y nitidez

Geometría medida, no estimada a partir de `sizes`. Requerimiento = lado visual×DPR, redondeo hacia arriba; referencia cuadrada y eje largo para otras proporciones con contain.

| Viewport | Columnas | Caja tarjeta | DPR1 requerido / recibido | DPR2 requerido / recibido | Lectura |
|---:|---:|---:|---:|---:|---|
|390|2|171²|171 /400|342 /400|Sobra resolución a1×; suficiente a2× en fixture|
|768|3|229,328²|230 /400|459 /400|Déficit a2×; escala1,147×|
|1280|4|292²|292 /400|584 /400|Déficit a2×; escala1,46×|
|1920|4|292²|292 /400|584 /400|Mismo déficit; contenedor limita ancho|

Portrait tarjeta: intrínseca320×400, visual0,8×lado por lado. Landscape:400×240, visual lado por0,6×lado. No se fuerza el recorte; el déficit relativo es igual. Esta es insuficiencia de muestreo, no valoración humana de cuánto desenfoque se percibe en fotos reales. Originales pequeños pueden limitar aún más el detalle.

| Superficie | Visual a390 | Visual a768/1280/1920 | Intrínseca recibida | Requerido a2× |
|---|---|---|---|---|
|Modal cuadrado|288×288|288×288|800×800|576×576|
|Modal portrait|230,4×288|230,4×288|640×800|461×576|
|Zoom portrait|390×487,5|720×900|1600×2000|780×975 /1440×1800|

Modal caja exterior358×320 a390 y672×320 desde768; padding16 reduce área útil a326×288 /640×288. Una landscape5:3 ocuparía480×288 en escritorio: requiere960×576 a2×, por encima del preset800×480. Es cálculo geométrico sobre código y fixture landscape, no recorrido modal landscape medido. Un panorama extremo puede aprovechar640 px de ancho y requerir1280. El zoom cuadrado podría ocupar900² a escritorio y necesitar1800² a2×; no imponer un límite1200 universal sin evaluar detalle.

## 6. Hallazgos priorizados

| ID / prioridad | Evidencia e impacto | Cambio mínimo propuesto | Esfuerzo y validación |
|---|---|---|---|
|IMG01 P2|Card400 fija sin srcset;390/768/1280/1920 no alteran URL. DPR2 escritorio pide584 y recibe400; test rojo|Variantes por tamaño/DPR con contain preservado; sizes acorde grilla|Medio; matriz y detalle portrait/landscape; evitar descriptors falsos|
|IMG02 P2|Placeholder png/jpg ausentes; imagen sin datos rota; test rojo png|Asset local válido y recuperación onError sin bucle|Bajo; ausencia de datos,404 y fallback fallido|
|IMG03 P2|Modal404 mantiene spinner; test rojo. Estado no reinicia por índice|Estado por imagen, error/reintento/fallback y limpieza al cambiar|Bajo/medio; carga retenida, error y cambio rápido, sin ampliar a accesibilidad E05|
|IMG04 P2|Zoom/ventas/editor descargan URL guardada directa; zoom fixture536212 B vs55510 B modal|Presupuesto de zoom por área/DPR; miniaturas ventas; mantener detalle del editor|Medio; costos productivos desconocidos; evaluar nitidez antes de limitar|
|IMG05 P2|Admin64/96 con fill sin sizes anuncia100vw; contrato Next verde confirma candidatos hasta3840|sizes explícito, eventualmente tamaño fijo64/96, sin cambiar auth|Bajo; simulación de atributos y selección real con ruta admin aislada en fase futura|
|IMG06 P3|Helper acepta substring en hostname/path ajeno; contrato rojo|Parsear URL y reconocer host/ruta de delivery explícitamente, conservar otras URLs|Bajo/medio; URLs locales/externas, query/versiones y transformaciones existentes; no implica exploit confirmado|
|IMG07 P2|Editor canvas.width/height=crop.width/height visual aunque sourceRect se multiplica por scaleX/Y|Separar resolución de exportación de preview, revisar rotación y transparencia|Medio; prueba de Blob real sin upload pendiente. No hay baseline visual de exportación en E02.1|
|IMG08 P3|sizes de Card omite tablet y límite max-width; actualmente inerte por unoptimized|Corregir al habilitar variantes; no vender cambio de sizes aislado como optimización|Bajo; breakpoints767/768/1023/1024 y ancho máximo|

Priority en primeras4 es una política fija potencialmente excesiva en móvil, no defecto demostrado de LCP; evaluar la imagen candidata antes de cambiarlo. El carrusel empieza por orden, la tarjeta por esPrincipal: discrepancia posible si principal no está primero, no caso confirmado con datos reales.

## 7. Propuesta de tamaños, formatos y riesgos

Propuesta para revisión, **no implementada**. Una sola capa de transformación por superficie: preferir loader Cloudinary que genere srcset con Next/Image, o srcset explícito equivalente; no encadenar Cloudinary y optimizador Next accidentalmente. Mantener una política definida para imágenes locales/externas que no soporte ese loader.

Tarjeta: candidatos192,256,320,384,480,640,768 px. Selección aproximada en matriz:390→192/384;768→256/480;1280 y1920→320/640 para DPR1/2.768 permite cubrir móvil cercano a767 donde dos columnas crecen a359,5 y DPR2 necesita719. Antes de activarlo verificar extremos y DPR3 si se agrega cobertura.

Sizes propuesto conforme contenedor/grilla: `(min-width: 1280px) 292px, (min-width: 1024px) calc((100vw - 112px) / 4), (min-width: 768px) calc((100vw - 80px) / 3), calc((100vw - 48px) / 2)`. Validar sintaxis/cálculo en navegador y medir bordes; no copiar sin pruebas. El padding cambia en escritorio, de ahí112 px. Un loader con candidatos en descriptor `w` debe entregar ese ancho intrínseco: usar width-only con relación preservada o metadatos reales; NO etiquetar320×400 como400w por aplicar fit a caja400². Si se usa c_limit en originales pequeños, también considerar que el ancho real puede ser menor al descriptor. Evitar upscale de originales sin detalle.

Modal:400/640/800/1280 como punto de partida según relación y espacio útil, no100vw genérico. Miniaturas64/96 requieren128/192 a2×;200 actual del carrito ya cubre96×2. Preservar o acordar explícitamente su cover; no aplicar c_fill a tarjeta/modal.

Zoom: cargar solo al abrir, derivar por relación/viewport/DPR, candidatos800/1200/1600/2000 con límite condicionado al original y posibilidad de detalle adicional si se autoriza; ninguna promesa de2000 máximo para archivos históricos. Mantener editor con original para trabajar, y definir resolución de exportación separadamente.

Formato: conservar inicialmente WebP80 tarjeta/85 modal para aislar efecto de resolución; comparar offline JPEG/WebP/AVIF sobre imágenes representativas antes de adoptar f_auto/q_auto. q_auto, AVIF y WebP no producen ahorros garantizados y pueden afectar textura/texto/alpha. JPEG de edición pierde transparencia; formatos deben probarse con fondos claros/oscuros. No introducir AVIF simplemente por disponibilidad.

Costos: más variantes implican más derivados y fragmentación de caché; limitar buckets. Optimizar por Next añade cómputo/caché/tráfico del servidor; mantener ambas capas puede recodificar dos veces. No hay precios ni volúmenes medidos del proveedor. Conservación de URLs/versiones, queries y transformaciones previas es requisito; no cambiar esquema ni reescribir imágenes existentes en esta etapa.

## 8. Plan mínimo posterior

1. **E02.2, autorización independiente:** helper robusto y política responsive para Card; corregir sizes junto con srcset; decidir fallback local y error. Archivos candidatos: cloudinary-utils.ts, ProductoCard.tsx, asset local, pruebas. Mantener grilla, guest cart, APIs y autorización intactos. Verificar las cuatro pruebas rojas pertinentes y matriz ampliada.
2. **E02.3:** tamaños/estado del modal y presupuesto zoom; miniaturas admin/ventas y carrito si se aprueba ese alcance. No mezclar foco/semántica/Escape de E05. Resolución del editor requiere subalcance explícito y prueba de exportación antes de tocar persistencia.
3. **E02.4:** regresión E01/E06, pruebas de nitidez con fixtures texturadas/transparencia, bytes/solicitudes/deduplicación, lint/typecheck/build aislados. Comparar misma metodología antes/después; proveedores reales quedan fuera salvo autorización posterior expresa.

## 9. Reproducción, controles y limitaciones

Runner: `node docs/audits/sec01-tools/verify-e021.cjs preflight`; luego `server` en terminal propia; comprobar GET loopback `/`200 y `/api/sesion`,`/_next/image`,`/admin`451; `browser`; detener solo PID propio del guard. `contracts` corre sin servidor. `browser` puede recibir un tercer argumento `baseline` para ejecutar únicamente8 diagnósticos verdes. La suite completa debe salir1 mientras sigan los defectos, no usar expected-fail/skip para ocultarlos.

La copia `.next-sec01-validation` debe tener el build aislado y85 fuentes coincidentes con output/e064/final-verification.json; el runner aborta si difieren o detecta nombres .env. No lee su contenido. Si falta build, usar modo `build` antes de preflight, con servidor detenido. `lint`, `typecheck`, `contracts` y `unit` conservan logs propios. No ejecutar dev de raíz ni apuntar estos tests a otro baseURL.

Guard de servidor bloquea net/tls/http/https/DNS/dgram/fetch y rutas de negocio. Browser intercepta todas las APIs y fixtures; aborta destinos externos, WebSockets y service workers. Entorno allowlisted con credenciales ficticias loopback9 y notificaciones deshabilitadas. El guard es control de proceso, no firewall del SO ni garantía universal frente a módulos nativos.

Build inicialmente bloqueado por el guard al crear IPC de Turbopack; se añadió guard específico que solo admite conexiones127.0.0.1 al puerto pasado al worker PostCSS bajo `.next/build`. HTTPS/fetch/DNS remoto y otros sockets siguen bloqueados. No se retiró el aislamiento para conseguir un build verde.

Pruebas iniciales E02.1:8 diagnósticos verdes+3 defectos rojos de navegador;3 contratos verdes+1 defecto rojo del helper. Ninguna optimización aplicada.94 pruebas Node existentes pasaron. **Desviación de la restricción de migraciones:** una prueba histórica incluida en esa suite ejecutó SQL de migración en PGlite efímero de memoria. No se invocó comando de migración ni base/servicio real, pero ese caso debió excluirse ante la prohibición general del usuario. El runner E02.1 ya lo excluye para próximas ejecuciones; las94 aprobadas describen la ejecución realizada, no el conteo futuro del runner.

Lint final exit0,0 errores/5 advertencias previas. TypeScript sin emisión exit0. Build aislado nuevo33/33,exit0, con Prisma generate local, sin cambios funcionales; utiliza caché de fuentes existente, no certifica build desde caché vacía. Aviso de middleware deprecado previo permanece. Guard de build probado adicionalmente con socket nativo simulado: admite solo destino IPC autorizado y rechaza host externo/puerto9/HTTPS; evidencia build-guard-probe.json. Integridad y puerto cerrado en final-verification.json. No se repitieron las118 pruebas UI históricas E01/E06; no se declara nueva suite212/212.

Incidencias del ensayo: primera corrida marcó8 fallos por esperar cero bloqueos aunque Next prefetch era bloqueado deliberadamente; se corrigió la clasificación de cuatro rutas locales permitidas como bloqueos esperados. También se retiró texto SVG que provocaba advertencias fontconfig y se diversificaron las primeras fotos para cubrir tres proporciones. Los números publicados corresponden a la corrida final, no a la calibración. La ruta del reporter se volvió absoluta para evitar tests/output; no cambia assertions. Los logs de calibración disponibles están en output/e021/attempt-1; no constituyen baseline final.

No se midieron rutas admin/carrito/ventas en navegador ni exportación del editor: su inventario es estático, respaldado por contratos de render de Next donde se indica. No se prueban Cloudinary real, CORS remoto, cache-hit CDN, calidad perceptual real, costos, móviles físicos ni otros motores. No se atribuyen las métricas de fixture a producción. Sin modificaciones funcionales, instalaciones, npm audit, lectura/cambio de .env, servicios reales, uploads, cron, mensajes, commit/push/deploy. **Detenerse al completar E02.1; no iniciar E02.2.**
