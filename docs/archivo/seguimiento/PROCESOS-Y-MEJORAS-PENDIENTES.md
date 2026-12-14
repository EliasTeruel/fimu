> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# Procesos y mejoras pendientes de FIMU

Actualizado: **04/12/2026**, America/Cayenne. Índice vigente para continuar el trabajo. Los informes anteriores conservan su evidencia histórica; una prueba local aprobada no acredita el estado actual de producción.

**Prisma completado localmente:** [migración 7.10.1 incorporada al código y lock](../../audits/SEC016-PRISMA7-20261203.md), con [node_modules Windows sincronizado y cliente generado](../../audits/SEC017-INSTALACION-WINDOWS-20261203.md). Validación aislada aprobada: 183 pruebas de lógica, 38 de navegador, 26 comprobaciones DB y benchmark de 600 muestras/68 planes. npm 11.1.0 comprobado. La migración y la instalación ya no son tareas pendientes; publicación y validación de proveedores siguen abiertas.

## Próximos pasos en orden recomendado

1. **Revisar la versión actualizada r12.** Incluye guardado administrativo, imágenes de catálogo acotadas y [editor bajo demanda](../../audits/E041-EDITOR-ADMIN-20261204.md). Paquete con fuentes, inventario, diff, hashes y checkpoint; 379 pruebas aprobadas, más escenarios funcionales del editor. Revisión e integraciones previas a publicación pendientes.
2. **Comprobar las integraciones antes de publicar.** Verificar Prisma con el pool de conexiones y certificados reales; permisos, RLS y sesiones de Supabase; restricciones y carga de imágenes de Cloudinary; controles de CI. Requiere recursos de prueba definidos. Decidir si se retoma la separación de entornos, pospuesta por el propietario.
3. **Revisar la optimización de imágenes completada.** [E03.5 implementada](../../audits/E035-IMAGENES-20261204.md): máximo tres filas de imágenes devueltas por PostgreSQL por producto, misma respuesta pública en diez escenarios y 379 pruebas aprobadas. El índice existente debe confirmarse antes de publicar; no se promete acelerar páginas pequeñas.
4. **Evaluar la configuración de reservas.** El editor bajo demanda ya está implementado: 17,1 kB iniciales menos, con una pequeña espera adicional al abrir. ReservaConfig y Temporal siguen iniciales; medir sus consumidores antes de cambiar imports. Mantener carga, recuperación de errores y permisos.
5. **Mejorar la primera carga del catálogo.** Medir las esperas entre categorías, productos e imágenes y evaluar enviar la primera página desde el servidor. Evitar duplicados al seguir navegando y mantener disponibilidad actualizada.
6. **Medir el costo de autenticación y servidor.** Comparar navegación con y sin sesión para localizar demoras reales antes de cambiar middleware, proveedor de sesión o consultas.
7. **Completar la revisión de experiencia y accesibilidad.** Probar teclado, lector de pantalla, teléfonos físicos y otros navegadores en catálogo, ficha, zoom y carrito invitado.
8. **Revisar diagnósticos y operación.** Depurar registros restantes sin perder información útil y comprobar la salud actual del cron de reservas, incluido un vencimiento controlado sin abrir Ventas.

Las optimizaciones de JavaScript compartido, fuentes y renders quedan condicionadas a mediciones. Las dos variantes anteriores de carga diferida empeoraron accesorios y se descartaron: no repetirlas sin un diseño distinto. Este orden es una propuesta de trabajo; la actualización de esta lista no ejecuta cambios ni pruebas externas.

## Estado consolidado

