> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E00 — Evidencia Playwright

Generado desde las 24 navegaciones conservadas. Unidades ms y bytes. Estadísticas: mínimo / mediana / máximo; NM no significa cero.

Chrome 155.0.8059.85, Playwright 1.64.1, Windows, CPU i7-1165G7 (8 hilos), RAM 12.56 GB. Red CDP 1600/750 kbit/s, latencia 150 ms y CPU ×4 en ambos tamaños. Desktop 1365×900 DPR 1; mobile 390×844 DPR 2. Caché fría: contexto nuevo; caliente: mismo contexto después del recorrido y about:blank. Tres pares por ruta, secuenciales, pausa 30 s entre pares. Ventana inicial fija de 10 s. Sin extensiones del perfil personal; headless. Commit local 8466df0; commit desplegado desconocido.

Intercepción de seguridad activa: bloquea prefetch de /carrito y cualquier solicitud fuera de la lista inspeccionada. POST /api/sesion solamente establece cookie efímera propia sin escritura DB. No HAR, cookies, cabeceras ni cuerpos privados exportados. No pruebas autenticadas ni compras. Las URLs de imágenes son alias hash.

## Corridas originales

| Perfil | Ruta | Corrida | Caché | Cards | Primera tarjeta visible | Primera imagen visible | LCP (elemento) | CLS | Solicitudes | Bytes completos | Estado catálogo |
|---|---|---:|---|---:|---:|---:|---|---:|---:|---:|---|
| desktop | / | 1 | cold | 6 | None | 6108.5 | 6192 IMG | 0.00185 | 47 | 468944 | completo |
| desktop | / | 1 | warm | 6 | None | 2509.4 | 2560 IMG | 0.00000 | 47 | 3661 | completo |
| desktop | / | 2 | cold | 6 | None | 6385.8 | 6404 IMG | 0.00410 | 47 | 468934 | completo |
| desktop | / | 2 | warm | 6 | None | 3684.1 | 3736 IMG | 0.00000 | 47 | 4946 | completo |
| desktop | / | 3 | cold | 6 | None | 7096.2 | 7116 IMG | 0.00410 | 47 | 468928 | completo |
| desktop | / | 3 | warm | 6 | None | 2305.9 | 2376 IMG | 0.00000 | 47 | 3680 | completo |
| desktop | /accesorios | 1 | cold | 0 | None | None | 2224 H2 | 0.07667 | 39 | 402093 | completo |
| desktop | /accesorios | 1 | warm | 0 | None | None | 2116 H2 | 0.07667 | 41 | 29932 | completo |
| desktop | /accesorios | 2 | cold | 0 | None | None | 1744 H2 | 0.07667 | 41 | 430418 | completo |
| desktop | /accesorios | 2 | warm | 0 | None | None | 528 H2 | 0.00000 | 41 | 1371 | incompleto a 10 s |
| desktop | /accesorios | 3 | cold | 0 | None | None | NM | 0.00000 | 16 | 34033 | incompleto a 10 s |
| desktop | /accesorios | 3 | warm | 0 | None | None | 9956 H2 | 0.00000 | 16 | 89 | incompleto a 10 s |
| mobile | / | 1 | cold | 6 | 6364.8 | 7181.4 | 2184 H2 | 0.01389 | 32 | 437883 | completo |
| mobile | / | 1 | warm | 6 | 2479.2 | 2479.2 | 448 H2 | 0.00000 | 32 | 3125 | completo |
| mobile | / | 2 | cold | 6 | 3893.4 | 4360 | 1264 H2 | 0.01389 | 32 | 437808 | completo |
| mobile | / | 2 | warm | 6 | 1414.2 | 1414.2 | 316 H2 | 0.00000 | 32 | 3089 | completo |
| mobile | / | 3 | cold | 6 | 4076.4 | 4642.9 | 1544 H2 | 0.01389 | 32 | 438012 | completo |
| mobile | / | 3 | warm | 6 | 2705.2 | 2705.2 | 476 H2 | 0.00000 | 32 | 3062 | completo |
| mobile | /accesorios | 1 | cold | 0 | None | None | 1636 H2 | 0.08175 | 26 | 399513 | completo |
| mobile | /accesorios | 1 | warm | 0 | None | None | 472 H2 | 0.08175 | 26 | 878 | completo |
| mobile | /accesorios | 2 | cold | 0 | None | None | 2684 H2 | 0.08175 | 26 | 399519 | completo |
| mobile | /accesorios | 2 | warm | 0 | None | None | 588 H2 | 0.08175 | 26 | 858 | completo |
| mobile | /accesorios | 3 | cold | 0 | None | None | 3036 H2 | 0.08175 | 26 | 399480 | completo |
| mobile | /accesorios | 3 | warm | 0 | None | None | 312 H2 | 0.08175 | 26 | 871 | completo |

