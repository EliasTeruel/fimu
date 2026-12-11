# Laboratorio E04

Resultado del 02/12: **la carga diferida se descartó** por regresión en accesorios con prefetch normal. `before-r2` es la referencia; `after` y `after-r2` conservan experimentos rechazados. `after-r3` corresponde a la limpieza final de logs, con imports originales restaurados. El bloque de pruebas del loader sólo se activa si ese componente existe en la copia; no forma parte de la funcionalidad final.

Desde la raíz del repositorio: `node tests/e04/lab.cjs before-r2` o `node tests/e04/lab.cjs after-r2`, eligiendo un sufijo nuevo si ya existe evidencia. El controlador rechaza sobrescribir una corrida. Requiere Docker Desktop funcionando y la imagen local fijada en `lab.cjs`; no descarga ni instala dependencias.

La copia permite únicamente app, lib, public, tests, schema Prisma y archivos de configuración enumerados. No carga `.env` ni `prisma.config.ts`. Contenedor sin red, sin capacidades, sin puertos publicados ni socket Docker, 2 CPU/4 GiB. Node hijo y Chromium comprueban ausencia de conexión exterior antes del build. Prisma sólo genera el cliente con URL sintética inaccesible.

En la copia se habilitan source maps de producción para atribución; la configuración del repositorio no cambia. `chunks.cjs` sigue el `sourceMappingURL` del JS: Turbopack puede dar nombres distintos al chunk y al mapa. No asumir `<chunk>.js.map`.

`measure.cjs` usa un proxy HTTP local con fixtures de API y reenvío al servidor Next. No usa `context.route`, no desactiva caché y no cambia prefetch de la aplicación. Tres contextos fríos por ruta/ancho (portada/accesorios, 390/1280). Cada uno abre, cierra, reabre y navega al carrito con su enlace real. La fase inicial termina 1,5 s después de aparecer la tarjeta; incluye prefetch normal. Se registra CDP y Resource Timing. Los tiempos de apertura incluyen automatización/click y disponibilidad de controles: no representan INP real.

La prueba del loader de portada agrega demora o HTTP 503 exclusivamente a los chunks atribuidos a ProductoModal. Valida cierre durante descarga, respuesta tardía, reapertura, foco, fallo/reintento y axe del diálogo de error. Estas pruebas artificiales están separadas de las muestras de rendimiento.

`node tests/e04/report.cjs before-r2 after-r3` resume las doce muestras de la referencia y de la variante final en `output/e04-20261202/comparison.json`. Los bytes de CDP incluyen transferencia HTTP del script; los descomprimidos provienen de Resource Timing. No sumar ambos ni presentar bytes sin comprimir como ahorro de red. Con tres muestras, las medianas de CPU/latencia son orientativas, sin significación estadística ni extrapolación a conexiones móviles.

Los intentos fallidos se conservan con sus logs. Revisar `checks.json`, no sólo la existencia de `samples.json`: las mediciones pueden terminar y una prueba funcional posterior fallar. El servidor propio se detiene en `finally`; el contenedor termina al salir el runner. No se borra ningún contenedor o volumen existente.
