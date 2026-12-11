> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# Rendimiento y experiencia de compra: análisis y prompts por etapas

> **Seguimiento vigente — 02/12/2026:** consultar [Procesos y mejoras pendientes](PROCESOS-Y-MEJORAS-PENDIENTES.md). E01, E02, E03, E05 y E06 ya tienen validación local. E04 tiene baseline medido y limpieza de logs; la carga diferida se descartó por regresión, con otros alcances pendientes. La tabla y los prompts de octubre que siguen son el plan histórico, no una lista actual de trabajo sin realizar. La publicación y los controles externos siguen pendientes.

Fecha: **23/10/2026**. Proyecto: Fimu 2025. Sitio: https://fimu2025.vercel.app.

## Alcance y resultado del análisis

Se revisaron el catálogo, accesorios, tarjetas, modal, imágenes, sesión, autenticación, API pública, esquema Prisma y configuración de Next. **Este documento propone cambios; no los implementa.** La limpieza automática de reservas ya está activa y el usuario confirmó que funciona. Debe conservarse.

La revisión encontró dependencias innecesarias antes de mostrar productos, consultas que crecen con todo el catálogo y oportunidades para entregar imágenes adecuadas a cada pantalla. Son problemas observables en el código. **No se ejecutó Lighthouse, no se midieron bytes de imágenes ni tiempos reales de usuarios en esta revisión**: su impacto relativo debe confirmarse en la etapa E00. No se atribuye la lentitud al hosting ni se promete un porcentaje de mejora sin medir.

Versiones declaradas: Next 16.0.7, React 19.2.0, Prisma 6.19 y Tailwind 4. Las propuestas deben adaptarse a esas versiones; no requieren actualizar dependencias para empezar.

## Hallazgos concretos

Las líneas son referencias de esta revisión y pueden cambiar al implementar.

| Hallazgo | Evidencia local | Consecuencia probable | Etapa |
| --- | --- | --- | --- |
| El catálogo espera una sesión que no necesita para leer productos públicos | `app/page.tsx:38,67`; `app/accesorios/page.tsx:28,34`; `lib/session.ts` hace POST a `/api/sesion` | Se agrega una solicitud previa; si falla la sesión, puede quedar el skeleton indefinidamente | E01 |
| La portada espera también al contador del carrito | `app/page.tsx:72`, `Promise.all` antes de mostrar productos | El contador lento retrasa productos; un rechazo de red del contador puede impedir procesar una respuesta de productos exitosa | E01 |
| La paginación recorta después de leer toda la categoría | `app/api/productos/publico/route.ts:23,54,63` | Cada página consulta todos los productos y hasta tres imágenes por producto; crecen trabajo, transferencia DB→servidor y memoria. El JSON enviado al navegador sí queda paginado | E03 |
| Parámetros de paginación sin límites estrictos | Misma API, líneas 9–11 | Valores negativos, no numéricos o enormes producen comportamientos incoherentes y trabajo innecesario | E03 |
| Tarjetas con imagen fija de 400 px, modal de 800 px, `unoptimized` | `lib/cloudinary-utils.ts`; `app/components/ProductoCard.tsx:90–97`; `ProductoModal.tsx:276–284` | No se aprovecha un `srcset` generado por Next. `sizes` solo no crea variantes. El tamaño puede sobrar en algunas pantallas o faltar para densidades altas | E02 |
| El zoom usa directamente la URL almacenada | `app/components/ProductoModal.tsx:462–469` | Puede descargar un original grande; hay que medir sus bytes y dimensiones. `quality={100}` no transforma una imagen con `unoptimized` | E02 |
| Se priorizan siempre las primeras cuatro imágenes | `app/components/ProductoCard.tsx:95` | Pueden competir con recursos visibles más importantes, según viewport y ubicación del catálogo | E02 |
| Modal importado desde el inicio | `app/page.tsx:5`, `app/accesorios/page.tsx:4` | Incluye dependencias del modal en el grafo inicial; entre ellas, el reloj importa la lógica de reservas y Temporal. El coste exacto de los chunks está pendiente de medir | E04 |
| El modal pide repetidamente el detalle completo | `app/components/ProductoModal.tsx:48–50`; `app/api/productos/[id]/route.ts` | Cada 10 segundos vuelve a consultar metadatos e imágenes, aunque solo cambie la disponibilidad | E05 |
| Lecturas de identidad repetidas al abrir el modal | `ProductoModal.tsx`, efecto de verificación del carrito; `app/contexts/AuthContext.tsx` | Sesión → usuario autenticado → perfil → carrito puede formar otra cadena de solicitudes. La deduplicación real debe medirse | E05 |
| Scroll sin anticipación ni protección completa frente a respuestas antiguas | Portada/accesorios: `IntersectionObserver` con `threshold: 0.1`, sin `rootMargin`; efectos sin abortar las cargas del catálogo | Espera al llegar al final; cambiar rápidamente de categoría puede mezclar respuestas o páginas. El observador tampoco excluye explícitamente la carga inicial | E01/E06 |
| Errores confundidos con estados vacíos | Portada/accesorios: errores solo en consola; categorías marca carga completa en `catch`, pero no en respuesta HTTP fallida | Puede aparecer «No hay productos» o mantenimiento ante una falla; falta un reintento claro | E01 |
| Skeleton y grilla final no coinciden | `app/page.tsx:233` usa dos columnas; `ProductoGrid.tsx` pretende 2/3/4. `ProductoSkeleton.tsx` agrega un bloque de botón ausente en la tarjeta | Puede cambiar la geometría al terminar la carga y producir saltos visuales | E06 |
| Clases de Tailwind construidas por interpolación | `app/components/ProductoGrid.tsx`: `grid-cols-${...}` y `gap-${...}` | Riesgo de que falten clases en el CSS de producción; verificar el resultado compilado y usar mapas de clases literales | E06 |
| Middleware ejecuta comprobación de usuario en rutas públicas | `middleware.ts`; `lib/supabase/middleware.ts:32` | Puede agregar trabajo de autenticación innecesario. La existencia de un viaje remoto depende de la sesión y debe medirse, no suponerse | E08 |
| Detalles de carga global por revisar | Tres fuentes en `app/layout.tsx`; logs frecuentes en API/modal; `lib/prisma.ts` y configuración de despliegue | Oportunidades secundarias. No hay evidencia suficiente para culpar a fuentes, regiones, conexiones o arranque en frío | E04/E08 |

