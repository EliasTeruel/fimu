# Destino publicado y recuperación operativa

Actualizado: **04/12/2026**. Estado: **procedimiento preparado; verificación remota y ensayo pendientes**. Esta guía complementa la [recuperación local del candidato](CANDIDATO-Y-RECUPERACION.md). No autoriza publicar, restaurar producción ni cambiar cron.

## Ficha del destino

Última mejora funcional: [E08.2](audits/E082-AUTH-PROVIDER-20261205.md), snapshot review-20261205-r3, con E04.2, E07.1, OP02 y E08.1 anteriores. La ficha conserva la identidad del ZIP r15 revisado en RC03, no la del árbol actual. Preparar una nueva entrega antes de publicar: [ISSUE-021](issues/021-renovar-candidato.md). El trabajo operativo de esta guía se sigue en [ISSUE-001](issues/001-destino-y-recuperacion.md).

Completar con consultas de sólo lectura al hosting y proveedores. Registrar fecha, operador y referencia de evidencia sin secretos ni datos personales. «Pendiente» nunca equivale a «no existe».

| Dato | Registro actual / evidencia requerida |
| --- | --- |
| Tienda identificada históricamente | https://fimu2025.vercel.app; registro del 23/10 en la documentación archivada. Dominio y destino actuales pendientes de confirmar |
| Hosting | Vercel según registro histórico; cuenta/equipo, proyecto y dominios asignados pendientes |
| Versión que atiende producción | Pendiente: deployment ID, URL inmutable, estado, fecha y Git SHA de origen. Una respuesta HTTP 200 o un identificador de petición no identifica la versión |
| Candidato local revisado | review-20261204-r15, fuentes; no desplegado por esta revisión. Base del diff: 8466df03105677fe4b4a14b3fe4fdaded3fccf20. El trabajo acumulado no tiene un commit propio |
| Integridad del candidato | ZIP SHA-256: 739bf7dcace0bac80aa73d1d0a1a951787dba10d1ddc820a9750598ea29974e3. Ver [entrega](CANDIDATO-Y-RECUPERACION.md) |
| Versión de retorno | Pendiente: deployment ID anterior elegible, URL inmutable, origen, fecha, disponibilidad/retención y compatibilidad. HEAD y r12 no son retornos productivos confirmados |
| Configuración del hosting | Pendiente: runtime Node, región, comandos de instalación/build, directorio raíz, scopes de variables y referencias a versiones de secretos. Registrar nombres y ubicación segura, nunca valores |
| Base y Auth | Pendiente: referencia del proyecto Supabase, región, vínculo con el despliegue, plan, backups/PITR disponibles, fechas y retención efectiva |
| Archivos e imágenes | Pendiente: uso real de Supabase Storage y entorno Cloudinary, cobertura/retención de objetos y versiones. No deducir ausencia porque no haya evidencia local |
| Reservas automáticas | Históricamente fimu-expirar-reservas, ID 1, cada minuto; consultar estado, destino y ejecuciones actuales. No recrear la tarea |
| Operador y recuperación de acceso | Pendiente: responsable, suplente y acceso probado al hosting, backups y proveedores; ubicación segura de instrucciones de emergencia |
| Pérdida y tiempo tolerables | Pendiente de decisión del propietario: RPO (pérdida máxima de datos) y RTO (tiempo máximo de recuperación). Medirlos en el ensayo antes de comprometerlos |

La documentación operativa de esta etapa es posterior al ZIP r15: consultar esta carpeta para el procedimiento vigente. No se sobrescribe el paquete revisado.

## Antes de una publicación

1. Completar la ficha y resolver los [pendientes de integración](PENDIENTES.md). Asociar el cambio aprobado a un commit/artefacto reproducible y al deployment generado; la base del patch no representa todo el candidato.
2. Confirmar el retorno en Vercel y comprobar que sigue disponible. Comparar contratos de API, esquema, permisos, Node y configuración con la versión a publicar. Prisma 7 debe recuperarse junto con dependencias, adaptador, configuración y cliente generado; no bajar una dependencia aislada ni aplicar migraciones por rutina.
3. Verificar backups recuperables de los recursos afectados, sus fechas, cobertura y custodia fuera del equipo de desarrollo. Un archivo en output o .backups no prueba recuperación ni continuidad si se pierde la computadora.
4. Ensayar publicación/retorno y restauración con recursos separados y autorizados, datos sintéticos o debidamente tratados. Registrar tiempos, resultados y límites según la sección siguiente. El entorno local actual comparte servicios: localhost no sirve como aislamiento.
5. Preparar la decisión concreta: candidato, destino, ventana, responsable, retorno elegible y criterios de interrupción. Recién entonces solicitar/autenticar la autorización de la operación productiva correspondiente.

## Qué se recupera y cómo se comprueba

