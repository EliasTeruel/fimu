> **Registro histórico del 12/12.** La reorganización se ejecutó el 13/12/2026. Consultar el [acta de ejecución](EJECUCION.md) para las rutas y verificaciones posteriores. Las propuestas y estados que siguen corresponden al corte anterior.

# Plan exacto de reorganización — pendiente de aprobación

**Preparación definitiva del índice — 12/12/2026, America/Cayenne.** Continuación de la revisión anterior: se reutilizan inventario y categorías, sin repetirlos. Sólo se actualizan los informes de esta carpeta. La ejecución del plan sigue pendiente de aprobación.

Este plan sustituye la propuesta general anterior de este archivo. El inventario A–E no se repite ni cambia. No se ejecuta ninguna de las operaciones descritas. Se mantiene la estructura docs/, docs/issues/, docs/audits/, docs/archivo/ e informes/.

## 1. Criterio de cierre de contradicciones

Aplicar la resolución focal de [DOCUMENTACION-OBSOLETA](DOCUMENTACION-OBSOLETA.md): versiones desde manifiestos, flag desde handlers, validación por corrida y r2 como candidato local. Dejar deployment, aprobación productiva, flags y rollback remoto como NO VERIFICADOS. No resolver la falta de evidencia con redacción optimista.

## 2. Consolidaciones concretas por sección

### C1 — [docs/CONTINUIDAD.md](../../docs/CONTINUIDAD.md)

| Información que conservar | Destino exacto | Duplicación que retirar / condición |
| --- | --- | --- |
| Estado actual: E08.2, snapshots y pruebas | docs/README.md → Estado local al corte | Un bloque breve con enlace a VALIDACION; quitar copia de números/versiones de CONTINUIDAD. |
| Cómo continuar: siguiente ficha y decisión de separación pospuesta | docs/PENDIENTES.md y docs/issues/003-separacion-entornos.md | Conservar la decisión y sus condiciones; no darla por revocada ni crear otra cola. |
| Windows/npm.cmd, aislamiento, no reset/clean y no acciones productivas | docs/OPERACION.md y AGENTS.md existentes | No duplicar reglas completas; CONTINUIDAD queda con enlaces obligatorios. |
| Base 8466df y entregas r12/r15 | docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md | Conservar como base histórica del patch, no como HEAD actual. |
| Validación completada 12/12 | docs/audits/VALIDACION-20261212.md | Una referencia; no copiar el párrafo final en varias guías. |

**Resultado del archivo de origen:** Mantener docs/CONTINUIDAD.md como entrada breve: fecha, índice vigente, siguiente ficha y enlaces a operación/reglas. Sin versiones, conteos ni otra lista de pendientes.

**Referencias entrantes detectadas que deben comprobarse:** [docs/archivo/README.md](../../docs/archivo/README.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md); [docs/issues/003-separacion-entornos.md](../../docs/issues/003-separacion-entornos.md); [docs/README.md](../../docs/README.md).

Las rutas no desaparecen: conservar enlaces que sigan describiendo su función; no reescribir auditorías históricas sólo para cambiar etiquetas. En los índices editados usar el rol nuevo (entrada breve, cronología o guía de fuentes).

### C2 — [docs/MEJORAS.md](../../docs/MEJORAS.md)

| Información que conservar | Destino exacto | Duplicación que retirar / condición |
| --- | --- | --- |
| Mejoras incorporadas | docs/MEJORAS.md → Cronología de cambios | Conservar una fila por cambio con efecto y enlace. Mantener identidad, reservas, E00–E08, SEC, RC, OP y DOC. |
| Última mejora local y validación por E08.2/E08.1/OP02/E07.1/E04.2 | Misma cronología y respectivos informes existentes | Eliminar encabezados que compiten por “última”; conservar fecha/snapshot/alcance y no sumar pruebas. |
| Experimentos que no se incorporaron | docs/MEJORAS.md, una fila hacia E04-DOCKER-20261202.md | Preservar motivo del descarte de imports públicos y separación de SSR/caché/pagos propuestos. |
| UX de diálogos 11/12 | docs/MEJORAS.md, fila fechada; docs/PRUEBAS-MANUALES.md para recorridos aún pendientes | Conservar foco, scroll, autocomplete y cierre durante envío; la ausencia de un informe UX separado no justifica perder esos detalles. |
| Preparación operativa y candidato vigente r15 | docs/DESPLIEGUE-Y-RECUPERACION.md; RC03 para r15 histórico | Retirar “vigente” sobre r15; mantener enlace histórico. |
| Revisión de seguridad y validación 12/12 | SEGURIDAD-20261212.md y VALIDACION-20261212.md | En MEJORAS sólo fila de cambio y alcance; estado del riesgo en ficha 017, no copia integral. |

