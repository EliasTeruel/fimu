> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

﻿# SEC01.2 — Riesgos residuales

Fecha: **25/10/2026, America/Cayenne**. Auditoría documental; fases A–D completadas con las limitaciones de consulta de versiones indicadas abajo. **SEC01 sigue abierta**: ninguna dependencia fue corregida ni se aceptó riesgo en nombre del usuario.

## Resultado y prioridad

| Hallazgo | Confirmado | Exposición observada | Prioridad / esfuerzo |
|---|---|---|---|
| Prisma → @prisma/config → deepmerge-ts 7.1.5 | Versión instalada dentro del rango del aviso alto GHSA-ggr8-5vv4-36mx | Carga de configuración CLI/build; no se encontró entrada pública al merge | P2, tratamiento de tooling; bajo para controles/aceptación, medio/alto para parche propio |
| next-cloudinary → url-loader → Zod 3.25.76 | Versión instalada dentro del rango del aviso alto GHSA-mrhx-c7xc-m3w5 | Widget administrativo; sus helpers no ejecutan el parse de colecciones. No se encontró entrada pública hacia ese parser | P2, mantenimiento; medio para sustituir wrapper |

P2 expresa prioridad contextual, no rebaja la severidad de los avisos. No hay evidencia de explotación pública ni compromiso. Tampoco se certifica inalcanzabilidad en cualquier despliegue o uso futuro. Elevar prioridad si aparece una ruta de entrada no confiable al merge/parser, configuración generada desde terceros o fallo de disponibilidad relacionado.

## Método y alcance

Se leyeron AGENTS.md y los skills security-audit/code-review; package.json, lockfile, configuración Next/TypeScript/Prisma, código de aplicación y paquetes instalados. Se consultaron E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md, E00-SEGURIDAD-DEPENDENCIAS.md y SEC01-IMPLEMENTACION.md. El estado fue creado antes de investigar y guardado al cerrar A, B y C: [punto de recuperación](SEC01.2-ESTADO.md).

Se preservaron los cambios existentes que mostraba Git. No se ejecutaron npm audit, instalaciones, migraciones, producción, commits, push ni deploy; no se leyó .env ni se transmitió el árbol privado. Las consultas externas fueron a avisos, documentación y metadatos de paquetes públicos individuales. No hubo payloads de agotamiento de recursos.

## A. Prisma y deepmerge-ts

### Cadena y uso real

- [package.json](../../../package.json): build ejecuta `prisma generate && next build`; Prisma CLI está declarado en devDependencies y el cliente en dependencies. Esa clasificación no evita ejecución durante build.
- [lockfile](../../../package-lock.json), entradas 1424, 3335 y 6347: Prisma/config **6.19.3**, deepmerge **7.1.5**. Los manifiestos instalados coinciden; config exige exactamente 7.1.5.
- [prisma.config.ts](../../../prisma.config.ts):4–14 importa `prisma/config` y entrega schema/migrations/engine literales y una URL de entorno. El archivo observado no construye ciclos ni lee entradas HTTP. Una URL string, aunque externa al código, no crea por sí misma referencias cíclicas.
- `node_modules/prisma/config.js:25` reexporta @prisma/config. `node_modules/@prisma/config/dist/index.js:892–917` importa deepmerge y lo pasa como merger a c12. Desactiva dotenv de c12, rcFile, giget, extend y packageJson; FIMU sí llama dotenv en su propia configuración, sin inspeccionar sus valores en esta auditoría.
- `node_modules/c12/dist/shared/c12.BXpNC6YI.mjs:136,197,208,225` selecciona e invoca el merger al construir configuración. Es una llamada real de tooling, no solo una dependencia declarada.
- [lib/prisma.ts](../../../lib/prisma.ts):1–11 instancia @prisma/client para consultas. La búsqueda en app/lib/scripts no encontró imports de deepmerge, @prisma/config ni prisma/config en handlers. No se equipara el cliente runtime al cargador CLI. No se verificó el trazado del artefacto desplegado.

### Mecanismo y riesgo residual

