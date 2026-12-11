> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# Laboratorio FIMU — Docker + PostgreSQL aislado

## Revisión vigente — 02/12/2026

**E03.4-C completada:** 600 muestras finales y 68 planes, SQL/Prisma equivalentes; [informe](../../audits/E034-RENDIMIENTO-20261201.md). **E04 baseline y limpieza de logs validados:** 166 pruebas, doce corridas finales y lint/TypeScript/build aprobados; [informe](../../audits/E04-DOCKER-20261202.md). La carga diferida se descartó por regresión en accesorios; imports originales restaurados.

Docker Desktop presentó timeout de WSL al primer intento del 02/12. Un reinicio normal recuperó el motor 29.9.2; no se borraron datos/volúmenes ni reinstaló nada. Pruebas E04 en contenedores independientes sin red y sin secretos, ahora detenidos. `fimu-pg16-lab` siguió detenido. La salud del motor debe verificarse en cada sesión, no inferirse de una ejecución pasada. [Cola actual y procesos](PROCESOS-Y-MEJORAS-PENDIENTES.md). Los estados inferiores se conservan como historia.

## Revisión vigente — 01/12/2026

Continuación más reciente: **E03.4-B completada**, 19 pruebas con Prisma real y concurrencia aprobadas. Se usaron dos contenedores nuevos sin red, DB tmpfs y socket Unix compartido; ambos detenidos al finalizar. El laboratorio persistente anterior no se inició ni modificó en B. Informe: [audits/E034-PRISMA-20261201.md](../../audits/E034-PRISMA-20261201.md). Pendiente E03.4-C (mediciones/EXPLAIN), luego E04. Las menciones inferiores a Prisma/concurrencia pendientes corresponden al estado anterior.

Continuación posterior al cierre local de E05: E03.4-A ejecutada con éxito, 19 comprobaciones SQL sobre datos sintéticos y consulta extraída del helper. Toda escritura revertida; esquema ausente confirmado. Se usó socket local del contenedor sin contraseñas ni cambios de autenticación. PostgreSQL iniciado exclusivamente para la prueba y detenido al finalizar. Ver [audits/E034-SQL-20261201.md](../../audits/E034-SQL-20261201.md). Integración Prisma, concurrencia y rendimiento siguen pendientes; la frase «E03.4 diferida» inferior describe el estado anterior.

Motor Docker confirmado accesible. Validación E05 ejecutada en contenedor independiente con `--network none`, sin .env, servicios sintéticos y pruebas de aislamiento de procesos hijos/Chromium. 169 tests, tres escenarios responsive, lint/TypeScript y build 33/33 aprobados. Ver [audits/E05-DOCKER-20261201.md](../../audits/E05-DOCKER-20261201.md). El ejecutor terminó exit 0. `fimu-pg16-lab` permaneció detenido y su volumen no se modificó. E03.4/E04 continúan diferidos; las notas inferiores sobre motor inaccesible son históricas.

## Revisión — 30/11/2026

La instalación descrita abajo es evidencia histórica del 29/10. Hoy se confirmó Docker CLI 29.9.2 en PATH. No se pudo consultar el motor: configuración Docker inaccesible en esta sesión y pipes docker_engine/dockerDesktopLinuxEngine no encontrados. No se confirmó estado actual del contenedor, red ni volumen; no se inició ni alteró infraestructura.

Pruebas SQL E03.4 y baseline E04 pospuestos para avanzar con análisis estático de E05. Esto no elimina las validaciones antes de publicar los cambios respectivos. E02.5 ya estaba completada el 27/10 según E02-CIERRE.md. Continuidad vigente: [audits/CONTINUIDAD-20261130.md](../auditorias/CONTINUIDAD-20261130.md).

**Última actualización: 29/10/2026**

## 1. Objetivo y advertencia