La API pública ya usa selección explícita de campos, las imágenes de tarjetas ya tienen transformación Cloudinary y las tarjetas reservan un contenedor cuadrado. Se debe mejorar lo existente, sin tratarlo como si no hubiera optimización.

## Orden recomendado y seguimiento

**Orden propuesto inicialmente: E00 → E01 → E02 → E03.** Actualización del24/10: E00 cerrada; el [plan basado en mediciones](../auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) antepone mantenimiento de seguridad independiente y propone E06 acotada después de E01 para corregir geometría antes de E02. Ninguna implementación autorizada todavía. Medir nuevamente antes de continuar. E05 modifica contratos; E07 y E08 siguen condicionadas a evidencia.

| Hecho | Etapa | Objetivo | Beneficio esperado, sin medir aún | Riesgo / dependencia |
| --- | --- | --- | --- | --- |
| [x] | E00 | Referencia inicial documentada, con limitaciones explícitas | Línea base y fallos reproducidos; ver cierre24/10 | Diagnóstico completo, no todas las validaciones aprobadas |
| [ ] | E01 | Mostrar productos sin esperar sesión/carrito | Alto potencial en primera carga y fallos de red | Bajo–medio; conservar identidad del carrito |
| [ ] | E02 | Imágenes adaptables y zoom controlado | Alto potencial si las imágenes dominan la carga | Medio; validar nitidez y variantes |
| [ ] | E03 | Consultas realmente paginadas | Alto al crecer el catálogo; impacto actual por medir | Medio; preservar orden y contrato |
| [ ] | E04 | Diferir JavaScript del modal | Menos trabajo inicial en móvil | Bajo–medio; no empeorar primer clic |
| [ ] | E05 | Detalle y disponibilidad más livianos | Menos consultas y mejor respuesta del modal | Medio; probar frescura y permisos |
| [ ] | E06 | Scroll, skeletons y navegación estable | Menos esperas visibles y saltos | Bajo–medio; después de E01 |
| [ ] | E07 | Primera página desde servidor y caché selectiva | Mejor descubrimiento inicial de contenido/imágenes | Medio–alto; después de E01/E03 |
| [ ] | E08 | Reducir trabajo de autenticación/infraestructura | Depende de mediciones del servidor | Alto si se alteran permisos; opcional |

## Reglas para ejecutar los prompts

Cada prompt incluye la lectura de este documento, por lo que puede copiarse por separado en un chat con acceso al repositorio. Ejecutar **una etapa por vez** y revisar su resultado antes de la siguiente.

