> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# SEC01.3 — Contrato Cloudinary y pruebas

Fecha: 25/10/2026. Baseline inspeccionado antes del reemplazo.

| Área | Contrato observado / preservado |
|---|---|
| Autorización | app/admin/layout.tsx exige requireAdmin en servidor; POST productos y PUT/DELETE por ID validan administrador. UI además consulta usuario. No cambiar estos límites |
| Configuración | cloudName y uploadPreset públicos del entorno; unsigned upload sin secretos. No crear endpoint de firma |
| Script | https://upload-widget.cloudinary.com/global/all.js. Wrapper previo usa next/script y crea widget en navegador. Nuevo loader debe compartir una carga por documento y permitir reintento solo tras fallo |
| Ciclo de vida | createUploadWidget(options, callback), open, close y destroy. Cancelar/cerrar no elimina imágenes ya recibidas. Remontaje no debe multiplicar instancias/listeners |
| Estado | Wrapper previo mantiene error/loading internamente, pero administrador no los presenta. Reemplazo mostrará error genérico y reintento; botón no abre antes de ready |
| Archivos | multiple=true, maxFiles=10 por selección del widget, maxImageFileSize=10000000, maxImageWidth/Height=2000, formatos jpg/jpeg/png/webp, sources local/url/camera, cropping=false. Mantener estilos/textos |
| Respuesta | success.info.secure_url string; admin no consume otros metadatos del proveedor. Validar objeto/evento/URL HTTPS antes del callback; ignorar eventos que no son success y rechazar success malformado |
| Orden | Agrega al final con orden=longitud previa; primera imagen principal. Conservar imágenes existentes, elección principal y eliminación |
| Persistencia | POST /api/productos y PUT /api/productos/:id envían imagenes con url/esPrincipal/orden y campos del producto. Sin esquema ni endpoint nuevos |
| Edición | ImageEditor produce Blob; fetch multipart directo a Cloudinary sustituye URL de imagen seleccionada conservando posición y principal. Probar con respuesta simulada |

Límites del contrato: maxFiles no es una cuota global de imágenes del producto; API no replica límites de tamaño/formato del widget. Preset real y controles del proveedor no inspeccionados. La API de guardado existente no comprueba response.ok en UI: no se modifica este comportamiento ajeno al reemplazo ni se declara corregido. No registrar datos reales en pruebas.

Pruebas preparadas antes del reemplazo: tests/sec013-cloudinary.spec.cjs y harness aislado. Mock del script oficial implementa API documentada, registra opciones/instancias y emite eventos; todas las solicitudes externas abortadas o respondidas en memoria. Casos: carga/error/reintento, cierre/reapertura/desmontaje, respuestas tardías, cancelación/error, respuesta malformada, uno/múltiples archivos, opciones, edición/persistencia y autorización (suite de handlers reales existente). Chrome local, sin descarga de Chromium.

Fuentes oficiales consultadas: [guía](https://cloudinary.com/documentation/upload_widget) y [referencia](https://cloudinary.com/documentation/upload_widget_reference). Se verificaron creación, eventos y métodos de cierre/destrucción. destroy devuelve promesa; cleanup debe manejar rechazos sin callbacks tras desmontar.
