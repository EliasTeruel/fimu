# Pendientes y aspectos por analizar

Actualizado: **05/12/2026**. Esta es la cola vigente. Las propuestas requieren el alcance indicado; no se ejecutan por documentarlas. Los hallazgos antiguos se depuraron contra las mejoras incorporadas.

## Fichas para ejecutar los pendientes

Cada tema de las tablas enlaza a su archivo en [docs/issues](issues/README.md): qué es, por qué, cuándo, alcance, criterios de cierre y prompt. Hay 21 fichas únicas; recuperación/respaldos comparte ISSUE-001, y ISSUE-021 formaliza la renovación del candidato exigida por las guías. Este documento sigue siendo la cola central: actualizarlo junto con la ficha al avanzar.

## Antes de publicar o certificar integraciones

**Revisión local de candidato y recuperación completada (RC03):** r15 incorpora las guías consolidadas; fuentes, diff y recuperación comprobados en copias. Consultar [candidato y recuperación](CANDIDATO-Y-RECUPERACION.md). Esto no cierra las validaciones externas ni la recuperación de datos.

| Prioridad | Trabajo | Por qué falta / criterio de cierre |
| --- | --- | --- |
| Alta, previo al despliegue; en curso | [Definir destino publicado y recuperación operativa](issues/001-destino-y-recuperacion.md) | Procedimiento y ficha preparados en [despliegue y recuperación](DESPLIEGUE-Y-RECUPERACION.md). Falta verificar deployment actual/retorno en Vercel, backups y cobertura de proveedores, acordar RPO/RTO y ensayar en recursos separados autorizados. Conexiones Vercel/Supabase solicitadas; sin evidencia remota todavía. HEAD y r12 no son fallback productivo confirmado |
| Alta, antes de entregar/publicar | [Renovar candidato con mejoras actuales](issues/021-renovar-candidato.md) | R15 no incluye E04.2, E07.1, OP02, E08.1 ni E08.2. Preparar una nueva entrega sin sobrescribirla y comprobar hashes, validación y recuperación de fuentes |
| Alta | [Proveedores y conexiones reales de prueba](issues/002-integraciones-proveedores.md) | Prisma: certificados TLS, pooler y límites de conexiones. Supabase: sesiones, permisos/RLS, hooks y correo. Cloudinary: preset, restricciones y upload real. Cerrar con evidencia fechada, sin trasladar resultados de mocks |
| Alta | [Separación de entornos](issues/003-separacion-entornos.md) | Pospuesta por el propietario el 25/10. Definir recursos de prueba, secretos por entorno y datos sintéticos antes de escrituras de integración. No asumir que localhost aísla producción |
| Alta | [Controles de CI y revisión de dependencias](issues/004-ci-y-dependencias.md) | No se encontró workflow en .github/workflows en este inventario; los controles remotos no fueron inspeccionados. Definir checks reproducibles, validación de lock/artefactos y revisión de avisos actuales. Prisma 7 ya fue incorporado: no reabrir como migración pendiente |
| Alta | [Índice de imágenes y distribución real](issues/005-indice-imagenes.md) | E03.5 usa el índice declarado de productoId; comprobar presencia física y medir con datos autorizados. No agregar índices duplicados ni prometer ganancia para páginas pequeñas |
| Operativa; en curso | [Salud del cron y reservas](issues/006-cron-y-reservas.md) | [Análisis 05/12 y protocolo](audits/ISSUE006-CRON-20261205.md): implementación y pruebas históricas contrastadas; conservar activación del 23/10. Supabase/Vercel sin conectar. Faltan estado/destino/ejecuciones actuales, inventario de ejecutor único y vencimiento sintético sin Ventas ni notificaciones reales. No activar otro cron ni migrar; sigue abierta |
| Manual | [Recorridos de usuario](issues/007-recorridos-manuales.md) | Ejecutar [matriz manual](PRUEBAS-MANUALES.md), con entorno/cuentas/versión registrados; teclado, lector de pantalla, dispositivos y navegadores reales |

## Próximas mejoras locales

| Orden | Trabajo | Cómo decidir y cerrar | Esfuerzo orientativo |
| --- | --- | --- | --- |
| Posterior a medición real | [E07: profundizar primera carga](issues/008-e07-primera-carga.md) | E07.1 elimina una petición secuencial con primera página incluida en categorías. Falta medir LCP/imágenes y costo real de DB/red para decidir si conviene SSR; no asumir que el ahorro simulado equivale al de producción | Medio/alto |
| 2, parcialmente resuelto | [E08: autenticación y servidor](issues/009-e08-auth-servidor.md) | E08.1 retira getUser de dos GET públicos; E08.2 coordina AuthProvider para descartar roles tardíos y compartir consultas simultáneas del mismo usuario. Falta medir páginas y latencias reales de Auth/DB antes de nuevas optimizaciones; conservar autorización y renovación de sesión | Medio |
| 3 | [Guardado idempotente](issues/010-guardado-idempotente.md) | Ante POST confirmado en servidor pero respuesta perdida, reintentar puede duplicar creación. Diseñar clave/alcance/persistencia y probar doble envío/pérdida de respuesta | Medio |
| 4 | [Diagnósticos y deuda puntual](issues/011-diagnosticos-deuda.md) | Revisar contenido de errores/logs; cinco advertencias lint preexistentes. Retirar dependencias sin uso sólo tras comprobar consumidores. dev:clean corregido en OP02 | Bajo/medio |
| 5 | [Otros costos de frontend](issues/012-otros-costos-frontend.md) | Perfil de renders, páginas informativas y fuentes. No eliminar Pacifico ni añadir memoización por suposición | Según medición |

