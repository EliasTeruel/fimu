# FIMU — Informe general de estado

**Fecha de corte: 12 de diciembre de 2026.**

Este informe reúne las mejoras realizadas, los resultados de validación y los trabajos pendientes. Es una fotografía del proyecto a esta fecha, guardada en un directorio separado. No reemplaza la cola de trabajo de [docs/PENDIENTES.md](../../docs/PENDIENTES.md).

## 1. Estado actual

La tienda tiene mejoras incorporadas de navegación, catálogo, imágenes, carrito, reservas, administración y seguridad. El propietario informó que la versión desplegada se siente más fluida y que todavía no fue lanzada al público.

El código local actualizado pasó **build de producción, Prisma, TypeScript, lint y 431 pruebas**. La auditoría de dependencias posterior a los parches reportó **cero vulnerabilidades conocidas** en el árbol consultado.

Eso no significa que toda la seguridad esté resuelta. Persisten hallazgos locales de abuso y faltan verificaciones de proveedores y configuración productiva. No está comprobado que el despliegue actual contenga las últimas correcciones de WhatsApp y dependencias: no se publicó desde esta sesión.

| Aspecto | Estado al cierre |
| --- | --- |
| Mejoras de UX y rendimiento | Implementadas; el propietario percibe mejor navegación en producción |
| Compilación y controles locales | Aprobados en laboratorio aislado |
| Suite general y probes | 431/431: 423 casos generales más ocho probes de auditoría |
| Dependencias | Next/eslint-config-next 16.4.5; effect 3.22.6 mediante override acotado a @prisma/config; Prisma 7.10.1 |
| Auditoría npm | Cero avisos conocidos en la consulta posterior a la actualización del 12/12 |
| Candidato local | `output/review-20261212-r2`, carpeta de fuentes, manifiesto, inventario y patch; no un nuevo ZIP |
| Versión exacta publicada | Pendiente de cotejar con el candidato local |
| RLS, sesiones y proveedores reales | Sin certificación remota |
| Seguridad de aplicación | Parcial: controles implementados y hallazgos pendientes, detallados abajo |

## 2. Qué se solucionó o mejoró

### Experiencia de compra

| Mejora | Resultado práctico |
| --- | --- |
| Catálogo independiente de sesión y contador | La carga pública no espera innecesariamente a procesos de identidad o carrito |
| Control de respuestas atrasadas | Un cambio de categoría o página no debe quedar reemplazado por una respuesta vieja |
| Primera página junto con categorías | Se eliminó una petición secuencial en la portada; se conserva paginación y recuperación ante errores |
| Grilla y skeleton responsive | Carga y presentación más coherentes en móvil y escritorio |
| Imágenes adaptadas y fallback | Imágenes ajustadas al uso, recuperación cuando fallan y zoom bajo demanda |
| Fuentes locales | Menor dependencia de descarga externa de tipografías |
| Ficha de producto | Mejor manejo de teclado, foco, scroll, disponibilidad y refrescos sin solapamientos |
| Avisos y confirmaciones | Diálogos nativos, foco contenido y restaurado, mensajes con saltos de línea y desplazamiento en pantallas pequeñas |
| Datos de contacto | Autocompletado, errores anunciados y protección contra cierre mientras se envía |

Las pruebas manuales con teclado móvil, lectores de pantalla y otros navegadores siguen siendo necesarias. Las mejoras locales no equivalen a una certificación integral de accesibilidad.

### Rendimiento y servidor

- Paginación del catálogo en PostgreSQL, conservando orden y contrato público.
- Consulta conjunta de imágenes, con hasta tres filas por producto y sin una consulta adicional por cada producto.
- Editor de imágenes y configuración de reservas cargados bajo demanda.
- Dos GET públicos exactos —productos públicos y categorías— omiten una consulta de sesión innecesaria; escrituras y rutas privadas conservan sus controles.
- Coordinación del estado de sesión y rol: se descartan respuestas tardías tras cerrar sesión o cambiar de cuenta, y se comparten consultas simultáneas del mismo usuario.
- Retirada de logs de depuración puntuales y del cierre global de procesos Node que ejecutaba `dev:clean`.

Las mediciones históricas respaldan mejoras concretas en laboratorio. No se presenta una reducción de latencia o LCP de producción como medida y confirmada. SSR, nuevas cachés y otras optimizaciones siguen condicionadas a mediciones reales.

### Carrito, reservas y administración

- Identidad de invitado mediante cookie segura; verificación de identidad y propiedad para operaciones de carrito.
- Controles de administrador en servidor y exclusión de datos privados en respuestas públicas.
- Reservas configurables: duración, pausas, zona horaria, política conservada por reserva, saldo de tiempo, reloj referido al servidor y gestión de conflictos.
- Limpieza autenticada y pruebas de concurrencia/transiciones. La salud actual del cron productivo aún no fue comprobada.
- Guardado administrativo que comprueba la respuesta y conserva el borrador ante fallos HTTP o de red.
- Wrapper de Cloudinary con carga, estados de error y reintento controlados.
- Prisma, cliente y adaptador PostgreSQL migrados a 7.10.1 y validados localmente.