| Frente | Estado local | Referencia |
| --- | --- | --- |
| E00 — diagnóstico y referencia inicial | Cerrado; métricas históricas, no baseline del código actual | [Plan E00](../auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) |
| SEC01 — seguridad y dependencias | Implementación local completada; controles externos pendientes | [Estado SEC01](../auditorias/SEC01.4-ESTADO.md) |
| Prisma 7 e instalación Windows | Código, lock, dependencias y cliente sincronizados; ejecución nativa de la app y proveedores reales no certificados | [Migración](../../audits/SEC016-PRISMA7-20261203.md), [instalación](../../audits/SEC017-INSTALACION-WINDOWS-20261203.md) |
| RC01 — versión revisable | Preparada localmente: fuentes, diff, hashes, checkpoint y 366 pruebas aprobadas en conjunto; revisión y publicación pendientes | [Informe RC01](../../audits/RC01-VERSION-REVISABLE-20261203.md) |
| RC02 — guardado administrativo | Corregido y validado; incluido en candidato r12 | [Informe RC02](../../audits/RC02-GUARDADO-ADMIN-20261204.md) |
| E01 — catálogo independiente de sesión, concurrencia y reintento | Implementado y validado localmente | [Estado E01](../auditorias/E01-ESTADO.md) |
| E06 — grilla, skeleton, scroll y navegación | Implementado y validado localmente | [Estado E06](../auditorias/E06-ESTADO.md) |
| E02 — imágenes responsive, fallback, zoom y fuentes locales | Cerrado localmente; CDN y dispositivos reales pendientes | [Cierre E02](../../audits/E02-CIERRE.md) |
| E03 — paginación en PostgreSQL | Validación SQL, Prisma/concurrencia y rendimiento terminada | [Mediciones E03](../../audits/E034-RENDIMIENTO-20261201.md) |
| E03.5 — imágenes acotadas | Implementada y validada; incluida en r12; conserva evidencia de 19 contratos DB y 600 muestras/76 planes | [E03.5](../../audits/E035-IMAGENES-20261204.md) |
| E05 — modal, accesibilidad, disponibilidad y polling | Validado en Docker: 169 tests y tres escenarios responsive | [Validación E05](../../audits/E05-DOCKER-20261201.md) |
| E04 — JavaScript y carga diferida | Modales públicos descartados por regresión; logs limpiados. Editor administrativo diferido y validado: 17.116 bytes iniciales menos | [E04 público](../../audits/E04-DOCKER-20261202.md), [E04.1 editor](../../audits/E041-EDITOR-ADMIN-20261204.md) |
| E07 — primera página desde servidor y caché | Evaluación pendiente; no implementado | [Roadmap](ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md#e07--primera-página-desde-servidor-caché-solo-donde-sea-segura) |
| E08 — autenticación e infraestructura | Medición pendiente; no implementado | [Roadmap](ANALISIS-Y-PROMPTS-RENDIMIENTO-UX.md#e08--autenticación-y-servidor-optimizar-con-evidencia) |

## Cola de trabajo y criterios de cierre

| Prioridad | Trabajo pendiente | Proceso y evidencia de cierre |
| --- | --- | --- |
| Condicionada a rediseño | E04.2: revisar partición de chunks y consumidores compartidos | Baseline y dos variantes ya medidos. No repetir los imports diferidos descartados: empeoraron accesorios con prefetch normal. Evaluar una alternativa que mejore el conjunto; volver a verificar carga, cierre, fallo/reintento y foco si cambia la estrategia. Temporal permaneció inicial. |
| Alta, revisión | Revisar la entrega RC02 | Preparación y corrección de guardado completadas. Revisar paquete, diff y límites de validación; completar integraciones antes de publicar. Fallos HTTP/red y reintento ya cubiertos; la idempotencia de creación ante pérdida de respuesta no está implementada. |
| Alta, antes de certificar integración | Validar proveedores y controles externos | Prisma 7: certificados TLS, pooler y límites de conexiones reales; Cloudinary: preset, restricciones y upload real autorizado; Supabase: permisos/RLS/configuración y comportamiento de sesión; CI: demostrar controles efectivos. Usar recursos de prueba definidos. Las simulaciones no cubren estas comprobaciones. |
| Antes de publicar | E03.5: confirmar índice y comportamiento en entorno autorizado | Optimización local terminada: tres filas de imágenes por producto, sin N+1. Confirmar que el índice productoId declarado exista físicamente y medir la distribución real. Hay costo pequeño en páginas pequeñas; no añadir índices duplicados. |
| Media | E04: diagnósticos restantes | Ya se retiraron 21 logs de depuración de carrito/administración; modal no tenía los logs históricos. Revisar por separado contenido de errores y logs en otros módulos/servidor para conservar diagnósticos útiles sin payloads innecesarios. La limpieza actual no certifica todos los registros. |
| Media | E04: configuración de administración | Editor terminado y validado; Docker recuperado tras reiniciar Windows. ReservaConfig/Temporal siguen iniciales. Medir su posible partición y consumidores, sin repetir experimentos públicos descartados. [Estado E04.1](../../audits/E041-EDITOR-ADMIN-20261204.md). |
| Condicionada a medición | E04: páginas informativas, fuentes y renders | Medir hidratación y perfil de render antes de reducir fronteras cliente, modificar Pacifico o agregar memoización. Pacifico tiene uso en mantenimiento; no eliminarla por suposición. |
| Condicionada a waterfall | E07: catálogo inicial desde servidor | Registrar espera categorías → catálogo → imágenes; diseñar DTO y frontera servidor/cliente. Aceptar sólo con mejora medida, scroll sin duplicados y disponibilidad coherente. No cachear carrito, identidad, administración ni respuestas dependientes de cookies. |
| Condicionada a evidencia | E08: autenticación y servidor | Comparar petición pública con/sin sesión; medir middleware, AuthProvider, consultas y tiempos. Modificar sólo el costo demostrado y repetir pruebas de autorización. |
| Manual | Accesibilidad y experiencia real | Lector de pantalla, teclado, dispositivos físicos y navegadores adicionales; verificar catálogo, ficha, zoom y carrito invitado. Las comprobaciones automáticas y responsive locales no sustituyen estas pruebas. |
| Operativa | Reservas y cron | Cron fue activado y verificado el 23/10; su salud actual no se comprobó en esta etapa. Pendiente observar un vencimiento autorizado sin abrir Ventas. Revisar estado/historial antes de cualquier cambio; no repetir migración ni crear otra tarea. |
| Decisión pospuesta | Separar desarrollo/pruebas/producción | El propietario pospuso la separación el 25/10. Definir Supabase de pruebas, aislamiento Cloudinary, variables y Preview cuando se retome esa decisión. Hasta entonces, laboratorio sin red y fixtures sintéticos. |

## Proceso de una mejora

1. Leer este índice y el estado específico. Confirmar código, cambios locales y alcance; no reabrir resultados aprobados sin cambio o nueva evidencia.
2. Describir qué se cambia, riesgo y validación. Guardar fuentes y SHA-256 del punto de partida.
3. Copiar sólo fuentes permitidas al laboratorio. Excluir `.env`, respaldos, credenciales y configuración privada. Usar datos sintéticos y Docker `--network none`; probar aislamiento de proceso hijo y navegador.
4. Medir antes, implementar un cambio acotado y comparar con el mismo escenario. Separar bytes HTTP, materialización en servidor, CPU y latencia; no trasladar cifras de una capa a otra.
5. Ejecutar lint, TypeScript, pruebas relevantes y build. Guardar resultados, errores, versiones, limitaciones y referencias de evidencia. No convertir una ejecución interrumpida en una prueba aprobada.
6. Actualizar estado, este índice y continuidad. Detener los procesos propios. Conservar checkpoint y explicar rollback de los archivos concretos, sin `git reset` sobre el trabajo acumulado.
7. Antes de publicar, revisar la versión candidata y su rollback. La validación local no equivale a desplegar; no ejecutar migraciones, cron ni escrituras reales como parte de una prueba local.

## Procesos operativos que deben conservarse

- **Reservas:** [operación y configuración](CONFIGURACION-RESERVAS-OPERACION.md) y [activación/verificación](ACTIVACION-RESERVAS-PASOS-FINALES.md). El worker local sólo puede apuntar a un entorno de pruebas verificado; no iniciarlo con las conexiones actuales por inferencia.
- **Laboratorio:** [Docker/PostgreSQL](FIMU-LAB-DOCKER-POSTGRES-ACTUALIZADO-20261029.md). Usar contenedores propios; no limpiar volúmenes ni alterar el laboratorio persistente para liberar espacio.
- **Continuidad:** [prompt recuperable](PROMPT-CONTINUIDAD-IA-FIMU-ACTUALIZADO-20261029.txt). El encabezado más reciente prevalece sobre las instrucciones históricas de parada.
- **Mediciones:** [registro general](RENDIMIENTO-MEDICIONES.md), [E03 final](../../audits/E034-RENDIMIENTO-20261201.md) y [E04](../auditorias/E04-BASELINE.md). E03 final tiene 600 muestras/68 planes; no extrapolar sus tiempos a producción.

No hay despliegue nuevo, migración de tablas reales ni certificación de servicios reales dentro de este seguimiento.