PostgreSQL separado para validar consultas FIMU con datos sintéticos,
sin conectar Supabase ni producción. Que este laboratorio esté aislado
no demuestra que ejecutar Next.js, Prisma, npm, Playwright o Chrome sea
seguro. Para E04 todavía no se demostró aislamiento del árbol completo
de procesos.

## 2. Entorno observado

- Windows 10 `10.0.19045.7807`
- WSL 3.0.3.0, kernel `6.18.54.1-1`, WSL2
- Docker Desktop 4.97.0; Engine 29.9.2; Compose v5.6.1
- Contexto `desktop-linux`; Docker `hello-world` probado

## 3. Red Docker

- `fimu-lab-internal`, creada con `--internal`
- ID observado:
  `de3ba6c3cabff5e007799e8bcf38c33a3e6341d1565e43f7da38d59747d27b18`
- Alpine 3.22 hacia `1.1.1.1` devolvió `Network unreachable`. Es
  evidencia puntual, no prueba de aislamiento completo del host ni de
  todo proceso Windows.

## 4. PostgreSQL

| Propiedad      | Valor                                                                              |
|----------------|------------------------------------------------------------------------------------|
| Contenedor     | `fimu-pg16-lab`                                                                    |
| Imagen         | `postgres@sha256:1beaa3084eee2676f20a9cd9928f0bf2c5bf674f8e49f81017912183d377c61c` |
| Versión        | PostgreSQL 16.15                                                                   |
| Base / usuario | `fimu_lab` / `fimu_lab`                                                            |
| Volumen        | `fimu-pg16-lab-data`                                                               |
| Montaje        | `/var/lib/postgresql/data`                                                         |
| Red            | `fimu-lab-internal`                                                                |
| IP observada   | `172.18.0.2` (puede cambiar)                                                       |
| Recursos       | 768 MiB RAM, 1 CPU, pids 128                                                       |
| Seguridad      | `no-new-privileges`; `restart=no`                                                  |

La contraseña se cambió interactivamente con `\password fimu_lab`. No
está en esta guía. No incluirla en prompts, archivos, capturas o logs.

### Comprobación local

``` powershell
docker exec fimu-pg16-lab psql -U fimu_lab -d fimu_lab -c "SELECT version(), current_database(), current_user;"
```

### TCP entre contenedores

Se confirmó autenticación TCP desde un contenedor temporal en
`fimu-lab-internal` a `fimu-pg16-lab:5432`; devolvió
`current_database=fimu_lab` y `current_user=fimu_lab`. Para repetirlo,
usar un cliente `psql` temporal en esa red, host `fimu-pg16-lab`, puerto
`5432`, e introducir la contraseña de forma segura. No escribirla en
historial ni archivos.

## 5. Puerto del host pendiente

Se intentó `127.0.0.1:55434:5432`, pero: - `docker port fimu-pg16-lab`
no mostró publicación efectiva. -
`Test-NetConnection 127.0.0.1 -Port 55434` falló. - `docker inspect`:
`HostConfig.PortBindings` solicitado, `NetworkSettings.Ports` vacío.

Causa no diagnosticada. No seguir recreando el contenedor ni investigar
este puerto para avanzar. La próxima etapa puede conectarse por la red
interna.

## 6. Persistencia y ciclo de vida

El volumen `fimu-pg16-lab-data` sobrevivió a la recreación del
contenedor. **No eliminarlo.**

``` powershell
docker ps --filter name=fimu-pg16-lab
docker stop fimu-pg16-lab
docker start fimu-pg16-lab
docker restart fimu-pg16-lab
docker logs --tail 30 fimu-pg16-lab
```

No ejecutar `docker rm -v`, `docker volume rm`, `docker volume prune`,
`docker system prune` ni comandos de borrado sin revisar impacto y
autorización.

## 7. Nota sobre `trust`

Se observó
`initdb: enabling "trust" authentication for local connections`. Se
refiere a conexiones locales por socket durante la inicialización; no
significa que se haya configurado `POSTGRES_HOST_AUTH_METHOD=trust`. No
establecer esa variable ni relajar autenticación TCP.

