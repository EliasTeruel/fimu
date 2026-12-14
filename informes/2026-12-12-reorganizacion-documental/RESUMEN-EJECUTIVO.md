> **Registro histórico del 12/12.** La reorganización se ejecutó el 13/12/2026. Consultar el [acta de ejecución](EJECUCION.md) para las rutas y verificaciones posteriores. Las propuestas y estados que siguen corresponden al corte anterior.

# Preparación documental para Claude — resumen definitivo

**Preparación definitiva del índice — 12/12/2026, America/Cayenne.** Continuación de la revisión anterior: se reutilizan inventario y categorías, sin repetirlos. Sólo se actualizan los informes de esta carpeta. La ejecución del plan sigue pendiente de aprobación.

## Resultado

Índice y contexto preparados dentro de esta carpeta. Las guías originales siguen intactas; su actualización y la reorganización requieren aprobar [PROPUESTA-LIMPIEZA](PROPUESTA-LIMPIEZA.md). No se repitieron inventario, clasificación ni auditoría técnica completa.

## 1. Contradicciones resueltas con evidencia local

| Tema | Conclusión |
| --- | --- |
| Versiones | package y lock coinciden: Next/eslint-config-next 16.4.5, React 19.2.0, Prisma/client/adapter 7.10.1 y effect 3.22.6. No son versiones remotas comprobadas. |
| WhatsApp | Handler administrativo valida rol antes del opt-in exactamente true; expiración también respeta el interruptor. Corrección local, no cierre de cuotas/deduplicación ni prueba de mensajes reales. |
| Validaciones | Checks Prisma/lint/build/tipos de security-validation-r1 aprobados; tests de esa corrida fallaron. security-validation-r3 registra 431/431 y sólo comprueba tests. No se suman corridas ni se afirma ejecución de todos los E2E. |
| Candidato local | review-20261212-r2: 392/392 archivos coinciden con manifiesto, source y mismas rutas actuales. R1 conserva 391/391; difiere del árbol actual en cinco documentos y fixture e052, no en aplicación/dependencias seleccionadas. R15 es ZIP histórico. |

La resolución está respaldada por código, manifests y artefactos existentes, con hashes en [DOCUMENTACION-OBSOLETA](DOCUMENTACION-OBSOLETA.md). No se ejecutaron nuevas pruebas. Las contradicciones se resolvieron como interpretación en los informes, no mediante edición de las guías fuente.

## 2. Qué sigue abierto

No se identificó con evidencia suficiente un **candidato aprobado para producción**, la versión desplegada, flags efectivos ni retorno productivo. RLS/grants, preset, TLS, cron, índices físicos, backups y restauración requieren comprobaciones autorizadas. La relación completa entre todo /work ejecutado en r3 y el candidato r2 no se certifica con un manifiesto de ejecución; el informe de validación explica el fixture, pero no se inventa esa evidencia faltante.

Persisten riesgos conocidos de alta de perfiles y renovación repetida; CSRF en navegador, exposición de uploads/proveedores y demás riesgos deben comprobarse con su alcance. No se declaran explotación remota ni vulnerabilidades críticas nuevas.

## 3. Qué leerá Claude inicialmente

1. [CONTEXTO-PARA-CLAUDE.md](CONTEXTO-PARA-CLAUDE.md): mapa técnico, reglas, evidencia y riesgos.
2. [AGENTS.md](../../AGENTS.md): reglas del repositorio.
3. [docs/RESERVAS.md](../../docs/RESERVAS.md): negocio temporal central, junto con la advertencia de renovación por repetición del contexto.

Antes de ejecutar pruebas/comandos: OPERACION y README del runner elegido. PENDIENTES/PROYECTO se consultan por necesidad; no se exige leer toda la cola. Esta selección sustituye las cinco lecturas de la propuesta inicial.

## 4. Qué consultará cuando lo necesite

Los 53 activos tienen asignación individual en el [índice definitivo](README.md): **2 iniciales, 30 por módulo, 14 operativos y 7 de trazabilidad**, más el contexto como tercer inicial.

