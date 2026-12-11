> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01.4-A — Diagnóstico y plan de entornos

## Decisión vigente del propietario — 25/10/2026

**SEC01: implementación local completada, con validaciones externas pendientes. Separación de entornos pospuesta por decisión del propietario.**

Cloudinary/Zod 3 corregido mediante eliminación de la dependencia en SEC01.3. Prisma/deepmerge-ts aceptado temporalmente hasta revisión el **08/11/2026**. Integración real Cloudinary, configuración del proveedor y controles CI siguen pendientes; no hay certificación integral de seguridad ni staging validado. Producción sin actualizar y publicación no autorizada.

Local y Vercel continuarán compartiendo los servicios existentes. Esta decisión no autoriza escrituras ni pruebas sobre datos reales. **E01 autorizado únicamente para desarrollo y validación local aislada**, con mocks/PGlite/variables sintéticas, sin modificar conexiones. La separación de entornos se pospone; no se ejecuta el plan de provisión. Seguimiento en [E01-ESTADO.md](E01-ESTADO.md).

Las secciones siguientes conservan evidencia histórica y decisiones anteriores; sus indicaciones de esperar staging o no iniciar E01 quedan sustituidas por esta decisión, sin alterar resultados históricos.

Fecha: **25/10/2026, America/Cayenne**. Fases 0–5 completadas como diagnóstico. **Nada implementado ni aprovisionado. SEC01 permanece pendiente.**

## 1. Resultado y alcance

Recomendación mínima: **Next local → Supabase de pruebas + Cloudinary de pruebas**, conservando producción separada. Preview de Vercel es opcional, posterior y únicamente con destinos de prueba. No hace falta contratar otro servicio de pagos, mensajería o Storage para validar el widget actual.

El usuario informa que local y Vercel comparten conexiones productivas; se toma como contexto declarado, sin comprobar credenciales. Que la tienda aún no esté lanzada no vuelve descartables las cuentas, archivos, reservas o configuración existentes.

Se revisaron AGENTS.md, skills security-audit/nextjs-architecture/database-api, documentos SEC01.3, Git, package.json, configuración y consumidores. No se abrieron archivos .env, paneles remotos, datos de clientes ni backups. No se ejecutaron servidores, verify:env, scripts operativos, migraciones, seed o npm audit. Solo se escriben este informe y [estado recuperable](SEC01.4-ESTADO.md). Las 111 pruebas y build de SEC01.3 son antecedentes, no resultados nuevos.

## 2. Inventario y riesgos de lectura/escritura

Prioridad P1: resolver antes de usar servicios reales para QA. No se afirma incidente ni vulnerabilidad explotada.

