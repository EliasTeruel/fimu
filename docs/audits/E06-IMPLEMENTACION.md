> **Informe técnico fechado.** Conserva resultados y condiciones de esa etapa; sus pendientes históricos no sustituyen el [estado consolidado](../MEJORAS.md) ni la [cola vigente](../PENDIENTES.md).

# E06 — Implementación y regresión local

Fecha: 26/10/2026, America/Cayenne. Alcance de esta ejecución: exclusivamente E06.5.

## Estado y preparación

**E06 implementada y validada localmente. Pendiente autorización independiente para publicación.** E06.5 completada, sin bloqueos locales dentro de su alcance.

Se leyeron AGENTS.md, E06-ESTADO.md, E06-ANALISIS.md, E01-IMPLEMENTACION.md, documentación/runners y pruebas E06; se revisaron package.json, configuración, estructura y git status/diff. Skill aplicada: testing-qa. El árbol ya contenía cambios de SEC01/E01/E06 y documentación ajena: se preservaron.

E06.1 está completada como diagnóstico, con 31 casos de baseline (9 verdes/22 rojos deliberados). E06.2 corrigió responsive y clipping; E06.3 geometría de carga y movimiento reducido; E06.4 semántica, teclado, foco y contraste del catálogo. Se comprobaron las implementaciones reales y los 85 hashes de fuentes/configuración del cierre E06.4 contra raíz y copia aislada, sin excepciones. No queda una etapa E06.1–E06.4 pendiente. Los defectos del modal pertenecen expresamente a E05.

## Defectos confirmados y resolución acumulada

| Prioridad / ID | Evidencia anterior e impacto | Resolución verificada | Esfuerzo histórico |
|---|---|---|---|
| P1 R01 | CSS sin variantes responsive: dos columnas incluso en escritorio, tarjeta de 600 px | Clases literales; 2/3/4 columnas conforme al contrato existente | Bajo |
| P2 R02 | Skeleton original 44 px más alto que tarjeta disponible; luego diferencia con vendidos de hasta 62 px | Misma grilla y reserva mínima compartida; delta final de altura/posición 0 para las fixtures | Medio |
| P1 R03 | Badge vendido sobresalía 20–55 px y quedaba recortado en móvil | Precio/badge permiten reflow y quedan contenidos | Bajo |
| P1 A01/A02 | Tarjetas fuera de Tab; carrito sin nombre útil | Botón nativo nombrado, Enter/Space y foco visible; enlace Carrito con contador cuando se conoce | Medio |
| P2 A03/A04 | Vendido 2,61:1; categoría rosa 1,87:1 y subtítulo 1,67:1 | Colores corregidos; axe y contraste calculado normal/hover | Bajo |
| P2 A05 | Carga exclusivamente visual | Un status por página, skeleton y spinner decorativos; alert/reintento existentes conservados | Bajo |
| P3 A06 | Pulse/spin sin respetar movimiento reducido | Variantes reduced-motion y transición de tarjeta desactivada bajo esa preferencia | Bajo |

No se atribuye a E06 la creación de los alert de error, que ya existían. No se confirmó una regresión funcional nueva en la cobertura ejecutada. Evidencia anterior: [E06-ANALISIS.md](../archivo/auditorias/E06-ANALISIS.md) y output/e06; evidencia actual: [resultados E06](../../output/e065/after/results.json).

## Cambios por archivo

Cambios funcionales acumulados de E06, implementados antes de E06.5:

| Archivo | Cambio E06 |
|---|---|
| app/components/ProductoGrid.tsx | Mapa de clases literales por breakpoint y gap |
| app/components/ProductoSkeleton.tsx | Geometría de tarjeta, reserva del precio, decoración oculta a AT y reduced-motion |
| app/components/ProductoCard.tsx | Reflow, reserva compartida, disparador nativo, contraste y movimiento reducido |
| app/components/Spinner.tsx | Respeto de reduced-motion |
| app/components/Navbar.tsx | Nombre del carrito y foco; icono/contador decorativos |
| app/page.tsx | Grilla compartida en carga, status, foco/reintento y contraste de categoría |
| app/accesorios/page.tsx | Status y controles de reintento accesibles |
| app/globals.css | Reserva mínima 90/62/28 px y foco visible |

Archivos propios de E06.5:

