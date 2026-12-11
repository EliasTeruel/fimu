> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E05 — Ficha de producto: implementación local

Actualización 01/12/2026: 169 tests, tres escenarios responsive, TypeScript, lint focalizado y build aprobados en Docker sin red. Se corrigió el recorrido de foco con Tab. Prevalece [E05-DOCKER-20261201.md](E05-DOCKER-20261201.md) sobre el estado histórico conservado abajo.

Fecha: 30/11/2026, America/Cayenne. Implementación autorizada; ejecución funcional pospuesta. Este informe registra cambios y límites, no certifica comportamiento real ni ahorro medido.

## Alcance final

Se modificó `app/components/ProductoModal.tsx`; se agregaron `app/api/productos/[id]/disponibilidad/route.ts` y `app/api/carrito/estado/[id]/route.ts`. Se prepararon/adaptaron pruebas y continuidad. No se modificaron Alert compartido, AuthContext, endpoints existentes, esquema Prisma, algoritmo de reservas, cron, conexiones ni dependencias.

## Comportamiento implementado

### Accesibilidad

El contenedor es un dialog nativo abierto con showModal. El navegador aporta modalidad y contención del foco; se coloca foco inicial en cerrar, se restaura al elemento de origen si sigue conectado y se restaura el overflow anterior de body/html al desmontar. Escape cierra primero la alerta, luego zoom y por último la ficha; se detiene su propagación para no activar simultáneamente el manejador global de Alert. La capa inferior queda inert cuando hay alerta. El foco se registra antes de mostrarla y vuelve a su control al descartarla.

Zoom usa botón nativo con nombre accesible, cierre nombrado y retorno al botón de ampliar. Flechas con nombres, indicadores de 24×24 px y aria-current. Se mantiene montaje bajo demanda de la imagen ampliada. Los tests de imágenes existentes adaptan únicamente CSS de fixture al botón/dialog y el selector de cierre al nuevo nombre. No se ha comprobado aún con navegador, axe, lector de pantalla ni dispositivos reales.

### Actualización pública

Un ciclo carga detalle completo al abrir. Una vez obtenido correctamente, los siguientes ciclos consultan disponibilidad; si falla el detalle inicial se vuelve a intentar en el ciclo siguiente. El merge de disponibilidad modifica únicamente estado, precio, stock y reservaTiempo, preservando galería/nombre/descripción. El detalle estable se recarga al reabrir o cambiar producto; cambios administrativos de imágenes o descripción durante una apertura requieren reabrir. Si la primera respuesta completa reduce la galería, el índice se normaliza a cero cuando queda fuera de rango.

Cada ciclo espera a que terminen sus lecturas pública y privada y luego programa 10 segundos de espera. No es una cadencia fija cada 10 segundos ni hay timeout nuevo. Se pausan peticiones en pestaña oculta y se aborta la activa; volver visible solicita actualización tras liquidar la petición anterior. Cancelar en cliente no garantiza cancelar SQL ya iniciado en servidor. Un 404 público deshabilita el producto; otros errores conservan el último detalle y se reintentan con espera.

### Contrato público

`GET /api/productos/[id]/disponibilidad`:

- ID decimal positivo dentro del rango PostgreSQL Int (máximo 2147483647); inválido 400, inexistente 404, fallo genérico 500.
- Respuesta 200: `{ id, estado, precio, stock, reservaTiempo }`.
- Selección DB: esos campos y reservaPolitica/reservaExpiraEn/reservaPausada/reservaSaldoMs para calcular tiempo. Sin imágenes, comprador, propietario o consulta de identidad.
- `reservaTiempo` usa la función existente: serverNow, expiresAt, remainingMs, pause, resumesAt y policy. Manual, automática, revisión y vencimiento conservan semántica; tiempo vencido no modifica estado persistido ni ejecuta liberación.
- Proyección idéntica para administrador e invitado. `Cache-Control: no-store` en éxito y errores. No se agrega caché compartida.

### Carrito e identidad

`GET /api/carrito/estado/[id]` valida el mismo rango de ID y obtiene `identity()` en servidor. Busca un solo item por producto y `cartOwner(actor)`, seleccionando únicamente su id. Respuesta `{ enCarrito: boolean }`; no devuelve IDs de propietario, contacto ni contenido del carrito. Ignora claims de query: nunca permiten elegir otro dueño. `private, no-store` en todas las respuestas, incluidas denegaciones de identidad.