El guardado administrativo todavía no tiene resuelta la creación duplicada cuando el servidor confirma pero el cliente pierde la respuesta y reintenta.

### Correcciones recientes de seguridad

**WhatsApp:** el endpoint administrativo ahora exige `RESERVA_WHATSAPP_ENABLED=true` después de comprobar el rol. Si está desactivado o ausente, devuelve 503 antes de leer el cuerpo o cargar el proveedor. La prueba verifica cero envíos desactivado y envío a un proveedor simulado cuando está habilitado. También se evita un error interno al recibir un producto nulo. No se cambiaron variables remotas.

**Dependencias:** se actualizaron Next.js y eslint-config-next a 16.4.5, y effect a 3.22.6 con un override limitado a @prisma/config. Se mantuvo Prisma 7.10.1. La consulta inicial reportaba cuatro paquetes afectados —una cadena alta de effect/Prisma y Next moderado—; la consulta posterior reportó cero. No se desactivó la verificación TLS para realizarla.

El interruptor de WhatsApp está corregido; la deduplicación, cuotas y presupuesto de notificaciones no quedaron implementados por ese cambio. Cero avisos npm tampoco descarta fallos propios de la aplicación.

## 3. Qué quedó validado

| Control | Resultado | Límite |
| --- | --- | --- |
| Prisma validate y generate | Aprobados | No certifica conexión, TLS ni permisos de la base real |
| Build de producción | Aprobado | Compilado con variables sintéticas, sin proveedores reales |
| TypeScript | Aprobado | No reemplaza pruebas de negocio ni recorridos manuales |
| ESLint completo | Cero errores; cinco advertencias existentes | Queda mantenimiento pendiente |
| Suite final | 431 aprobadas; cero fallidas, canceladas u omitidas | Incluye probes que confirman riesgos aún abiertos |
| Navegación del modal | Tab, foco, zoom y Escape aprobados | No cubre toda la accesibilidad de la tienda |
| Integridad del candidato | Aplicación y dependencias coinciden por hash con las fuentes validadas | Diferencias posteriores: documentación y fixture corregido |

La primera corrida falló por incompatibilidad entre Chromium y Playwright. Después de actualizar el navegador, quedaron tres fallos de un fixture que omitía el nuevo hook `useNativeDialog`. Se incluyó el módulo real sin cambiar las expectativas: los tres casos pasaron y luego se aprobó la suite completa. No hizo falta modificar código de aplicación durante esa validación.

**Las 431 pruebas no son 431 recorridos completos de compra.** No se ejecutaron todas las suites E2E `*.spec.cjs` de servidor completo. Los ocho probes de auditoría incluyen comprobaciones de comportamientos pendientes de corregir; que pasen confirma la observación, no la remediación.

El laboratorio ejecutó la aplicación y las pruebas en Docker sin red, con fuentes seleccionadas y datos sintéticos. No se hicieron migraciones, envíos reales, cambios de proveedor ni despliegues.

## 4. Pendientes prioritarios

### A. Seguridad de aplicación: siguientes correcciones locales

Estos hallazgos proceden de la auditoría local y sus probes. No prueban explotación remota ni toma de cuentas.

| Prioridad | Pendiente | Riesgo observado y criterio de cierre |
| --- | --- | --- |
| Alta — A17-01 | Alta de perfiles sin identidad verificada | POST usuarios acepta identidad aportada por cliente. Derivar ID/email de identidad verificada y resolver confirmación de correo, reintentos y concurrencia. No se demostró escalada a administrador |
| Alta — A17-02 | Renovación repetida de reservas | Reenviar una reserva sin productos nuevos puede extender su vencimiento. Evitar extensión por reintento idéntico y definir límite acumulado/cuotas, sin romper invitados ni pausas |
| Media — A17-03 | CSRF y GET con efectos de escritura | Revisar Origin/Fetch Metadata, tipos de contenido y la limpieza administrativa por GET. Comprobar defensa con navegador y conservar el cron bearer separado |
| Media — A17-04, parcial | Abuso de notificaciones | Interruptor corregido; faltan deduplicación y límites de envíos/costos |
| Media — A17-05 | Validación de imágenes en servidor | Restricciones del widget no garantizan límites de cantidad, URL ni proveedor. Validar metadatos y activos permitidos; comprobar preset real |
| Media — A17-06 | Errores internos expuestos | Sanear respuestas de la ruta pública heredada y conservar diagnóstico privado sin datos sensibles |

Fuente y escenarios: [auditoría de abuso](../../docs/audits/ISSUE017-ABUSO-20261205.md) y [ficha 017](../../docs/issues/017-abuso-seguridad.md). El texto histórico de WhatsApp debe leerse junto con la corrección del 12/12, no como un fallo todavía intacto.

### B. Antes de abrir la tienda al público

