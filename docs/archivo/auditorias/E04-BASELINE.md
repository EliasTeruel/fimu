> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# E04.2-A — Baseline JavaScript: bloqueada antes de ejecución

Fecha: 27/10/2026 · America/Cayenne. **Estado: bloqueada.** Preparación documental y checkpoint realizados; baseline, runner ejecutable, fixtures E04, build y mediciones pendientes. No se inició E04.2-B, E04.3 ni E05.

## Resultado y condición de parada

La solicitud exige detenerse antes de build, servidor o navegador si no se demuestra el aislamiento. No se pudo verificar una frontera de red que cubra procesos hijos, motores nativos y navegador, incluso ante fallo de mocks. Por ello se ejecutaron **cero builds, cero servidores y cero navegadores**. No hay muestras ni medianas; los valores ausentes no equivalen a cero bytes, cero errores o cero milisegundos.

No se leyó ni modificó ningún `.env`. No se ejecutaron Prisma, SQL, migraciones, seeds, proveedores, instalaciones, auditoría npm, suites generales, commit, push o deploy. Código funcional y configuración productiva intactos.

## Evidencia de aislamiento revisada

| Evidencia | Observación | Consecuencia |
|---|---|---|
| `package.json`, script build | `prisma generate && next build` | No usar `npm run build` para esta etapa. La futura ejecución debe invocar Next directamente en copia aislada. |
| `prisma.config.ts` | Importa dotenv y llama `config()` | No ejecutarlo ni incorporarlo al lanzador; no confiar en variables sintéticas para impedir su lectura automática. |
| `next.config.ts` | Permite distDir separado; fuentes locales en layout | Un distDir diferente no aísla `.env`, red ni dependencias servidor. |
| `e06-network-guard.cjs` | Sustituye fetch, net, TLS, HTTP, DNS y dgram de Node; limita rutas entrantes | Defensa adicional JavaScript; no prueba bloqueo de motores nativos, Chrome o procesos que no hereden el preload. |
| `e021-build-guard.cjs` | Excepción de IPC loopback y ruta fijada a copia SEC01 | No reutilizable sin adaptación y pruebas. Tampoco crea frontera de red del sistema operativo. |
| `validate-isolated.cjs` / `build-isolated.cjs` | Copias filtradas y entorno sintético; algunas ramas ejecutan npm build/generación y copian configuración Prisma | No ejecutados. No reutilizados como garantía de E04. |
| Docker | No resuelto en PATH; ejecutable ausente en ruta habitual comprobada | No hay contenedor aislado disponible demostrado. No se instaló ni inició Docker. |
| Windows Firewall | `Get-NetFirewallProfile`: acceso denegado, HRESULT `0x80041003` | No se pudo inspeccionar la política efectiva. No se cambiaron reglas globales ni se pidió elevación. |
| WSL | `wsl --list --quiet` devolvió ayuda | No se verificó una distribución utilizable. No equivale a afirmar que no exista ninguna. |

La restricción de red declarada por el entorno de herramientas no aporta aquí una atestación del bloqueo de cada proceso nativo y navegador que se lanzaría. No se probaron conexiones contra proveedores reales. El bloqueo es una limitación del laboratorio, **no una vulnerabilidad confirmada de la aplicación**.

Cadena relevante contrastada: layout → AuthProvider → Supabase cliente; middleware → Supabase servidor → getUser; catálogo/categorías/detalle/carrito → Prisma; sesión → api-identity → Supabase/Prisma. `lib/prisma.ts` construye PrismaClient al importar. ProductoModal lee detalle, identidad y carrito; las URLs de imágenes pueden alcanzar Cloudinary. Interceptar fetch del navegador no cubre esas rutas servidor. La futura simulación debe responder antes de despachar las APIs reales y mantener denegación por defecto ante mocks desconocidos.

## Checkpoint y condiciones

- [Checkpoint E04.2-A](../../../output/e042a/checkpoint-20261027/manifest.json): 142 archivos copiados y verificados SHA-256, estado Git previo completo y HEAD. Incluye fuentes app/lib/tests/public, configuración y documentos/guards relevantes. Es el árbol local con cambios existentes, no una restauración desde HEAD.
- Referencias preservadas: `output/e024/resume-4/source-checkpoint.json` y nueve archivos de `output/e033/checkpoint-20261027`; diez huellas registradas sin modificar esos artefactos.
- [Preflight](../../../output/e042a/preflight.json): versiones instaladas y comprobaciones locales. Next 16.4.3, React/React DOM 19.2.0, Prisma Client 6.19.3, Playwright 1.64.1, Temporal 0.5.1, TypeScript 5.9.3 y ESLint 9.39.1.
- Chrome existe en `C:/Program Files (x86)/Google/Chrome/Application/chrome.exe`, versión de archivo 155.0.8059.85. No lanzado; no se comprobó compatibilidad CDP. Chromium 1248 no está en las dos rutas por defecto comprobadas; no se infiere ausencia en toda la máquina.
- [Protocolo pendiente](../../../output/e042a/protocol.json): condiciones propuestas para repetir A/B. No es un runner validado ni certifica reproducibilidad ya lograda.

