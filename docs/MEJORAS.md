# Consolidado de mejoras realizadas

Actualizado: **05/12/2026**. «Local» se refiere al código de trabajo y a la evidencia indicada, no a lo publicado. Las cifras históricas pertenecen a sus propias ejecuciones.

## Mejoras incorporadas

| Área / código | Qué cambió y para qué | Estado y respaldo |
| --- | --- | --- |
| E00 — diagnóstico inicial | Línea de base de rendimiento/UX, navegador, dependencias y seguridad para priorizar etapas | Completado como referencia histórica, no como métrica del código actual. [Cierre original](archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) |
| Identidad, carrito y permisos | Cookie segura de invitado, identidad verificada, propiedad de items y migración de carrito, permisos en APIs y layout, datos privados fuera de respuestas públicas | Implementado; pruebas de autorización incluidas en la suite actual. [Registro original](archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md) |
| Reservas configurables | Duración, pausa diaria y zona, política por reserva, saldo al pausar, conflictos de edición, reloj referido al servidor y limpieza autenticada | Implementado; reglas en [RESERVAS](RESERVAS.md). Migración/activación reales registradas el 23/10, salud actual pendiente |
| SEC01 — dependencias y widget | Actualización de Next/dependencias y sustitución de next-cloudinary por wrapper controlado con carga y manejo de errores | Incorporado; [contrato Cloudinary](audits/SEC01.3-CONTRATO-CLOUDINARY.md). Upload/proveedor real pendiente |
| SEC01.6 / SEC01.7 — Prisma | Prisma, cliente y adapter-pg 7.10.1; deepmerge-ts 8.0.2; configuración CLI y runtime adaptadas; instalación Windows sincronizada | Validación aislada y dependencias locales comprobadas. [Migración](audits/SEC016-PRISMA7-20261203.md), [Windows](audits/SEC017-INSTALACION-WINDOWS-20261203.md). La aceptación temporal antigua de Prisma 6 no sigue siendo el estado actual |
| E01 — carga del catálogo | Independencia de sesión/contador; descarte de respuestas obsoletas; categorías y páginas coherentes; reintento explícito sin bucles | Validado localmente. [Implementación](audits/E01-IMPLEMENTACION.md) |
| E06 — grilla y navegación | Tarjetas y skeleton coherentes, grilla responsive, control de scroll/paginación y recuperación de errores | Validado en tamaños móviles/escritorio. [Implementación](audits/E06-IMPLEMENTACION.md), [cierre](audits/E06-ESTADO.md) |
| E02 — imágenes y fuentes | Imágenes según tamaño, fallback accesible, zoom bajo demanda, manejo de errores/eventos tardíos y fuentes locales | Cerrado localmente. [Cierre E02](audits/E02-CIERRE.md). CDN y equipos reales no certificados |
| E03 — consultas del catálogo | Paginación en PostgreSQL, orden y contrato público conservados, validación SQL/Prisma/concurrencia y mediciones | [SQL](audits/E034-SQL-20261201.md), [Prisma](audits/E034-PRISMA-20261201.md), [rendimiento](audits/E034-RENDIMIENTO-20261201.md) |
| E03.5 — imágenes acotadas | Hasta tres filas de imágenes por producto desde DB, en consulta conjunta sin N+1 | 19 contratos DB, 600 muestras/76 planes. Con 12 fotos/producto: 75 % menos filas transferidas desde DB; no reduce necesariamente filas físicas examinadas ni bytes HTTP. [Informe](audits/E035-IMAGENES-20261204.md) |
| E05 — ficha/modal | Teclado/foco, disponibilidad y refresco sin solapamientos, recuperación y comportamiento responsive | Validado en laboratorio. [Implementación](audits/E05-IMPLEMENTACION.md), [Docker](audits/E05-DOCKER-20261201.md) |
| E04 — diagnóstico y logs | Baseline de JS y retirada de 21 logs de depuración de carrito/admin | [Informe](audits/E04-DOCKER-20261202.md). No equivale a revisar todos los logs del servidor |
| RC01 — entrega revisable | Fuentes seleccionadas, diff, inventario, hashes, checkpoints y validación aislada | [Proceso de entrega](audits/RC01-VERSION-REVISABLE-20261203.md) |
| RC02 — guardado administrativo | POST/PUT comprueba respuesta; errores HTTP/red conservan borrador; éxito sólo tras respuesta correcta | Diez escenarios dirigidos, incluidos en suite actual. [Informe](audits/RC02-GUARDADO-ADMIN-20261204.md). Creación idempotente ante respuesta perdida todavía pendiente |
| E04.1 — editor bajo demanda | Editor/crop se descarga al abrir; espera cancelable, error/reintento, foco y scroll restaurados | 12 muestras, tres escenarios funcionales. 17.116 bytes de JS inicial descomprimido menos (4.523 comprimidos); apertura agrega 25–40 ms de mediana local. [Informe](audits/E041-EDITOR-ADMIN-20261204.md) |
| Documentación | Centro único, guías actuales, inventario de movimientos y archivo de documentos reemplazados | [Informe de consolidación](audits/DOC01-CONSOLIDACION-20261204.md). No cambia el comportamiento de la aplicación |
| RC03 — revisión y recuperación | Candidato con documentación consolidada; diff aplicado/revertido en copia y fuentes de r12 recuperadas con hashes exactos; matriz de reversión por grupo | [Informe RC03](audits/RC03-CANDIDATO-RECUPERACION-20261204.md), [guía de entrega](CANDIDATO-Y-RECUPERACION.md). No incluye recuperación de datos ni despliegue |