**Resultado del archivo de origen:** Mantener MEJORAS como cronología consultable. No duplicar la ficha de candidato ni el estado de issues. No borrar resultados únicos si el informe enlazado no los contiene.

**Referencias entrantes detectadas que deben comprobarse:** [docs/archivo/README.md](../../docs/archivo/README.md); [docs/audits/E01-IMPLEMENTACION.md](../../docs/audits/E01-IMPLEMENTACION.md); [docs/audits/E02-CIERRE.md](../../docs/audits/E02-CIERRE.md); [docs/audits/E024-S-2026-10-27.md](../../docs/audits/E024-S-2026-10-27.md); [docs/audits/E034-PRISMA-20261201.md](../../docs/audits/E034-PRISMA-20261201.md); [docs/audits/E034-RENDIMIENTO-20261201.md](../../docs/audits/E034-RENDIMIENTO-20261201.md); [docs/audits/E034-SQL-20261201.md](../../docs/audits/E034-SQL-20261201.md); [docs/audits/E035-IMAGENES-20261204.md](../../docs/audits/E035-IMAGENES-20261204.md); [docs/audits/E04-DOCKER-20261202.md](../../docs/audits/E04-DOCKER-20261202.md); [docs/audits/E041-EDITOR-ADMIN-20261204.md](../../docs/audits/E041-EDITOR-ADMIN-20261204.md); [docs/audits/E05-DOCKER-20261201.md](../../docs/audits/E05-DOCKER-20261201.md); [docs/audits/E05-IMPLEMENTACION.md](../../docs/audits/E05-IMPLEMENTACION.md); [docs/archivo/auditorias/E06-ESTADO.md](../../docs/archivo/auditorias/E06-ESTADO.md); [docs/audits/E06-IMPLEMENTACION.md](../../docs/audits/E06-IMPLEMENTACION.md); [docs/audits/RC01-VERSION-REVISABLE-20261203.md](../../docs/audits/RC01-VERSION-REVISABLE-20261203.md); [docs/audits/RC02-GUARDADO-ADMIN-20261204.md](../../docs/audits/RC02-GUARDADO-ADMIN-20261204.md); [docs/audits/README.md](../../docs/audits/README.md); [docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md](../../docs/audits/SEC01.3-CONTRATO-CLOUDINARY.md); [docs/audits/SEC016-PRISMA7-20261203.md](../../docs/audits/SEC016-PRISMA7-20261203.md); [docs/audits/SEC017-INSTALACION-WINDOWS-20261203.md](../../docs/audits/SEC017-INSTALACION-WINDOWS-20261203.md); [docs/CANDIDATO-Y-RECUPERACION.md](../../docs/CANDIDATO-Y-RECUPERACION.md); [docs/CONTINUIDAD.md](../../docs/CONTINUIDAD.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md); [docs/issues/011-diagnosticos-deuda.md](../../docs/issues/011-diagnosticos-deuda.md); [docs/issues/018-seo-descubrimiento.md](../../docs/issues/018-seo-descubrimiento.md); [docs/PROYECTO.md](../../docs/PROYECTO.md); [docs/README.md](../../docs/README.md).

Las rutas no desaparecen: conservar enlaces que sigan describiendo su función; no reescribir auditorías históricas sólo para cambiar etiquetas. En los índices editados usar el rol nuevo (entrada breve, cronología o guía de fuentes).

### C3 — [docs/CANDIDATO-Y-RECUPERACION.md](../../docs/CANDIDATO-Y-RECUPERACION.md)

