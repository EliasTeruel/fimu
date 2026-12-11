# Matriz de pruebas manuales pendientes

Consolidada el 04/12/2026. Esta lista no marca escenarios como ejecutados por haber pasado una prueba automática anterior. Registrar fecha, candidato/commit, entorno, navegador/dispositivo, cuentas sintéticas, resultado y evidencia de cada recorrido.

**Preparación obligatoria:** servicios de prueba identificados, datos ficticios, notificaciones externas desactivadas y permiso para las operaciones. No usar la tienda real para fabricar reservas, cambiar horarios o probar pagos.

| Área | Recorrido | Resultado esperado |
| --- | --- | --- |
| Catálogo | Abrir portada/accesorios sin cuenta; navegar categorías, scroll y volver atrás | Productos coherentes, sin duplicados ni bloqueo por contador/sesión |
| Errores | Fallo de catálogo/contador y reintento | Error comprensible; conserva lo cargado; no hay bucles automáticos |
| Imágenes | Foto rota, cambio de producto, zoom, móvil | Fallback útil, spinner finaliza, sin eventos tardíos aplicados al producto equivocado |
| Identidad | Dos navegadores invitados, luego login en uno | Carritos aislados y migración sólo del propietario |
| Permisos | Invitado, cuenta común y administrador | APIs y páginas rechazan acceso ajeno; UI no es el único control |
| Abuso e integración | En entorno separado: alta/perfil confirmado, reenvío de reserva, orígenes/cookies, recuperación y restricciones de upload | Aplicar [matriz ISSUE-017](audits/ISSUE017-ABUSO-20261205.md); pruebas de handler no certifican navegador ni proveedor. Sin tráfico abusivo ni mensajes reales; no basta el flag de expiración para inhibir el POST de WhatsApp |
| Concurrencia | Dos compradores reservan el mismo producto | Una transición válida; el otro recibe conflicto sin sobrescribir propietario |
| Horarios | Cambiar política en pruebas, reservar antes/durante/después de pausa | Cálculo según zona; nuevas reservas usan política nueva y antiguas conservan su copia |
| Pausa manual | Pausar/reanudar y cambiar política global | Conserva saldo y política correspondientes; no renueva lo que no corresponde |
| Cron | Vencimiento sintético autorizado sin abrir administración, worker alternativo ni endpoints manuales de limpieza; incluir pausas y controles no elegibles | Correlación scheduler/HTTP/transición, un ejecutor, una liberación y cero mensajes reales; [protocolo ISSUE-006](audits/ISSUE006-CRON-20261205.md). Pendiente, no ejecutado en la revisión del 05/12 |
| Guardado admin | Crear/editar con HTTP fallido y red interrumpida | Borrador conservado, sin falso éxito; resultado incierto explicado antes de reintentar |
| Editor | Abrir con descarga lenta/fallida, cancelar, reintentar, recortar y guardar | Foco restaurado; no reaparece al terminar tarde; imagen conserva posición/principal |
| Accesibilidad | Sólo teclado, lector de pantalla, zoom de página y móvil | Foco visible/coherente, nombres accesibles, sin bloqueo o contenido esencial inaccesible |
| Proveedores | Login/recuperación, upload y notificación en cuentas de prueba | Contratos reales comprobados sin datos de otros usuarios ni mensajes imprevistos |

No dar por aprobada una recuperación de pago o creación idempotente que todavía no fue implementada. Registrar el límite como pendiente de diseño. Mantener evidencia sin contactos, tokens ni credenciales.


## UX de dialogos (11/12/2026)

Alert, Confirm y ContactoModal usan dialogos nativos: foco contenido, fondo inerte y restauracion del foco al cerrar. Avisos y confirmaciones preservan saltos de linea y admiten contenido largo con scroll. Contacto incorpora autocompletado, errores anunciados y cierre bloqueado durante el envio.

Verificado: TypeScript sin errores, ESLint de los cuatro archivos modificados sin errores, 44/44 pruebas de autorizacion con servicios simulados. Build, suite completa y navegador pendientes: Docker no esta iniciado. No se certifica este cambio para produccion hasta completar esos controles. El candidato r15 sigue sin incluir las mejoras posteriores.

Prueba manual pendiente: abrir confirmacion desde carrito, recorrer con Tab/Shift+Tab, cancelar con Escape y comprobar retorno de foco; abrir contacto a 320px y con teclado movil, comprobar acceso a botones y autocompletado; verificar saltos de linea en aviso de reserva y que durante el envio no cierre con Escape, fondo o botones de cancelar. Ejecutar en entorno de prueba autorizado.
