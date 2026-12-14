# Contexto inicial para auditar FIMU

**Actualizado el 13/12/2026.** [Ejecución documental](EJECUCION.md) completada. El material técnico y los resultados de laboratorio corresponden al corte del 12/12.


Repositorio fimu2025. HEAD de referencia `9adcf0519789c22bc72257280e87e96c0acbbe54` con cambios locales. La documentación actual es posterior a la copia de revisión r2.

**Leer esto como mapa de entrada, no como certificación ni sustituto de inspeccionar código y pruebas.** El árbol de trabajo tiene cambios locales posteriores a HEAD. No usar informes antiguos para declarar fallos actuales ni cierres recientes para dar por comprobada una corrección.

## Cuatro aclaraciones para leer las guías sin confusión

- Manifiestos locales: Next/eslint-config-next 16.4.5, React 19.2.0, Prisma/client/adapter 7.10.1 y effect 3.22.6. Versiones desplegadas desconocidas.
- WhatsApp: ambas salidas exigen habilitación explícita y el POST administrativo comprueba primero el rol. Mensajes reales no comprobados.
- Validación registrada: build/checks en r1 y 431 tests en r3; no atribuir build a r3 ni éxito de tests a r1.
- r2 es candidato **local de revisión**; no identificarlo como candidato aprobado para producción ni como versión publicada.

Detalle y hashes en [DOCUMENTACION-OBSOLETA](DOCUMENTACION-OBSOLETA.md). La [ficha operativa](../../docs/DESPLIEGUE-Y-RECUPERACION.md) distingue revisión, aprobación, publicación y retorno.

## Qué es FIMU

Tienda de productos vintage con catálogo público, categorías, imágenes, carrito de invitados y cuentas, reservas temporales y administración de productos/ventas. El visitante puede navegar y usar carrito sin registrarse. La confirmación administrativa de venta es una transición de estado; no se encontró una pasarela de pago automático ni webhook de pagos en las rutas y dependencias actuales. Los ejemplos Mercado Pago del archivo son propuestas.

## Hechos verificados en fuentes locales

| Responsabilidad | Implementación inspeccionada | Límite |
| --- | --- | --- |
| Interfaz y API | Next.js App Router 16.4.5, React 19.2.0, TypeScript; Tailwind 4. [package.json](../../package.json) | Versiones declaradas/lock, no inventario del deployment. |
| Datos | PostgreSQL mediante Prisma/client/adapter-pg 7.10.1. [lib/prisma.ts](../../lib/prisma.ts) y [prisma/schema.prisma](../../prisma/schema.prisma) | No se conectó a la DB ni se verificaron tablas/índices físicos. |
| Identidad | Supabase Auth getUser; identidad interna y rol consultados en servidor. Cookie invitada aleatoria HttpOnly, Secure en producción y hash como propietario. [lib/api-identity.ts](../../lib/api-identity.ts) | POST usuarios aún usa email/supabaseId del cuerpo; no extender garantías de GET a POST. Cookies efectivas de Auth no comprobadas. |
| Catálogo | Portada/accesorios, hooks y [lib/catalogo-publico.ts](../../lib/catalogo-publico.ts); SQL parametrizado/paginación y selección lateral de hasta tres imágenes por producto. [middleware.ts](../../middleware.ts) exceptúa dos GET públicos exactos además del cron con autenticación propia. | No se midió rendimiento remoto ni se promete protección uniforme por middleware. |
| Reservas | Política temporal con Temporal, copia por reserva, control de versión y transacciones. [lib/reserva-policy.ts](../../lib/reserva-policy.ts) y [lib/reserva-service.ts](../../lib/reserva-service.ts) | Concurrencia productiva, reglas multistock y límites de abuso necesitan verificación. |
| Administración | Layout con requireAdmin, CRUD y ventas, editor y configuración diferidos; guardado comprueba response.ok. [app/admin/page.tsx](../../app/admin/page.tsx) | Control de error no equivale a idempotencia ante respuesta perdida. |
| Imágenes | Widget/loader Cloudinary y editor; metadatos persistidos vía APIs. [lib/cloudinary-upload-options.ts](../../lib/cloudinary-upload-options.ts) | Restricciones del cliente no certifican preset real ni política de URLs en servidor. |
| WhatsApp | Twilio; [app/api/notificaciones/whatsapp/route.ts](../../app/api/notificaciones/whatsapp/route.ts) valida admin y exige opt-in true. Expiración tiene el mismo opt-in en [lib/reserva-notifications.ts](../../lib/reserva-notifications.ts) | No se enviaron mensajes; no se verificaron cuotas/deduplicación ni variables remotas. |
| Presentación | Fuentes locales Manrope/Inter/Pacifico y diálogos nativos. [app/fonts.ts](../../app/fonts.ts) y [app/hooks/useNativeDialog.ts](../../app/hooks/useNativeDialog.ts) | Existencia del hook no certifica accesibilidad integral. |

Modelos principales: Producto, ProductoImagen, CarritoItem, Usuario, ConfiguracionCategoria y ConfiguracionReserva. Precio es Float; reservas viven en Producto. No hay un modelo completo de pedidos/pagos/eventos. El esquema comenta unicidad por propietario del carrito pero no declara @@unique: no asumir restricciones físicas por comentarios.