| Información que conservar | Destino exacto | Duplicación que retirar / condición |
| --- | --- | --- |
| Qué se entrega: r15, ZIP/hash, base antigua y exclusiones | docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md → Anexo documental incorporado en la fecha de consolidación | Agregar sólo detalles ausentes, identificando origen; conservar r15/r12 y base 8466df como historia. No atribuir el anexo a una nueva prueba RC03. |
| Qué quedó comprobado: comparación r13, patch y recuperación exacta r12 | Mismo anexo RC03 | Preservar cada alcance y límite (fuentes versus datos/hosting). |
| Recuperación por grupo de cambio | RC03 para checkpoints de r15; docs/DESPLIEGUE-Y-RECUPERACION.md → Recuperación local compatible | Trasladar reglas reutilizables; no presentar checkpoints viejos como rollback actual. |
| Pasos ante incidencia y cómo revisar paquete | docs/DESPLIEGUE-Y-RECUPERACION.md → Procedimiento local; enlace a OPERACION | Unificar compatibilidad, hashes, pruebas y preservación del trabajo; no copiar instrucciones duplicadas. |
| Ficha de candidato actual | docs/DESPLIEGUE-Y-RECUPERACION.md → Candidato local / deployment / retorno | Tres campos separados: r2 local con 392 archivos; deployment NO VERIFICADO; retorno NO VERIFICADO. |

**Resultado del archivo de origen:** Mantener CANDIDATO-Y-RECUPERACION como enlace breve a la ficha única y a RC03 histórico. No renombrar ni borrar la ruta; no crear otro ZIP.

**Referencias entrantes detectadas que deben comprobarse:** [docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md](../../docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md); [docs/DESPLIEGUE-Y-RECUPERACION.md](../../docs/DESPLIEGUE-Y-RECUPERACION.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md); [docs/issues/001-destino-y-recuperacion.md](../../docs/issues/001-destino-y-recuperacion.md); [docs/issues/021-renovar-candidato.md](../../docs/issues/021-renovar-candidato.md); [docs/MEJORAS.md](../../docs/MEJORAS.md); [docs/OPERACION.md](../../docs/OPERACION.md); [docs/PENDIENTES.md](../../docs/PENDIENTES.md); [docs/README.md](../../docs/README.md); [README.md](../../README.md).

Actualizar a la ficha única los enlaces operativos desde README raíz, docs/README, OPERACION, PENDIENTES, MEJORAS y fichas 001/021. RC03 debe conservar enlace histórico a su propio alcance; evitar un círculo de enlaces que pierda el contenido.

### C4 — [docs/referencias/TIPOGRAFIAS.md](../../docs/referencias/TIPOGRAFIAS.md)

| Información que conservar | Destino exacto | Duplicación que retirar / condición |
| --- | --- | --- |
| Estado real, configuración y clases | docs/referencias/TIPOGRAFIAS.md | Conservar roles de Manrope/Inter/Pacifico, aliases, cascada y carga local. |
| Cambiar familias, pesos, unificación y cuarta fuente | Misma guía de consulta | Conservar instrucciones técnicas vigentes; no son duplicación de un acta de instalación. |
| Archivos instalados, procedencia y hashes | app/fonts/README.md y licencias OFL existentes | La guía enlaza esa fuente única; no borrar procedencia, hashes ni licencias ni mover los activos. |
| Volver a configuración anterior | docs/audits/E02-CIERRE.md → Anexo histórico de tipografía incorporado en fecha de consolidación | Conservar backups y advertencia de cambio de métricas/build; no recomendar ese rollback como operación actual. |
| Validación local ligada a E022 y Resultado de esta entrega | Mismo anexo histórico E02, con origen/fecha y enlaces recalculados | Preservar 12/12, build 33/33, checksums, guards y checkpoints 86/93 como resultados de octubre. Separar comprobaciones generales vigentes (enlazar OPERACION) del runner histórico. |

**Resultado del archivo de origen:** La ruta de TIPOGRAFIAS se conserva como guía actual. E02 recibe sólo material histórico que falte, identificado como transcripción posterior; no se reescribe su conclusión ni se promete reproducibilidad de checkpoints hoy.

**Referencias entrantes detectadas que deben comprobarse:** [app/fonts/README.md](../../app/fonts/README.md); [docs/archivo/auditorias/E02-CONTINUIDAD.md](../../docs/archivo/auditorias/E02-CONTINUIDAD.md); [docs/archivo/auditorias/E02-ESTADO.md](../../docs/archivo/auditorias/E02-ESTADO.md); [docs/archivo/raiz/TIPOGRAFIAS.md](../../docs/archivo/raiz/TIPOGRAFIAS.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md); [docs/PROYECTO.md](../../docs/PROYECTO.md); [docs/referencias/README.md](../../docs/referencias/README.md).

Las rutas no desaparecen: conservar enlaces que sigan describiendo su función; no reescribir auditorías históricas sólo para cambiar etiquetas. En los índices editados usar el rol nuevo (entrada breve, cronología o guía de fuentes).