## 8. Estado del proyecto

### E03 — consulta/paginación catálogo

- E03.1 análisis: API carga categoría completa y luego ordena/recorta en
  Node. Propuesta: SQL parametrizado para IDs paginados + detalles
  Prisma; evaluar `RepeatableRead`.
- Contrato: `createdAt DESC`, desempate `id DESC`; límite entero
  positivo seguro máximo 100; inválidos 400; `no-store`; disponibilidad
  por estado persistido.
- Riesgos: cambios de estado pueden desplazar página; desempate;
  parámetros limitados; conservar portada; no prometer latencia sin
  medición.
- E03.2: 63 tests pasaron, 5 TODO.
- E03.3: implementación local; 120 tests; TypeScript y ESLint OK. No se
  ejecutó SQL real: compatibilidad PostgreSQL, concurrencia y latencia
  sin verificar.
- Checkpoint `output/e033/checkpoint-20261027`.
- Siguiente: E03.4-A, validación SQL sintética en esquema aislado dentro
  de `fimu_lab`.

### E04 — carga diferida

- E04.1 análisis: `ProductoModal` estático en `/` y `/accesorios`;
  dependencia `ReservaClock` → política reserva → Temporal; otros
  candidatos editor admin, logs y páginas informativas. Sin ahorro
  medido.
- E04.2-A bloqueado antes de build/servidor/navegador por falta de
  evidencia de aislamiento de egreso de todo el árbol de procesos.
- `output/e042a/metrics.json`: arrays vacíos/null = sin mediciones, no
  cero.
- Docs `docs/audits/E04-ANALISIS.md`, `E04-ESTADO.md`,
  `E04-BASELINE.md`; checkpoint `output/e042a/checkpoint-20261027` (142
  archivos).
- Chrome `C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`,
  versión 155.0.8059.85; Playwright 1.64.1.
- No ejecutar build, app, Chrome ni Playwright hasta demostrar
  aislamiento completo.

## 9. Procedimiento E03.4-A

1.  Inspeccionar estáticamente esquema Prisma y consulta E03.3; no leer
    `.env*`.
2.  Identificar nombres reales de tablas/campos, sin suposiciones.
3.  Confirmar conexión a `fimu_lab` como `fimu_lab`.
4.  Confirmar que el esquema sintético (por ejemplo `e03_synthetic`) no
    exista; no borrar ni sobrescribir objetos.
5.  Crear objetos separados y datos ficticios; probar consulta
    parametrizada, orden y desempate, límites, portada/disponibilidad
    según el esquema real.
6.  Ejecutar `psql` desde contenedor temporal en `fimu-lab-internal`,
    host `fimu-pg16-lab`, puerto 5432. No usar `127.0.0.1:55434`.
7.  No usar `DATABASE_URL` del proyecto ni Prisma/migraciones como
    atajo.
8.  Si falla una precondición, parar y documentar; no improvisar `DROP`.

Aceptación: conexión confirmada a `fimu_lab`/`fimu_lab`; datos
sintéticos; SQL parametrizado funciona en PostgreSQL 16.15; casos límite
reproducibles; sin tocar producción ni ejecutar build/tests/navegador;
checkpoint e informe de resultados.

## 10. Reglas de seguridad

- No leer, imprimir ni modificar `.env`, `.env.local` ni secretos.
- Considerar local como producción hasta demostrar lo contrario.
- No ejecutar app, pruebas, build, Prisma, scripts npm, Playwright o
  Chrome sin aislamiento demostrado para todo el árbol de procesos.
- No conectar el proyecto al PostgreSQL de laboratorio modificando
  archivos de entorno.
- No commit, push, deploy, migraciones ni escrituras en producción.
- No borrar volumen ni guardar contraseñas.
- Una microetapa por vez, con checkpoint y registro de lo verificado y
  pendiente.