## Reglas de negocio que deben preservarse o aclararse

1. IDs, precios o roles del navegador no otorgan permisos. Carritos y reservas deben operar sobre propietario verificado; rol de administración se verifica en servidor. POST usuarios es una excepción de seguridad pendiente, con isAdmin forzado a false.
2. Duración configurable de 1 a 10.080 minutos enteros, pausa diaria y zona IANA. Cada reserva conserva la política aplicada. Las reservas antiguas sin política interpretable requieren revisión, no liberación inventada. Valores efectivos remotos desconocidos.
3. Pausa manual conserva saldo; pausa automática descuenta sólo tiempo hábil. Renovar reservas no debe revivir vencidas o pausadas. El código actual permite reenviar una reserva y recalcular plazo sin producto nuevo: distinguir intención y comportamiento.
4. Cambios usan reservaVersion/updatedAt/estado como condición; reserva y pausa usan transacciones Serializable. Son mecanismos implementados, no garantía absoluta frente a toda carrera o fallo de DB.
5. Confirmar venta marca vendido y reduce stock en una unidad; marcar-vendido sigue otra transición. Hay que definir explícitamente semántica de producto único versus stock múltiple y validar integridad.
6. Cron autenticado limpia vencidas; también existen vías de limpieza desde administración y worker. Un GET de cron no es un healthcheck de sólo lectura. No ejecutar cualquiera de esas rutas para “ver si responde”.

## Pruebas: tres niveles de evidencia

- **Implementación local:** contrastada en esta revisión mediante lectura; las referencias anteriores permiten reproducir la inspección.
- **Ejecución anterior documentada y cotejada:** [checks r1](../../output/security-validation-20261212-r1/checks.json) registra Prisma/lint/build/types exit 0 y tests fallidos; [checks r3](../../output/security-validation-20261212-r3/checks.json) y [log r3](../../output/security-validation-20261212-r3/tests.log) registran 431 aprobadas, cero fallos/omitidas/canceladas. [docs/audits/VALIDACION-20261212.md](../../docs/audits/VALIDACION-20261212.md) explica 423 generales más ocho probes. No todos los probes son aceptación de seguridad: algunos afirman riesgos existentes. No se reejecutó ninguna prueba aquí. Antes de reorganizar los documentos se cotejaron 392/392 archivos seleccionados de review-20261212-r2 con su manifiesto, source y mismas rutas actuales, sin diferencias; 391/391 de r1 coinciden con su source. R1 difería del árbol previo en cinco documentos y el fixture e052, no en aplicación/dependencias seleccionadas. Esto no comprueba de forma independiente todo el árbol /work ejecutado por r3 ni convierte r2 en una nueva corrida completa.
- **Comportamiento remoto:** NO VERIFICADO. Ni build, mocks, logs locales ni percepción de fluidez prueban la versión publicada, RLS, TLS, cron, backups o proveedores. Las suites E2E *.spec.cjs de servidor completo no están todas incluidas en 431.

La consulta npm con cero avisos es un resultado reportado el 12/12, no una consulta repetida en este trabajo. No inferir que FIMU está libre de vulnerabilidades.

## Lectura inicial obligatoria: tres documentos

1. Este contexto: mapa actual, evidencia y límites.
2. [AGENTS.md](../../AGENTS.md): reglas del repositorio y conservación del trabajo local.
3. [docs/RESERVAS.md](../../docs/RESERVAS.md): reglas temporales centrales; leer junto con la salvedad de renovación por repetición descrita arriba.

Después se comienza la inspección del código. No es obligatorio leer inicialmente PROYECTO, toda la cola PENDIENTES ni las 21 fichas. El [índice definitivo](README.md) asigna cada uno de los 53 documentos activos a consulta por módulo, referencia operativa o trazabilidad. Esta selección reemplaza la lista inicial de cinco documentos de la primera revisión; no modifica la clasificación de conservación.

**Antes de ejecutar pruebas o comandos**, leer [docs/OPERACION.md](../../docs/OPERACION.md) y el README del runner elegido. Localhost no acredita aislamiento: no iniciar aplicación, build, worker o scripts que carguen entorno real para explorar el proyecto. Usar únicamente un entorno de prueba definido y autorizado; este contexto no autoriza ejecutar nada. Las contradicciones del cuerpo de OPERACION se resuelven según las aclaraciones de este contexto y el registro de evidencia.

El empaquetador [scripts/prepare-review.cjs](../../scripts/prepare-review.cjs) excluye informes/ y JSON de audits: adjuntar explícitamente este contexto y su índice al entregar material a Claude. No adjuntar output entero ni cambiar el script en esta reorganización documental.

## Documentación de consulta