Bytes: encodedDataLength de solicitudes terminadas; cero en caché no equivale a ausencia de recursos. Los intentos bloqueados cuentan como solicitudes. null significa no observado en la ventana. Cero tarjetas en accesorios solo se interpreta como vacío cuando la API terminó; no inferir vacío de las tres cargas desktop incompletas.

## Estadísticas de portada

| Perfil/caché | Métrica | Mín / mediana / máx |
|---|---|---|
| desktop/cold | tarjeta insertada DOM | 4858.6 / 5635.8 / 5946.3 (n=3) |
| desktop/cold | tarjeta visible | NM |
| desktop/cold | imagen visible | 6108.5 / 6385.8 / 7096.2 (n=3) |
| desktop/cold | TTFB navegación | 729.5 / 1042.0 / 1425.7 (n=3) |
| desktop/cold | LCP observado | 6192.0 / 6404.0 / 7116.0 (n=3) |
| desktop/cold | bytes iniciales | 468928.0 / 468934.0 / 468944.0 (n=3) |
| desktop/cold | ejecución JS CDP | 658.8 / 801.7 / 862.0 (n=3) |
| desktop/cold | modal visible | 202.6 / 203.7 / 236.8 (n=3) |
| desktop/cold | imagen modal lista | 530.6 / 576.7 / 578.8 (n=3) |
| desktop/cold | imagen zoom lista | 340.9 / 495.8 / 548.2 (n=3) |
| desktop/warm | tarjeta insertada DOM | 2305.9 / 2509.4 / 3684.1 (n=3) |
| desktop/warm | tarjeta visible | NM |
| desktop/warm | imagen visible | 2305.9 / 2509.4 / 3684.1 (n=3) |
| desktop/warm | TTFB navegación | 74.1 / 219.8 / 257.6 (n=3) |
| desktop/warm | LCP observado | 2376.0 / 2560.0 / 3736.0 (n=3) |
| desktop/warm | bytes iniciales | 3661.0 / 3680.0 / 4946.0 (n=3) |
| desktop/warm | ejecución JS CDP | 858.0 / 913.7 / 921.4 (n=3) |
| desktop/warm | modal visible | 108.3 / 111.1 / 141.0 (n=3) |
| desktop/warm | imagen modal lista | 149.6 / 162.3 / 183.8 (n=3) |
| desktop/warm | imagen zoom lista | 97.3 / 119.8 / 155.0 (n=3) |
| mobile/cold | tarjeta insertada DOM | 3893.4 / 4076.4 / 6364.8 (n=3) |
| mobile/cold | tarjeta visible | 3893.4 / 4076.4 / 6364.8 (n=3) |
| mobile/cold | imagen visible | 4360.0 / 4642.9 / 7181.4 (n=3) |
| mobile/cold | TTFB navegación | 253.0 / 324.9 / 506.7 (n=3) |
| mobile/cold | LCP observado | 1264.0 / 1544.0 / 2184.0 (n=3) |
| mobile/cold | bytes iniciales | 437808.0 / 437883.0 / 438012.0 (n=3) |
| mobile/cold | ejecución JS CDP | 482.9 / 625.6 / 643.3 (n=3) |
| mobile/cold | modal visible | 190.2 / 207.2 / 218.8 (n=3) |
| mobile/cold | imagen modal lista | 440.5 / 1095.4 / 1299.2 (n=3) |
| mobile/cold | imagen zoom lista | 314.6 / 329.6 / 418.5 (n=3) |
| mobile/warm | tarjeta insertada DOM | 1414.2 / 2479.2 / 2705.2 (n=3) |
| mobile/warm | tarjeta visible | 1414.2 / 2479.2 / 2705.2 (n=3) |
| mobile/warm | imagen visible | 1414.2 / 2479.2 / 2705.2 (n=3) |
| mobile/warm | TTFB navegación | 117.0 / 209.6 / 263.8 (n=3) |
| mobile/warm | LCP observado | 316.0 / 448.0 / 476.0 (n=3) |
| mobile/warm | bytes iniciales | 3062.0 / 3089.0 / 3125.0 (n=3) |
| mobile/warm | ejecución JS CDP | 528.4 / 607.7 / 709.0 (n=3) |
| mobile/warm | modal visible | 90.8 / 93.9 / 100.2 (n=3) |
| mobile/warm | imagen modal lista | 129.8 / 132.4 / 150.8 (n=3) |
| mobile/warm | imagen zoom lista | 97.4 / 105.7 / 130.4 (n=3) |