## 3. Cinco candidatos a eliminación reconfirmados

La revisión confirma cuatro bajas sin transferencia adicional de contenido sustantivo y una baja condicionada. “Sin información única relevante” no significa duplicado byte a byte: puede haber ejemplos o redacción distintos. El objetivo es conservar conocimiento, no cada frase.

### D1 — `docs/archivo/raiz/QUICKSTART.md` (retirado)

- **Unicidad:** No se identificó conocimiento único relevante: arranque genérico, comandos y ejemplos sin resultados propios.
- **Sustituto:** README histórico conserva la instalación inicial; PROYECTO/OPERACION describen estado y límites actuales. Suficientes para retirar la guía sin usar sus comandos como vigentes.
- **Decisión:** Baja propuesta después de ajustar referencias.
- **Git comprobado:** Rastreado; objeto `bb27f01682e5acacde5d52b846bf7f579cec7452` leído desde HEAD. Texto igual al archivo actual normalizando CRLF/LF; no afirmar identidad byte a byte.
- **Referencias previas:** `docs/archivo/raiz/EMPEZAR-AQUI.md` (retirado); `docs/archivo/raiz/RESUMEN.md` (retirado); [docs/INVENTARIO.md](../../docs/INVENTARIO.md). Si origen y destino se retiran juntos, no modificar innecesariamente el origen que desaparecerá.
- **Código, AGENTS, scripts, tests y configuración:** no se detectó dependencia directa del candidato en la búsqueda textual focal de fuentes permitidas; consumidores externos o rutas construidas siguen fuera de comprobación.

### D2 — `docs/archivo/raiz/EMPEZAR-AQUI.md` (retirado)

- **Unicidad:** Detalles introductorios y ejemplos ficticios; no hay acta de ejecución ni decisión técnica exclusiva. La idea de obtener admin por registro es incorrecta como regla actual.
- **Sustituto:** README histórico y DEPLOY conservan antecedentes; OPERACION es la referencia actual. No preservar instrucciones incorrectas como procedimiento.
- **Decisión:** Baja propuesta después de ajustar referencias.
- **Git comprobado:** Rastreado; objeto `f5bb1e6224f29d98b663cb3cd28d91c187139502` leído desde HEAD. Texto igual al archivo actual normalizando CRLF/LF; no afirmar identidad byte a byte.
- **Referencias previas:** [docs/INVENTARIO.md](../../docs/INVENTARIO.md). Si origen y destino se retiran juntos, no modificar innecesariamente el origen que desaparecerá.
- **Código, AGENTS, scripts, tests y configuración:** no se detectó dependencia directa del candidato en la búsqueda textual focal de fuentes permitidas; consumidores externos o rutas construidas siguen fuera de comprobación.

### D3 — `docs/archivo/raiz/RESUMEN.md` (retirado)

- **Unicidad:** Árbol/modelo y declaración de entrega inicial; cifras comerciales y “completado” sin prueba propia no son evidencia del estado actual.
- **Sustituto:** README histórico conserva la arquitectura inicial; PROYECTO y MEJORAS conservan evolución. Suficientes, sin trasladar afirmaciones “listo para producción”.
- **Decisión:** Baja propuesta después de ajustar referencias.
- **Git comprobado:** Rastreado; objeto `bf82321b9fcbdb0115d64391b6a28187760453a6` leído desde HEAD. Texto igual al archivo actual normalizando CRLF/LF; no afirmar identidad byte a byte.
- **Referencias previas:** [docs/INVENTARIO.md](../../docs/INVENTARIO.md). Si origen y destino se retiran juntos, no modificar innecesariamente el origen que desaparecerá.
- **Código, AGENTS, scripts, tests y configuración:** no se detectó dependencia directa del candidato en la búsqueda textual focal de fuentes permitidas; consumidores externos o rutas construidas siguen fuera de comprobación.

### D4 — `docs/archivo/raiz/CHECKLIST.md` (retirado)

