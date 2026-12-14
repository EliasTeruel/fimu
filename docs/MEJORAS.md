# Consolidado de mejoras realizadas

Actualizado: **13/12/2026**. «Local» se refiere al código de trabajo y a la evidencia indicada, no a lo publicado. Las cifras históricas pertenecen a sus propias ejecuciones.

## Mejoras incorporadas

| Área / código | Qué cambió y para qué | Estado y respaldo |
| --- | --- | --- |
| E00 — diagnóstico inicial | Línea de base de rendimiento/UX, navegador, dependencias y seguridad para priorizar etapas | Completado como referencia histórica, no como métrica del código actual. [Cierre original](archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) |
| Identidad, carrito y permisos | Cookie segura de invitado, identidad verificada, propiedad de items y migración de carrito, permisos en APIs y layout, datos privados fuera de respuestas públicas | Implementado; pruebas de autorización incluidas en la suite actual. [Registro original](archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md) |
| Reservas configurables | Duración, pausa diaria y zona, política por reserva, saldo al pausar, conflictos de edición, reloj referido al servidor y limpieza autenticada | Implementado; reglas en [RESERVAS](RESERVAS.md). Migración/activación reales registradas el 23/10, salud actual pendiente |
| SEC01 — dependencias y widget | Actualización de Next/dependencias y sustitución de next-cloudinary por wrapper controlado con carga y manejo de errores | Incorporado; [contrato Cloudinary](audits/SEC01.3-CONTRATO-CLOUDINARY.md). Upload/proveedor real pendiente |
| SEC01.6 / SEC01.7 — Prisma | Prisma, cliente y adapter-pg 7.10.1; deepmerge-ts 8.0.2; configuración CLI y runtime adaptadas; instalación Windows sincronizada | Validación aislada y dependencias locales comprobadas. [Migración](audits/SEC016-PRISMA7-20261203.md), [Windows](audits/SEC017-INSTALACION-WINDOWS-20261203.md). La aceptación temporal antigua de Prisma 6 no sigue siendo el estado actual |
| E01 — carga del catálogo | Independencia de sesión/contador; descarte de respuestas obsoletas; categorías y páginas coherentes; reintento explícito sin bucles | Validado localmente. [Implementación](audits/E01-IMPLEMENTACION.md) |
| E06 — grilla y navegación | Tarjetas y skeleton coherentes, grilla responsive, control de scroll/paginación y recuperación de errores | Validado en tamaños móviles/escritorio. [Implementación](audits/E06-IMPLEMENTACION.md), [cierre](archivo/auditorias/E06-ESTADO.md) |
| E02 — imágenes y fuentes | Imágenes según tamaño, fallback accesible, zoom bajo demanda, manejo de errores/eventos tardíos y fuentes locales | Cerrado localmente. [Cierre E02](audits/E02-CIERRE.md). CDN y equipos reales no certificados |
| E03 — consultas del catálogo | Paginación en PostgreSQL, orden y contrato público conservados, validación SQL/Prisma/concurrencia y mediciones | [SQL](audits/E034-SQL-20261201.md), [Prisma](audits/E034-PRISMA-20261201.md), [rendimiento](audits/E034-RENDIMIENTO-20261201.md) |
| E03.5 — imágenes acotadas | Hasta tres filas de imágenes por producto desde DB, en consulta conjunta sin N+1 | 19 contratos DB, 600 muestras/76 planes. Con 12 fotos/producto: 75 % menos filas transferidas desde DB; no reduce necesariamente filas físicas examinadas ni bytes HTTP. [Informe](audits/E035-IMAGENES-20261204.md) |
| E05 — ficha/modal | Teclado/foco, disponibilidad y refresco sin solapamientos, recuperación y comportamiento responsive | Validado en laboratorio. [Implementación](audits/E05-IMPLEMENTACION.md), [Docker](audits/E05-DOCKER-20261201.md) |
| E04 — diagnóstico y logs | Baseline de JS y retirada de 21 logs de depuración de carrito/admin | [Informe](audits/E04-DOCKER-20261202.md). No equivale a revisar todos los logs del servidor |
| RC01 — entrega revisable | Fuentes seleccionadas, diff, inventario, hashes, checkpoints y validación aislada | [Proceso de entrega](audits/RC01-VERSION-REVISABLE-20261203.md) |
| RC02 — guardado administrativo | POST/PUT comprueba respuesta; errores HTTP/red conservan borrador; éxito sólo tras respuesta correcta | Diez escenarios dirigidos, incluidos en suite actual. [Informe](audits/RC02-GUARDADO-ADMIN-20261204.md). Creación idempotente ante respuesta perdida todavía pendiente |
| E04.1 — editor bajo demanda | Editor/crop se descarga al abrir; espera cancelable, error/reintento, foco y scroll restaurados | 12 muestras, tres escenarios funcionales. 17.116 bytes de JS inicial descomprimido menos (4.523 comprimidos); apertura agrega 25–40 ms de mediana local. [Informe](audits/E041-EDITOR-ADMIN-20261204.md) |
| Documentación | Centro único, guías actuales, inventario de movimientos y archivo de documentos reemplazados | [Informe de consolidación](audits/DOC01-CONSOLIDACION-20261204.md). No cambia el comportamiento de la aplicación |
| RC03 — revisión y recuperación | Candidato con documentación consolidada; diff aplicado/revertido en copia y fuentes de r12 recuperadas con hashes exactos; matriz de reversión por grupo | [Informe RC03](audits/RC03-CANDIDATO-RECUPERACION-20261204.md), [ficha vigente](DESPLIEGUE-Y-RECUPERACION.md). No incluye recuperación de datos ni despliegue |
| E04.2 | ReservaConfig diferido. Ahorro inicial de 3.467 bytes y 1.153 comprimidos. Temporal sigue compartido. | [Referencia](audits/E042-RESERVA-CONFIG-20261204.md) |
| E07.1 | Primera página junto a categorías, con recuperación y sin caché nueva. 26 recorridos de navegador de esa etapa. | [Referencia](audits/E071-PRIMERA-CARGA-20261204.md) |
| OP01 | Ficha de destino y ensayo propuesto. | [Referencia](audits/OP01-RECUPERACION-OPERATIVA-20261204.md) |
| OP02 | dev:clean deja de cerrar procesos ajenos. | [Referencia](audits/OP02-DEV-CLEAN-20261205.md) |
| E08.1 | Dos GET públicos exactos omiten consulta de sesión. | [Referencia](audits/E081-MIDDLEWARE-PUBLICO-20261205.md) |
| E08.2 | AuthProvider descarta respuestas tardías y comparte consultas en curso. | [Referencia](audits/E082-AUTH-PROVIDER-20261205.md) |
| DOC02 | Seguimiento en 21 fichas. | [Referencia](audits/DOC02-ISSUES-20261205.md) |
| UX · 11/12 | Diálogos nativos con foco restaurado y scroll. Contacto añade autocompletado, errores anunciados y bloqueo de cierre durante envío. Tipos, lint dirigido y 44 pruebas de autorización registrados ese día. | [Referencia](audits/../PRUEBAS-MANUALES.md) |
| Seguridad · 12/12 | Control de envío explícito y parches de dependencias. | [Referencia](audits/SEGURIDAD-20261212.md) |
| Validación · 12/12 | Fixture de accesibilidad actualizado para cargar useNativeDialog. | [Referencia](audits/VALIDACION-20261212.md) |

## Decisiones históricas

La carga diferida de los modales públicos se probó en dos variantes y se descartó: reducía portada pero empeoraba accesorios con prefetch normal. No repetir los mismos imports esperando otro resultado. Temporal siguió inicial. Esto no contradice la carga diferida del editor administrativo, que tiene medición y consumidores diferentes.

No se implementaron por esta etapa SSR de la primera página, una nueva caché de catálogo, pasarela automática de pagos ni un entorno independiente de proveedores. Las guías antiguas que los proponen no prueban su existencia.

Revisión del candidato funcional r12: **379/379 pruebas**, cero fallos/canceladas/omitidas, build, tipos, lint y Prisma aprobados; cinco advertencias lint anteriores. Evidencia local: [checks r12](../output/e041-20261204/review-r1/checks.json). Después de consolidar documentos y ajustar el empaquetador, la revisión completa pasó **380/380**, incluida la nueva prueba de traslado de documentos: [checks de consolidación](../output/e041-20261204/review-r2/checks.json). El ensayo de editor añade tres recorridos funcionales separados; no se suman como si fueran pruebas de esa misma suite.

Ver [cola actual](PENDIENTES.md).
