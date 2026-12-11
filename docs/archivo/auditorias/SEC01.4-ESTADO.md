> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

﻿# SEC01.4 — Estado recuperable

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: 25/10/2026, America/Cayenne. Ejecución SEC01.4-A: solo diagnóstico/documentación.

## Fase actual
**Fases 0–5 completadas como diagnóstico/documentación.** Plan final en SEC01.4-PLAN-ENTORNOS.md. SEC01 permanece pendiente; ninguna implementación de entornos realizada. Baseline histórico: 111 pruebas, lint/typecheck y build aprobados en SEC01.3; no ejecutados nuevamente.

## Avances
Cambios previos preservados. Usuario informa que local y Vercel comparten servicios productivos; no se comprobarán credenciales ni datos reales. Estado creado antes de investigación de conexiones.

## Pendientes
Autorización posterior del propietario: elegir Supabase de pruebas alojado o local, aislamiento Cloudinary permitido/costo, cambios de guards y variables locales, baseline/datos ficticios y Preview opcional. Cuotas, scopes remotos, RLS completa, hooks/SMTP y CI efectivos no atestados; inspección posterior de configuración requiere alcance propio, sin datos reales.

## Restricciones
No leer/copiar .env reales, imprimir secretos, cambiar código/conexiones/infraestructura, crear recursos, migraciones/seed, npm audit, commit/push/deploy, datos reales ni E01. SEC01 no se cierra. Solo modificar este documento y SEC01.4-PLAN-ENTORNOS.md.

## Próxima acción exacta
Leer secciones 9–10 de SEC01.4-PLAN-ENTORNOS.md y esperar autorización para el diseño seleccionado. No ejecutar provisión, scripts conectados, migraciones/seed, cambios de .env o despliegue. Las próximas acciones de checkpoints inferiores son históricas, ya completadas.

## Checkpoint fase 1 completada
Inventario por referencias de código, sin abrir .env ni ejecutar diagnósticos conectados. Auth Supabase usa URL/anon en browser/server/middleware; Prisma DATABASE_URL/DIRECT_URL opera tablas de negocio. No consumidor Storage, RPC/Edge Functions, SDK correo/pago ni seed encontrado en app/lib/scripts; no carpeta supabase/config.toml ni vercel.json/workflows encontrados. Ausencia local no demuestra ausencia en paneles.
Cloudinary: cloud name/preset públicos, widget y fetch directo de edición. Twilio: endpoint administrativo NO usa RESERVA_WHATSAPP_ENABLED; flag solo notifyExpiration. Carrito contiene navegación/contacto WhatsApp: desactivar Twilio no bloquea ese canal. Cron vía worker y pg_cron/pg_net/Vault, activación hace HTTP que puede expirar reservas; status consulta DB. verify:env consulta Auth y DB; ninguno ejecutado.
Migraciones SQL sueltas, schema Prisma y runner aditivo con backup de tablas reales: no reutilizar como clonación de test. RLS documentado localmente para configuracion_reservas, resto pendiente verificar definiciones sin datos. CI/paneles/credenciales efectivos desconocidos. Próxima acción: proponer proyecto Supabase de pruebas y entorno Cloudinary separado, Preview opcional; comparar costos públicos.

## Checkpoint fase 2 completada
Arquitectura recomendada: Next local + un proyecto Supabase dedicado a pruebas (Auth/PostgreSQL; Storage sin activar si no hay consumidor) + un entorno Cloudinary realmente separado con cloud name/preset propios; producción intacta. Preview opcional en rama confiable, solo recursos de prueba, sin migraciones/cron automáticos. Alternativa sin costo cloud DB: stack Supabase local con runtime de contenedores, mayor preparación en Windows; no instalado.
Fuentes públicas: Supabase permite dos proyectos Free activos sujeto a cuenta/cupo; Cloudinary documenta un solo product environment en cuenta Free, múltiples en planes pagos; no prometer segundo entorno gratuito en la misma cuenta. Vercel Hobby solo personal/no comercial: confirmar plan adecuado para tienda antes de proponer costo cero. No se consultaron cuentas ni cuotas reales.
Datos: esquema de negocio + constraints/índices, RLS/grants/funciones separados; no copiar auth.users, storage.objects, Vault, cron, backups ni clientes. Historial SQL suelto requiere baseline revisado, no asumir prisma migrate deploy listo. Próxima acción: controles fail-closed para todos los clientes/scripts y plan de pruebas.