| Tema | Consultar cuando haga falta |
| --- | --- |
| Arquitectura detallada | [docs/PROYECTO.md](../../docs/PROYECTO.md) (versiones según manifiestos). |
| Seguridad/identidad | [docs/issues/017-abuso-seguridad.md](../../docs/issues/017-abuso-seguridad.md), [docs/audits/ISSUE017-ABUSO-20261205.md](../../docs/audits/ISSUE017-ABUSO-20261205.md) y [docs/audits/SEGURIDAD-20261212.md](../../docs/audits/SEGURIDAD-20261212.md); leer A17-04 como parcialmente remediado. |
| Operación/recuperación | [docs/DESPLIEGUE-Y-RECUPERACION.md](../../docs/DESPLIEGUE-Y-RECUPERACION.md) y fichas 001/002/003/005/006/021; distinguir procedimiento de ensayo ejecutado. |
| Validación | [docs/audits/VALIDACION-20261212.md](../../docs/audits/VALIDACION-20261212.md), [tests/review/README.md](../../tests/review/README.md), [tests/issue017/README.md](../../tests/issue017/README.md) y [docs/PRUEBAS-MANUALES.md](../../docs/PRUEBAS-MANUALES.md). |
| Módulo o decisión | [docs/MEJORAS.md](../../docs/MEJORAS.md) como índice hacia el informe de etapa; [docs/issues/README.md](../../docs/issues/README.md) para la ficha de trabajo. |

## Historia útil, sin lectura inicial obligatoria

- [docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md](../../docs/archivo/seguimiento/PLAN-Y-BITACORA-CONFIGURACION-RESERVAS.md) y [docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md](../../docs/archivo/seguimiento/ACTIVACION-RESERVAS-PASOS-FINALES.md): decisiones temporales/migración y antecedente de cron de octubre.
- [docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md](../../docs/archivo/seguimiento/SEGURIDAD-IDENTIDAD-CARRITO.md): decisiones de propiedad y transición desde sesiones antiguas.
- [docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md](../../docs/archivo/propuestas/SESIONES-INVITADOS-Y-RESERVAS.md): alternativas de arquitectura; OTP y demás propuestas no equivalen a implementación.
- [docs/audits/E04-DOCKER-20261202.md](../../docs/audits/E04-DOCKER-20261202.md): experimento público descartado; [docs/audits/E034-RENDIMIENTO-20261201.md](../../docs/audits/E034-RENDIMIENTO-20261201.md) y [docs/audits/E035-IMAGENES-20261204.md](../../docs/audits/E035-IMAGENES-20261204.md): contexto de consultas/mediciones.
- [docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md](../../docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md): recuperación local r12/r15; no rollback productivo.

## Riesgos abiertos y ausencias de documentación

Prioridades P1/P2 heredadas de la auditoría, no una nueva valoración CVSS ni una afirmación de explotación remota:

| Riesgo conocido | Estado que debe usar Claude |
| --- | --- |
| A17-01, P1: alta de perfiles | POST todavía usa email/supabaseId del cuerpo sin verifiedUser; isAdmin=false. Confirmado por lectura local y probe histórico. No demuestra toma de cuenta ni escalada admin. |
| A17-02, P1: prolongación repetida | Reenvío de reserva propia recalcula vencimiento sin exigir producto nuevo; observable en fuente y probe histórico. Tope acumulado y regla de reintentos pendientes. |
| A17-03, P2: origen/GET mutante | GET administrativo invoca expiración; prueba de handler con cookie no demuestra un ataque CSRF cross-site en navegador. Verificación de navegador pendiente. |
| A17-04, P2: notificaciones | Interruptor corregido localmente. No hay deduplicación ni cuota explícitas en handler; no afirmar ausencia de controles externos sin inspeccionarlos. |
| A17-05, P2: imágenes | Widget limita selección, pero la API no representa por sí sola política de activos/preset. Revisar servidor y proveedor real, sin declarar preset vulnerable por suponerlo. |
| A17-06, P2: detalles internos | GET heredado de productos devuelve error.message; no se observó filtración de un secreto real. |



Alta de perfiles desde identidad del cuerpo y renovación repetida siguen observables en código. Revisar además GET administrativos mutantes/CSRF de navegador, errores públicos, contratos de imágenes, cuotas de notificación y guardado idempotente. No declarar explotación remota sin evidencia.

Falta documentar con evidencia vigente: deployment y commit realmente servidos; entorno de prueba y responsables; configuración efectiva de Auth/RLS/preset/TLS; metadatos físicos de índices/restricciones; salud y unicidad del cron; cobertura y restauración de backups; reglas de stock/venta externa y dinero; política de retención de contactos; límites acumulados de reservas; procedimiento autorizado de provisión de administrador; CI reproducible y matriz E2E actual por versión. No inventar valores ni cerrar fichas por disponer de una plantilla.

El candidato local de revisión identificado es review-20261212-r2: sus 392 archivos seleccionados coincidían con manifiesto y rutas antes de reorganizar los documentos. R15 es ZIP histórico y no contiene todo el código posterior. **Candidato aprobado para producción, versión desplegada y retorno productivo: NO VERIFICADOS.** Los informes de seguridad/validación y el informe general del 12/12 estaban sin versionar al inicio. Cualquier auditoría debe fijar el árbol/snapshot realmente revisado y preservar esos cambios.
