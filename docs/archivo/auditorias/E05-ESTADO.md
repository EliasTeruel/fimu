> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E05 — Estado recuperable

## Estado vigente — validación local en Docker completada, 01/12/2026

Etapa local E05 dada por finalizada al continuar con los pendientes. La siguiente microetapa E03.4-A ya se ejecutó: [E034-SQL-20261201.md](../../audits/E034-SQL-20261201.md). Este cierre local no equivale a publicación ni certificación de proveedores reales.

**169 tests aprobados y tres escenarios responsive; TypeScript, lint focalizado y build 33/33 aprobados.** Docker sin red y sin secretos. Se corrigió un escape de foco con Tab en ficha/alerta y CSS incompleto de los fixtures de galería. Evidencias, comandos y límites: [E05-DOCKER-20261201.md](../../audits/E05-DOCKER-20261201.md).

Navegador, capturas y build ya ejecutados. No repetir los controles verdes sin cambios o fallos nuevos. Pendientes fuera de esta validación: SQL E03.4, baseline E04, costo real de consultas/identidad y proveedores. No se publicó nada ni se certificó producción. Contenedor de validación detenido al finalizar; laboratorio PostgreSQL intacto. Evidencias actuales en `output/e05-docker-20261201/`.

Los estados inferiores son históricos y no describen la validación actual.

## Estado vigente — E05.1–E05.3 implementadas, validación pendiente — 30/11/2026

El usuario autorizó continuar con lo restante, dejando puntos de recuperación por si se agota el contexto. Se implementaron accesibilidad del modal y consultas livianas además del polling previo. **No equivale a E05 validada ni lista para publicar.** Informe vigente: [E05-IMPLEMENTACION.md](../../audits/E05-IMPLEMENTACION.md).

- Modal nativo, foco inicial/retorno, Escape por capas, fondo inerte y scroll bloqueado. Zoom accesible por teclado, controles nombrados e indicadores de 24 px.
- Detalle completo al abrir; después `GET /api/productos/[id]/disponibilidad`, sin fotos ni datos privados. Conserva estado persistido y contrato `ReservationTiming`.
- `GET /api/carrito/estado/[id]` devuelve solo `enCarrito` usando identidad verificada. Refresco por ciclo, sin enviar IDs de propietario desde el cliente. POST existente también deriva dueño en servidor.
- Cancelación, ausencia de solapamiento y descarte de respuestas viejas; POST tardío no modifica una ficha posterior. Sin cambios de esquema, cron ni dependencias.
- Preparados 14 casos de polling, 3 de navegador y 29 de rutas con datos sintéticos; **ninguno ejecutado**. Sintaxis de los cinco archivos CJS revisados con `node --check`: exit 0. Lint/typecheck/build y pruebas funcionales siguen diferidos por el laboratorio.
- Revisión final: parser TS/TSX sobre modal y dos rutas, 0 errores de sintaxis; diff y enlaces locales OK. No equivale a validación de tipos ni ejecución de la tienda.

Checkpoints: `output/e052-checkpoint-20261130/` (antes de accesibilidad), `output/e053-checkpoint-20261130/` (antes de disponibilidad). No restaurar Git HEAD: contiene trabajo anterior que debe preservarse.

**Próximo paso exacto:** validar E05 en entorno aislado según E05-IMPLEMENTACION.md; revisar resultados y corregir fallos antes de declarar cierre. E03.4 y baseline E04 siguen pospuestos; E07/E08 dependen de mediciones. Si se continúa sin laboratorio, limitar el próximo trabajo a revisión estática de pendientes, sin acumular más cambios funcionales sobre E05 sin validar. Sin commit/push/deploy.

## Historial E05.1 — conservado; prevalece el estado anterior

## E05.1 — Polling implementado, ejecución de pruebas pendiente — 30/11/2026

Autorización: el usuario indicó «dale hacelo» después de proponer comenzar por las consultas automáticas del modal. Alcance aplicado: únicamente el efecto de detalle en `app/components/ProductoModal.tsx`, pruebas sintéticas preparadas y documentación. No se implementó todavía accesibilidad ni endpoint de disponibilidad liviana.

### Comportamiento

- Una petición activa por instancia del efecto. La siguiente comienza 10 segundos después de finalizar la anterior, incluyendo lectura JSON. Esto cambia la cadencia anterior de intervalos fijos: con una respuesta de 2 segundos, el ciclo dura aproximadamente 12 segundos.
- Al abrir visible, consulta inmediata. Al abrir oculto, espera a que la pestaña sea visible.
- Al ocultar: elimina temporizador y aborta la petición. Al volver: consulta inmediata, esperando primero que termine la petición abortada si todavía está resolviéndose, sin aplicar su respuesta tardía.
- Al cerrar, desmontar o cambiar el producto recibido: elimina temporizador/listener, aborta y descarta respuestas del efecto anterior.
- Errores HTTP, red o JSON conservan el último detalle y reintentan tras 10 segundos mientras la pestaña siga visible. No se introdujo reintento inmediato ante error.

Se conserva el endpoint actual, `cache: no-store`, identidad, carrito, controles de servidor, contrato de reservas, imágenes y dependencias. No se promete reducción medida de bytes ni mejora de latencia. No hay timeout nuevo: si una petición nunca termina, no se inicia otra en paralelo; evaluar timeout por separado si la evidencia lo requiere. Abort del cliente no garantiza cancelar trabajo ya iniciado en el servidor.

### Verificación y límites

Preparada `tests/e051-modal-polling.test.cjs`: diez casos sobre el efecto real extraído del componente, con fetch, temporizadores y visibilidad simulados. Cubre lentitud, pausa/reanudación, respuesta tardía, cierre durante JSON, reemplazo/reapertura y errores HTTP/red/JSON. No importa la aplicación ni proveedores. Esta prueba no sustituye montaje React/navegador ni integración de reservas.

**No ejecutada.** Lint, TypeScript, suites y build también pendientes: se mantiene la decisión de posponer ejecución hasta disponer del aislamiento documentado en la continuidad. No se inició Docker, navegador, aplicación, Prisma ni servicios. Revisión estática y diff únicamente; no declarar pruebas aprobadas.

Comando futuro de la prueba sintética, dentro del entorno de validación revisado: `node --test tests/e051-modal-polling.test.cjs`. Completar además lint focalizado, typecheck, regresiones de modal/galería y build aislado; comprobar cambio rápido de producto, Strict Mode, ocultar/volver y actualización de reservas en navegador antes de publicar.

Checkpoint previo: `output/e051-checkpoint-20261130/ProductoModal.tsx` y `CONTINUIDAD-20261130.md`. Conserva las modificaciones anteriores de E02; no restaurar desde Git HEAD para revertir este cambio. Revisar diferencias frente al checkpoint antes de revertir solo E05.1.

### Próximo trabajo

E05.1 queda implementada, pendiente de validación. Siguiente subalcance funcional propuesto: accesibilidad del modal (Escape, foco y capas de zoom/alerta). Después, contrato mínimo de disponibilidad y revisión de identidad/carrito. E03.4 y baseline E04 siguen diferidos; sin commit, push ni publicación.