## Última mejora local

**Organización documental (05/12):** 21 fichas en [issues](issues/README.md), enlazadas desde el mismo PENDIENTES. Recuperación/respaldos se consolidó en una sola ficha y se explicitó la renovación del candidato posterior a r15. Se depuró CONTINUIDAD para reflejar E08.2. No cambia la aplicación ni cierra los trabajos descritos.

**E08.2 — coordinación de sesión/rol:** AuthProvider descarta respuestas antiguas, invalida consultas tras salida/cambio de cuenta/desmontaje y comparte peticiones en curso del mismo usuario, sin caché permanente. [Estado central](PENDIENTES.md), [evidencia](audits/E082-AUTH-PROVIDER-20261205.md). Snapshot review-20261205-r3; servidor y permisos intactos.

Validación E08.2: **417/417 pruebas** (12 nuevas), build/tipos/lint/Prisma aprobados y cinco advertencias lint anteriores. Los resultados siguientes corresponden a etapas anteriores.

**E08.1 — lecturas públicas sin consulta de sesión innecesaria:** GET exactos de productos públicos y categorías omiten getUser del middleware; las escrituras y rutas privadas conservan su flujo. [Estado central y próximos pasos](PENDIENTES.md), [evidencia](audits/E081-MIDDLEWARE-PUBLICO-20261205.md). Snapshot review-20261205-r2; avance parcial de E08, sin publicación.

Validación E08.1: **405/405 pruebas** (20 nuevas), build/tipos/lint/Prisma aprobados y cinco advertencias lint anteriores. Los resultados siguientes pertenecen a sus etapas previas.

**OP02 — arranque de desarrollo sin cierre global:** dev:clean ahora ejecuta next dev, igual que dev. Se retiró taskkill sobre todos los node.exe; no se introduce limpieza automática de archivos. [Informe y validación](audits/OP02-DEV-CLEAN-20261205.md). Snapshot review-20261205-r1; sin despliegue.

Revisión OP02 del 05/12: **385/385 pruebas**, build/tipos/lint/Prisma aprobados, cinco advertencias lint anteriores. Los recorridos de navegador mencionados para E07.1 conservan su fecha; no se repitieron para este script.

**E07.1 — primera página junto a categorías:** elimina una petición secuencial de la portada sin caché; DTO público compartido, paginación sin duplicar página 1 y fallback conservado. [Informe y validación](audits/E071-PRIMERA-CARGA-20261204.md). Snapshot r20; posterior al ZIP r15. SSR/LCP real siguen por evaluar.