Visibilidad es un proxy comprobado en requestAnimationFrame con geometría e imagen complete/naturalWidth, no timestamp exacto de pintura. El detector de tarjeta visible observa h3: en escritorio el título queda bajo el pliegue por las imágenes de 600 px; NM no significa que la foto sea invisible. Usar imagen visible para presencia visual y DOM para inserción de tarjeta, sin confundir ambas. Interacciones incluyen automatización y dos frames de espera. No son INP, RUM ni percentiles de usuarios. CPU ×4 también en escritorio: no comparar directamente con Lighthouse desktop.

## Solicitudes API iniciales

| Perfil/caché/ruta | Solicitud | Inicio | Espera TTFB | Total | Estado |
|---|---|---|---|---|---|
| desktop/cold// | `/api/carrito/count` | 3867.7 / 4352.3 / 4628.3 (n=3) | 733.7 / 950.4 / 964.5 (n=3) | 755.2 / 976.5 / 976.6 (n=3) | {'200': 3} |
| desktop/cold// | `/api/configuracion/categorias` | 3352.4 / 3724.8 / 4075.5 (n=3) | 752.0 / 1363.0 / 1818.9 (n=3) | 772.4 / 1382.2 / 1831.0 (n=3) | {'200': 3} |
| desktop/cold// | `/api/productos/publico?page=1&limit=6&categoria=fimu` | 3865.9 / 4349.7 / 4625.1 (n=3) | 822.1 / 917.3 / 1278.6 (n=3) | 934.8 / 1271.5 / 1302.0 (n=3) | {'200': 3} |
| desktop/cold// | `/api/sesion` | 3349.6 / 3721.0 / 4071.7 (n=3) | 483.1 / 528.8 / 573.6 (n=3) | 503.4 / 539.3 / 594.3 (n=3) | {'200': 3} |
| desktop/cold//accesorios | `/api/productos/publico?page=1&limit=6&categoria=accesorios` | 3981.1 / 5468.4 / 6955.8 (n=2) | 843.0 / 1326.1 / 1809.1 (n=2) | 859.7 / 1352.6 / 1845.6 (n=2) | {'200': 2} |
| desktop/cold//accesorios | `/api/sesion` | 3504.5 / 4844.9 / 6185.3 (n=2) | 442.4 / 566.6 / 690.8 (n=2) | 460.1 / 590.3 / 720.5 (n=2) | {'200': 2} |
| desktop/warm// | `/api/carrito/count` | 1006.1 / 1200.1 / 1336.5 (n=3) | 811.3 / 1425.2 / 1888.6 (n=3) | 835.4 / 1469.6 / 1905.6 (n=3) | {'200': 3} |
| desktop/warm// | `/api/configuracion/categorias` | 414.4 / 536.5 / 622.2 (n=3) | 817.2 / 895.4 / 2601.4 (n=3) | 842.6 / 913.5 / 2619.6 (n=3) | {'200': 3} |
| desktop/warm// | `/api/productos/publico?page=1&limit=6&categoria=fimu` | 1004.1 / 1196.6 / 1333.9 (n=3) | 1064.9 / 1427.9 / 2312.7 (n=3) | 1101.7 / 1471.0 / 2327.4 (n=3) | {'200': 3} |
| desktop/warm// | `/api/sesion` | 407.1 / 529.3 / 617.0 (n=3) | 571.3 / 631.7 / 694.7 (n=3) | 585.1 / 654.4 / 709.8 (n=3) | {'200': 3} |
| desktop/warm//accesorios | `/api/productos/publico?page=1&limit=6&categoria=accesorios` | 1273.3 / 2624.3 / 3975.4 (n=2) | 1329.5 / 1329.5 / 1329.5 (n=1) | 1364.4 / 1364.4 / 1364.4 (n=1) | {'200': 1, 'pendiente': 1} |
| desktop/warm//accesorios | `/api/sesion` | 715.9 / 1589.0 / 2462.1 (n=2) | 509.4 / 966.0 / 1422.6 (n=2) | 529.1 / 992.5 / 1455.8 (n=2) | {'200': 2} |
| mobile/cold// | `/api/carrito/count` | 3174.8 / 3177.9 / 4447.5 (n=3) | 601.5 / 704.5 / 1879.5 (n=3) | 618.6 / 721.5 / 1899.4 (n=3) | {'200': 3} |
| mobile/cold// | `/api/configuracion/categorias` | 2850.7 / 2873.8 / 4119.6 (n=3) | 601.7 / 799.8 / 1011.0 (n=3) | 622.6 / 821.9 / 1034.1 (n=3) | {'200': 3} |
| mobile/cold// | `/api/productos/publico?page=1&limit=6&categoria=fimu` | 3172.8 / 3175.8 / 4445.9 (n=3) | 690.9 / 865.2 / 1094.7 (n=3) | 711.3 / 880.8 / 1115.9 (n=3) | {'200': 3} |
| mobile/cold// | `/api/sesion` | 2847.3 / 2871.0 / 4114.6 (n=3) | 272.8 / 298.7 / 300.6 (n=3) | 292.4 / 321.4 / 323.6 (n=3) | {'200': 3} |
| mobile/cold//accesorios | `/api/productos/publico?page=1&limit=6&categoria=accesorios` | 4785.6 / 4792.6 / 5281.1 (n=3) | 735.4 / 1261.6 / 1584.7 (n=3) | 746.8 / 1291.2 / 1599.7 (n=3) | {'200': 3} |
| mobile/cold//accesorios | `/api/sesion` | 4169.7 / 4434.1 / 4494.2 (n=3) | 325.2 / 601.4 / 748.5 (n=3) | 345.6 / 615.2 / 762.4 (n=3) | {'200': 3} |
| mobile/warm// | `/api/carrito/count` | 691.5 / 1003.9 / 1471.2 (n=3) | 541.8 / 831.2 / 1196.4 (n=3) | 564.1 / 854.9 / 1215.8 (n=3) | {'200': 3} |
| mobile/warm// | `/api/configuracion/categorias` | 396.1 / 598.0 / 630.4 (n=3) | 574.8 / 688.3 / 1041.9 (n=3) | 591.0 / 708.7 / 1076.1 (n=3) | {'200': 3} |
| mobile/warm// | `/api/productos/publico?page=1&limit=6&categoria=fimu` | 689.9 / 1001.2 / 1469.6 (n=3) | 691.9 / 1194.9 / 1333.6 (n=3) | 712.1 / 1214.6 / 1460.6 (n=3) | {'200': 3} |
| mobile/warm// | `/api/sesion` | 393.6 / 592.2 / 625.5 (n=3) | 266.8 / 373.9 / 814.1 (n=3) | 285.4 / 398.5 / 833.6 (n=3) | {'200': 3} |
| mobile/warm//accesorios | `/api/productos/publico?page=1&limit=6&categoria=accesorios` | 646.7 / 1091.8 / 1260.0 (n=3) | 719.5 / 945.0 / 1089.0 (n=3) | 737.8 / 956.9 / 1698.5 (n=3) | {'200': 3} |
| mobile/warm//accesorios | `/api/sesion` | 364.4 / 662.2 / 687.5 (n=3) | 261.2 / 340.6 / 393.9 (n=3) | 274.4 / 417.0 / 561.2 (n=3) | {'200': 3} |

