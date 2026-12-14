# Seguridad - 12/12/2026

> **Cierre documental del 13/12.** El bloqueo de Docker fue intermedio. La [validación del 12/12](VALIDACION-20261212.md) registra compilación en r1 y pruebas finales en r3. Los resultados npm corresponden a la consulta original. Producción sigue sin comprobarse.

Alcance autorizado: control WhatsApp, permisos/integraciones y dependencias. Sin despliegue, migraciones, mensajes reales ni lectura de .env.

## WhatsApp: implementado localmente

`app/api/notificaciones/whatsapp/route.ts` exige administrador y luego RESERVA_WHATSAPP_ENABLED exactamente igual a true; de otro modo devuelve 503 antes de leer el cuerpo, cargar Twilio o enviar. Conserva el interruptor de expiraciones existente. Se evita tambien un 500 al recibir un producto null.

51 pruebas aprobadas: 44 autorizacion, seis casos de desactivacion/autorizacion y el probe I017-05 actualizado (cero envios desactivado, un envio a stub activado). TypeScript y lint dirigido aprobados antes de actualizar dependencias. La prueba historica ya no espera el comportamiento vulnerable. En produccion se aplica despues de desplegar; no se modificaron variables remotas.

## Proveedores: pendiente de acceso

Descubrimiento confirma Supabase y Vercel disponibles pero no instalados/conectados. Se solicito su conexion. Cloudinary no aparecio en los resultados. No se verificaron ni cambiaron RLS, preset ni sesiones reales.

Codigo revisado: api-identity verifica getUser y obtiene isAdmin de la base; middleware renueva cookies y protege navegacion administrativa. Esto no prueba RLS remota. El widget Cloudinary limita formatos/tamano en cliente, lo cual no sustituye restricciones del preset en servidor.

Antes de modificar RLS: inventariar tablas expuestas, grants a anon/authenticated, politicas y consumidores directos; contrastar con Prisma y probar denegacion de acceso cruzado con identidades sinteticas. No habilitar politicas generales ni cambiar permisos a ciegas. En Cloudinary comprobar modo firmado/unsigned, formatos, tamano, destino y sobrescritura del preset efectivo.

## Dependencias

npm audit pudo consultar el registro con NODE_USE_SYSTEM_CA=1 (solo proceso; TLS permanece verificado). Inicial: 4 paquetes afectados, 3 altos por una cadena effect -> @prisma/config -> prisma y 1 moderado en Next; cero criticos reportados. No equivale a explotabilidad confirmada.

Aviso effect: https://github.com/advisories/GHSA-7589-6fvf-x4pw (<=3.22.0). Next 16.4.3 incluido en avisos hasta 16.4.4. Se seleccionaron Next/eslint-config-next 16.4.5 y override acotado de effect 3.22.6 en @prisma/config; no downgrade de Prisma ni salto a effect 4. El override requiere validar build/Prisma en laboratorio antes de publicar.

Docker no responde: build y revision completa aislada pendientes. No se ejecuto la aplicacion contra servicios reales.

## Resultado final local

Instalacion terminada con scripts desactivados: seis paquetes cambiados, lockfile actualizado; auditoria npm posterior de 560 paquetes: **0 vulnerabilidades conocidas**. Next/eslint-config-next 16.4.5, effect 3.22.6 confirmados en lock. No significa ausencia de fallos de codigo o configuracion.

Despues de actualizar: TypeScript aprobado, ESLint completo sin errores y cinco advertencias existentes; 53/53 pruebas (autorizacion, WhatsApp desactivado y dependencias Twilio/JWT/sharp), mas el probe I017-05 aprobado antes de la actualizacion. Smoke test de defineConfig de @prisma/config aprobado con effect nuevo, sin cargar prisma.config.ts ni .env. No sustituye validate/generate/build aislados pendientes por Docker apagado.

Estado de los tres puntos: WhatsApp corregido; dependencias parcheadas con auditoria limpia, build pendiente; proveedores parcialmente revisados en codigo, acceso remoto pendiente. No se publico ningun cambio.


## Validacion completada - 12/12/2026

Docker disponible. Prisma, build, tipos y lint aprobados; **431/431 pruebas**. Fixture de accesibilidad actualizado para cargar useNativeDialog. Sin cambios de app ni publicacion. Evidencia y alcance: [validacion local](VALIDACION-20261212.md). Quedan las verificaciones remotas y E2E de servidor completo indicadas en el informe.