- **Unicidad:** No tiene resultados ejecutados, pero sí granularidad útil que la matriz actual no explicita: CRUD positivo, eliminación confirmada y errores/confirmación de registro-login. Se corrige la evaluación anterior demasiado amplia de sustitución completa.
- **Sustituto:** Sustituto suficiente sólo después de ampliar PRUEBAS-MANUALES con los escenarios indicados abajo. Conservar el resto de criterios ya cubiertos por operación/permisos/responsive.
- **Decisión:** Baja condicionada a extracción y revisión de cobertura; si no se extrae, conservar.
- **Git comprobado:** Rastreado; objeto `e6cf8c5123a0b0b32ff7e8af06ffadf43b4b86a1` leído desde HEAD. Texto igual al archivo actual normalizando CRLF/LF; no afirmar identidad byte a byte.
- **Referencias previas:** [docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md](../../docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md). Si origen y destino se retiran juntos, no modificar innecesariamente el origen que desaparecerá.
- **Código, AGENTS, scripts, tests y configuración:** no se detectó dependencia directa del candidato en la búsqueda textual focal de fuentes permitidas; consumidores externos o rutas construidas siguen fuera de comprobación.

### D5 — `docs/audits/E00-TYPECHECK.log` (retirado)

- **Unicidad:** Cero bytes: no hay contenido único ni diagnóstico. Su existencia no acredita exit 0.
- **Sustituto:** Informe E00-CIERRE conserva el resultado declarado; registrar allí que el log era vacío, sin convertirlo en evidencia nueva.
- **Decisión:** Baja propuesta después de reemplazar referencia; no recuperable desde HEAD comprobado.
- **Git comprobado:** No rastreado, sin objeto en HEAD; no prometer recuperación por Git.
- **Referencias previas:** [docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md](../../docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md). Si origen y destino se retiran juntos, no modificar innecesariamente el origen que desaparecerá.
- **Código, AGENTS, scripts, tests y configuración:** no se detectó dependencia directa del candidato en la búsqueda textual focal de fuentes permitidas; consumidores externos o rutas construidas siguen fuera de comprobación.

### Extracción obligatoria antes de D4

Agregar filas a docs/PRUEBAS-MANUALES.md, sin marcar ejecución:

| Escenario | Criterio propuesto |
| --- | --- |
| CRUD administrativo satisfactorio | Con administrador de prueba, crear producto, editar campos, comprobar listado/página pública y confirmar eliminación; sólo fixtures autorizados. No extrapolar errores de guardado a funcionamiento positivo completo. |
| Registro y confirmación | Verificar contraseñas no coincidentes, mensaje de registro y confirmación de correo cuando esté configurada; rol común por defecto, sin prometer acceso administrativo. |
| Login/logout y permisos | Credenciales inválidas muestran error; login válido y logout actualizan acceso; cuenta común no accede a admin, administración requiere rol asignado por flujo autorizado. |

Las afirmaciones Node 18 suficiente, admin automático tras registrarse y “todo funcional” al completar casillas no se transfieren como requisitos vigentes.

## 4. Único movimiento físico propuesto

`docs/audits/E06-ESTADO.md` → `docs/archivo/auditorias/E06-ESTADO.md`. Mantener contenido histórico y advertencia; sólo recalcular enlaces. Referencia breve activa en E06-IMPLEMENTACION. El archivo está rastreado y el inventario anterior conserva su blob comprobado.

Referencias entrantes: [docs/archivo/auditorias/E06-ANALISIS.md](../../docs/archivo/auditorias/E06-ANALISIS.md); [docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md](../../docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md); [docs/audits/E06-IMPLEMENTACION.md](../../docs/audits/E06-IMPLEMENTACION.md); [docs/audits/README.md](../../docs/audits/README.md); [docs/INVENTARIO.md](../../docs/INVENTARIO.md); [docs/MEJORAS.md](../../docs/MEJORAS.md).

Desde el destino, enlaces a MEJORAS/PENDIENTES usan ../../; a E06-IMPLEMENTACION ../../audits/; a app/ y output/ ../../../. Recalcular cada enlace desde su destino real, no hacer un reemplazo global de ../. Los snapshots/ZIP antiguos permanecen intactos; no trasladar sus copias.

## 5. Manifiesto exacto de ediciones propuestas

Las siguientes 27 rutas existentes recibirían ediciones, sólo documentales. Las menciones a scripts/tests son lecturas o README; ningún archivo ejecutable ni configuración entra en la lista. Los demás activos se conservan sin cambios salvo nuevos motivos que requieran ampliar el alcance.