TTFB API es receiveHeadersStart−sendEnd de CDP; no es solo duración de DB/servidor. Solicitudes con n<3 no ofrecen una mediana reproducible de tres corridas. Initiator script y tiempos de cada solicitud en JSON de origen.

## Scroll, imágenes y errores

- desktop: grilla 600px 600px; seis tarjetas iniciales; scroll [(6, 10), (6, 10), (6, 10), (6, 10), (6, 10), (6, 10)]; nodos DOM [(113, 143), (113, 143), (113, 143), (113, 143), (113, 143), (113, 143)].
- desktop: imágenes iniciales cargadas 6, fuera del viewport 4. Primera imagen natural 299×400; caja 600×600; srcset=False. object-fit:contain conserva proporción: caja no equivale a píxeles efectivos de foto.
- desktop: pausas rAF >50 ms durante scroll por corrida: [1, 0, 0, 0, 0, 0]; duración máxima 0.0 / 0.0 / 66.7 (n=6). Es indicio de jank bajo instrumentación, no conteo de renders React.
- mobile: grilla 171px 171px; seis tarjetas iniciales; scroll [(6, 10), (6, 10), (6, 10), (6, 10), (6, 10), (6, 10)]; nodos DOM [(110, 140), (110, 140), (110, 140), (110, 140), (110, 140), (110, 140)].
- mobile: imágenes iniciales cargadas 6, fuera del viewport 2. Primera imagen natural 299×400; caja 171×171; srcset=False. object-fit:contain conserva proporción: caja no equivale a píxeles efectivos de foto.
- mobile: pausas rAF >50 ms durante scroll por corrida: [0, 0, 0, 0, 0, 0]; duración máxima 0.0 / 0.0 / 0.0 (n=6). Es indicio de jank bajo instrumentación, no conteo de renders React.
- Excepciones de página: 0; HTTP >=400: [].
- Consola (incluye bloqueo intencional): `{'Failed to load resource: net::ERR_BLOCKED_BY_CLIENT.Inspector': 22}`.
- Nueva sesión y contador al abrir/cerrar modal observables en network. Polling de detalle cada 10 s por código, con cleanup; no inferir fuga de memoria de una sola pasada o de JSHeapUsedSize. No evidencia actual que justifique virtualizar 10 tarjetas.