| Trabajo | Qué falta comprobar |
| --- | --- |
| Despliegue de las correcciones | Comparar versión publicada con candidato, publicar por el flujo autorizado y verificar resultado |
| Supabase | RLS, grants, tablas expuestas, sesiones, confirmación de correo y acceso cruzado entre identidades |
| Cloudinary | Preset efectivo, modo firmado/unsigned, formatos, tamaños, cuotas y restricciones reales de carga |
| Base y Prisma | TLS, pooler, conexiones y permisos efectivos |
| Cron y vencimientos | Ejecutor único, historial, fallos y expiración controlada sin notificaciones reales |
| Recuperación | Deployment de retorno identificable, backups con cobertura conocida y restauración ensayada |
| Recorridos manuales y E2E | Invitado → carrito → reserva; login/logout; admin; errores; móvil/escritorio; reserva vencida y producto ocupado |
| Entorno de prueba | Retomar la separación de proveedores, pospuesta previamente; localhost no aísla producción |

Al último descubrimiento registrado, Supabase y Vercel no estaban conectados aquí. Se necesita acceso autorizado para cerrar esas comprobaciones. No debe cambiarse RLS a ciegas para marcar este punto como resuelto.

### C. Fiabilidad y mantenimiento próximos

- Guardado idempotente para evitar duplicados por respuesta perdida.
- CI reproducible con controles de build, tipos, lint, pruebas y dependencias.
- Revisar las cinco advertencias lint y planificar la migración `middleware` → `proxy`.
- Comprobar índice físico de imágenes, restricciones SQL e inventario bajo concurrencia real.
- Observabilidad: alertas de cron, DB, errores de reserva y upload, con logs depurados.
- Documentar privacidad, retención de contactos y trazabilidad administrativa.
- Completar entrega/recuperación operativa: la carpeta nueva no acredita por sí sola un rollback remoto ni un ensayo nuevo de restauración.

### D. Mejoras posteriores, condicionadas a medición o negocio

- Medir LCP, red, imágenes y latencia de Auth/DB antes de decidir SSR, cachés o nuevas optimizaciones.
- Revisar dinero, pedidos, precisión monetaria e historial antes de automatizar cobros; no se incorporó una pasarela automática en estas etapas.
- SEO, metadatos, sitemap, páginas de producto y descubrimiento según estrategia comercial.
- Medir conversión y abandono con criterios de privacidad.
- Accesibilidad integral: formularios, login, administración, contraste, movimiento y lector de pantalla.

## 5. Orden sugerido para continuar

1. Corregir el alta de perfiles y la renovación repetida de reservas; son los dos hallazgos locales de prioridad alta.
2. Verificar permisos y proveedores reales, y cerrar las defensas pendientes de CSRF, imágenes y errores.
3. Identificar candidato y retorno, desplegar las correcciones verificadas y ejecutar la matriz manual sobre la versión exacta publicada.
4. Confirmar cron, backups y alertas; incorporar checks de CI.
5. Priorizar idempotencia, accesibilidad integral y optimizaciones con evidencia de uso real.

El build ya está aprobado: no hay que repetir la antigua tarea de “iniciar Docker y ver si compila” salvo que cambie el código, las dependencias o el entorno. El siguiente esfuerzo útil es cerrar los hallazgos abiertos y verificar la operación real.

## 6. Referencias y entrega

| Referencia | Contenido |
| --- | --- |
| [Mejoras consolidadas](../../docs/MEJORAS.md) | Historial de implementación y mediciones por etapa |
| [Pendientes](../../docs/PENDIENTES.md) | Cola central; este informe no crea una cola independiente |
| [Índice de 21 fichas](../../docs/issues/README.md) | Alcance y criterios por tema; algunos encabezados históricos requieren leer los avances posteriores |
| [Seguridad del 12/12](../../docs/audits/SEGURIDAD-20261212.md) | WhatsApp, parches y alcance de proveedores |
| [Validación del 12/12](../../docs/audits/VALIDACION-20261212.md) | Entorno, resultados, fallos intermedios y limitaciones |
| [Pruebas manuales](../../docs/PRUEBAS-MANUALES.md) | Matriz para completar por recorrido y versión |
| [Despliegue y recuperación](../../docs/DESPLIEGUE-Y-RECUPERACION.md) | Procedimiento operativo pendiente de evidencia remota |
| [Manifiesto del candidato](../../output/review-20261212-r2/manifest.json) | Fuentes seleccionadas del candidato actual |
| [Checks de build](../../output/security-validation-20261212-r1/checks.json) | Build/tipos/lint/Prisma aprobados; tests de esa primera corrida fallaron |
| [Checks finales de tests](../../output/security-validation-20261212-r3/checks.json) | Resultado final aprobado |
| [Log final de pruebas](../../output/security-validation-20261212-r3/tests.log) | 431/431 con detalle |

Los ZIP r12/r15 son referencias históricas, no la entrega actual ni un fallback productivo confirmado. La carpeta `review-20261212-r2` contiene el candidato preparado antes de este informe; este documento no cambia su código ni sus hashes.

**Conclusión:** la tienda mejoró y el candidato local compila y supera la suite indicada. La prioridad pendiente es seguridad de aplicación y operación real, no una nueva ronda de cambios visuales. Este informe no declara la tienda libre de vulnerabilidades ni completamente certificada para el público.
