# Validación de una versión revisable

`node scripts/prepare-review.cjs review-AAAAMMDD-rN` crea una copia nueva en output, manifiesto, inventario, diff y búsqueda heurística de secretos. No carga aplicación ni variables privadas. Rechaza sobrescribir una entrega previa. Revisar excluded.json antes de aceptar la selección.

Las rutas rastreadas retiradas se registran en `manifest.deleted` y como `deleted` en inventory.tsv; su eliminación se incluye en changes.patch. Así, trasladar documentación no deja copias antiguas al aplicar la entrega. El centro vigente del proyecto está en [docs/README.md](../../docs/README.md).

`run.cjs` se ejecuta sólo en el laboratorio Linux Docker sin red. Requiere la imagen de dependencias y Chromium ya preparada y verificada, con `/work/node_modules` compatible con el lock. No descarga paquetes. La imagen local utilizada está identificada en RC01; no se asume disponible en otros equipos.

Montajes requeridos:

- Carpeta source de la entrega → `/source`, sólo lectura.
- Carpeta vacía para resultados → `/evidence`, escritura.

Opciones Docker: `--network none --cap-drop ALL --security-opt no-new-privileges --memory 4g --cpus 2 --pids-limit 256 --shm-size 512m`. Nunca montar la raíz del proyecto, .env, node_modules Windows, Docker socket ni credenciales.

Variables sintéticas requeridas: DATABASE_URL y DIRECT_URL apuntando a `postgresql://synthetic:synthetic@127.0.0.1:9/review`; NEXT_PUBLIC_SUPABASE_URL=`http://127.0.0.1:9`; NEXT_PUBLIC_SUPABASE_ANON_KEY=`synthetic-public-key`; NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=`synthetic`; RESERVA_WHATSAPP_ENABLED=`false`; NEXT_TELEMETRY_DISABLED=`1`.

Comando dentro del contenedor: `node /source/tests/review/run.cjs`. Ejecuta validate/generate, lint completo, build, tipos y todos los tests raíz `*.test.cjs` más adapter.test.cjs. Para fixtures de imágenes usa el CSS de ese build y Chromium del laboratorio. Las suites Playwright `*.spec.cjs` de servidor completo y los benchmarks DB tienen sus propios runners; no se incluyen silenciosamente en este total.

Leer checks.json y logs aunque el proceso termine con error. El ejecutor continúa tras fallos de lint/build/tests para conservar diagnóstico, pero no tras una generación fallida. No convierte una comprobación fallida o interrumpida en aprobada. La ausencia de red protege también procesos hijos y navegador; antes de pruebas externas se necesita un entorno autorizado distinto.