## Accesibilidad y navegación

### desktop

CSS compilado: {'mdGrid3': False, 'lgGrid4': False}. Grilla: 600px 600px.
Foco al abrir: {'tag': 'BODY', 'inModal': False}; roles dialog: 0; Escape modal/zoom: False/False; scroll fondo: 521 px; foco al cerrar: {'tag': 'BODY', 'insideCard': False}.
Cambio a segunda imagen: 1583.800000011921 ms, una sola observación; no baseline de tres repeticiones. Desktop coincidió con validaciones locales: no atribuir todo al sitio. Historial atrás/adelante: {'route': '/', 'cards': 0} / {'route': '/accesorios', 'cards': 0}; observación 1.5 s insuficiente para validar recuperación del catálogo.

| Estado | Regla axe | Impacto | Elementos |
|---|---|---|---|
| home | link-name | serious | `['a[href$="carrito"]']` |
| modal | link-name | serious | `['a[href$="carrito"]']` |
| modal | region | moderate | `['.sticky > h2']; ['.h-80']; ['.top-4']; ['.p-6 > div:nth-child(1)']; ['.p-6 > .justify-between.flex.items-center']` |
| modal | target-size | serious | `['button[aria-label="Ir a imagen 3"]']; ['button[aria-label="Ir a imagen 4"]']; ['button[aria-label="Ir a imagen 5"]']; ['button[aria-label="Ir a imagen 6"]']` |
| zoom | link-name | serious | `['a[href$="carrito"]']` |
| zoom | region | moderate | `['.font-semibold']; ['.h-full']; ['.bottom-4']` |
| zoom | target-size | serious | `['button[aria-label="Ir a imagen 3"]']; ['button[aria-label="Ir a imagen 4"]']; ['button[aria-label="Ir a imagen 5"]']; ['button[aria-label="Ir a imagen 6"]']` |
| accessories | link-name | serious | `['.relative']` |