La ficha inicializa la cookie invitada una vez por efecto con getSessionId; la lectura privada se repite después de cada lectura pública. Ante 401, reinicializa sesión en el próximo ciclo; 401/403 eliminan pertenencia obsoleta. Un error de red/500 conserva la pertenencia previa y no descarta disponibilidad. El estado privado es una lectura posterior, no un snapshot atómico junto con el producto; se converge en ciclos siguientes. Se mantiene autorización real al agregar y reservar.

Se eliminó la cadena del cliente getUser → perfil → carrito completo. Al agregar, el POST existente recibe productoId y cantidad; la cookie/sesión verificada determina dueño en servidor, sin confiar en IDs del cliente. Si se cierra o cambia la ficha durante el POST, una generación del efecto descarta su resultado de UI; no deshace una escritura que ya haya llegado al servidor. Se eliminaron logs de producto/cuerpo de carrito dentro del modal.

## Validación preparada y ejecutada

| Control | Estado |
|---|---|
| `tests/e051-modal-polling.test.cjs` | 14 casos preparados: temporización, abort, visibilidad, errores, detalle/merge, pertenencia, 404 y sesión. No ejecutados. |
| `tests/e052-modal-accessibility.test.cjs` | 3 casos preparados: foco/Tab/retorno, zoom con teclado, alerta y Escape. Navegador pendiente. |
| `tests/e053-modal-routes.test.cjs` | 29 casos preparados: proyección, tiempos, ID, propietarios verificados, privacidad, fallos y cache. Loader cerrado con Prisma/Auth/cookies simulados y política real. No ejecutados. |
| Sintaxis CJS | `node --check` de esos tres archivos y e023a/e023b: exit 0; no ejecuta tests ni importa la aplicación. |
| Sintaxis TS/TSX | Parser local `typescript.createSourceFile` sobre el modal y las dos rutas: 3 archivos, 0 errores de sintaxis. Sin ejecutar sus imports ni sus handlers; no es typecheck. |
| Diff y enlaces | `git diff --check`: exit 0 tras corregir whitespace; enlaces de los tres informes de continuidad comprobados. |
| Lint / TypeScript / build / regresiones / axe | Pendientes; no se ejecutaron mientras el laboratorio sigue diferido. |

Los mocks y routing de navegador no se presentan como aislamiento completo del árbol de procesos. No se ejecutaron app, SQL, Prisma, proveedores, npm, instalación ni navegador. Sin métricas de solicitudes/bytes/latencia: hay dos lecturas por ciclo y el costo total de identidad privada debe medirse. No afirmar mejora global solo por reducir el JSON.

## Para retomar

1. Leer E05-ESTADO.md y este informe; revisar Git sin descartar cambios previos.
2. Preparar/confirmar aislamiento de ejecución y variables sintéticas según la continuidad del laboratorio. No usar .env reales ni servicios existentes.
3. Ejecutar lint focalizado, typecheck y las tres suites nuevas. Los comandos de suites son `node --test tests/e051-modal-polling.test.cjs`, `node --test tests/e053-modal-routes.test.cjs` y, con navegador aislado, `node --test tests/e052-modal-accessibility.test.cjs`.
4. Repetir e023a/e023b, regresiones invitado/usuario/administrador y contratos de reservas. Validar Strict Mode, zoom/alerta, cierre mientras agrega, reabrir mismo producto, expiración con eliminación del item, venta, pausa/reanudación y fallo de sesión.
5. Build aislado, responsive/axe y mediciones comparables de bytes/consultas por minuto. Revisar costo de dos lecturas por ciclo. Corregir fallos y actualizar evidencia antes de cerrar E05 o publicar.

Checkpoints de ProductoModal: e051 previo a polling, e052 previo a accesibilidad y e053 previo a disponibilidad, todos bajo output con fecha 20261130. Los archivos nuevos de rutas no existían antes. Revertir solo diferencias de esta etapa, preservando E02 y el trabajo previo; no git reset/clean.

## Pendientes fuera de E05

E03.4 SQL real y E04 baseline siguen diferidos. E07/E08 requieren evidencia antes de implementación. Reevaluación Prisma/deepmerge-ts prevista para 08/11 vencida, aún pendiente; integraciones externas SEC01 sin certificar. No se autorizó publicación por esta continuación.