- Conservar el diseño de la tienda y la calidad necesaria para inspeccionar prendas. Las mejoras de velocidad no deben ocultar defectos o detalles de las fotos.
- Mantener cookies HttpOnly, autorización del servidor, aislamiento de carritos y campos privados fuera de respuestas públicas. `isAdmin` del cliente nunca autoriza una operación.
- Mantener la zona Buenos Aires, las políticas guardadas de reservas activas, la pausa manual/horaria y el cron activo. No depender del navegador o del panel Ventas para liberar productos.
- La base del `.env` es real. Usar datos sintéticos y una base aislada para pruebas de escritura o volumen. No modificar duraciones reales, generar compras, enviar WhatsApp ni ejecutar migraciones de rendimiento en producción durante una prueba.
- No incluir secretos, cookies, contactos ni cadenas de conexión en documentación, mediciones o HAR. No leer `.env` para documentar sus valores.
- No cachear respuestas de carrito, identidad, administración ni estados sensibles como si fueran contenido público estable. Una imagen en caché no equivale a disponibilidad en caché.
- No instalar analítica, servicios pagos ni actualizar el framework por iniciativa de esta tarea. Los cambios de infraestructura deben justificarse con evidencia.
- Respetar cambios existentes. No hacer push/deploy como parte implícita de una etapa. Entregar código y comprobaciones; indicar si necesita publicación o migración.
- Al terminar una implementación: validaciones acordes al cambio, TypeScript/lint/build cuando corresponda; suites de seguridad/reservas si toca sus flujos. No afirmar que pasaron pruebas que no se ejecutaron. Anotar archivos, evidencia, limitaciones y reversión en la bitácora al final.

## E00 — Medir antes de cambiar

**Propuesta:** reproducir el recorrido de un comprador nuevo y uno recurrente. Separar tiempo del documento/API, descarga de imágenes, ejecución de JavaScript y espera artificial de la interfaz. No usar `next dev` como referencia de producción.

Registrar tres corridas de laboratorio con el mismo dispositivo/perfil de red y comparar la mediana; separar caché fría y caliente. Incluir portada, accesorios, cambio de categoría, scroll y primera apertura de modal/zoom. Observar Network y Performance, no solo el puntaje agregado de Lighthouse.

| Medida | Antes | Después | Condiciones |
| --- | --- | --- | --- |
| LCP y elemento que lo genera | Pendiente | Pendiente | No asumir que es una foto: puede ser el título |
| CLS | Pendiente | Pendiente | Incluir carga de categorías, fuentes y grilla |
| Interacción de abrir modal/cambiar imagen | Pendiente | Pendiente | Medición de laboratorio, no presentarla como INP de campo |
| Tiempo hasta primera tarjeta y primera imagen útil | Pendiente | Pendiente | Desde navegación, viewport fijo |
| API pública: TTFB y duración total | Pendiente | Pendiente | Misma categoría/página, frío/caliente |
| Bytes de imágenes de primera pantalla / zoom | Pendiente | Pendiente | Transferencia y recurso, ancho y DPR |
| JavaScript inicial transferido / tiempo de ejecución | Pendiente | Pendiente | Producción, sin extensiones |
| Solicitudes antes de ver productos / al abrir modal | Pendiente | Pendiente | Invitado y usuario autenticado |

