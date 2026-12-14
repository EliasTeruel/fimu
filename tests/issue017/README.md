# ISSUE-017: probes de auditoría

Desde el 12/12, I017-05 verifica el bloqueo de WhatsApp desactivado y el envío simulado sólo con habilitación explícita. El resto incluye casos que reproducen riesgos. Ver [cambio local](../../docs/audits/SEGURIDAD-20261212.md).

Estos ocho casos afirman conductas observadas, incluidas brechas, para conservar una reproducción mínima. **Verde no significa seguridad corregida.** No forman parte del glob raíz de pruebas de aceptación. Si se implementan correcciones, revisar los probes y convertir las expectativas pertinentes en regresiones del comportamiento seguro.

Usan handlers reales con Auth/cookies/DB simulados. Todas las entradas son sintéticas; Twilio se intercepta antes de importar. No llaman a Supabase, Cloudinary ni Twilio ni necesitan credenciales.

Ejecutar sólo según [OPERACION](../../docs/OPERACION.md): snapshot permitido mediante prepare-review, montado como /source readonly, carpeta nueva de evidencia /evidence y la imagen local de dependencias fijada por digest. No montar raíz del repo, .env, Docker socket ni secretos. Docker `--network none --cap-drop ALL --security-opt no-new-privileges --memory 4g --cpus 2 --pids-limit 256 --shm-size 512m`, con variables sintéticas de tests/review/README.md, Cloudinary preset sintético y notificaciones false. Usar configuración Docker vacía para no leer credenciales del host.

Dentro del contenedor: `node /source/tests/issue017/run.cjs`. Primero ejecuta tests/review/run.cjs (aislamiento, Prisma, lint, build, tipos, suite general); después `node --test --test-concurrency=1 tests/issue017/probes.test.cjs`. Límite del runner: 10 minutos para revisión y 60 segundos para probes. No instala dependencias ni descarga imágenes. Preservar outputs previos, revisar todos los exit codes.

Evidencia de esta auditoría: snapshot review-20261205-r4, `output/issue017-20261205/run-r1`; imagen `sha256:345e09fedd2af04d1a4c3687183c57035343cd1797ec1cab2642a9c80cf8dcf2`. `issue017-probes.log` y `issue017-checks.json` registran resultados. [Informe](../../docs/audits/ISSUE017-ABUSO-20261205.md).

La primera corrida conserva un fallo del stub de Twilio (faltaba export default), con revisión general aprobada. Tras corregir sólo el doble, snapshot review-20261205-r5 y evidencia run-r2. El modo `node /source/tests/issue017/run.cjs --probes-only` repite lint dirigido y los ocho probes con comprobación de aislamiento; `reviewExit: null` significa revisión completa no repetida. Comparar hashes de fuentes funcionales entre snapshots antes de reutilizar los resultados de r1.

Los casos usan como máximo dos repeticiones consecutivas por operación (más el control invitado de notificación). No miden resistencia a carga ni comportamiento de navegador/CORS o proveedores reales. No ejecutar directamente en el entorno raíz.
