> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E04.1 — Editor administrativo bajo demanda

Fecha: **04/12/2026**, America/Cayenne. **Implementada, medida y validada localmente.**

## Resultado y decisión

`app/admin/page.tsx` carga `ImageEditorLoader`. El código de ImageEditor y react-image-crop se descarga al editar una foto. La espera permite cancelar con botón o Escape; una descarga fallida ofrece reintento conservando el formulario. Las descargas tardías no reabren el editor. El diálogo retiene el foco, bloquea el scroll de fondo y devuelve el foco al botón que lo abrió al cancelarse.

Se conserva el cambio por una reducción pequeña y reproducible de carga inicial en una herramienta opcional. No acelera la apertura del editor: difiere trabajo hasta ese momento. ImageEditor, guardado del producto, dependencias y autorización del servidor permanecen sin cambios funcionales.

| Escenario | JS inicial descomprimido antes → después | JS inicial comprimido antes → después | Mediana de primera apertura | Mediana de reapertura |
| --- | --- | --- | --- | --- |
| 390 px, 3 muestras/variante | 979.955 → 962.839 bytes | 285.397 → 280.874 bytes | 64,3 → 104,2 ms | 61,1 → 73,2 ms |
| 1280 px, 3 muestras/variante | 1.060.807 → 1.043.691 bytes | 311.952 → 307.429 bytes | 65,3 → 90,5 ms | 60,1 → 70,6 ms |

Ahorro inicial en ambos tamaños: **17.116 bytes descomprimidos y 4.523 comprimidos**. El módulo diferido editor/crop ocupa 19.183 bytes descomprimidos: se desplaza la descarga, no se elimina. El cargador agrega código, por lo que quien abre el editor acaba descargando algo más que antes. No se promete una mejora de velocidad general ni de CPU.

ReservaConfig sigue en el módulo inicial administrativo y Temporal en un módulo compartido de 162.095 bytes. No se atribuye al editor ningún ahorro de Temporal. Diferir ReservaConfig queda como evaluación separada; hace falta comparar sus consumidores y el efecto en otras rutas.

## Verificación y límites

- Doce muestras de navegador con build de producción: `before-r5` y `after-r4` en `output/e041-20261204`.
- Se comprobó que ningún módulo editor/crop está entre los recursos iniciales después del cambio y que se solicita al abrirlo. Comparación: `comparison-before-r5-after-r4.json`.
- Tres escenarios funcionales del candidato aprobados: cancelar durante descarga, ignorar finalización tardía, devolver foco y reabrir; fallo de chunk, foco dentro del diálogo y reintento exitoso; recortar, generar blob, upload simulado y guardar conservando id/orden/esPrincipal de la imagen.
- Capturas de carga, error y guardado en `after-r4`; diálogo de error revisado visualmente a 390 px.
- Revisión completa sobre snapshot r11: schema/generate/lint/build/tipos aprobados y **379/379 pruebas** en una ejecución, sin fallos, cancelaciones ni omitidas. Cinco advertencias lint preexistentes, sin errores. Evidencia: `output/e041-20261204/review-r1`.

La interceptación de fixtures deshabilita caché HTTP. Se midió un navegador local sin limitación de velocidad de red, tres repeticiones por tamaño y variante; las medianas orientan sobre el costo de diferir, no predicen dispositivos o redes reales. Prefetch conserva su configuración de la aplicación, pero no se certifica comportamiento con caché normal. Los mapas de fuentes se habilitan sólo en ambos builds de medición; el build de revisión usa configuración original.

La consulta de rol del layout administrativo se simula **sólo en /work dentro del contenedor descartable** para evitar una DB real. Se conserva copia del layout original en la evidencia. Las APIs, Auth e imágenes son sintéticos. Esto no certifica proveedores ni permisos de un entorno real; los archivos de autorización del proyecto no se modificaron y se incluyen sus pruebas existentes en la revisión general.

## Evidencia y reproducción

Herramientas: `tests/e041/lab.cjs` crea un contenedor por variante con fuente empaquetada de sólo lectura; `run.cjs` construye y sirve; `measure.cjs` mide y prueba; `compare.cjs` verifica ausencia/carga del módulo y compara bytes.

Ejemplos para una nueva ejecución justificada, con sufijo de evidencia libre:

```powershell
node tests/e041/lab.cjs review-20261204-r11 before r6
node tests/e041/lab.cjs review-20261204-r11 after r5
node tests/e041/compare.cjs before-r6 after-r5
```

Docker `--network none`, sin socket Docker montado, fuentes sin .env, credenciales sintéticas, límites de memoria/CPU; bloqueo de salida comprobado en proceso hijo y navegador. Imagen `sha256:345e09fedd2af04d1a4c3687183c57035343cd1797ec1cab2642a9c80cf8dcf2`, Node 26.13.0, Chromium 156.0.8078.80. No ejecutar aplicación/build con el entorno raíz.

## Hallazgos resueltos y pendientes

| Prioridad | Evidencia | Riesgo | Solución | Esfuerzo | Validación |
| --- | --- | --- | --- | --- | --- |
| Media, resuelta | Editor importado inicialmente aunque no se utiliza | JS innecesario al entrar | Carga bajo demanda | Acotado | 17.116 bytes iniciales menos, ambas anchuras |
| Media, resuelta | after-r3 falló al comprobar devolución del foco | Pérdida de ubicación con teclado al cancelar | Cierre explícito, restauración de foco/scroll y ciclo Tab | Acotado | after-r4 aprobado |
| Operativa, resuelta | Docker/WSL no respondían | No se podía validar | Usuario reinició Windows | Operativo | Docker volvió a responder; ensayos ejecutados |
| Pendiente | Configuración y Temporal siguen iniciales | Beneficio de diferir aún desconocido | Medición independiente | Por definir | No implementado |

Los primeros intentos del laboratorio se conservan: before-r2 falló por puerto de Auth bloqueado por fetch; before-r3 por consulta de rol sin DB; before-r4 por selector Cancelar ambiguo. Se corrigieron sólo los fixtures/runner. after-r3 descubrió el defecto de foco y motivó la corrección de producción. Esos intentos no cuentan como pruebas aprobadas.

## Recuperación

Checkpoint: `output/e041-20261204/checkpoint.json`; copia anterior de admin en `checkpoint/admin-page.tsx`, SHA-256 `c2b503b089cb21100f5acb05b4fd1c44d26b76bc067a42a49e718f3143d98030`. Rollback acotado: restaurar el import de ImageEditor en administración y retirar el cargador tras comprobar consumidores. No restaurar todo el repositorio ni cambios anteriores.

Sin .env, DB real, migraciones, cron, commit, push ni publicación. Los paquetes y la evidencia anteriores se conservan.

Entrega actualizada: `output/review-20261204-r12` y `output/fimu-review-20261204-r12.zip`, con manifiesto, diff contra HEAD, resumen de validación y checksum. Fuentes funcionales iguales a r11; sólo se actualiza documentación después de los chequeos. Sustituye r4 como candidato local revisable, no como versión publicada.