Referencias orientativas de experiencia real: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1, evaluadas en el percentil 75 de visitas. Tres corridas locales no constituyen ese percentil ni garantizan cumplirlo. [Fuente: Web Vitals](https://web.dev/articles/vitals).

**Prompt E00**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y ejecutá solo E00.
Prepará una referencia inicial reproducible del rendimiento de Fimu, sin cambiar
código de aplicación ni datos reales. Usá un build de producción o el sitio
publicado con lecturas acotadas, sin pruebas de carga sobre producción.
Medí portada, accesorios, cambio de categoría, scroll y apertura de modal/zoom,
con caché fría y caliente. Registrá dispositivo, red, viewport, DPR, commit,
fecha, mediana de tres corridas y herramientas. Identificá las cadenas de
solicitudes, el LCP real, bytes de imágenes y JS, y tiempo hasta productos.
Si no hay navegador/herramienta disponible, documentá la limitación y los pasos
manuales exactos; no inventes métricas ni confundas tiempos HTTP con LCP/INP.
Guardá evidencia sin datos privados en docs/RENDIMIENTO-MEDICIONES.md y agregá
una entrada en la bitácora del documento de análisis. Recomendá la próxima etapa
según resultados; no implementes todavía optimizaciones.
```

## E01 — Desbloquear el catálogo y manejar errores

**Propuesta:** carga pública independiente de la sesión. El contador tiene su propio estado y su fallo no bloquea imágenes/productos. Resolver categoría visible de forma coherente, cancelar respuestas obsoletas y proteger carga inicial/scroll con una única solicitud por página/categoría.

**Aceptación:** con `/api/sesion` o el contador lentos/fallando, el catálogo aparece; un fallo de productos muestra reintento, no un vacío engañoso. Cambiar categoría rápido no mezcla resultados. El mantenimiento solo aparece cuando una consulta exitosa confirma que no hay categorías visibles.

**Prompt E01**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E01 con sus reglas.
En portada y accesorios, separá la lectura pública del catálogo de getSessionId
y del contador del carrito. Mostrá productos al recibirlos sin esperar respuestas
de identidad/carrito; conservá la cookie HttpOnly y los flujos de compra.
Resolvé categorías visibles sin disparar cargas contradictorias. Separá estados
de carga, error, vacío real y mantenimiento. Agregá reintentos comprensibles.
Cancelá/ignorá respuestas obsoletas al cambiar categoría y evitá que el scroll
duplique solicitudes o arranque antes de terminar la primera página. Reiniciá
paginación y hasMore correctamente, sin borrar la lista ante un error al cargar más.
Verificá sesión/contador fallidos, red lenta, cambios rápidos de categoría,
catálogo vacío real y accesorios. Usá pruebas de regresión para las carreras
y fallos de red, sin conectarlas a producción. Documentá resultados y reversión.
No agregues caché de disponibilidad ni cambies políticas o tareas de reservas.
```

## E02 — Entregar imágenes del tamaño adecuado

**Propuesta:** elegir una sola estrategia principal de transformación. Candidata: loader Cloudinary para `next/image` que genere variantes a partir de URL original y ancho solicitado, con `srcset`/`sizes` acordes a 2/3/4 columnas, márgenes y ancho máximo. Alternativa: optimizador estándar de Next, solo después de comparar coste/latencia. Evitar encadenar accidentalmente el preset fijo con otra transformación del mismo propósito.

El zoom debe tener resolución suficiente para examinar prendas, pero no descargar siempre el original sin límite. Ajustar carga prioritaria al contenido visible; no precargar todas las fotos. Un placeholder pequeño puede mejorar percepción, pero no sustituye reducir bytes. No generar placeholders descargando fotos en cada render.

Next documenta loaders y tamaños adaptables; Cloudinary permite variantes según ancho/densidad. Verificar la API compatible con Next 16 instalado; no cambiar `priority` por otra propiedad solo por estilo sin medir el efecto. [Next Image](https://nextjs.org/docs/app/api-reference/components/image), [Cloudinary responsive images](https://cloudinary.com/documentation/responsive_images).

**Aceptación:** inspeccionar `currentSrc`, ancho natural y bytes en móvil/tablet/escritorio y DPR 1/2. No hay originales innecesarios en la grilla ni doble optimización involuntaria. Comparar fotos con texto, texturas y defectos; sin recortes de prendas. Imagen rota muestra alternativa y permite continuar.

**Prompt E02**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E02 con sus reglas.
Revisá ProductoCard, ProductoModal, cloudinary-utils y next.config para ofrecer
imágenes adaptables de verdad. Elegí y justificá una estrategia única: preferir
variantes Cloudinary con loader/srcset compatible con Next 16, sin encadenarlas
con presets fijos que vuelvan a transformar el mismo recurso.
Implementá tamaños acordes al layout 2/3/4 columnas, contenedor y DPR; verificá
URLs originales, versionadas, ya transformadas y recursos locales/no Cloudinary.
Limitá resolución/calidad del zoom de forma razonable conservando detalles de
prendas. Priorizá solo imágenes relevantes de la primera pantalla; lazy loading
para el resto. Manejá carga/error por imagen, usando onLoad compatible con Next.
No reemplaces originales almacenados ni migres imágenes. No expongas secretos.
Probá URLs y fallback; medí currentSrc, dimensiones y bytes antes/después en
móvil/tablet/escritorio. No des por hecha una mejora de peso si el DPR exige más
resolución. Documentá elección, calidad visual, métricas y cómo revertirla.
```

## E03 — Paginar dentro de PostgreSQL

**Propuesta:** ordenar y limitar productos en la consulta, antes de cargar sus imágenes. Conservar «disponibles primero; dentro de cada grupo, fecha descendente» y añadir `id` como desempate. **Ordenar por `estado` alfabéticamente no equivale a la regla actual**, que agrupa reservados/vendidos juntos por fecha. Una opción es consultar IDs paginados con SQL parametrizado y rango CASE, y después cargar únicamente esos productos, restituyendo su orden.

Los índices deben elegirse con el plan de ejecución y datos de prueba, no añadir un índice compuesto suponiendo que satisface un CASE. Mantener `total`/`totalPages` mientras haya consumidores; eliminar `count` solo mediante un cambio de contrato comprobado. Reducir a portada/metadatos necesarios cuando el modal pueda obtener el detalle completo sin regresiones. Asegurar que la portada principal no se pierda por limitar imágenes antes de encontrar `esPrincipal`.

**Aceptación:** base sintética grande, no una copia de compradores. Mismas páginas/orden para conjunto estático, sin duplicados por empates; consultas acotadas a la página. Explicar que movimientos de disponibilidad entre peticiones pueden desplazar paginación por offset; definir deduplicación/refresco, no prometer una instantánea estable inexistente.

**Prompt E03**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E03 con sus reglas.
Refactorizá GET /api/productos/publico para no leer toda la categoría y después
hacer sort/slice en memoria. Validá page/limit como enteros positivos acotados
y categoria contra el conjunto admitido, sin romper categorías configuradas.
Conservá el orden actual: disponibles primero; reservados/vendidos comparten
grupo; fecha descendente e id como desempate. Elegí una consulta paginada real
compatible con Prisma 6.19/PostgreSQL, con parámetros seguros. Si consultás IDs
y luego detalles, restituí el orden y evitá N+1. Conservá el contrato o actualizá
todos sus consumidores explícitamente. No publiques campos privados.
Evaluá selección de una portada correcta, conteo e índices con evidencia.
Probá en base aislada con datos sintéticos: empates, varias categorías, portada
fuera de las primeras imágenes, límites inválidos y páginas vacías. Documentá
qué ocurre si cambia disponibilidad entre páginas. Medí plan/filas/tiempos.
Si hace falta un índice, prepará una migración aditiva y reversión, sin aplicarla
a producción en esta etapa. Mantené frescura del estado de reservas.
```

## E04 — Reducir JavaScript antes de la primera interacción

**Propuesta:** cargar el modal bajo demanda desde el componente cliente y mostrar un estado de apertura inmediato. Considerar precarga por intención (foco/hover) solamente si la primera apertura queda lenta. Analizar los chunks para confirmar si Temporal y otros módulos dejan de ser iniciales: importaciones estáticas no prueban por sí solas el tamaño transferido.

Revisar si las tres fuentes se necesitan en todas las rutas, sin cambiar identidad visual sin motivo. Retirar logs de objetos completos en UI y ruido de solicitudes, conservando diagnósticos útiles y sin datos privados. La carga diferida está soportada por Next; debe verificarse el comportamiento del límite cliente/servidor en la versión instalada. [Documentación de carga diferida](https://nextjs.org/docs/app/guides/lazy-loading).

**Prompt E04**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E04 con sus reglas.
Medí el JS inicial y diferí ProductoModal en portada/accesorios usando una
importación dinámica compatible con el componente cliente. Mostrá feedback al
abrir y manejá fallo de descarga con reintento. Evitá descargar inmediatamente
el chunk de forma que anule el beneficio; evaluá precarga por intención si ayuda.
Comprobá en el build si Temporal/lógica del reloj quedan fuera de la descarga
inicial cuando no se necesita el modal, sin reescribir cálculos de reservas.
Auditá fuentes realmente utilizadas y logs de depuración; cambiá solo lo que
la evidencia justifique. No elimines controles de seguridad ni errores útiles.
Compará bytes/ejecución inicial y demora de primera apertura, no solo tamaño
total del build. Validá abrir, cerrar, cambiar producto y falla del chunk.
Registrá resultados, limitaciones y reversión; no avances a otras etapas.
```

## E05 — Modal liviano, disponibilidad fresca

**Propuesta:** cargar una vez el detalle; actualizar después un contrato pequeño de estado/tiempo. Considerar una ruta pública explícita de disponibilidad que nunca incluya comprador ni cambie su respuesta según rol. Si una ruta existente entrega campos administrativos para ciertas sesiones, su respuesta **no puede entrar en una caché pública**.

Pausar polling al ocultar pestaña/cerrar modal y refrescar al volver. Una petición por vez, cancelación al cambiar producto y reintento con espera ante error. Reutilizar contexto de identidad y deduplicar lecturas propias sin quitar validación del servidor. Sincronizar `yaEnCarrito` cuando una reserva expira y el backend elimina el item: un valor antiguo también puede mantener un botón bloqueado.

**Aceptación:** expiración, pausa/reanudación y venta se reflejan con la misma frescura observable o mejor. No descargar fotos/metadatos completos cada 10 segundos. Cambio rápido de producto no mezcla resultados ni genera errores de índice en el carrusel.

**Prompt E05**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E05 con sus reglas.
Separá detalle estable del producto y actualización liviana de disponibilidad
en ProductoModal. Definí un DTO público mínimo, sin datos del comprador/propietario,
y preservá serverNow, política y campos necesarios para el reloj actual.
Implementá polling sin solapamientos, abortable, suspendido cuando la pestaña
está oculta y con refresco inmediato al volver; mantené actualización adecuada
para reservas. Conservá las validaciones del servidor y el cron independiente.
Reducí consultas repetidas de identidad usando el contexto disponible, sin
confiar en el rol del cliente. Actualizá pertenencia al carrito ante expiración
y otras operaciones para no dejar el botón bloqueado por yaEnCarrito obsoleto.
Mantené la galería estable al recibir detalle completo o cambiar sus imágenes.
Probá carreras, cerrar/reabrir, volver de segundo plano, reservar, vencer, vender,
pausar y reanudar en entorno aislado. Compará solicitudes/bytes por minuto.
Documentá contratos, autorización, métricas y reversión. No agregues caché pública
a respuestas dependientes de cookies ni modifiques el algoritmo de reservas.
```

## E06 — Scroll y estados visuales sin saltos

**Propuesta:** anticipar la siguiente página con un margen medido, no descargar todo el catálogo. Conservar un botón accesible «Cargar más»/«Reintentar» como alternativa. Unificar grilla y skeleton, usar clases Tailwind literales y mantener el espacio de imágenes y textos. Evitar perder posición al cerrar modal o volver al catálogo; si se restauran datos, revalidar disponibilidad.

**Prompt E06**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y aplicá solo E06, partiendo de E01.
Mejorá scroll infinito en portada/accesorios con anticipación moderada y sin
peticiones duplicadas, descarga ilimitada o cambio inesperado de categoría.
Proporcioná Cargar más/Reintentar accesible y conservá productos ya cargados
ante errores. Reutilizá una solución común sin abstraer por encima de lo necesario.
Alineá ProductoSkeleton con ProductoCard y la grilla 2/3/4. Reemplazá clases
Tailwind interpoladas por mapas de clases completas que el build pueda detectar.
Preservá posición al cerrar modal y evitá saltos por cargas de categorías/fotos.
Comprobá teclado, foco visible, mensajes de estado y movimiento reducido.
Validá CSS de producción en móvil/tablet/escritorio y red lenta, midiendo CLS
y espera al final del listado. No predescargues todo ni alteres reservas.
Registrá lo realizado y su verificación en la bitácora.
```

## E07 — Primera página desde servidor; caché solo donde sea segura

**Propuesta condicionada:** si E01–E04 dejan una espera relevante tras hidratar, renderizar la primera página pública en servidor y conservar controles/scroll/modal como partes cliente. Usar una función de consulta compartida con la API, no una llamada HTTP del servidor a su propia URL pública. Revisar si la consulta aumenta el TTFB y si una frontera de streaming ayuda: SSR no garantiza por sí solo ser más rápido.

Separar contenido estable (metadatos/fotos/categorías) y estado vivo antes de introducir caché. Empezar sin cachear estado de producto; después definir claves, caducidad e invalidación en altas, cambios, borrados y visibilidad. Si el orden depende del estado, también necesita frescura. No basta con cachear el JSON actual durante un minuto: podría seguir indicando disponible un producto ya reservado o vendido.

**Prompt E07**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y evaluá/aplicá solo E07, después
de medir E01/E03. Si no hay beneficio justificable, documentá y no agregues complejidad.
Prepará primera página pública desde un Server Component con función de consulta
compartida; dejá interacción/paginación/modal en componentes cliente. No hagas
fetch HTTP a la propia aplicación desde el servidor ni envíes modelos privados.
Evitá refetch duplicado al hidratar. Mantené selección de categoría y disponibilidad
actual, midiendo TTFB además del tiempo hasta imágenes/LCP.
Para cualquier caché, especificá datos, claves, TTL, invalidación y todas las
mutaciones que la afectan. Separá metadatos estables de estado/temporizador vivo;
no caches carrito, identidad, administración o respuestas dependientes de cookies.
No muestres una acción de compra habilitada basándote únicamente en estado viejo;
el servidor sigue validando disponibilidad y ownership en cada operación.
Probá publicación/edición/borrado de productos, cambios de categoría, reserva,
venta y expiración. Documentá beneficio medido, cobertura y reversión.
```

## E08 — Autenticación y servidor: optimizar con evidencia

**Propuesta condicionada:** distinguir tiempo en middleware, consulta de usuario, Prisma y respuesta. Permitir un paso público rápido solo para métodos/rutas realmente públicos, sin eludir la actualización de sesión donde haga falta ni proteger APIs únicamente desde el middleware. GET y PUT de categorías, por ejemplo, tienen requisitos distintos.

Revisar regiones de ejecución/base, pooling y arranques fríos si las mediciones señalan al servidor. No asumir que el singleton de Prisma está roto ni que pagar otro plan resolverá el problema. No recomendar cambios de región o parámetros de conexión sin documentación actual del proveedor y datos del proyecto.

**Prompt E08**

```text
Leé docs/ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md y trabajá solo E08 si las mediciones
señalan coste relevante en autenticación/servidor. Instrumentá tiempos agregados
sin tokens ni datos privados; distinguí middleware, auth, consultas y respuesta.
Revisá matcher/updateSession y evaluá una exclusión explícita por ruta y método
para lecturas realmente públicas. No excluyas /api en bloque. Preservá refresh
de cookies donde corresponde y requireAdmin/identity dentro de cada operación.
Probá invitado, usuario, admin, sesión expirada, escritura prohibida y aislamiento
de carritos; corré suites de seguridad/reservas si modificás esos caminos.
Inspeccioná configuración de regiones/pooling solo con acceso disponible y sin
imprimir credenciales. Contrastá recomendaciones con documentación oficial actual.
No cambies plan, región ni base real automáticamente. Si falta acceso, detallá
qué verificar y dejá la mejora condicionada. Entregá evidencia antes/después,
riesgos concretos y reversión; no hagas cambios especulativos.
```

## Publicación y verificación de cada etapa

1. Completar solo una etapa y registrar su commit cuando se decida guardarlo.
2. Validar localmente con build de producción; no detener servidores ajenos al proyecto ni ejecutar comandos que maten todos los procesos Node.
3. Probar escrituras en un entorno aislado. Un Preview que conserve el mismo DATABASE_URL sigue usando la base real.
4. Publicar la versión revisada. Cambios de componentes, API o middleware requieren deploy; un Markdown por sí solo no cambia el sitio.
5. Comparar con E00 bajo condiciones equivalentes. En producción hacer comprobaciones acotadas, sin carga masiva ni compras ficticias.
6. Mantener verificación del cron activo y del flujo de reserva. No marcar completa una etapa si solo mejoró una medición y rompió compra, permisos o frescura.
7. Si hay regresión, revertir únicamente el cambio de esa etapa y desplegar la corrección. Para una migración aditiva, evaluar compatibilidad antes de retirar columnas/índices; no usar resets de base.

## Bitácora por completar

### 23/10/2026 — Análisis inicial

- Revisado código de catálogo, accesorios, tarjetas, modal, imágenes, identidad, middleware, API, esquema y configuración.
- Consultadas fuentes oficiales de Next Image, carga diferida, Cloudinary y Web Vitals. La documentación web puede describir versiones posteriores: aplicar solo APIs compatibles con las instaladas.
- Creado este documento con hallazgos, orden sugerido, prompts y criterios de aceptación.
- No se modificó aplicación, base, configuración de reservas, cron, dependencias ni despliegue.
- No se obtuvieron mediciones de navegador. Todas las casillas de implementación quedan pendientes.

### 23/10/2026 — E00: referencia inicial con medición de navegador pendiente

- Commit local revisado: `8466df03105677fe4b4a14b3fe4fdaded3fccf20`; commit publicado no verificado. Se conservaron los cambios documentales previos.
- Aplicados los skills `seo-performance`, `ux-ui-audit` y `code-review`. Revisados stack, configuración, catálogo, accesorios, imágenes, modal, identidad y pruebas existentes.
- Evidencia: el código mantiene la espera de sesión antes del catálogo y el `Promise.all` con contador en portada. Peso de imágenes, chunks, tiempos y LCP real siguen sin medirse.
- La herramienta de navegador devolvió inventario vacío. Se aplicó la alternativa prevista en E00: limitación explícita y protocolo manual reproducible, sin inventar métricas ni sustituirlas por tiempos HTTP.
- Entregados [RENDIMIENTO-MEDICIONES.md](RENDIMIENTO-MEDICIONES.md) y [auditoría E00](../auditorias/2026-10-23-E00-rendimiento-ux.md), con escenarios frío/caliente, tres corridas, identidad, ventanas de medición, extracción segura y cálculo de mediana.
- Verificación: TypeScript pasa; seguridad 44/44 y reservas 44/44 pasan con mocks/PGlite aislado. Lint falla por dos errores en `.backups/verify-reservas-cron.cjs`, con dos advertencias adicionales; no se corrigieron archivos ajenos a E00. Build no ejecutado: alcance documental y sin navegador para medir; detalle en el informe.
- No se leyó `.env`, no se hicieron solicitudes a Fimu, escrituras reales, cambios de aplicación, dependencias, políticas de reservas, zona horaria o cron. No hay deploy ni migración requeridos por esta entrega.
- Recomendación provisional: E01 por evidencia estática, previa autorización del usuario; completar la línea base visual antes de comparar mejoras. No se iniciaron optimizaciones.
- Reversión: retirar únicamente los dos informes nuevos y esta entrada; conservar el análisis original y los demás cambios existentes.
- Estado: E00 documentada con limitación; referencia numérica pendiente. La casilla E00 permanece sin marcar. E01 pendiente de autorización.

### 24/10/2026 — E00: cierre del diagnóstico con navegador y evidencia

- Estado actual: **E00 completa como diagnóstico del alcance autorizado, con limitaciones**. La entrada del23/10 anterior conserva el estado histórico previo a disponer de Chrome/Playwright y los seis Lighthouse. La cobertura numérica por escenario, incluidos NM/NA y cargas incompletas, está en el [cierre E00](../auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md); la tabla de medidas del prompt sigue siendo una plantilla, no resultados.
- Se verificaron los seis JSON y estadísticas: Performance mediano88 desktop/96 mobile; LCP simulado1,918/1,446 s. No confundir con primer producto: en24 navegaciones Chrome instrumentadas, foto fría mediana6,386/4,643 s. LCP móvil es el título.
- Axe y teclado confirman enlace al carrito sin nombre, tarjetas no operables por teclado, modal sin manejo de foco/Escape y targets pequeños. CSS publicado no contiene variantes pretendidas3/4 columnas. Mocks confirman carreras de categoría, pérdida de página1 por fallo de contador y bucle de scroll ante500; todas las API de esos escenarios fueron interceptadas localmente.
- TypeScript y44 pruebas de seguridad+44 de reservas pasan; lint mantiene2 errores previos. Build habitual bloqueado en Prisma EPERM, Turbopack aislado falla por junction; compilación diagnóstica webpack con entorno sintético y cliente Prisma existente pasa. No confundir ese resultado con validación del build/despliegue habitual.
- Prioridad nueva por evidencia: revisar exposición y actualizar Next/transitivas vulnerables como **prerrequisito de seguridad independiente**; luego E01. Propuesta de rendimiento: E01→E06 acotada→E02→E03→E04→E05→evaluar E07/E08. E06 mantiene su dependencia original de E01 y adelanta la corrección de geometría que afecta imágenes. Subalcances de accesibilidad y seguridad requieren aprobación explícita; no se redefinen etapas.
- No se modificaron fuentes de aplicación, package/lockfile ni configuración preexistentes durante esta continuación; cambios anteriores preservados. Sin `.env`, migraciones reales, reservas, notificaciones, commit, push o deploy. Se crearon documentación, scripts/artefactos de diagnóstico y copia aislada de build ignorada por Git.
- **E01–E08 continúan pendientes de autorización.** Evidencia y plan de aceptación por tarea: [E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md](../auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md).

### Plantilla para una etapa

```text
Fecha / etapa / commit:
Problema y evidencia anterior:
Archivos y comportamiento cambiados:
Decisiones y alternativas descartadas (motivo):
Pruebas ejecutadas y resultados:
Mediciones antes/después y condiciones:
Efecto sobre reservas, seguridad y calidad de imágenes:
Deploy/migración requerido o realizado:
Limitaciones y pendientes manuales:
Reversión:
Estado: pendiente / en curso / verificada:
```