El orden es orientativo y prioriza trabajos posibles sin tocar servicios reales. No bloquea un análisis de negocio más urgente.

## Última mejora aplicada — E08.2 (05/12/2026)

AuthProvider usa una sola coordinación de sesión y rol. Una respuesta pendiente ya no puede volver a mostrar al usuario anterior como administrador después de cerrar sesión o cambiar de cuenta. Se conserva la autorización efectiva en el servidor: este estado controla la interfaz, no concede permisos.

- **Menos trabajo duplicado:** eventos simultáneos del mismo usuario comparten la consulta de rol en curso. No hay caché permanente; un evento posterior vuelve a consultar.
- **Respuestas tardías:** se aborta la consulta anterior y se descarta su resultado aunque el transporte complete. Un evento de autenticación tiene prioridad sobre la consulta inicial atrasada; al desmontar se retira la suscripción y no se publica más estado.
- **Errores:** ante fallo HTTP/red o un rol que no sea booleano true, la interfaz permanece sin privilegios y termina la carga. Un evento posterior puede reintentar.
- **Verificación completada:** **417/417 pruebas aprobadas**, incluidas 12 nuevas de coordinación de sesión; Prisma, build, TypeScript y lint aprobados, con cinco advertencias anteriores. [Evidencia E08.2](audits/E082-AUTH-PROVIDER-20261205.md). No representa validación del proveedor real ni una mejora de latencia medida en producción.
- **Entrega:** snapshot review-20261205-r3; sin commit ni publicación y fuera del ZIP r15. E08 continúa parcial por las mediciones externas pendientes.

El seguimiento sigue en este mismo archivo; las mejoras anteriores y sus evidencias se conservan debajo.

## Mejora anterior — E08.1 (05/12/2026)

Se eliminó la comprobación de sesión del middleware únicamente para `GET /api/productos/publico` y `GET /api/configuracion/categorias`, incluidas sus query strings. Ambos handlers devuelven datos públicos sin usar identidad. En portada también cubre la primera página incorporada por E07.1.

- **Costo eliminado:** una invocación de getUser por petición elegible; se compara el flujo anterior con el nuevo, con y sin sesión, mediante un proveedor simulado. Esto no equivale siempre a una petición de red: el cliente de Auth puede resolver casos localmente. No se prometen milisegundos de ahorro productivo.
- **Protección conservada:** PUT/POST y otros métodos, rutas privadas, páginas, carrito y usuarios siguen por updateSession. Los endpoints mantienen su autorización propia. La excepción del cron y su autenticación bearer no cambian.
- **Sesión:** estas dos lecturas públicas dejan de renovar cookies. La navegación de páginas y las operaciones de identidad conservan ese manejo; no se omite Auth por prefijo ni por tener una cookie aparentemente válida.
- **Verificación completada:** **405/405 pruebas aprobadas**, incluidas 20 nuevas de middleware; Prisma, build, TypeScript y lint aprobados, con cinco advertencias anteriores. Se comprobaron límites de ruta/método, sesión, cookies, Auth no disponible y redirección de administración. [Resultados técnicos](audits/E081-MIDDLEWARE-PUBLICO-20261205.md).
- **Entrega:** snapshot review-20261205-r2; no está en el ZIP r15 y no se publicó. E08 sigue abierto para mediciones restantes; AuthProvider fue coordinado posteriormente en E08.2. No repetir esta excepción ya implementada.

Esta lista continúa siendo el documento central de seguimiento. Los informes enlazados contienen evidencia, no otra cola de pendientes.

## Mejoras locales anteriores

**OP02 incorporada (05/12):** retirado el cierre global de Node de dev:clean. Ahora es alias de dev, sin borrado de caché ni cierre de procesos. [Informe](audits/OP02-DEV-CLEAN-20261205.md). Los otros trabajos de diagnóstico siguen abiertos.

**E04.2 incorporada:** ReservaConfig bajo demanda, con 3.467 bytes iniciales descomprimidos menos (1.153 comprimidos), carga/error/reintento y foco comprobados. Temporal permanece compartido; no se difiere su lógica. [Evidencia y límites](audits/E042-RESERVA-CONFIG-20261204.md).