| Servicio/conexión | Evidencia local | Riesgo de lectura | Riesgo de escritura / estado |
|---|---|---|---|
| Supabase Auth | lib/supabase/client.ts:3, server.ts:5, middleware.ts:8; login:23, registro:71, AuthContext | Identidad/sesión, llamadas de middleware, consumo/cuotas | Registro, sesiones, correos de confirmación y logout; alto si comparte proyecto |
| PostgreSQL vía Prisma | lib/prisma.ts:1; prisma/schema.prisma:8; APIs productos, usuarios, carrito y ventas | Datos personales/negocio; también conteos consultados por verify:env | CRUD, stock/reservas, perfiles y configuración; alto. No basta usar cuenta admin de prueba en la DB productiva |
| Supabase RLS/grants | prisma/migrations/add_configuracion_reservas.sql:26 habilita RLS y revoca PUBLIC | La configuración efectiva puede diferir de los SQL locales | Resto de tablas, grants, roles y políticas no atestados. No se encontraron definiciones completas de políticas en repositorio |
| Supabase Storage | Sin llamadas .storage en app/lib ni carpeta supabase | Uso remoto desconocido | No necesario para imágenes actuales; no copiar buckets/objetos productivos. Si se descubre uso, crear buckets propios en proyecto de prueba |
| Funciones/RPC/Realtime | Sin consumidores .rpc/.functions ni servidor Realtime propio observado | Recursos remotos desconocidos | No asumir que no existen triggers, Edge Functions, Auth hooks o webhooks en paneles |
| Cloudinary widget | lib/cloudinary-upload-widget.ts; lib/cloudinary-upload-options.ts; admin/page.tsx:677 aprox. | Descarga de JS/imágenes, transformaciones y consumo de cuota | Upload unsigned directamente al cloud/preset configurados; alto. Un folder o preset distinto dentro del cloud productivo no aísla activos/cuotas/credenciales |
| Cloudinary edición directa | app/admin/page.tsx:234–273 | Imagen para canvas; generación de transformaciones | POST multipart al Upload API, conserva preset público; requiere cambiar ambos flujos al entorno de prueba |
| Next image / Google Fonts | next.config.ts:8; app/layout.tsx | Optimizador puede descargar imágenes remotas; fuentes se descargan en build | No escrituras de negocio, pero sí tráfico/caché/cuotas. remotePatterns permite actualmente el host Cloudinary ampliamente |
| Vercel | No vercel.json ni workflows CI en árbol inspeccionado; .vercel ignorado | Variables, artefactos y scopes remotos desconocidos | Preview/Production/build pueden alcanzar servicios según variables. Sin inspección del panel no se certifica aislamiento |
| Twilio WhatsApp por vencimiento | lib/reserva-notifications.ts:6–13 | Datos de producto usados al notificar | Controlado por RESERVA_WHATSAPP_ENABLED; credenciales y destinatario del entorno; envío/costo reales |
| Twilio endpoint manual | app/api/notificaciones/whatsapp/route.ts:4–22 | Lee cuerpo validado tras requireAdmin | **No consulta ese flag**; con admin y credenciales puede enviar. Guard general de notificaciones pendiente |
| Contacto/pagos manuales | app/carrito/page.tsx:419–465 | Presenta información de contacto/pago | Llamada WhatsApp del carrito comentada, pero instrucciones de pago/contacto siguen visibles. No SDK de pasarela encontrado. No reproducir datos reales en fixtures ni efectuar transferencias |
| Correo | Registro Supabase Auth | Logs/cuentas y cuota | No SDK SMTP/transaccional propio encontrado; Auth puede enviar correo desde configuración remota. Twilio apagado no desactiva correo Auth |
| Cron | app/api/cron/reservas/route.ts:9; scripts/reservas-worker.cjs; configure-reservas-cron.cjs | Status consulta extensiones/jobs/Vault por nombre | GET del cron expira reservas; worker lo repite. --activate hace primero una llamada mutante. --prepare escribe .env, extensiones, Vault y scheduler. No ejecutarlos como diagnóstico inocuo |
| Migración/diagnósticos | scripts/apply-reservas-migration.cjs; check-reservas-migration.cjs; verify-environment.cjs | Check/verify consultan DB/Auth; migrador respalda filas reales | --apply cambia esquema/configuración; prisma:push modifica DB. generate genera cliente, no migra DB, pero carga configuración |

Vault referenciado por nombres `fimu_reservas_base_url` y `fimu_reservas_cron_secret`; **no se consultaron valores**. pg_cron/pg_net/supabase_vault aparecen en scripts, no se verificó si están activos en el servicio. No webhook propio identificado en rutas; verificar más adelante configuración remota sin copiar secretos.