| Recurso | Preparación y recuperación | Prueba de aceptación |
| --- | --- | --- |
| Aplicación Vercel | Conservar deployment anterior elegible y configuración compatible; ensayar retorno de alias en proyecto de prueba | El dominio de prueba sirve el ID esperado; catálogo, sesión y permisos funcionan; registrar duración y errores |
| PostgreSQL | Identificar backup/PITR disponible y punto de recuperación; restaurar primero en destino aislado, siguiendo el método permitido por el plan | Esquema, extensiones, roles/RLS, relaciones y conteos controlados; catálogo, carrito y reservas con fixtures. Medir pérdida respecto al punto elegido |
| Auth | Verificar qué datos de usuarios cubre el método de backup y cómo se reconstruyen configuración, proveedores, redirects, correo y secretos | Login/renovación/cierre y autorización con cuentas de prueba; sin enviar correo real ni copiar usuarios a un entorno abierto |
| Supabase Storage | Si se usa, respaldar objetos además de metadatos y políticas; inventariar cobertura | Objetos de prueba accesibles con permisos correctos y referencias consistentes tras restaurar |
| Cloudinary | Confirmar si backup/versionado está habilitado y cubre los activos existentes; registrar medio de recuperación y referencias | Recuperar una imagen de prueba y verificar versión, entrega y vínculo con Producto, sin sobrescribir activos reales |
| Cron y notificaciones | Registrar definición, destino y credenciales por referencia segura. En la copia, impedir ejecución automática y envíos hasta validar | Un único ejecutor en el entorno previsto; vencimiento controlado sin abrir Ventas, sin duplicar trabajos ni mensajes |

Los backups de base de Supabase **no incluyen los objetos de Storage** y los diarios no incluyen contraseñas de roles personalizados; revisar el alcance exacto del método elegido. [Documentación de backups de Supabase](https://supabase.com/docs/guides/platform/backups).

Un rollback de Vercel reutiliza la configuración del despliegue anterior y no revierte cambios en base o APIs externas. La elegibilidad depende del plan: Hobby limita el retorno instantáneo al despliegue productivo inmediatamente anterior. Verificar condiciones reales antes de usarlo como plan de recuperación. [Instant Rollback de Vercel](https://vercel.com/docs/instant-rollback).

Cloudinary permite recuperar versiones cuando el respaldo correspondiente existe; no asumir cobertura histórica por activar backup ahora. [Backups y versiones de Cloudinary](https://cloudinary.com/documentation/backups_and_version_management).

## Ante un incidente

1. Registrar hora, versión, síntoma y alcance sin datos sensibles. Suspender publicaciones adicionales; decidir con el responsable si hay que limitar escrituras. No detener toda la plataforma por defecto.
2. Si falla sólo el código y el esquema/configuración siguen siendo compatibles, usar el retorno previamente comprobado y autorizado. Si no hay retorno compatible, preparar una corrección validada; no improvisar un deploy desde HEAD o r12.
3. Si hay pérdida/corrupción de datos, preservar evidencia y estado actual antes de restaurar. Elegir el punto con el responsable y calcular qué operaciones posteriores se perderían. Restaurar primero en una copia; no sobrescribir producción como prueba.
4. Conciliar pedidos, reservas, stock, usuarios y referencias a imágenes con los cambios posteriores al punto restaurado. Determinar tratamiento de sesiones y trabajos pendientes. No reproducir mensajes/cobros automáticamente.
5. Tras la operación autorizada, comprobar deployment y dominio, catálogo, identidad/permisos, conexión DB y servicios afectados. Las escrituras de comprobación requieren cuentas/datos y alcance definidos. Observar cron y logs depurados durante una ventana acordada.
6. Registrar resultado, pérdida real, tiempo real, diferencias y decisión de reapertura. Si falla la verificación, mantener la incidencia abierta y escalar al responsable/proveedor.

## Acta del ensayo y criterio de cierre

Registrar en un informe fechado: operador, autorización/alcance, entorno separado, ID del candidato y retorno, referencias de backups, punto de recuperación, cobertura y exclusiones; inicio/fin de cada paso; resultados de aceptación; RPO/RTO medidos; limpieza autorizada de recursos temporales y problemas restantes. Guardar únicamente referencias depuradas en el repositorio; respaldos y secretos permanecen en custodia privada.

- [ ] Dominio/proyecto y deployment actual confirmados con fecha y evidencia.
- [ ] Retorno disponible y compatible, con permisos y configuración comprobados.
- [ ] Backups identificados para DB/Auth/objetos/configuración, cobertura y retención documentadas.
- [ ] Responsable, acceso de emergencia y objetivos RPO/RTO definidos.
- [ ] Ensayo en recursos autorizados aprobado, incluyendo coherencia de reservas/cron e imágenes.
- [ ] Documentación y decisión de publicación actualizadas a la versión efectivamente evaluada.

Sólo cerrar el pendiente completo cuando exista esa evidencia. La guía está preparada; los casilleros siguen abiertos hasta comprobarlos.