| Ruta | Cambio concreto |
| --- | --- |
| [README.md](../../README.md) | Enlazar índice de auditoría y ficha única de candidato, sin duplicar el estado. |
| [docs/README.md](../../docs/README.md) | Entrada de tres lecturas; un estado local fechado con Next 16.4.5, checks r1/tests r3 y r2 local. OPERACION sólo antes de ejecutar. |
| [docs/PROYECTO.md](../../docs/PROYECTO.md) | Corregir versión Next; preservar excepción POST usuarios y límites locales/remotos. |
| [docs/OPERACION.md](../../docs/OPERACION.md) | Sustituir afirmación vigente de WhatsApp sin flag; distinguir build registrado, tests y E2E; usar ficha única de candidato. Conservar aislamiento y procedimientos. |
| [docs/PENDIENTES.md](../../docs/PENDIENTES.md) | Índice por ficha: A17-04 parcial; A17-01/02 abiertos; build local registrado no pendiente, E2E/proveedores sí; quitar relatos copiados de mejoras. |
| [docs/PRUEBAS-MANUALES.md](../../docs/PRUEBAS-MANUALES.md) | Corregir WhatsApp/build; agregar los escenarios útiles de CHECKLIST antes de retirarlo, todos pendientes hasta ejecución identificada. |
| [docs/DESPLIEGUE-Y-RECUPERACION.md](../../docs/DESPLIEGUE-Y-RECUPERACION.md) | Ficha única de candidato r2 local/deployment desconocido/retorno desconocido; integrar procedimiento local reutilizable sin certificar recuperación. |
| [docs/INVENTARIO.md](../../docs/INVENTARIO.md) | Registrar consolidaciones, único movimiento, cinco bajas aprobadas con sustituto/objeto Git/condición; conservar nombres antiguos como texto histórico. |
| [docs/issues/001-destino-y-recuperacion.md](../../docs/issues/001-destino-y-recuperacion.md) | Dirigir ficha actual de candidato a DESPLIEGUE; conservar RC03 como ensayo histórico. |
| [docs/issues/002-integraciones-proveedores.md](../../docs/issues/002-integraciones-proveedores.md) | Un solo estado de acceso remoto pendiente; control WhatsApp local no certifica RLS/preset. |
| [docs/issues/004-ci-y-dependencias.md](../../docs/issues/004-ci-y-dependencias.md) | Parche local y validación fechada separados de CI reproducible y nueva auditoría npm. |
| [docs/issues/017-abuso-seguridad.md](../../docs/issues/017-abuso-seguridad.md) | Estado por A17: flag corregido localmente, cuotas pendientes; A17-01/02 y demás riesgos sin cierre global. |
| [docs/issues/021-renovar-candidato.md](../../docs/issues/021-renovar-candidato.md) | Registrar r2 con 392 archivos, sin equipararlo a ZIP nuevo, publicación o recuperación probada. |
| [tests/issue017/README.md](../../tests/issue017/README.md) | I017-05 ahora es regresión segura de opt-in; otros probes siguen documentando riesgos. No modificar tests. |
| [docs/audits/SEGURIDAD-20261212.md](../../docs/audits/SEGURIDAD-20261212.md) | Nota final fechada hacia VALIDACION: bloqueo Docker/build era intermedio; no borrar cronología ni inventar consulta npm nueva. |
| [docs/audits/README.md](../../docs/audits/README.md) | Incluir informes del 12/12 y enlace actualizado de E06; identificar alcance de cada resultado. |
| [docs/CONTINUIDAD.md](../../docs/CONTINUIDAD.md) | Mantener docs/CONTINUIDAD.md como entrada breve: fecha, índice vigente, siguiente ficha y enlaces a operación/reglas. Sin versiones, conteos ni otra lista de pendientes. |
| [docs/MEJORAS.md](../../docs/MEJORAS.md) | Mantener MEJORAS como cronología consultable. No duplicar la ficha de candidato ni el estado de issues. No borrar resultados únicos si el informe enlazado no los contiene. |
| [docs/CANDIDATO-Y-RECUPERACION.md](../../docs/CANDIDATO-Y-RECUPERACION.md) | Mantener CANDIDATO-Y-RECUPERACION como enlace breve a la ficha única y a RC03 histórico. No renombrar ni borrar la ruta; no crear otro ZIP. |
| [docs/referencias/TIPOGRAFIAS.md](../../docs/referencias/TIPOGRAFIAS.md) | La ruta de TIPOGRAFIAS se conserva como guía actual. E02 recibe sólo material histórico que falte, identificado como transcripción posterior; no se reescribe su conclusión ni se promete reproducibilidad de checkpoints hoy. |
| [docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md](../../docs/audits/RC03-CANDIDATO-RECUPERACION-20261204.md) | Anexo fechado con detalles únicos extraídos de CANDIDATO; no sobrescribir ensayos anteriores. |
| [docs/audits/E02-CIERRE.md](../../docs/audits/E02-CIERRE.md) | Anexo fechado con material histórico de tipografías no ya conservado; preservar origen y recalcular enlaces. |
| [docs/archivo/auditorias/E06-ANALISIS.md](../../docs/archivo/auditorias/E06-ANALISIS.md) | Sólo ajustar referencia a E06-ESTADO según su destino propuesto. |
| [docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md](../../docs/archivo/seguimiento/PROCESOS-Y-MEJORAS-PENDIENTES.md) | Sólo ajustar referencia a E06-ESTADO; no reactivar la cola antigua. |
| [docs/audits/E06-IMPLEMENTACION.md](../../docs/audits/E06-IMPLEMENTACION.md) | Sólo ajustar referencia a E06-ESTADO. |
| [docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md](../../docs/archivo/raiz/AUDITORIA-TECNICA-FIMU-2025.md) | Si se retira CHECKLIST, conservar referencia como archivo retirado y enlazar matriz actual; no alterar hallazgo original. |
| [docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md](../../docs/archivo/auditorias/E00-CIERRE-Y-PLAN-DE-OPTIMIZACION.md) | Si se retira log vacío, cambiar enlace por registro textual “log vacío retirado por limpieza”; conservar resultado declarado de la época. |

