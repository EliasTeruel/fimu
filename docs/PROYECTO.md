# Proyecto y arquitectura

Estado documental: 13/12/2026. Fuente: código local y [resultados consolidados](MEJORAS.md); no inspección del despliegue.

## Qué hace FIMU

El visitante navega el catálogo y las categorías, ve fotos y disponibilidad, agrega productos a su carrito y solicita una reserva. Puede navegar y usar carrito sin registrarse. Una cuenta permite asociar el carrito a una identidad autenticada. Administración gestiona productos, imágenes, categorías, reservas y ventas.

La reserva y la confirmación administrativa de una venta no equivalen a un cobro automático. No se encontró una integración activa de Mercado Pago ni una ruta de webhook de pagos en el código inspeccionado. La antigua guía de pagos era una propuesta, ahora archivada.

## Tecnologías comprobadas en el repositorio

| Pieza | Uso | Fuente |
| --- | --- | --- |
| Next.js 16.4.5 / React 19.2.0 / TypeScript | Interfaz y API con App Router | [package.json](../package.json), [app/](../app/) |
| Prisma 7.10.1 y adapter-pg | Acceso del servidor a PostgreSQL | [lib/prisma.ts](../lib/prisma.ts), [configuración CLI](../prisma.config.ts) |
| Supabase Auth | Identidad de cuentas y cookies | [lib/supabase/](../lib/supabase/) |
| Cloudinary | Almacenamiento y entrega de imágenes; widget encapsulado | [widget](../app/components/CloudinaryUploadWidget.tsx), [transformaciones](../lib/cloudinary-utils.ts) |
| react-image-crop | Recorte y filtros del editor administrativo | [editor](../app/components/ImageEditor.tsx), [cargador](../app/components/ImageEditorLoader.tsx) |
| Temporal | Cálculo de reservas con zona horaria | [política](../lib/reserva-policy.ts) |
| Twilio | Notificaciones condicionadas por configuración | [notificaciones](../lib/reserva-notifications.ts) |
| Manrope, Inter y Pacifico locales | Tipografía sin descarga externa de fuentes al navegar | [guía](referencias/TIPOGRAFIAS.md) |

Windows se validó con Node 22.19.0 y npm 11.1.0. El último laboratorio usó Node 26.13.0 y Chromium 156; no se presume equivalencia de todas las plataformas. Versiones instalables: consultar package-lock y engines, no instrucciones históricas de instalación.

## Dónde está cada responsabilidad

| Carpeta/archivo | Responsabilidad |
| --- | --- |
| [app/page.tsx](../app/page.tsx), [app/accesorios/](../app/accesorios/) | Catálogos públicos |
| [app/hooks/useCatalogo.ts](../app/hooks/useCatalogo.ts) | Paginación, concurrencia y reintento del catálogo |
| [lib/catalogo-publico.ts](../lib/catalogo-publico.ts) | Selección/paginación SQL y proyección pública |
| [app/carrito/](../app/carrito/) | Interfaz de carrito y reserva |
| [app/admin/](../app/admin/) | Productos, configuración y ventas administrativas |
| [app/api/](../app/api/) | Contratos y operaciones del servidor |
| [lib/api-identity.ts](../lib/api-identity.ts) | Identidad, propiedad y autorización |
| [lib/reserva-service.ts](../lib/reserva-service.ts) | Transiciones y limpieza de reservas |
| [prisma/schema.prisma](../prisma/schema.prisma) | Modelos: Producto, ProductoImagen, CarritoItem, Usuario, ConfiguracionCategoria y ConfiguracionReserva |
| [prisma/migrations/](../prisma/migrations/) | SQL existente; no implica que todos los archivos deban ejecutarse de nuevo |
| [tests/](../tests/), [scripts/](../scripts/) | Pruebas, laboratorios y herramientas operativas |

## Reglas que hay que preservar

El servidor verifica al usuario mediante Supabase y resuelve su identidad interna. Un ID enviado por el navegador no otorga permisos. El invitado recibe una cookie aleatoria HttpOnly; el hash identifica su carrito sin ser una credencial equivalente. Las operaciones filtran por propietario y las APIs administrativas verifican el rol independientemente de la interfaz. El layout administrativo también valida el acceso.

Excepción pendiente documentada el 05/12: el alta `POST /api/usuarios` todavía acepta email/supabaseId del cuerpo sin verificar sesión; no confundirla con los controles de consulta/edición de perfiles existentes. [ISSUE-017](audits/ISSUE017-ABUSO-20261205.md) registra evidencia sintética y propone ligar el alta a identidad verificada, contemplando confirmación de email. No concede isAdmin desde el cliente y no se demostró toma de cuenta.

El catálogo público no debe exponer contacto ni identificadores privados de reservas. Carrito, identidad y administración no deben almacenarse en cachés compartidas. La disponibilidad y las transiciones de reserva las decide el servidor; el reloj de pantalla es informativo.

Las reservas guardan una copia de la política aplicada. Cambiar la configuración no reescribe retroactivamente todas las reservas. Ver [reglas de reservas](RESERVAS.md).

## Límites del modelo que conviene revisar

El esquema actual guarda precio como Float y la reserva dentro de Producto; no representa un historial completo de pedidos, pagos y eventos. Esto es una observación del modelo, no evidencia de un cobro incorrecto. Antes de automatizar pagos o ampliar inventario, evaluar precisión monetaria, cotización persistida, idempotencia y trazabilidad. Ver [análisis pendientes](PENDIENTES.md).