| Archivo | Cambio |
|---|---|
| docs/audits/E06-IMPLEMENTACION.md | Este informe de cierre |
| [E06-ESTADO.md](../archivo/auditorias/E06-ESTADO.md) | Bitácora histórica de la etapa |
| docs/audits/sec01-tools/verify-e065.cjs | Runner derivado de E06.4, entorno sintético y logs separados |
| docs/audits/sec01-tools/verify-e065-layout.cjs | Runner de producción con guard existente; exige los 85 hashes E06.4 sin excepciones |
| tests/e065-e01.config.cjs | Ejecuta 22 E01, 10 hooks SEC01 y 7 Cloudinary con mocks |
| tests/e065-layout.config.cjs | Ejecuta las 79 pruebas E06 existentes, incluidas cuatro de contraste calculado |
| output/e065/ | Logs, JSON, capturas e integridad de esta ejecución |

Sin cambios funcionales en E06.5, sin dependencias nuevas ni cambios a assertions existentes. APIs, identidad, carrito, reservas, useCatalogo, ProductoModal y transformaciones de imagen permanecen como en el cierre E06.4. El diff completo incluye trabajo anterior y no representa exclusivamente esta etapa.

## Matriz responsive antes/después

Antes: baseline E06.1. Después: nueva medición E06.5 sobre build de producción aislado. Ambas rutas producen la misma matriz; gap 16 px, padding 16 px, imagen cuadrada y object-contain preservados.

| Ancho viewport | Columnas antes → ahora | Ancho tarjeta antes → ahora | Alto skeleton original → actual | Alto tarjeta actual |
|---:|---:|---:|---:|---:|
| 320 | 2 → 2 | 136 → 136 | 280 → 298 | 298 |
| 375 | 2 → 2 | 163,5 → 163,5 | 307,5 → 297,5 | 297,5 |
| 390 | 2 → 2 | 171 → 171 | 315 → 305 | 305 |
| 768 | 2 → 3 | 352 → 229,33 | 496 → 363,33 | 363,33 |
| 1024 | 2 → 4 | 472 → 228 | 616 → 362 | 362 |
| 1280 | 2 → 4 | 600 → 292 | 744 → 392 | 392 |
| 1440 | 2 → 4 | 600 → 292 | 744 → 392 | 392 |
| 1920 | 2 → 4 | 600 → 292 | 744 → 392 | 392 |

Sin overflow horizontal documental en las 16 combinaciones actuales; tampoco existía en el baseline: el defecto anterior era clipping interno del badge. Precio extremo 999999,99 ocupa dos líneas a 320 px sin perder dígitos. Se conserva truncamiento de títulos, con nombre completo accesible. El espacio reservado adicional en productos disponibles es un coste visual conocido.

## Pruebas anteriores y actuales

Referencia E01: **133/133**. E06.2: 155/155; E06.3: 175/175; E06.4: 212/212. Son antecedentes separados, no se suman a la corrida actual.

| Control E06.5 | Resultado | Evidencia en output/e065 |
|---|---|---|
| ESLint | 0 errores, 5 warnings anteriores | lint.e065.log |
| TypeScript --noEmit --incremental false | exit 0 | typecheck.e065.log |
| Seguridad | 44/44 | security.e065.log |
| Reservas | 44/44; mocks/PGlite efímero | reservas.e065.log |
| SEC01 catálogo | 3/3 | catalogo.e065.log |
| SEC01 dependencias | 3/3 | dependencies.e065.log |
| E01, hooks SEC01 y Cloudinary | 39/39 = 22 + 10 + 7 con mocks | e01/browser.results.json |
| E06.1 + E06.3 + E06.4 | 79/79 = 31 + 20 + 28 | after/results.json |
| Prisma generate aislado | exit 0, cliente 6.19.3 | generate.e065.log |
| Build de producción aislado | exit 0, 33/33 páginas | isolated-build.e065.log |
| git diff --check | exit 0; avisos CRLF anteriores | diff-check.log |

**Total nuevo: 212/212 aprobadas, 0 fallidas, omitidas o inestables.** Las 133 históricas se repitieron completas; se agregan 79 E06. Carrito invitado (agregar, leer y quitar sin login), accesorios, categorías, paginación/reintentos y recuperación sin regresiones observadas. [Integridad final](../../output/e065/final-verification.json): 85 fuentes idénticas a E06.4 y a copia aislada, fixtures retiradas, manifiesto sin rutas de prueba y puertos propios 3102/3106 cerrados. Build final repetido tras retirar fixtures: 33/33, exit 0.

Los cinco warnings son ImageEditor (img), Navbar (window.location), dos en browser-fixtures y uno en middleware Supabase. Build avisa que la convención middleware está deprecada. Los logs de tests incluyen errores sintéticos esperados al ensayar fallos de catálogo/servicios; no son tests fallidos. Lint/typecheck/generate/build/integridad no se cuentan como tests.

## Accesibilidad, estabilidad y evidencia visual

