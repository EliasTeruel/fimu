# E04.2 — Configuración de reservas bajo demanda

Fecha: **04/12/2026**, America/Cayenne. Mejora local; sin publicación ni cambios de proveedores.

## Cambio y decisión

Administración importa ReservaConfigLoader; ReservaConfig se descarga al abrir el panel de Configuración. El cargador muestra espera, error y reintento, ignora la finalización tras cerrar el panel y conserva el foco al reemplazar el botón de reintento por el contenido. La carga normal no mueve el foco desde el botón que abre el panel. El formulario, reglas de reservas, endpoints y permisos originales permanecen intactos.

Se conserva por un ahorro pequeño y medido en una herramienta opcional. No elimina Temporal ni pretende acelerar la apertura: desplaza una descarga hasta el momento de uso. No agrega dependencias.

| Medición | Antes | Después | Ahorro inicial |
| --- | --- | --- | --- |
| JS descomprimido, 390 px | 962.839 bytes | 959.372 bytes | 3.467 bytes |
| JS comprimido, 390 px | 280.874 bytes | 279.721 bytes | 1.153 bytes |
| JS descomprimido, 1280 px | 1.043.691 bytes | 1.040.224 bytes | 3.467 bytes |
| JS comprimido, 1280 px | 307.429 bytes | 306.276 bytes | 1.153 bytes |

Doce muestras: tres por ancho y variante. El chunk de ReservaConfig (5.005 bytes descomprimidos) no aparece en los recursos iniciales y sí al abrir el panel. Quien lo abre descarga también el cargador: se difiere trabajo, no se elimina. Temporal permanece en el mismo chunk compartido de 162.095 bytes; ReservaClock y ReservaPolicySummary tienen consumidores en carrito, ventas, modal y páginas informativas. No se modifica la lógica horaria ni se promete ahorro en esas rutas.

Los tiempos de apertura están en la evidencia: medianas antes/después de 161,9/76,5 ms (390 px) y 89,7/75,5 ms (1280 px). **No se interpretan como aceleración**: el baseline se solapó con otro build. La decisión usa presencia de módulos y bytes; para atribuir cambios de tiempo se necesita repetir secuencialmente bajo condiciones controladas. Las muestras usan interceptación de fixtures, sin caché HTTP ni limitación de red, y no representan dispositivos reales.

## Validación

- Baseline before-r1 y candidato after-r2: generación/build y seis muestras por variante. Comparación local: output/e042-20261204/comparison-before-r1-after-r2.json.
- Tres escenarios funcionales del candidato aprobados: cierre durante descarga sin montaje/petición tardía, foco y reapertura; fallo de chunk y reintento con foco; fallo GET/recarga, conflicto PUT conservando borrador, guardado y descarte.
- La primera prueba after-r1 detectó pérdida de foco al deshabilitar nativamente el botón. Se corrigió con aria-disabled y guardia de interacción; after-r2 confirma el resultado. El intento fallido se conserva como evidencia.
- Capturas de carga/error/guardado en after-r2; estado de error inspeccionado visualmente a 390 px.
- Revisión completa sobre snapshot r18: resultado en output/e042-20261204/review-r1/checks.json. Ver el cierre de validación abajo.

El laboratorio usa Docker sin red, fuentes seleccionadas y variables sintéticas. La medición simula Auth/APIs y reemplaza sólo el layout administrativo en su copia para evitar DB; no certifica autorización real. La revisión general mantiene las fuentes originales. Herramientas e instrucciones: [tests/e042](../../tests/e042/README.md).

## Recuperación y entrega

### Cierre de validación

Snapshot r18: Prisma validate/generate, lint, build, tipos y suite general aprobados; **380/380 pruebas**, cero fallos, cancelaciones u omitidas. Cinco advertencias lint previas, sin errores. Los tres escenarios dirigidos de navegador se registran por separado, no se suman a esa suite. Después de validar sólo se modificó documentación; las fuentes ejecutables conservan los hashes del snapshot. Verificación local de enlaces sin destinos faltantes y 219 fuentes no documentales previas intactas; la página administrativa sólo cambió el import descrito.

Para retirar esta mejora, restaurar únicamente el import de ReservaConfig en app/admin/page.tsx y retirar el loader cuando no tenga consumidores; no reemplazar toda la página, porque contiene mejoras anteriores. Referencia exacta del archivo previo: output/e042-20261204/admin-page.before.tsx. Repetir verificaciones pertinentes en una copia. No requiere migraciones.

R18 es el snapshot de validación local de esta etapa; el ZIP r15 sigue intacto y **no contiene E04.2**. No se creó commit, push ni despliegue. La recuperación operativa remota sigue pendiente.