## Escenarios

En todas las tablas: **NM = no medido por bloqueo previo a ejecución**. Corridas realizadas: 0; objetivo posterior: al menos 3 por escenario y ruta aplicable, conservando observaciones individuales.

### A — Portada inicial `/`

| JS solicitado / transferido | Comprimidos / chunks | Primera apertura | CPU/main thread | Caché | Errores | Limitación |
|---|---|---|---|---|---|---|
| NM / NM | NM / NM | No aplica | NM | Fría planificada | NM | Sin build ni navegador |

### B — Accesorios inicial `/accesorios`

| JS solicitado / transferido | Comprimidos / chunks | Primera apertura | CPU/main thread | Caché | Errores | Limitación |
|---|---|---|---|---|---|---|
| NM / NM | NM / NM | No aplica | NM | Fría planificada | NM | Sin build ni navegador |

### C — Primera apertura, ambas rutas

| JS solicitado / transferido | Comprimidos / chunks | Primera apertura | CPU/main thread | Caché | Errores | Limitación |
|---|---|---|---|---|---|---|
| NM / NM | NM / NM | NM | NM | Posterior a carga inicial fría | NM | Solicitudes adicionales y criterio interactivo sin validar |

### D — Reapertura, ambas rutas

| JS solicitado / transferido | Comprimidos / chunks | Tiempo de reapertura | CPU/main thread | Caché | Errores | Limitación |
|---|---|---|---|---|---|---|
| NM / NM | NM / NM | NM | NM | Mismo contexto que C, caliente | NM | Muestra emparejada, no independiente de C |

### E — Navegación y prefetch normal

| JS solicitado / transferido | Comprimidos / chunks | Primera apertura | CPU/main thread | Caché | Errores | Limitación |
|---|---|---|---|---|---|---|
| NM / NM | NM / NM | NM | NM | Contexto frío propio y navegación posterior caliente | NM | Prefetch no observado ni desactivado |

[metrics.json](../../../output/e042a/metrics.json) conserva arrays vacíos y medianas null de forma explícita. No se reutilizaron métricas de builds E02/SEC01 como baseline actual.

## Temporal: observación e hipótesis

**Observado en fuentes:** portada y accesorios importan ProductoModal estáticamente; éste importa ReservaClock → reserva-policy → Temporal. Carrito, ventas y componentes de política también alcanzan esa dependencia. No se generaron chunks actuales: **no se confirmó Temporal en una descarga inicial o diferida**. La atribución exclusiva a ProductoModal no está justificada. Debe contrastarse el mapa de módulos emitidos con recursos realmente solicitados y con prefetch; buscar una cadena de texto minificada por sí solo no basta. No hay estimación cuantitativa ni ganancia declarada.

## Hallazgos y remediación

| Prioridad | Impacto / evidencia | Remediación | Esfuerzo / validación |
|---|---|---|---|
| P1, bloqueo de tarea | Aislamiento nativo no demostrado; guards y consultas anteriores | Disponer de un laboratorio con egress bloqueado por SO/VM/contenedor para todo el árbol de procesos; dependencias/navegador ya disponibles offline | Medio; inspeccionar frontera y probar denegación con destino de prueba controlado, incluyendo proceso nativo y fallo de mock, sin contactar proveedores |
| P2, comparabilidad | Fixtures con routing de Playwright desactivan caché HTTP, según cierre E02 | Preferir servidor/proxy sintético local con allowlist y respuestas API, sin routing del contexto; mantener firewall independiente | Medio; comprobar caché caliente y bytes mediante CDP, sin afirmar que reapertura equivale a caché HTTP caliente |
| P2, aceptación incompleta | Sin runner ejecutable, fixtures E04, build ni muestras | Implementar y probar runner dentro del laboratorio validado, ejecutar A antes de modificar modal | Medio; tres corridas, manifiestos, trazas, errores y medianas calculadas de muestras válidas |

## Verificación y siguiente paso

Solo verificación documental, JSON, copias y huellas. [verification.json](../../../output/e042a/verification.json) registra integridad final. [Comandos](../../../output/e042a/commands.md) diferencia acciones ejecutadas de acciones pendientes. Lint/typecheck/tests de aplicación no ejecutados: no hubo cambios de código y la solicitud excluye suites ajenas a E04. Build no ejecutado por la condición de aislamiento. No existen tests del runner porque no se implementó un runner ejecutable.

Aceptación: aislamiento de ejecución **pendiente**; evidencia de build/navegador **pendiente**; escenarios medidos **pendiente**; versiones locales **registradas**, condiciones de ejecución **propuestas**; chunks **pendientes**; procedimiento A/B **diseñado, no validado**. No declarar E04.2-A completada.

Próximo paso: resolver el laboratorio aislado y terminar E04.2-A con el protocolo propuesto. **No comenzar E04.2-B** hasta disponer de baseline válida; luego usar idénticos fixtures, navegador fijado, resolución, red, CPU, prefetch y criterio interactivo. Detener esta etapa aquí.