Axe con APIs/imágenes simuladas: **0 violaciones** en portada y accesorios a 390/1280, y en estados hover. [Resumen](../../output/e065/axe-summary.json). Permanece `color-contrast` incompleto por la superposición del botón transparente; no se oculta ni se presenta como resuelto por axe. Cuatro pruebas suplementarias verifican colores computados, opacidad y composición contra fondo blanco: mínimo **8,93:1 normal / 5,09:1 hover** en texto de tarjetas.

Tab, Enter/Space, nombre completo de tarjeta, foco visible, nombres de carrito para 0/1/2 y sin contador, reintentos y carga accesible pasan. Mouse/touch emulado también abre la ficha. No hay certificación WCAG ni validación con lector de pantalla o dispositivo físico.

Fuera de alcance E05: [observación actual del modal](../../output/e065/after/modal-e05.json) registra cero diálogos semánticos, foco en BUTTON y Escape sin cerrar. El caso verde es recolección de evidencia, no conformidad del modal. Su semántica/nombre, foco inicial/contención/retorno, Escape/capas, nombres y tamaño de controles siguen pendientes. Axe de catálogo corre con modal cerrado; no se afirma una auditoría axe integral del modal.

Estabilidad: 16 mediciones `after/stability-*.json`, seis fixtures cada una, delta altura/posición skeleton–tarjeta = 0. PerformanceObserver registra suma local de layout-shift 0 en todas; igual que el antecedente. Ventana controlada tras fuentes listas hasta 600 ms después de datos, excluyendo hadRecentInput. Una muestra por combinación, Chrome headless/DPR1 y SVG sintéticos; vendidos pueden quedar fuera de viewport. No equivale a CLS completo ni demuestra mejora de rendimiento productivo.

Capturas actuales inspeccionadas visualmente: [portada 320](../../output/e065/after/home-320.png) y [accesorios 1280](../../output/e065/after/accessories-1280.png). Comparar con [portada anterior 320](../../output/e06/home-320.png) y [escritorio anterior](../../output/e06/home-1280.png). También se conservaron capturas de ambas rutas a 390/1920 y mediciones JSON de carga en output/e065/after. La geometría DOM respalda las capturas; no se ejecutó comparación pixel a pixel.

## Aislamiento, riesgos y limitaciones

Runners con allowlist del entorno, valores sintéticos DB/Auth en loopback puerto 9, cloud/preset ficticios y mensajería deshabilitada. No se leyeron ni copiaron credenciales o archivos .env. Prisma muestra su mensaje automático de dotenv con cero variables: la copia no contiene .env. Generate solo crea cliente; no ejecuta migraciones de negocio. La prueba histórica de SQL de reservas corre únicamente en PGlite efímero, sin tocar bases reales.

Servidor responsive: guard Node existente bloquea transportes salientes y restringe rutas entrantes. Preflight verifica seis transportes y 85 hashes; probes devuelven 451 para API de sesión, optimizador y admin, y 200 para portada. El registro contiene instalación del guard y tres denegaciones de probes, sin intento de egreso durante E06. No es firewall del sistema operativo.

Regresión UI anterior: servidor dev aislado con fixtures, APIs/proveedores simulados e interceptación de destinos externos en navegador. La excepción local POST /api/sesion solo genera cookie invitada con crypto, sin consulta DB. Google Fonts produce avisos de descarga fallida/fallback en dev: limita fidelidad tipográfica de esa suite. Las mediciones visuales E06 usan el build y fuentes locales cargadas. El build reutiliza caché existente; no certifica ejecución desde caché vacía ni integración remota.

Incidencias de herramientas: consulta Win32_Process por CIM denegada; se detuvo únicamente el PID propio conocido del registro del guard. Una lectura auxiliar JSON con encoding Windows falló y se repitió en UTF-8; no alteró tests ni evidencias. Una búsqueda rg con glob Windows no expandido se repitió con -g. No se relajaron verificaciones por estas incidencias.

Sin npm audit, instalaciones, servicios de negocio reales, migraciones remotas, cron real, mensajes, uploads reales, Lighthouse productivo, commit/push/deploy. Contenido arbitrario puede superar la reserva mínima; navegadores adicionales, dispositivos físicos y proveedores reales no están certificados. Se preserva la decisión previa de separación de entornos pospuesta.

## Pendientes y próximos pasos

E02 no iniciada: variantes de imagen por ancho/DPR, tamaños/srcset, política y presupuesto de zoom, nitidez y bytes con imágenes representativas; la grilla corregida queda como base. E05 no iniciada: accesibilidad y gestión integral del modal descritas arriba. Validaciones externas SEC01/Cloudinary y publicación requieren alcance/autorización propios.

Finalizar E06.5 y detenerse. No iniciar E02, E05 ni publicar automáticamente.
