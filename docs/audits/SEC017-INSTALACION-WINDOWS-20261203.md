> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# SEC01.7 — Instalación Windows sincronizada

03/12/2026, America/Cayenne. **Completado:** node_modules activo usa Prisma, cliente y adaptador 7.10.1; deepmerge-ts 8.0.2. Cliente generado desde el schema actual e incorporado. npm 11.1.0 y Node 22.19.0 comprobados. package.json y package-lock.json no cambiaron.

## Procedimiento y resultados

- Instalación temporal desde el lock con `npm.cmd ci --ignore-scripts --no-audit --no-fund`, registro público y configuración de usuario vacía. No se cargaron archivos .env ni se ejecutaron scripts de dependencias.
- El primer intento falló por confianza TLS de Node. Se detuvo solamente ese proceso; el reintento usó `NODE_USE_SYSTEM_CA=1` en su entorno. HTTPS permaneció validado, sin cambios permanentes en npm, certificados o política PowerShell. npm.cmd evita el lanzador npm.ps1 bloqueado por la política existente.
- Instalación exitosa: npm informó 553 paquetes añadidos. La revisión de manifiestos verificó 559 versiones del árbol (incluidos paquetes anidados) contra el lock. `npm ls --depth=0 --offline` terminó exit 0 tanto en staging como tras la activación.
- Verificados los paquetes nativos Windows de Next/SWC, Sharp, Tailwind y Lightning CSS. El motor schema-engine de Windows se descargó del servidor oficial para el commit fijado por el lock; hashes SHA-256 comprimido y descomprimido comprobados. No se ejecutó ese motor en Windows.
- `prisma validate` y `prisma generate` terminaron exit 0 en Docker sin red. Se montó únicamente el schema y la carpeta de evidencia; configuración sintética, sin dotenv ni conexiones a DB. Se comprobó la construcción del cliente/adaptador y la presencia del modelo Producto, sin consultas. El cliente generado usa el compilador WASM y no un motor de consultas nativo de Linux.
- Cliente generado copiado al nuevo node_modules; comparación del schema permite el formato automático de Prisma y preserva cadenas literales. Todos los archivos generados coinciden por hash tras la activación.
- Instalación previa movida a `.backups/node_modules-prisma6-20261203`; nueva instalación activada por movimiento de directorio, con rutas verificadas dentro del proyecto. Respaldo conservado.

Evidencia: `output/prisma7-windows-20261203/`: install-system-ca.log, dependency-tree.log, active-dependencies.log, validate.log, generate.log, generation.json, engine.json, verification.json y activation.json. La primera comprobación auxiliar esperaba esbuild, ausente del lock; se corrigió para comprobar los paquetes nativos que realmente usa el proyecto. La comparación binaria del schema se ajustó al formato que aplica Prisma al generarlo. Las verificaciones finales aprobaron.

## Límites y continuidad

No cambiaron fuentes ni lock, por lo que no se repitieron build, lint ni regresiones funcionales ya aprobadas en [SEC01.6](SEC016-PRISMA7-20261203.md). La aplicación no se inició en Windows y no se certifica aquí su ejecución nativa. No hubo migraciones, consultas reales, cron, commit, push ni deploy. Los controles de TLS/pooler y proveedores antes de publicar siguen pendientes.

Rollback de instalación: comprobar que no haya procesos propios usando la carpeta, conservar la instalación nueva y devolver el respaldo a node_modules. Para volver funcionalmente a Prisma 6 también hay que restaurar los archivos y lock del checkpoint SEC01.6; no mezclar dependencias Prisma 6 con código Prisma 7.