Prisma usa conexión de servidor, no el JWT del comprador como rol DB automático. Un rol propietario/BYPASSRLS puede eludir RLS; se desconoce el rol actual. Deben verificarse permisos SQL y autorización de aplicación por separado. [Referencia RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## 3. Arquitectura mínima propuesta

| Ejecutor | Auth + DB | Imágenes/Storage | Automatismos y secretos |
|---|---|---|---|
| Local interactivo | Proyecto Supabase dedicado a pruebas, usuarios sintéticos | Cloudinary de pruebas, preset propio. Storage innecesario salvo uso confirmado | Sin credenciales productivas, Twilio sin configurar, cron manual apagado |
| Pruebas automáticas ordinarias | Mocks/PGlite y URLs sintéticas de runner SEC01.3 | Script/widget/API/imágenes interceptados | Sin secretos remotos; red denegada salvo recursos públicos de build necesarios |
| Integración autorizada | Misma DB de prueba, dataset identificado y descartable | Mismo cloud de prueba, activos sintéticos identificables | Job explícito, credenciales de prueba; limpieza limitada a fixtures |
| Preview opcional | Proyecto de prueba, nunca producción | Cloud de prueba; Storage solo si necesario | Rama confiable y acceso restringido; sin migraciones/seed/cron automáticos ni secretos de producción |
| Producción | Exclusivamente proyecto/productos productivos | Cloud/preset productivos | Configuración actual preservada; cualquier cambio/publicación tiene autorización aparte |

Local y Preview pueden compartir servicios **de prueba** para minimizar costo; no ejecutar reseteos mientras otra sesión valide datos. Si se necesita paralelismo, aislar datasets/usuarios/activos y serializar escrituras destructivas; crear un tercer entorno solo cuando el costo de coordinación lo justifique. Esto no es aislamiento completo entre desarrolladores, sí separación respecto a producción.

```mermaid
flowchart LR
  L[Next local] --> T[Supabase de pruebas: Auth y PostgreSQL]
  L --> C[Cloudinary de pruebas]
  V[Preview opcional protegido] --> T
  V --> C
  A[QA automática] --> M[Mocks y PGlite]
  P[Vercel Production] --> D[Supabase productivo]
  P --> I[Cloudinary productivo]
```

Alternativa de menor costo cloud: Supabase local con CLI + contenedores, Auth/DB/Storage locales y capturador local de correo. En Windows requiere runtime compatible con Docker y recursos de PC; no se comprobaron instalación/capacidad ni se instala nada. Cloudinary real sigue requiriendo cloud/preset de prueba. Esta opción añade preparación y Preview no debe conectarse al localhost de la PC. [Supabase local](https://supabase.com/docs/guides/local-development).

## 4. Recursos y costo esperado

Consulta pública al 25/10/2026; no se conoce plan, cupos ni facturación de las cuentas. No se promete costo cero.

| Recurso | Propuesta económica | Condición |
|---|---|---|
| Supabase pruebas | Un proyecto adicional Free, si existe cupo | Supabase documenta dos proyectos Free activos; confirmar organización/cuenta y cuotas. Si no hay cupo, evaluar stack local antes de contratar. [Billing FAQ](https://supabase.com/docs/guides/platform/billing-faq) |
| Cloudinary pruebas | Cuenta/entorno realmente independiente permitido por el proveedor, o product environment adicional en plan que lo admita | Free tiene **un** product environment por cuenta; no prometer otro gratis en la misma cuenta. Cuenta separada solo si es admisible para el caso de prueba, no para eludir cuotas. Si exige pago, pedir aprobación de presupuesto. [Entornos](https://cloudinary.com/documentation/solution_overview), [planes](https://cloudinary.com/pricing) |
| Vercel Preview | Reutilizar proyecto y scope Preview con rama controlada, opcional | No requiere dominio propio ni custom environment para este plan. Revisar capacidad de protección y plan vigente. Hobby limita uso a personal/no comercial: no presupuestarlo como solución gratuita garantizada para una tienda. [Hobby](https://vercel.com/docs/plans/hobby) |
| Correo de pruebas | Captura local o buzón controlado/SMTP de pruebas sin entrega a terceros | Auth alojado tiene restricciones de correo; no asumir que el envío por defecto sirve para cualquier destinatario. No copiar credenciales SMTP productivas. [Auth SMTP](https://supabase.com/docs/guides/auth/auth-smtp) |
| Twilio/pagos | Ningún recurso nuevo para esta validación | Mocks por defecto. Sandbox de mensajería solo en otra autorización, sin asumir que cualquier credencial de pruebas soporta WhatsApp real |
| Usuarios/activos | Administrador y comprador sintéticos; imágenes generadas o de prueba propias | Sin teléfonos/contactos de clientes, contraseñas/JWT/cookies copiados ni imágenes productivas |

## 5. Variables por entorno: nombres, nunca valores

Los calificativos de la tabla indican procedencia/política, no valores de credenciales. Variables públicas no son secretos, pero sí seleccionan recursos y pueden ser utilizadas fuera de la UI.

| Nombres existentes | Local / integración / Preview | Production | Observación |
|---|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY | Proyecto de prueba | Proyecto productivo | Browser, SSR y middleware; mantener pareja coherente |
| DATABASE_URL, DIRECT_URL | Conexiones del mismo proyecto de prueba, roles adecuados | Solo conexiones productivas | Schema declara ambas; prisma.config.ts usa DATABASE_URL. Revisar resolución efectiva de Prisma 6 antes de confiar en que DIRECT_URL sea la usada por una tarea |
| NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET | Cloud y preset de prueba | Cloud y preset productivos | Widget y upload editado directo |
| RESERVA_WHATSAPP_ENABLED | Deshabilitada por defecto | Mantener política actual hasta revisión autorizada | Hoy solo controla vencimientos |
| TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER | Ausentes en QA ordinaria; no copiar credenciales reales | Solo scope productivo cuando corresponda | No se necesitan para probar Cloudinary |
| NEXT_PUBLIC_ADMIN_WHATSAPP | Ausente o contacto de prueba controlado, sin envío por defecto | Contacto productivo | También aparece en texto de UI; no usar fallback productivo |
| CRON_SECRET, RESERVAS_BASE_URL | Ausentes hasta prueba cron autorizada; secreto único y destino de prueba | Secreto/destino productivos exclusivos | Worker acepta cualquier HTTPS hoy; esa comprobación no asegura entorno |
| NODE_ENV, NEXT_DIST_DIR | Semántica de Next y salida aislada | Semántica de Next | NODE_ENV no diferencia staging de producción |

Nombres **propuestos**, todavía sin consumidores/implementación: `APP_ENV`, `NOTIFICATIONS_ENABLED`, `CRON_ENABLED`, `ALLOW_TEST_DATA_RESET`. Los valores permitidos, destinos e identidades esperadas formarían un registro revisado sin secretos. Para contexto Vercel, inspeccionar `VERCEL`, `VERCEL_ENV`, `VERCEL_TARGET_ENV` y `VERCEL_GIT_COMMIT_REF` cuando estén disponibles; su uso no reemplaza separación de credenciales. No crear ni rellenar estas variables en esta fase.

No hay consumidor actual de `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_KEY` o `CLOUDINARY_API_SECRET` en los flujos examinados: no agregarlos al runtime ni al navegador por costumbre. Una futura herramienta de aprovisionamiento de usuarios podría necesitar credencial administrativa **de pruebas**, efímera y separada del servidor web, tras autorizarla.

Vercel permite scopes Development/Preview/Production y Preview por rama. Revisar también variables compartidas de equipo e integraciones que puedan inyectarlas; no asumir herencia automática ni ausencia de ella sin inspección. Preview no confiable debe ejecutarse sin secretos, aun los de pruebas. [Variables Vercel](https://vercel.com/docs/environment-variables).

Next fija NEXT_PUBLIC_* en el bundle al compilar. Construir cada entorno con su configuración y no promover un bundle de pruebas como producción cambiando solo variables runtime. Next y scripts dotenv tienen cargas distintas: `.env.local` puede modificar Next mientras scripts siguen leyendo `.env`. El futuro launcher debe elegir una fuente explícita y rechazar mezclas/herencia inesperada, sin imprimirlas. [Variables Next](https://nextjs.org/docs/app/guides/environment-variables).

## 6. Esquema, RLS y datos ficticios

El repositorio tiene schema Prisma y ocho SQL sueltos, no una cadena estándar completa de migraciones fechadas con baseline demostrada. No hay seed encontrado ni configuración Supabase CLI. **No ejecutar prisma migrate deploy/db push suponiendo que reconstruyen fielmente todo.** El script de migración de reservas genera backup de filas; no usarlo para clonar producción.

Procedimiento futuro, sobre DB nueva de prueba y con aprobación:

1. Elaborar manifiesto del esquema: tablas, relaciones, índices, defaults y CHECK; reconciliar schema Prisma con SQL aditivos y constraints no representados por Prisma. Determinar orden/dependencias y evitar aplicar dos veces el mismo DDL.
2. Preparar baseline versionado para una DB vacía y un solo flujo responsable de cada objeto: Prisma para modelos/cliente; SQL revisado para RLS/grants/funciones/triggers/extensiones. No introducir dos historiales que compitan por las mismas tablas.
3. Revisar las definiciones remotas que falten mediante inspección **solo de configuración/esquema**, con permiso posterior y salida saneada. Un dump schema-only tampoco garantiza ausencia de secretos: funciones, URLs y defaults pueden contenerlos. No exportar roles/passwords, Vault, jobs ni cuerpos con datos reales. Los esquemas gestionados Auth/Storage necesitan tratamiento específico, no un restore indiscriminado. [Migraciones Supabase](https://supabase.com/docs/guides/deployment/database-migrations).
4. Registrar RLS, grants, funciones SECURITY DEFINER/search_path y triggers de aplicación necesarios; no copiar versiones internas gestionadas por Supabase. Comparar definición local/remota sin consultar filas. La política existente para configuracion_reservas no prueba cobertura de las demás tablas.
5. Crear usuarios **nuevos** mediante el mecanismo Auth soportado del proyecto de prueba y perfiles asociados con sus UUID nuevos. La columna usuarios.isAdmin se asigna solo por bootstrap controlado en DB de prueba; el registro normal fuerza false. No reutilizar hashes, IDs Auth, sesiones, MFA o datos personales de producción.
6. Seed idempotente con productos, categorías y reservas claramente ficticios; imágenes del cloud de prueba, configuración de negocio revisada y usuarios sin capacidad de contactar clientes. Pruebas de correo con buzones propios/captura; no enviar a direcciones ficticias inventadas que pudieran pertenecer a terceros.
7. Storage, si resulta necesario: recrear solo definiciones de buckets, límites y políticas; subir archivos sintéticos, no copiar objetos. Webhooks/cron/Vault inicialmente ausentes o deshabilitados y sin destinos productivos.
8. Validar contra DB vacía, documentar checksums y comprobar equivalencia. Reset/borrado permitido solo en destino de prueba verificado y dataset autorizado; nunca tocar producción para probar el rollback.

RLS de API y autorización servidor deben probarse por caminos separados. Mantener el acceso invitado a catálogo/carrito; no convertir este trabajo en requisito de registro.

## 7. Barreras propuestas contra errores de entorno

**No implementadas.** La separación de credenciales/recursos es la barrera principal; un flag, el Origin HTTP o el nombre localhost no son una frontera suficiente.

| Barrera | Comportamiento esperado / comprobación |
|---|---|
| Preflight sin red antes de cualquier cliente | APP_ENV obligatorio; abortar ante configuración ausente, incoherente o desconocida. Validar Auth URL, DB directa/pooler y cloud/preset contra lista de destinos de ese entorno |
| Identidad del destino | No comparar solo hostname: poolers pueden compartir host. Comprobar referencia de proyecto/usuario/base/endpoint según formato del proveedor, pareja de conexiones y proyecto Auth. Credenciales de producción no disponibles en procesos locales/test |
| Carga coherente de variables | Launcher común para Next/Prisma/worker/migrador; rechazar env heredado incompatible. Plantilla sin secretos versionada mediante excepción específica a .gitignore, que hoy ignora .env*; archivo real ignorado |
| Semántica del entorno | Preview con NODE_ENV production sigue siendo prueba. Cruzar APP_ENV con contexto Vercel; fuera de Vercel no permitir target producción en ejecutor ordinario. Operaciones productivas futuras requieren herramienta/aprobación separada |
| Defensa en runtime | Ejecutar guard antes de instanciar Prisma/Supabase y antes de llamar Cloudinary/Twilio/cron; no solo npm pre-script, pues imports/CLI directos podrían eludirlo. Defensa adicional en scripts operativos |
| Pruebas automáticas | Entorno por allowlist y variables sintéticas; no dotenv real, logs de claves sin valores, bloquear egress en browser **y servidor/optimizador**. Las rutas Playwright no bloquean por sí solas el fetch de Next |
| Roles de DB | Runtime con privilegios mínimos, migrador distinto; credencial de migración no presente en aplicación/Preview. Verificar el rol real y RLS: no asumir que Prisma transporta permisos del comprador |
| Scripts peligrosos | Confirmación explícita de destino de prueba y operación, preflight obligatorio y dry-run sin efectos. El actual --apply limita operación, no distingue proyecto. Denegar reset/seed/migrate/push/studio contra destinos desconocidos/productivos desde este flujo |
| Notificaciones | Guard único global fail-closed en ambos caminos Twilio, credenciales ausentes y destinatarios de prueba permitidos solo en sesión autorizada. Evitar instrucciones de pago/contacto reales en UI de pruebas; controlar correo Auth aparte |
| Cron/webhooks | Sin secretos/jobs al arrancar test/Preview. Antes de habilitar, comprobar destino contra lista de pruebas y que una llamada manual solo afecta fixtures; secreto distinto. No copiar jobs de producción ni interpretar GET/status/activate como equivalentes |
| CI y Preview | Jobs de PR no confiables sin secretos ni permisos de deploy; no usar contexto privilegiado para ejecutar código del PR. Timeout/recursos, permisos mínimos, revisión de cambios de workflow; integración con secretos de prueba solo tras aprobación de rama confiable |
| Publicación | Variables por scope, sin selección accidental de todos los entornos; revisar integraciones/scope compartido y URLs de callback. Build sin migraciones/seed. Artefacto de producción requiere build con configuración productiva revisada y autorización propia |

Supabase Auth de prueba debe tener Site URL y redirects de localhost/Preview controlados; no reutilizar callbacks productivos. Preferir URL Preview estable y restringida, no comodín global de todos los proyectos. La protección de Preview puede requerir validar el flujo de callback en staging. [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

Estas barreras reducen accidentes; no impiden que alguien con credenciales administrativas productivas eluda voluntariamente un launcher. Separar acceso humano, sesiones del navegador y credenciales operativas es parte del diseño. El preset unsigned es público y no hereda requireAdmin del sitio: configurar límites en el proveedor y no tratar el formulario oculto como autorización Cloudinary. [Upload presets](https://cloudinary.com/documentation/upload_presets).

## 8. Plan de validación SEC01

| Prueba | Sin servicios reales | Recurso de prueba necesario / criterio |
|---|---|---|
| Regresión base | 111 pruebas, lint, TypeScript y build aislado; Chrome local | Mismos resultados; 33 páginas salvo cambio explicado. Descarga de fuentes públicas puede requerir red, sin credenciales de negocio |
| Guards y configuración | Matriz de variables faltantes, host desconocido, pares cruzados, producción en local/Preview, secretos heredados | Deben fallar **antes de conexión**, sin imprimir valores. Probar también ejecución directa de scripts |
| Widget ciclo de vida | Mocks script/error/retry, cierre/reapertura/desmontaje/callback tardío | Cloudinary de prueba: navegador real, carga CSP, varias aperturas y cero uploads en cloud productivo |
| Upload real | Validación estructural de callbacks con mocks | Uno/varios archivos sintéticos, cancelación/reintento, cámara/URL autorizadas, 10 vs 11, tamaño límite, formatos permitidos/prohibidos, dimensiones. Documentar si el proveedor rechaza o transforma; no asumirlo del límite UI |
| Preset | Opciones pasadas al widget | Verificar restricciones del preset también en upload directo que evita UI; evitar sobrescritura, nombres/organización de activos, sin callbacks productivos. Cuota/limpieza solo de fixtures |
| Alta/edición/persistencia | POST/PUT simulados, orden/principal/edición por canvas | DB y cloud de prueba: crear, recargar sesión, editar, cambiar principal, eliminar; comprobar URLs del cloud de prueba y datos persistidos. Sin transferencia/pago real |
| Auth y permisos | 401/403/layout/identidad con mocks existentes | Supabase de prueba: login, logout, registro/confirmación con correo controlado; invitado/comprador rechazados en admin; admin prueba permitido, IDs/roles de cliente no elevan permisos |
| RLS/grants | Pruebas SQL en DB efímera con baseline | Probar anon/authenticated/rol servidor por separado; ausencia de exposición indebida por Data API/Storage. El cliente ORM no prueba seguridad de PostgREST |
| Cron/notificaciones | Clock y Twilio mocks; ambos caminos bloqueados por default | Solo después: una llamada manual con secreto de prueba, expiración de fixture y ningún envío; luego evaluar scheduler de pruebas independiente |
| CI/secretos | Revisión de workflows, tests de guards y artefactos | Inspección autorizada de scopes, PR externos, permisos del proveedor, variables compartidas y build logs sin secretos. No contactar producción para un test negativo |
| Preview opcional | Build y mocks localmente | URLs Auth/Cloudinary y DB de prueba, acceso protegido, sin cron/migración; comprobar bundle NEXT_PUBLIC correcto y rollback del deployment de prueba |

El correo de pruebas se configura antes de ejercitar registro. Twilio y pagos no son requisitos para cerrar la integración del widget. No efectuar cargas masivas ni ensayos destructivos/OOM. Guardar resultados saneados con comando/exit/entorno identificado, sin HAR/cookies/tokens ni capturas con datos reales.

## 9. Orden concreto de implementación posterior

1. Aprobar arquitectura y presupuesto/cupos, escoger Supabase alojado de prueba o stack local; confirmar aislamiento Cloudinary permitido y si Preview se pospone. Hasta entonces, mantener QA sintética y evitar flujos interactivos locales con servicios productivos.
2. Autorizar preparar guards, launcher explícito y pruebas negativas usando solo valores ficticios. Acordar inventario de identidades de recursos sin secretos. No cambiar producción.
3. Crear proyecto Supabase de prueba y cloud/entorno Cloudinary separado; revisar límites/preset/Auth antes de cargar datos. Guardar credenciales en configuración local segura, nunca en chat o documentación.
4. Aprobar baseline de esquema/políticas, resolver configuraciones remotas desconocidas con inspección separada, aplicar **solo a DB nueva de prueba** y crear cuentas/dataset sintéticos. Sin seed ni migración sobre producción.
5. Con guards ya probados, configurar variables locales de prueba y limpiar herencia conflictiva mediante procedimiento aprobado. Confirmar cada destino antes de habilitar escrituras. No usar pull de variables productivas.
6. Ejecutar regresión sin servicios y luego matriz de integración real de prueba. Registrar límites preexistentes y corregir únicamente con alcance autorizado. Dejar cron/Twilio deshabilitados hasta prueba específica.
7. Si se autoriza, configurar Preview de rama confiable, scopes de prueba, callbacks Auth y protección; desplegar solo ese entorno. Cualquier deploy, incluso Preview, requiere nueva autorización porque esta ejecución no lo permite.
8. Revisar resultados SEC01, pendientes CI y aceptación Prisma (revisión **08/11/2026**). Proponer decisión de cierre/publicación aparte. No iniciar E01.

## 10. Autorizaciones y automatización posible

Decisiones del propietario: elegir DB alojada o local; disponibilidad/costo de cuenta/entorno Cloudinary independiente; aprobación de cambios de guards/scripts/variables locales; aprobación del baseline y creación de usuarios/datos de prueba; acceso limitado para inspeccionar configuración remota; Preview opcional y presupuesto/plan Vercel; aprobación independiente de despliegue de prueba y, más adelante, producción.

Después de autorizar, se puede automatizar: inventario de nombres sin valores, validación de coherencia de destinos, plantilla sin secretos, baseline y seed idempotente **solo de prueba**, mocks/regresiones, comparación de esquema/políticas, limpieza de activos ficticios por IDs propios, comprobaciones de ausencia de secretos y reportes de CI. Aprovisionamiento/API de proveedores depende de permisos disponibles y aprobación concreta; no se promete hacerlo sin revisar esos permisos.

No hay bloqueo para terminar este diagnóstico. Para implementarlo falta esa decisión del propietario; **no se crearon recursos ni se modificaron conexiones**. No se repiten tests/build en una modificación exclusivamente documental; se verifican enlaces locales/whitespace y se conserva el baseline SEC01.3 sin atribuirlo a esta ejecución.