No fallos automatizados de alt, jerarquía o etiquetas de formulario en estos estados no certifica todas las rutas. El contraste mobile corresponde a badges de tarjetas 9–10 del fondo, no al texto del modal; axe no excluyó ese fondo porque no está marcado inert/aria-modal.

### mobile

CSS compilado: {'mdGrid3': False, 'lgGrid4': False}. Grilla: 171px 171px.
Foco al abrir: {'tag': 'BODY', 'inModal': False}; roles dialog: 0; Escape modal/zoom: False/False; scroll fondo: 600 px; foco al cerrar: {'tag': 'BODY', 'insideCard': False}.
Cambio a segunda imagen: 10535.5 ms, una sola observación; no baseline de tres repeticiones. Desktop coincidió con validaciones locales: no atribuir todo al sitio. Historial atrás/adelante: {'route': '/', 'cards': 0} / {'route': '/accesorios', 'cards': 0}; observación 1.5 s insuficiente para validar recuperación del catálogo.

| Estado | Regla axe | Impacto | Elementos |
|---|---|---|---|
| home | link-name | serious | `['a[href$="carrito"]']` |
| modal | color-contrast | serious | `['.overflow-hidden.hover\\:opacity-80.duration-300:nth-child(9) > .p-4.bg-white > .mb-3.justify-between.flex > .text-xs.px-3.py-1']; ['.overflow-hidden.hover\\:opacity-80.duration-300:nth-child(10) > .p-4.bg-white > .mb-3.justify-between.flex > .text-xs.px-3.py-1']` |
| modal | link-name | serious | `['a[href$="carrito"]']` |
| modal | region | moderate | `['.sticky > h2']; ['.h-80']; ['.top-4']; ['.p-6 > div:nth-child(1)']; ['.p-6 > .justify-between.flex.items-center']` |
| modal | target-size | serious | `['button[aria-label="Ir a imagen 3"]']; ['button[aria-label="Ir a imagen 4"]']; ['button[aria-label="Ir a imagen 5"]']; ['button[aria-label="Ir a imagen 6"]']` |
| zoom | color-contrast | serious | `['.overflow-hidden.hover\\:opacity-80.transition-opacity:nth-child(9) > .p-4.bg-white > .mb-3.justify-between.flex > .text-xs.px-3.py-1']; ['.overflow-hidden.hover\\:opacity-80.transition-opacity:nth-child(10) > .p-4.bg-white > .mb-3.justify-between.flex > .text-xs.px-3.py-1']` |
| zoom | link-name | serious | `['a[href$="carrito"]']` |
| zoom | region | moderate | `['.font-semibold']; ['.h-full']; ['.bottom-4']` |
| zoom | target-size | serious | `['button[aria-label="Ir a imagen 3"]']; ['button[aria-label="Ir a imagen 4"]']; ['button[aria-label="Ir a imagen 5"]']` |
| accessories | link-name | serious | `['.relative']` |

