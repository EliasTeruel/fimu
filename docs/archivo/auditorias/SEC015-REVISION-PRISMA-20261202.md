> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01.5 — Revisión de Prisma/deepmerge-ts

> Actualización 03/12/2026: [Prisma 7 incorporado al código y lock con validación aislada](../../audits/SEC016-PRISMA7-20261203.md). node_modules Windows y producción todavía no actualizados. El texto inferior conserva la revisión histórica.

Fecha: **02/12/2026**, America/Cayenne. **Revisión completada; remediación pendiente.** No se renueva en nombre del propietario la aceptación que fijaba revisión el 08/11. No se modificaron dependencias, configuración ni código de aplicación.

## Resultado

El lock mantiene `prisma`/`@prisma/client`/`@prisma/config` 6.19.3 y `deepmerge-ts` 7.1.5. Config fija exactamente esta dependencia. El [aviso GHSA-ggr8-5vv4-36mx](https://github.com/advisories/GHSA-ggr8-5vv4-36mx) sigue publicado: afecta versiones anteriores a 8 y describe agotamiento de pila con grafos cíclicos coincidentes; JSON ordinario no crea esa condición.

La consulta del registro público comprimido confirmó que **6.19.3 sigue siendo la versión estable más alta de la rama 6**. No hay un parche 6 posterior que incorporar. La [versión estable 7.10.1](https://github.com/prisma/orm/releases/tag/7.10.1) actualiza dependencias de seguridad y su [manifiesto de config](https://registry.npmjs.org/@prisma/config/7.10.1) declara `deepmerge-ts: 8.0.2`. No usar ciegamente `latest`: el registro consultado lo dirige a `8.0.0-rc.36`, una versión preliminar.

No se aplica un override 7 → 8: la [versión 8 de deepmerge-ts](https://github.com/RebeccaStevens/deepmerge-ts/releases/tag/v8.0.0) cambia combinación de Maps y otras conductas. Probar unos ejemplos no demuestra compatibilidad completa con Prisma 6. Se recomienda preparar una migración soportada a Prisma **7.10.1**, fijando CLI y cliente juntos y comprobando sus dependencias antes de instalar.

## Exposición local revisada

- `prisma.config.ts` conserva schema/migrations/engine literales y URL de entorno; no construye grafos cíclicos ni consume HTTP. Se leyó el código, no `.env`.
- Búsqueda en app/lib/scripts: no se encontraron consumidores públicos de deepmerge o del cargador Prisma config. Un script administrativo de migración usa procesos hijos; no se ejecutó.
- `lib/prisma.ts` usa PrismaClient sin adaptador y el schema usa `prisma-client-js`, `url`/`directUrl`. No confundir ese cliente de consultas con el cargador de configuración afectado.
- Se mantiene la prioridad contextual de tooling indicada en SEC01.2, sin rebajar la severidad del aviso ni certificar inalcanzabilidad. CI remoto, fuentes futuras de configuración y producción no fueron atestados.

## Verificación aislada

Se descargó únicamente el tarball público deepmerge-ts 8.0.2 para el experimento y se verificó SHA-512 contra su metadata. No se instaló en node_modules del proyecto. La prueba se ejecutó en la imagen local fijada por digest `sha256:50d48d4d26f9ac1df2e16e089d9711c91d13af915364bed8d89a79bcd72774e1`, contenedor `fimu-sec015-review-20261202`, sin red, sin capacidades, 256 MiB/1 CPU/64 procesos; cada proceso hijo tuvo 64 MiB y timeout de 5 segundos. No hubo aplicación, DB, credenciales ni proveedores.

| Comprobación | Instalada 7.1.5 | Corregida 8.0.2, aislada |
| --- | --- | --- |
| Combinación de configuración acíclica | Correcta | Correcta |
| `deepmerge` con ciclos coincidentes | RangeError por agotamiento de pila, capturado | Resuelve sin agotamiento |
| `deepmergeInto` con ciclos coincidentes | RangeError por agotamiento de pila, capturado | Resuelve sin agotamiento |

Adicionalmente `defineConfig` de Prisma 6 aceptó una configuración literal sintética. La prueba terminó exit 0. Esto confirma el mecanismo y la corrección de la **librería**, no valida Prisma 7 ni un override dentro de Prisma 6. No se reejecutaron build/TypeScript/regresiones de aplicación porque no cambió su código ni árbol de dependencias; su última validación sigue siendo E04, no un resultado nuevo de esta revisión.

Runner: `tests/sec015-prisma-review.cjs`. Evidencia: `output/sec015-20261202/probes.json`, metadata pública `config-7.10.1.json`, `deepmerge-8.0.2.json`, `registry-summary.json` e índice comprimido `prisma-compact.json`. El intento de metadata completa excedió el timeout y dejó `prisma-registry.json` incompleto: no usarlo como evidencia válida. Una consulta PowerShell demasiado lenta se canceló; no produjo una instalación ni un cambio funcional. No se ejecutó npm audit ni se transmitió el árbol privado.

## Próximo trabajo concreto: migración local de Prisma

La [guía oficial a v7](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7) exige revisar cambios incompatibles. Preparar en una copia aislada:

1. Fijar Prisma/cliente 7.10.1 y resolver el adaptador PostgreSQL correspondiente. Guardar lock anterior/nuevo y comprobar que desaparezca deepmerge 7. Evitar upgrades ajenos y RC.
2. Revisar generación e imports del cliente, ESM/target TypeScript y compatibilidad de scripts CJS; inventario actual: trece coincidencias de PrismaClient/imports en app/lib/scripts, más fixtures/runners de pruebas.
3. Adaptar `lib/prisma.ts`, configuración y datasource. Definir explícitamente pool y timeouts del adaptador. Mantener separación de conexión de consultas y conexión directa para comandos administrativos; no leer ni cambiar valores reales en el laboratorio.
4. Generar cliente y validar schema sin modificar tablas. Ejecutar lint, tipos y build. Ningún cambio de versión requiere aquí autorización implícita para migrar la base real.
5. Repetir E03 SQL/Prisma contra PostgreSQL efímero: JSON y orden, paginación, imágenes, RepeatableRead/ReadCommitted, concurrencia y rollback. Medir consultas/latencia nuevamente: los resultados de Prisma 6 no certifican el nuevo motor/adaptador.
6. Repetir seguridad, reservas, carrito invitado, API y modal. Incorporar la migración al árbol de trabajo sólo con validación satisfactoria y diff revisable. Publicación y comprobaciones de proveedor son posteriores.

Hasta entonces: vulnerabilidad transitoria **pendiente**, revisión vencida **atendida**, aceptación **no renovada**, actualización **no aplicada**. Conservar controles de configuración confiable y build aislado. Ver [cola general](../seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md).
