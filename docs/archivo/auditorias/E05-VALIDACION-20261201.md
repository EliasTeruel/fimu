> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E05 — Validación del 01/12/2026

**Actualización posterior:** navegador y build ya ejecutados en Docker; 169 tests y tres escenarios responsive aprobados tras corregir foco con Tab. Prevalece [E05-DOCKER-20261201.md](../../audits/E05-DOCKER-20261201.md). El bloqueo de motor descrito abajo es histórico.

## Resultado vigente

**128 pruebas aprobadas, TypeScript y ESLint focalizado aprobados. E05 NO cerrada:** faltan navegador, regresión visual y build aislado. No se publicó nada.

| Control | Resultado | Evidencia |
|---|---|---|
| Polling + rutas E05 | 43/43, sin fallos/omitidas | `output/e05-validation-20261201/unit.log` |
| Autorización, reservas y POST por cookie | 85/85, sin fallos/omitidas | `output/e05-validation-20261201/regression.log` |
| TypeScript proyecto copiado | exit 0, noEmit, incremental false | `output/e05-validation-20261201/types.log` |
| ESLint de componente/rutas/tests modificados | exit 0, 0 errores y warnings | `output/e05-validation-20261201/lint.log` |
| git diff --check | exit 0; avisos CRLF preexistentes | Comprobación local |
| Navegador E05 y galería E02 | No ejecutados | Motor Docker no disponible |
| Build | No ejecutado | Falta aislamiento de procesos nativos |

La suite de reservas ejecutada es `reservas.test.cjs` + `reservas-extremos.test.cjs`; no incluye pruebas de migración PostgreSQL/PGlite. No hubo SQL real. Los 85 casos incluyen dos nuevos que verifican el POST sin IDs de propietario enviados por el modal, tanto para invitado como para usuario autenticado. Los errores de base de datos simulados que aparecen en stderr de regresión son escenarios esperados, no conexiones reales.

## Correcciones realizadas

1. El polling test esperaba doce microtareas, insuficientes para algunas cadenas de promesas cruzando el contexto VM. Se cambió por un turno `setImmediate`, sin relajar assertions. Primer intento: 37/43; final: 43/43.
2. ESLint detectó uso de setYaEnCarrito antes de su declaración. Se movió el estado antes del efecto; también se capturó la generación de la acción al preparar el cleanup para eliminar la advertencia de hooks. TypeScript/lint/tests repetidos tras el cambio.
3. El helper histórico de tests importaba `@prisma/client` solo para DbNull. El runtime intentó descubrir .env y el permiso de lectura lo bloqueó. Se agregó un mock de la constante y un PrismaClient que lanza error si se intenta construir. La comparación del comportamiento sigue siendo sintética; no valida serialización Prisma/SQL. Primer intento de regresión: 60/85; final 85/85.
4. El runner de lint necesitó permitir también la ruta de node_modules en mayúsculas: eslint-module-utils prueba sensibilidad a mayúsculas consultando su propio archivo. No se permitió leer el directorio del proyecto completo.

Originales y logs fallidos conservados en `output/e05-validation-20261201/`. Código funcional modificado en esta sesión: únicamente orden del estado y cleanup de generación en ProductoModal.

## Entorno utilizado

Runner nuevo `docs/audits/e05-tools/validate.cjs`; copia `.next-e05-validation` con allowlist de fuentes, sin .env, prisma.config, configuración privada ni secretos. node_modules compartido por junction de solo lectura para los procesos de validación. Entorno de proceso creado desde cero con variables de sistema necesarias, NODE_ENV=test y telemetría Next desactivada.

Node ejecutado con permissions: lectura limitada a copia/dependencias/package.json; sin escrituras, addons, workers ni procesos hijos. `--experimental-test-isolation=none` evita crear hijos para tests. Preload `no-network.cjs` bloquea sockets TCP/TLS/UDP, HTTP/S, DNS, fetch y WebSocket; prueba bloqueo de red y creación de hijo. Verifica que .env/.env.local originales no estén permitidos y DATABASE_URL/DIRECT_URL estén ausentes. Cualquier intento de red adicional al probe hace fallar el proceso.

Esto permite ejecutar **tests revisados de JavaScript puro con fronteras simuladas y análisis estático** bajo la autorización actual. No se presenta como firewall de SO ni aislamiento suficiente para navegador/Prisma nativo/build. La regla conservadora histórica de aplazar toda ejecución queda acotada a estas operaciones; se mantiene para build, navegador y conexiones reales.

Comandos reproducibles desde raíz:

```text
node docs/audits/e05-tools/validate.cjs prepare
node docs/audits/e05-tools/validate.cjs unit
node docs/audits/e05-tools/validate.cjs lint
node docs/audits/e05-tools/validate.cjs types
node docs/audits/e05-tools/validate.cjs regression
```

`prepare` rechaza una copia existente. La copia actual ya contiene fuentes corregidas; ante cambios posteriores sincronizar solo archivos revisados o crear un destino nuevo. No reutilizar ciegamente una copia anterior para certificar fuentes nuevas. Los logs finales sobrescriben su nombre; conservar un archivo del intento fallido antes de reintentar, como se hizo aquí.

## Bloqueo pendiente y próxima acción

Docker CLI está instalado. Se intentó iniciar Docker Desktop con ventana oculta; existe proceso Desktop, pero `dockerDesktopLinuxEngine` sigue sin pipe disponible. La comprobación fuera de la restricción de sesión tampoco encontró motor. La apertura por control de aplicaciones quedó sin aprobación y venció; no se forzó ni se cambió configuración de seguridad. Se pidió al usuario abrir Docker Desktop y comunicar `Engine running` o su error.

Al retomar:

1. Confirmar motor Docker activo, inventariar imágenes y elegir runtime de pruebas. No borrar/recrear el laboratorio PostgreSQL ni su volumen.
2. Preparar copia sin secretos en contenedor sin salida de red; disponer de dependencias y navegador antes de cerrar la red. No montar .env ni Docker socket en el ejecutor. Verificar frontera para procesos hijos y navegador.
3. Ejecutar E052, e023a/e023b y ampliar comprobaciones de Strict Mode, cierre durante POST, accesibilidad responsive/axe, expiración y carrito. Corregir fallos reales y repetir controles afectados.
4. Build aislado con variables sintéticas y sin servicios reales; revisar mediciones de consultas/bytes. Registrar resultados antes de cerrar E05.

Las 128 pruebas y análisis estáticos aprobados no sustituyen esos pasos. No pedir de nuevo autorización para validar E05: el usuario ya la dio. Solo se necesita resolver el estado del runtime.