Validación más reciente: **385/385 pruebas**, build/tipos/lint/Prisma aprobados y **26 recorridos de navegador** por separado. Los 380 casos mencionados en revisiones anteriores corresponden a esas etapas.

**E04.2 — configuración de reservas bajo demanda:** implementada en el árbol de trabajo posterior a r15. Ahorro inicial de 3.467 bytes descomprimidos y 1.153 comprimidos; Temporal sigue compartido. Descarga fallida/reintento, cierre durante carga, foco y errores de guardado comprobados en laboratorio. [Informe y validación](audits/E042-RESERVA-CONFIG-20261204.md). El ZIP r15 no contiene esta mejora.

## Preparación operativa

**Preparación operativa (04/12):** incorporada la [ficha y guía de despliegue/recuperación](DESPLIEGUE-Y-RECUPERACION.md), con retorno de hosting, cobertura de datos/proveedores y acta de ensayo. Es documentación posterior a r15; no modifica su ZIP. El pendiente sigue en curso: aún no hay deployment remoto, backup ni restauración certificados. Ver [registro OP01](audits/OP01-RECUPERACION-OPERATIVA-20261204.md).

## Experimentos que no se incorporaron

La carga diferida de los modales públicos se probó en dos variantes y se descartó: reducía portada pero empeoraba accesorios con prefetch normal. No repetir los mismos imports esperando otro resultado. Temporal siguió inicial. Esto no contradice la carga diferida del editor administrativo, que tiene medición y consumidores diferentes.

No se implementaron por esta etapa SSR de la primera página, una nueva caché de catálogo, pasarela automática de pagos ni un entorno independiente de proveedores. Las guías antiguas que los proponen no prueban su existencia.

## Validación y entrega de referencia

Revisión del candidato funcional r12: **379/379 pruebas**, cero fallos/canceladas/omitidas, build, tipos, lint y Prisma aprobados; cinco advertencias lint anteriores. Evidencia local: [checks r12](../output/e041-20261204/review-r1/checks.json). Después de consolidar documentos y ajustar el empaquetador, la revisión completa pasó **380/380**, incluida la nueva prueba de traslado de documentos: [checks de consolidación](../output/e041-20261204/review-r2/checks.json). El ensayo de editor añade tres recorridos funcionales separados; no se suman como si fueran pruebas de esa misma suite.

El candidato vigente es el [ZIP r15](../output/fimu-review-20261204-r15.zip), con [checksum](../output/fimu-review-20261204-r15.zip.sha256) y documentación consolidada. La revisión RC03 reutiliza los checks de r13 tras verificar igualdad de código/dependencias/pruebas por hash; no es una ejecución nueva de las 380 pruebas. El [ZIP r12](../output/fimu-review-20261204-r12.zip) y su checksum se conservan como referencia anterior de 320 fuentes. No hubo commit, push ni deploy.

Los pendientes vigentes están exclusivamente en [PENDIENTES](PENDIENTES.md). Un informe antiguo con «pendiente» o «bloqueado» debe interpretarse en su fecha.


## UX de dialogos (11/12/2026)

Alert, Confirm y ContactoModal usan dialogos nativos: foco contenido, fondo inerte y restauracion del foco al cerrar. Avisos y confirmaciones preservan saltos de linea y admiten contenido largo con scroll. Contacto incorpora autocompletado, errores anunciados y cierre bloqueado durante el envio.

Verificado: TypeScript sin errores, ESLint de los cuatro archivos modificados sin errores, 44/44 pruebas de autorizacion con servicios simulados. Build, suite completa y navegador pendientes: Docker no esta iniciado. No se certifica este cambio para produccion hasta completar esos controles. El candidato r15 sigue sin incluir las mejoras posteriores.

Prueba manual pendiente: abrir confirmacion desde carrito, recorrer con Tab/Shift+Tab, cancelar con Escape y comprobar retorno de foco; abrir contacto a 320px y con teclado movil, comprobar acceso a botones y autocompletado; verificar saltos de linea en aviso de reserva y que durante el envio no cierre con Escape, fondo o botones de cancelar. Ejecutar en entorno de prueba autorizado.