## Checkpoint fase 3 completada
Controles propuestos, NO implementados: APP_ENV explícito validado contra contexto Vercel y registro de destinos permitidos; validar Auth/DB directa/pooler/Cloudinary/worker antes de conexión, negar desconocidos y producción desde ejecutores locales/test. No depender solo de NODE_ENV, hostname/Origin o un flag editable. Credenciales productivas ausentes de procesos no productivos; separar rol migrador/runtime. Loader de variables explícito para Next/Prisma/scripts, evitando discrepancia .env.local vs dotenv(.env). CI por allowlist, sin secretos para PR no confiables, cron/notificaciones apagados y sin destinos productivos.
Corrección de lectura del checkpoint 1: carrito muestra instrucciones de contacto/pago; no se encontró navegación automática WhatsApp activa. La llamada a API WhatsApp allí está comentada. El endpoint servidor existe y puede enviar si admin + credenciales: mantener el hallazgo del flag parcial. No copiar datos de contacto/alias reales a fixtures.
Próxima acción: matriz de pruebas sin servicios vs integración con recursos dedicados.

## Checkpoint fase 4 completada
Plan preparado: 111 pruebas existentes/mocks y regresiones de guards/variables negativas sin red; integración real solo contra proyecto Auth/DB y cloud/preset de prueba. Casos widget (1/varios, rechazo formato/tamaño, cancelación, cámara/URL, errores, desmontaje), CRUD/edición/persistencia y orden, permisos 401/403/RLS, login/registro con cuentas sintéticas, cron manual con destino de prueba y Twilio bloqueado. CI: scopes y secretos, PR externo sin secretos, build sin migración y bundle sin secretos privados. Preview opcional después de validar local; cierre SEC01 aún no autorizado.
Próxima acción exacta: escribir SEC01.4-PLAN-ENTORNOS.md con inventario, variables solo nombres, pasos secuenciales, costos condicionales y decisiones; verificar enlaces y preservar cambios ajenos.

## Checkpoint fase 5 — cierre documental
Creado SEC01.4-PLAN-ENTORNOS.md con inventario/lecturas-escrituras, arquitectura, recursos/costos condicionales, variables solo nombres, baseline/RLS/datos ficticios, guards no implementados, matriz QA, secuencia y decisiones de autorización. Incluye fuentes oficiales de Supabase/Cloudinary/Vercel/Next consultadas sin acceso a cuentas.
Solo dos archivos propios: este estado y el plan. Verificación de enlaces locales y whitespace: sin errores; git diff --check exit 0 (avisos CRLF de cambios previos). No se ejecutaron lint/typecheck/tests/build, porque no se cambió código ni configuración; resultados SEC01.3 son históricos.
Comandos diagnósticos: Git/lectura de código y rg. Búsquedas iniciales notificaron carpeta supabase inexistente y globs Windows no expandidos; se repitieron con directorios/filtros adecuados. No constituyen fallo funcional. Ningún script de conexiones fue ejecutado; solo inspección de su fuente, con URLs omitidas cuando correspondía.
Resultado final: diagnóstico completo; separación de entornos pendiente de aprobación e implementación. Próximo paso exacto: decisión del propietario sobre recursos y autorización de guards/provisión de pruebas según secciones 9–10 del plan. SEC01 no cerrada; revisión Prisma sigue 08/11/2026; no E01.