El [aviso GHSA-ggr8-5vv4-36mx](https://github.com/advisories/GHSA-ggr8-5vv4-36mx) afecta versiones <8.0.0; 8.0.0 corrige la recursión con grafos cíclicos coincidentes en las ramas mezcladas. JSON plano no produce ese requisito. El impacto es agotamiento de pila y fallo de la operación/proceso según manejo del error; no demuestra acceso a DB ni evasión de permisos.

En el código revisado no hay origen anónimo de esos grafos. Para activar el escenario observado habría que alterar la configuración ejecutable, sus imports o introducir una nueva fuente de objetos. Esto reduce probabilidad contextual, pero no elimina el riesgo de disponibilidad de CI/build ni el de futuras automatizaciones. Un atacante capaz de editar configuración JS ya tendría otras capacidades; no atribuir todas ellas a este aviso.

### Versiones y mitigación sin Prisma 7

El [manifiesto oficial del tag Prisma 6.19.3](https://raw.githubusercontent.com/prisma/prisma/6.19.3/packages/config/package.json) confirma deepmerge-ts 7.1.5. **No se identificó un parche soportado dentro de Prisma 6 en la evidencia accesible.** La consulta del registro falló por red y la página de versiones devolvió 403; por ello no se afirma que sea imposible que exista una publicación posterior. Revalidar metadatos individuales antes de elegir implementación.

Mantener configuración acíclica y revisada; impedir que datos externos creen objetos de configuración; ejecutar trabajos de contribuciones no confiables aislados, sin secretos productivos y con límites de recursos/tiempo. Estos son controles propuestos, no cambios aplicados ni controles de CI atestados. Evitar ejecutar Prisma CLI desde rutas HTTP. Eliminar herramientas del artefacto runtime, si resulta viable, reduce superficie pero no protege el build ni se garantiza con omit=dev por sí solo.

Un backport/fork de config/merger podría corregir sin Prisma 7, pero requiere mantenimiento y contrato probado. Forzar deepmerge 8 mediante override atraviesa la dependencia exacta y no es un parche compatible demostrado. Quitar prisma.config.ts tampoco demuestra eliminación de la cadena del CLI.

## B. Cloudinary y Zod

### Consumidores, ejecución y datos

- [app/admin/page.tsx](../../../app/admin/page.tsx):1,8 es componente cliente y único import directo de next-cloudinary encontrado en app/lib/scripts. Widget en 677–733: opciones literales, sources local/url/camera, máximo 10 archivos, tamaño 10 MB y formatos definidos. Estos límites de UI no constituyen límites de servidor ni parche Zod.
- El mismo archivo:226–229 toma secure_url del callback tras comprobar que es string. En 232–271 el upload editado utiliza fetch directo a Cloudinary. No pasa resultados a Zod. No se consultó configuración del servicio remoto.
- [app/admin/layout.tsx](../../../app/admin/layout.tsx):7 exige requireAdmin en servidor antes de mostrar administración; [app/api/productos/route.ts](../../../app/api/productos/route.ts):51 lo exige antes de crear productos. No se depende solo del control visual.
- [ProductoCard](../../../app/components/ProductoCard.tsx):2, [ProductoModal](../../../app/components/ProductoModal.tsx):11 y [carrito](../../../app/carrito/page.tsx):15 usan [lib/cloudinary-utils.ts](../../../lib/cloudinary-utils.ts):19. Este helper construye strings de transformación; no usa next-cloudinary/url-loader/Zod. Visitantes ven esas imágenes, pero eso no demuestra entrada al parser vulnerable.

El mapa instalado `node_modules/next-cloudinary/dist/index.mjs.map`, fuente `../src/components/CldUploadWidget/CldUploadWidget.tsx`, permite comprobar que el render llama getUploadWidgetOptions y genera un callback; la creación/apertura del widget usa window y el script oficial en navegador. La preparación del componente cliente también puede ejecutarse en prerender/SSR; no se afirma que todo el paquete sea exclusivamente navegador.

**Hallazgo de alcanzabilidad:** `node_modules/@cloudinary-util/url-loader/dist/index.js:11–31,48–65` ensambla opciones y despacha callbacks sin parse Zod. Su chunk `chunk-L3YIXMGG.js` importa Zod y define esquemas de arrays (por ejemplo overlays:1270, underlays:1643); safeParse aparece para flags individuales (:1152,1163,1382,1393,1713,1724). Ni importar/construir esquemas ni validar un flag prueba ejecución del parse de colecciones señalado. No se verificó eliminación por tree-shaking en bundles efectivos y no se usa esa hipótesis para cerrar el aviso.

### Mecanismo, actualización y riesgo

El [aviso GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) declara afectadas versiones <4.6.6 y corregida 4.6.6: entradas grandes pueden acumular errores hasta agotar memoria. La copia de url-loader es 3.25.76, aunque exista otra Zod 4 corregida para tooling.

Evidencia local independiente: `node_modules/@cloudinary-util/url-loader/node_modules/zod/v3/types.cjs:1768–1832` recorre elementos y procesa errores; incluso tras superar maxLength marca estado dirty y continúa al map. Por tanto, si se introduce validación expuesta, limitar tamaño total, cardinalidad y profundidad **antes** de parsear; no asumir que añadir `.max()` basta. No se ejecutó un ensayo de consumo/OOM.

La configuración estática y el recorrido de helpers reducen la exposición actual. No se encontró cuerpo/query/archivo anónimo pasado por FIMU a ese parse. Persiste una dependencia vulnerable y el riesgo de consumo en futuros usos de esquemas; tampoco se garantiza seguridad del script remoto o del preset Cloudinary, que no se auditaron. No hay evidencia de DoS remoto del servidor FIMU por esta cadena actual.

`node_modules/@cloudinary-util/url-loader/package.json` fija url-loader 5.10.4 y exige Zod ^3.22.4; Zod 4.6.6 no satisface ese contrato. La [documentación de Next Cloudinary](https://next.cloudinary.dev/) publica versión 6.19.3; SEC01 ya documentó que conserva url-loader 5.10.4/Zod 3. La consulta del manifiesto remoto falló en esta sesión: este último dato se conserva como evidencia histórica, no como una nueva comprobación completa del registro. No hay candidato compatible corregido demostrado. El salto mayor es necesario para usar el parche Zod identificado, pero no implica que FIMU deba obligatoriamente migrar de major de Next Cloudinary: también puede eliminar el consumidor o esperar un cambio soportado del propietario. Una beta/major no se presume corregida.

## C. Alternativas y recomendación

| Cadena / alternativa | Impacto y beneficio | Complejidad / regresión | Recomendación |
|---|---|---|---|
| Prisma: parche compatible del propietario | Corrige sin cambiar ORM si incorpora merge seguro | Baja/media; validar config, generación y cliente | Primera opción cuando se verifique una versión |
| Prisma: controles de configuración/CI | Reduce entradas y daño operativo; deja paquete afectado | Baja; regresión baja | Aplicar solo bajo autorización; comprobar controles efectivos |
| Prisma: sustitución | Fork/backport del merger exige mantenimiento; sustituir ORM afecta consultas/transacciones | Alta / alta para ORM | No justificado como primera solución de este hallazgo |
| Prisma: major | deepmerge 8 o Prisma 7 pueden requerir adaptación; verificar árbol resultante | Media/alta / alta | No override ciego ni migración automática |
| Prisma: aceptación temporal | Evita cambio amplio con exposición pública no demostrada; conserva fallo potencial de build | Baja / sin cambio funcional | Recomendada provisionalmente, requiere aceptación explícita |
| Cloudinary: actualización compatible | Preferible si propietario elimina rango afectado; 6.19.3 no es solución acreditada | Baja/media / media | No actualizar solo para afirmar cierre |
| Cloudinary: mitigación/aislamiento | Opciones estáticas y límites previos a futuros parse; aislamiento cliente reduce impacto SSR | Baja/media / media | No elimina cadena; no confundir dynamic import con parche |
| Cloudinary: sustitución | Wrapper propio del widget oficial evita url-loader para el único uso actual | Media / media | Opción concreta preferida para evaluar implementación |
| Cloudinary: major/fork | Migrar esquemas a Zod corregido y mantener API | Media/alta / media/alta | Solo con contratos y versión exacta verificados |
| Cloudinary: aceptación temporal | Mantiene deuda con exposición actual acotada por recorrido observado | Baja / sin cambio funcional | Alternativa si no se autoriza sustitución ahora |

Prisma 7 implica revisar ESM, generación/imports, adapter y pooling, según la [guía oficial](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7). FIMU usa prisma-client-js, PostgreSQL y PrismaClient sin adapter (schema:4–12 y lib/prisma.ts). Requiere alcance propio; subir a 7 no demuestra por sí solo que desaparezca deepmerge afectado.

Sustituir Cloudinary afectaría app/admin/page.tsx, un componente wrapper nuevo, pruebas y package/lock. Debe conservar carga única del script oficial, apertura/cierre, eventos success/error, desmontaje, límites/opciones, selección múltiple, edición y persistencia. El upload editado directo puede conservarse. No hace falta reescribir catálogo ni exigir login a compradores. Retirar el paquete solo después de confirmar que no quedan otros consumidores.

**Propuesta de aceptación temporal, aún NO aceptada:** responsable a designar por el usuario; registrar ambos GHSA y las condiciones anteriores, revisión el **08/11/2026** o antes de publicar/cambiar exposición/disponerse parche. Revisar antes si se incorporan schemas Zod a APIs, configuración externa a Prisma o alertas de disponibilidad. No crea tarea programada ni concede aprobación de publicación.

### Verificación y condiciones de cierre

Para cualquier implementación: lint global, TypeScript sin emitir, 44 pruebas de autorización, 44 reservas, 3 catálogo, 3 dependencias y 10 regresiones UI existentes; generate/build aislados con valores sintéticos. Verificar todas las copias resueltas mediante comparación local con GHSA, manteniendo prohibición de npm audit.

Prisma: probar carga de configuración, generación y build; si se toca el merger, regresiones con objetos acíclicos y ciclos pequeños en proceso aislado con timeout, preservando semántica. Si se migra ORM, añadir equivalencia de transacciones/reservas y conexión/pooling en entorno de prueba autorizado.

Cloudinary: mocks de script/widget/API para carga tardía, abrir/cerrar/reabrir, desmontaje, cancelación/error, 1 y múltiples archivos, edición y guardado; rechazo administrativo 401/403; catálogo/modal/zoom/carrito invitado sin registro. Si se incorpora parser, casos limitados de sobredimensión rechazados antes de parsear. Integración real en staging requiere autorización aparte.

Cierre técnico: paquete afectado eliminado de lock/instalación y consumidores, o versión corregida soportada y validada; documentar versiones/pruebas y límites del artefacto efectivo. Una aceptación explícita puede resolver la decisión administrativa, **no significa vulnerabilidad corregida**. SEC01 además conserva requisitos previos de publicación.

## D. Validación de esta auditoría y límites

Solo se modificó documentación. Se revisan enlaces locales y coherencia del diff; no se repiten lint/typecheck/tests/build en esta ejecución documental, para conservar el alcance corto solicitado y evitar regenerar artefactos. Las 104 pruebas y build aprobados corresponden a SEC01.1, no son resultados nuevos de SEC01.2. No se añadieron pruebas funcionales ni se ejecutaron servicios reales.

Limitaciones: sin consulta exhaustiva actual del registro por fallos de acceso; sin nuevo inventario de avisos; sin verificación de bundles, CI o despliegue; sin PoC de agotamiento ni staging. El análisis A–D queda completo con estas salvedades; la selección de una versión nueva requerirá revalidación puntual pública. No se asegura ausencia de avisos posteriores o de otras rutas fuera de las dos cadenas estudiadas.

Decisiones pendientes de autorización: aceptación temporal con responsable/plazo, o implementación de sustitución/parche; migración mayor solo con alcance propio. No hay solicitud de npm audit pendiente. No se avanzó a E01.