**E07.1 incorporada:** categorías y primera página en una respuesta, consumo inicial único y paginación desde página 2; fallback ante fallo y consultas frescas al volver a una categoría. [Evidencia y límites](audits/E071-PRIMERA-CARGA-20261204.md). El próximo análisis local propuesto es E08; la recuperación operativa remota sigue abierta.

## Otros aspectos que sí conviene analizar

Estos son **alcances de revisión propuestos**, salvo los avances fechados enlazados. ISSUE-017 ya contiene hallazgos locales; sus límites y validaciones externas pendientes se detallan en el informe.

| Área | Motivo observado | Pregunta / resultado esperado |
| --- | --- | --- |
| [Recuperación y respaldos](issues/001-destino-y-recuperacion.md) | El respaldo histórico de tablas no incluye necesariamente Auth/Storage ni demuestra restauración | Definir qué se respalda, frecuencia, retención y prueba de restauración; objetivos de pérdida de datos/tiempo de recuperación |
| [Dinero, pedidos y pagos](issues/013-dinero-pedidos-pagos.md) | Precio Float; reserva vive en Producto; guía Mercado Pago era propuesta | Revisar precisión monetaria, snapshot de precio/total, historial, idempotencia, conciliación y webhook verificado antes de automatizar cobros |
| [Inventario y concurrencia](issues/014-inventario-concurrencia.md) | Existen pruebas de transiciones, pero no certificación de carga real o de toda la integridad SQL | Comprobar restricciones e índices físicos, duplicados de carrito, reservas simultáneas y consistencia al cambiar stock/precio |
| [Privacidad y trazabilidad](issues/016-privacidad-trazabilidad.md) | Contactos y operaciones administrativas forman parte del negocio | Definir mínimos de datos, retención, acceso/borrado y registro de acciones sin filtrar información sensible; requisitos legales según alcance real |
| [Observabilidad](issues/015-observabilidad.md) | Cron y servicios externos pueden fallar fuera del navegador | Diseñar alertas, métricas, logs depurados y procedimientos ante fallos de reservas, DB y upload |
| [Abuso y seguridad de integración — auditoría local, abierta](issues/017-abuso-seguridad.md) | [Informe 05/12](audits/ISSUE017-ABUSO-20261205.md): alta de perfiles sin identidad y renovación repetida de reservas (P1); CSRF, notificaciones, uploads y errores (P2) | Evidencia sintética y correcciones priorizadas, sin implementación. Faltan decisiones de remediación y configuración/ensayos autorizados de proveedores; no certificar integración con mocks |
| [SEO y descubrimiento](issues/018-seo-descubrimiento.md) | El trabajo reciente se concentró en seguridad, UX y rendimiento | Revisar indexación, metadatos, canonical, sitemap/robots, páginas de producto y datos estructurados según estrategia comercial |
| [Conversión y operación de venta](issues/019-conversion-venta.md) | No hay medición actual de abandono/éxito de compra | Definir embudo respetuoso de privacidad, claridad de estados, mensajes de error y tiempos de reserva; priorizar con datos |
| [Accesibilidad integral](issues/020-accesibilidad-integral.md) | Las pruebas automáticas y algunos recorridos no cubren toda la experiencia | Evaluar login, formularios, administración, zoom, lector de pantalla, contraste, movimiento y foco en navegadores adicionales |

## Cuándo una tarea está cerrada

Debe tener alcance, cambio o decisión explícita, evidencia reproducible, límites conocidos, resultado de pruebas pertinente y documentación actualizada. «No conviene implementar» también puede cerrar un experimento si queda medido. No marcar una integración como validada por pruebas simuladas ni repetir chequeos verdes sin nueva causa.


## UX de dialogos (11/12/2026)

Alert, Confirm y ContactoModal usan dialogos nativos: foco contenido, fondo inerte y restauracion del foco al cerrar. Avisos y confirmaciones preservan saltos de linea y admiten contenido largo con scroll. Contacto incorpora autocompletado, errores anunciados y cierre bloqueado durante el envio.

Verificado: TypeScript sin errores, ESLint de los cuatro archivos modificados sin errores, 44/44 pruebas de autorizacion con servicios simulados. Build, suite completa y navegador pendientes: Docker no esta iniciado. No se certifica este cambio para produccion hasta completar esos controles. El candidato r15 sigue sin incluir las mejoras posteriores.

Prueba manual pendiente: abrir confirmacion desde carrito, recorrer con Tab/Shift+Tab, cancelar con Escape y comprobar retorno de foco; abrir contacto a 320px y con teclado movil, comprobar acceso a botones y autocompletado; verificar saltos de linea en aviso de reserva y que durante el envio no cierre con Escape, fondo o botones de cancelar. Ejecutar en entorno de prueba autorizado.