Además: un movimiento E06 descrito arriba y cinco bajas D1–D5, con D4 condicionada. No crear nuevas guías: se reutilizan rutas. Los informes de esta carpeta seguirán disponibles; tras ejecutar el plan, actualizar referencias de INVENTARIO-DOCUMENTAL.md y PROPUESTA-LIMPIEZA.md a rutas movidas y convertir enlaces a archivos eliminados en texto histórico con sustituto/objeto Git. Comprobar también el resto de los siete informes para no dejar enlaces colgantes.

## 6. Orden de ejecución después de aprobar

1. Comparar estado actual con las huellas de esta revisión; si hay cambios concurrentes, integrarlos sin restaurar/reemplazar archivos completos. Preservar contenido local antes de editar; Git HEAD no guarda los informes nuevos sin seguimiento.
2. Actualizar estado local en guías e issues según manifiesto. No alterar informes históricos de pruebas salvo notas fechadas identificables.
3. Ejecutar C1–C4, cotejando cada sección de origen contra destino; el texto único debe quedar antes de abreviar el origen.
4. Ampliar matriz manual para D4 y revisar cobertura.
5. Mover E06-ESTADO y ajustar referencias/recalcular enlaces salientes.
6. Eliminar únicamente D1–D5 autorizados cuando sus condiciones se cumplan; registrar pérdida/sustituto/recuperación en inventario.
7. Comprobar enlaces locales, anclas utilizadas, referencias de herramientas y selección documental; validar que las tres lecturas iniciales no contienen estados inconsistentes. Después de editar documentación, no seguir afirmando que todas las rutas actuales coinciden con r2: registrar r2 como referencia comprobada antes de la reorganización y listar diferencias documentales posteriores; verificar por separado que aplicación/dependencias no cambiaron. No iniciar app/build/migraciones para validar Markdown.
8. Entregar contexto e índice explícitamente; no modificar prepare-review ni generar otro snapshot/ZIP dentro de este plan. Una entrega ejecutable/producción requerirá su propio alcance y verificación.

## 7. Condiciones de aceptación y límites

- Las 53 referencias activas siguen localizables con propósito de lectura claro; sólo dos son iniciales más el contexto.
- Ninguna consolidación pierde decisiones, resultados, fallos, checkpoints ni licencias. Los anexos históricos muestran fecha de incorporación y fuente.
- D4 no se elimina sin conservar escenarios útiles; D5 no se presenta como recuperable desde Git.
- No hay enlaces a destinos retirados salvo texto histórico intencional; mantención de rutas breves evita mudanzas innecesarias.
- Se preservan todos los cambios locales y queda fuera de alcance código, SQL, configuración, dependencias, proveedores, producción y limpieza de output.
- No se anuncia “documentación vigente corregida” hasta ejecutar las ediciones aprobadas. Por ahora sólo estos informes resuelven la interpretación.