No fallos automatizados de alt, jerarquía o etiquetas de formulario en estos estados no certifica todas las rutas. El contraste mobile corresponde a badges de tarjetas 9–10 del fondo, no al texto del modal; axe no excluyó ese fondo porque no está marcado inert/aria-modal.

## Escenarios con APIs simuladas

Todas las rutas /api/* se respondieron localmente; nombres SYNTHETIC y sin DB. La carga de HTML/JS sigue usando el sitio publicado. Esperas fijas son ventanas de observación, no latencia exacta de categoría.

| Escenario | Cards iniciales | Primer producto | Calls | Evidencia |
|---|---:|---:|---:|---|
| normal | 6 | 30089.5 | 9 | ['SYNTHETIC PERCHERO 1-0', 'SYNTHETIC PERCHERO 1-1', 'SYNTHETIC PERCHERO 1-2', 'SYNTHETIC PERCHERO 1-3', 'SYNTHETIC PERCHERO 1-4', 'SYNTHETIC PERCHERO 1-5', 'SYNTHETIC PERCHERO 2-0', 'SYNTHETIC PERCHERO 2-1', 'SYNTHETIC PERCHERO 2-2', 'SYNTHETIC PERCHERO 2-3', 'SYNTHETIC PERCHERO 2-4', 'SYNTHETIC PERCHERO 2-5'] |
| race | 6 | 23319.2 | 9 | ['SYNTHETIC PERCHERO 1-0', 'SYNTHETIC PERCHERO 1-1', 'SYNTHETIC PERCHERO 1-2', 'SYNTHETIC PERCHERO 1-3', 'SYNTHETIC PERCHERO 1-4', 'SYNTHETIC PERCHERO 1-5', 'SYNTHETIC PERCHERO 2-0', 'SYNTHETIC PERCHERO 2-1', 'SYNTHETIC PERCHERO 2-2', 'SYNTHETIC PERCHERO 2-3', 'SYNTHETIC PERCHERO 2-4', 'SYNTHETIC PERCHERO 2-5'] |
| empty | 0 | None | 4 | - banner:   - link "Fimu Vintage":     - /url: /     - heading "Fimu Vintage" [level=1]   - link:     - /url: /carrito     - img   - button "Menú":     - img - main:   - heading "Tienda de ropa vintage, retro y segunda m |
| session-fails | 0 | None | 2 | - banner:   - link "Fimu Vintage":     - /url: /     - heading "Fimu Vintage" [level=1]   - link:     - /url: /carrito     - img   - button "Menú":     - img - main:   - heading "Tienda de ropa vintage, retro y segunda m |
| products-fails | 0 | None | 284 | - banner:   - link "Fimu Vintage":     - /url: /     - heading "Fimu Vintage" [level=1]   - link:     - /url: /carrito     - img   - button "Menú":     - img - main:   - heading "Tienda de ropa vintage, retro y segunda m |
| count-rejects | 6 | 4225.3 | 5 | - banner:   - link "Fimu Vintage":     - /url: /     - heading "Fimu Vintage" [level=1]   - link:     - /url: /carrito     - img   - button "Menú":     - img - main:   - heading "Tienda de ropa vintage, retro y segunda m |
| count-delayed | 6 | 6270.9 | 4 | - banner:   - link "Fimu Vintage":     - /url: /     - heading "Fimu Vintage" [level=1]   - link:     - /url: /carrito     - img   - button "Menú":     - img - main:   - heading "Tienda de ropa vintage, retro y segunda m |

## Artefactos

- [Desktop JSON](../../../output/playwright/e00-measure-desktop.json), [mobile JSON](../../../output/playwright/e00-measure-mobile.json).
- [Axe, teclado y snapshots](../../../output/playwright/e00-accessibility.json), [mocks](../../../output/playwright/e00-mocked-scenarios.json).
- Capturas `output/playwright/e00-{desktop,mobile}-{home,modal,zoom}.png`, solo catálogo público.