Por módulo: PROYECTO, PENDIENTES/ficha correspondiente, contratos/arquitectura, laboratorios E04/E04.2/E07.1 y métodos especializados. Operación: aislamiento, recuperación, matriz manual, proveedores, cron, CI y runners. Historia: auditoría de abuso con corrección parcial posterior, decisiones de reservas/identidad, experimentos descartados, RC03, índices y procedencia/licencias. Ningún grupo cambia la categoría de conservación A–E.

## 5. Cuatro consolidaciones propuestas

| Archivo | Resultado propuesto |
| --- | --- |
| docs/CONTINUIDAD.md | Entrada breve; estado en docs/README, siguiente trabajo en PENDIENTES/ficha y reglas en OPERACION/AGENTS. |
| docs/MEJORAS.md | Cronología de una fila por cambio con evidencia; retirar encabezados de “última” y copias de validación/candidato. Preservar detalles únicos de UX. |
| docs/CANDIDATO-Y-RECUPERACION.md | Entrada breve a DESPLIEGUE-Y-RECUPERACION para procedimiento/ficha única; detalles r15/patch/ensayos en anexo fechado de RC03. |
| docs/referencias/TIPOGRAFIAS.md | Guía actual de uso/cambio de fuentes; procedencia en app/fonts/README; bitácora/build/rollback de octubre en anexo histórico fechado de E02-CIERRE. |

No se borran esas cuatro rutas. El plan especifica sección de origen, destino, duplicación retirada y referencias a revisar.

## 6. Cinco bajas propuestas, una condicionada

- `docs/archivo/raiz/QUICKSTART.md`, `EMPEZAR-AQUI.md` y `RESUMEN.md`: sin conocimiento único relevante frente a los sustitutos comprobados.
- `docs/archivo/raiz/CHECKLIST.md`: **sólo después** de incorporar casos útiles de CRUD positivo/eliminación y registro-login en PRUEBAS-MANUALES. La evaluación anterior de sustitución completa era demasiado amplia.
- `docs/audits/E00-TYPECHECK.log`: cero bytes; conservar en informe E00 la referencia histórica textual, no un enlace roto.

Los cuatro Markdown están rastreados y sus blobs de HEAD se pudieron leer; texto equivalente normalizando CRLF/LF. El log no está rastreado ni es recuperable desde HEAD comprobado. Las referencias afectadas están enumeradas. Ningún archivo se eliminó.

## 7. Qué ejecutaría tras aprobar

Aplicaría las **27 ediciones documentales exactas** del plan, consolidaría C1–C4, trasladaría los escenarios de CHECKLIST, movería sólo `docs/audits/E06-ESTADO.md` a `docs/archivo/auditorias/E06-ESTADO.md` y retiraría los cinco candidatos sólo al cumplir sus condiciones. Actualizaría enlaces e inventario, incluidos enlaces de estos informes a rutas retiradas.

Conservaría estructura actual, licencias, pruebas, código, configuración, snapshots y output. No cambiaría prepare-review: contexto e índice se adjuntan explícitamente porque informes/ no entra en su selección. No se crea otra guía ni cola de pendientes.

## Verificación de esta entrega

- Los 53 activos del inventario previo tienen un único propósito de lectura asignado; no se repitió su clasificación A–E.
- Cuatro consolidaciones detalladas por sección y cinco bajas con sustitutos, referencias y comprobación Git. CHECKLIST queda condicionado a extraer escenarios.
- 2.663 enlaces relativos reconocidos en los siete informes resuelven a destinos existentes; cero rotos. No se comprobaron URLs externas ni anclas.
- 417 archivos preexistentes fuera de esta carpeta comparados por SHA-256: cero cambios. El estado Git local previo se preservó.
- 391/391 archivos seleccionados de r1 y 392/392 de r2 cotejados contra sus manifiestos; r2 coincide con las mismas rutas actuales al corte. No se certifica producción ni todo /work ejecutado.
- No se ejecutaron app, build, pruebas, instalaciones, migraciones, despliegues ni operaciones de proveedores; sólo se contrastó evidencia anterior.

