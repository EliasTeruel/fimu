> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# Continuidad FIMU — 30/11/2026

## Actualización vigente — 01/12/2026

E05: 128 tests aprobados, TypeScript y ESLint focalizado aprobados; navegador/visual/build siguen pendientes porque Docker no inicia el motor. Leer [E05-VALIDACION-20261201.md](E05-VALIDACION-20261201.md) y [E05-ESTADO.md](E05-ESTADO.md). Copia sintética y runner preparados; no se leyó .env ni se accedió a servicios reales. Usuario ya autorizó terminar esta validación.

## Estado más reciente — E05.1–E05.3

Continuación autorizada: accesibilidad y consultas livianas implementadas después del polling. Pruebas preparadas; solo sintaxis CJS y revisión de diff realizadas. **E05 pendiente de validación aislada, sin publicación.** Leer [E05-ESTADO.md](E05-ESTADO.md) y [E05-IMPLEMENTACION.md](../../audits/E05-IMPLEMENTACION.md) para archivos, contratos, checkpoints y próxima acción exacta. No retomar desde las próximas acciones históricas inferiores.

## Actualización posterior — E05.1 implementada

Tras autorización del usuario se ajustó el polling del modal: sin solapamientos, pausa al ocultar y refresco al volver. Pruebas sintéticas preparadas, todavía sin ejecutar; lint, typecheck, build y navegador pendientes. Estado vigente de ese alcance: [E05-ESTADO.md](E05-ESTADO.md). Las observaciones y el alcance de la revisión inicial que siguen son históricos; E05 aún no está validada ni completada en su totalidad.

## Resultado de la revisión

Se puede posponer el laboratorio para avanzar con análisis estático y preparar cambios independientes. Se difieren E03.4 (PostgreSQL real) y E04.2-A (baseline de carga diferida); no se dan por aprobadas ni se eliminan sus condiciones de aceptación. No publicar la nueva consulta E03 sin validación SQL, ni declarar mejora E04 sin mediciones comparables.

## Estado consolidado

| Frente | Estado |
|---|---|
| SEC01 | Implementación local histórica; validaciones externas pendientes. Revisión de aceptación temporal Prisma/deepmerge-ts prevista el 08/11/2026 ya vencida; no se reevaluó en esta sesión. |
| E01 | Completada localmente según estado histórico. |
| E06 | Completada localmente según E06.5; accesibilidad del modal sigue fuera de ese cierre. |
| E02 | E02.5 cerrada el 27/10 según E02-CIERRE.md; el resumen del 29/10 estaba desactualizado. |
| E03 | Implementación E03.3 existente; 120 pruebas históricas con mocks, sin PostgreSQL real. E03.4 diferida. |
| E04 | Análisis terminado; baseline e implementación diferidos. Sin ahorro medido. |
| E05 | Revisión estática inicial realizada abajo; contrato detallado, implementación y pruebas pendientes. |
| E07/E08 | Condicionados a evidencia de rendimiento; no iniciados. |

## Docker: observado hoy frente a lo documentado

- CLI disponible en PATH, versión 29.9.2; wsl.exe disponible. No se verificaron versiones actuales de Engine/Compose/WSL.
- La guía del 29/10 registra PostgreSQL 16.15, contenedor fimu-pg16-lab, volumen persistente y red interna; conexiones de laboratorio habían funcionado. Esto es evidencia histórica, no comprobación actual.
- docker ps/network inspect/volume ls no pudieron conectar al motor predeterminado. Consulta explícita al pipe dockerDesktopLinuxEngine también falló: pipe no encontrado. Además hubo acceso denegado a la configuración Docker desde esta sesión. No permite concluir que se haya perdido el contenedor o el volumen.
- No se inició Docker, no se recrearon recursos ni se investigó el puerto 55434. Preservar el volumen fimu-pg16-lab-data.

## E05: avance independiente del laboratorio

Lectura de app/components/ProductoModal.tsx y app/api/productos/[id]/route.ts:

1. El modal hace una lectura inmediata del detalle completo y setInterval cada 10 segundos. Cancela al cerrar/cambiar producto, pero no espera a que termine la petición anterior ni contempla visibilidad de pestaña; existe posibilidad de solapamiento con respuestas lentas. No se midió frecuencia efectiva ni impacto.
2. La comprobación de pertenencia al carrito encadena sesión, Auth, perfil cuando corresponde y carrito. El efecto depende de apertura/producto; no se refresca expresamente por cada actualización de disponibilidad. La deduplicación requiere revisar AuthContext y contrato de identidad antes de modificarlo.
3. GET de detalle consulta todas las imágenes y decide proyección según canReadSales. Responde private, no-store; no convertirlo en caché pública. Diseñar disponibilidad pública mínima por separado, preservando reloj, política y validaciones del servidor.
4. El contenedor principal es un div sin semántica de diálogo; no se encontraron manejo de Escape ni gestión de foco en este componente. Requiere tratar también zoom/alertas antes de cambiar navegación de teclado.

Siguiente microetapa: completar el contrato E05 con consumidores del reloj, proyección pública e identidad; definir casos de carreras, ocultar/volver, cierre, expiración y venta. Después implementar en cambios pequeños: polling sin solapamiento, contrato liviano y accesibilidad. Mantener los cambios de API/autorización sujetos a sus pruebas; posponer Docker no convierte pruebas ausentes en aprobación.

## Validaciones pendientes al retomar

- E03: conexión e identidad del laboratorio, SQL parametrizado real, orden/desempates/límites/portada, snapshot concurrente y EXPLAIN/latencia con datos ficticios.
- E04: aislamiento de procesos y navegador, baseline comparable, primera apertura y regresiones tras el cambio.
- E05: pruebas sintéticas y de interfaz en entorno aislado antes de considerar implementación validada.
- SEC01: reevaluar la aceptación temporal vencida y validaciones externas antes de publicar.

## Alcance y verificación de esta sesión

Solo lecturas locales, metadatos Docker y documentación. No se leyeron archivos de entorno ni se ejecutaron aplicación, SQL, Prisma, npm, lint, typecheck, tests o build. Resultados anteriores se citan como históricos. Código y cambios locales previos preservados; sin commit/push/deploy. Copias previas de los cuatro documentos actualizados en output/continuidad-20261130-*.
