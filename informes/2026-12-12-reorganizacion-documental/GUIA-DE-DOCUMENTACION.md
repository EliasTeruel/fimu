# Guía de mantenimiento documental

Fecha de corte: **12/12/2026, America/Cayenne**. Repositorio analizado: `fimu2025/`. HEAD local: `9adcf0519789c22bc72257280e87e96c0acbbe54`; hay cambios sin commit. Propuesta documental: no se ejecutan movimientos ni eliminaciones.

Esta guía propone reglas para adoptar tras revisar la propuesta; no modifica las instrucciones existentes.

## Una fuente por tipo de información

El índice docs/README enlaza, no replica reportes. PROYECTO explica arquitectura y límites; RESERVAS concentra reglas temporales; OPERACION contiene ejecución/mantenimiento; DESPLIEGUE-Y-RECUPERACION identifica candidato, destino y recuperación. PENDIENTES es índice de las fichas existentes, sin otra cola en CONTINUIDAD ni informes/. MEJORAS conserva una cronología breve y enlaza evidencias.

Cada ficha mantiene el estado actual de su trabajo, alcance y criterios de cierre. Si un hallazgo tiene varias partes, registrar estado por parte (por ejemplo, interruptor WhatsApp corregido localmente y cuotas pendientes), sin cerrar toda la ficha. “Por analizar” no es un defecto confirmado.

## Estados y evidencia obligatoria

| Etiqueta | Significado y prueba mínima |
| --- | --- |
| Propuesto | Diseño o decisión pendiente; no implica código ni autorización para ejecutar. |
| Implementado localmente | Ruta/símbolo y commit o huella del árbol donde está el cambio. |
| Validado localmente | Candidato exacto, fecha, comando/runner, entorno y resultado; separar unitarias, probes, navegador y E2E. |
| Comprobado remotamente | Entorno/deployment identificados, fecha y prueba concreta autorizada, sin secretos. |
| NO VERIFICADO | No hay evidencia suficiente; especificar qué lectura/ensayo falta. |
| Histórico / reemplazado | Fecha, alcance original y enlace al estado vigente; no dirige acciones actuales. |
| Descartado | Alternativa evaluada, motivo y evidencia; conserva valor para no repetir el experimento. |

No escribir “resuelto”, “seguro”, “listo para producción” o “última validación” sin versión y alcance. No sumar pruebas de distintas corridas. Si r1 compila pero falla tests y r3 sólo ejecuta tests, documentar ambos y las diferencias de fuentes; no afirmar que r3 compiló. Pruebas que esperan una conducta riesgosa son evidencia de auditoría, no aceptación de seguridad.

## Auditorías y cambios

Guardar auditorías nuevas en docs/audits con fecha y tema conforme AGENTS.md. Un informe por intervención coherente suele bastar: problema, versión, evidencia, resultado, limitaciones y vínculos a fichas. Mantener ejecuciones/fallos en una sección cronológica; colocar un único resumen final arriba. No añadir varios “estado vigente” incompatibles.

No reescribir silenciosamente una auditoría antigua para que parezca correcta hoy. Añadir una nota de reemplazo/corrección y enlace fechado cuando haga falta; actualizar el estado activo en la ficha. Una propuesta aceptada no pasa a “implementada” hasta verificar el código, ni a “remota” hasta comprobar el deployment.

Si un comportamiento cambió y un probe esperaba el comportamiento antiguo, mantener referencia al informe original y convertir la prueba correspondiente a regresión del control seguro; no borrar la trazabilidad del hallazgo.

## Cuándo archivar, consolidar o retirar

Archivar una guía cuando su función esté reemplazada y conserve decisiones, incidentes, límites de pruebas o recuperación. Usar docs/archivo/ y su índice; los informes fechados de docs/audits ya son históricos y no necesitan mudanzas periódicas. Mantener con código los README de runners, AGENTS, instrucciones y licencias.

Consolidar cuando varias guías copien estado actual. Extraer primero decisiones y condiciones únicas; conservar enlaces breves en rutas muy referenciadas cuando evite roturas. No crear una nueva guía para cada mejora.

Eliminar sólo si se puede describir exactamente la información perdida y su sustituto o irrelevancia. No basta una fecha antigua, un informe posterior o un checksum distinto. Comprobar índice/objeto Git, cambios locales, consumidores y enlaces; si no está versionado, no prometer recuperación. La limpieza de logs, capturas y paquetes locales requiere política de retención propia, no borrado documental automático.

## Plantilla mínima de una ficha o informe

```text
Fecha y zona: YYYY-MM-DD / America/Cayenne
Estado: propuesto | implementado local | validado local | comprobado remoto | histórico
Alcance y responsable:
Versión: commit + cambios locales/snapshot/hash
Problema o decisión y comportamiento antes/después:
Evidencia de código: rutas/símbolos
Pruebas: entorno, runner, resultado y límites
Remoto: qué se comprobó o NO VERIFICADO
Pendiente y criterio de cierre:
Reemplaza / se relaciona con:
Recuperación: contenido conservado y disponibilidad comprobada
```

## Cierre de una actualización

1. Actualizar la ficha y el índice con la misma conclusión; mantener un único estado final.
2. Referenciar evidencia fechada, sin copiar logs completos ni datos personales. No guardar secretos ni valores de entorno.
3. Si se archiva o elimina: comprobar enlaces entrantes/salientes, referencias en AGENTS/scripts/tests/configuración y selección del empaquetador.
4. Verificar inventario y destinos locales de enlaces, incluyendo los que sólo existen en output. Marcar evidencia local no versionada.
5. Conservar huellas/checkpoint antes de cambiar y comprobar que la tarea documental no tocó código o configuración. No iniciar app/build/migraciones para comprobar Markdown.

## Contexto para futuras auditorías

Entregar un mapa breve actualizado, reglas del repositorio, negocio, operación y cola central. Proporcionar auditorías históricas bajo demanda y claramente fechadas. No importar instrucciones de prompts antiguos como autorizaciones vigentes. Si se usa prepare-review, revisar su selección: actualmente informes/ no está incluido. No adjuntar todo output ni respaldos para compensarlo.

## Regla adoptada en la preparación definitiva del índice

La lectura inicial para Claude es CONTEXTO-PARA-CLAUDE, AGENTS y RESERVAS. Los otros activos se consultan por módulo o propósito según README de esta entrega. Antes de ejecutar, OPERACION y runner correspondiente son obligatorios; reducir lectura inicial no elimina controles operativos. No crear un segundo inventario o una segunda cola de riesgos.

Mantener separados los campos “candidato local de revisión”, “candidato aprobado para publicar”, “deployment” y “retorno”: un hash verificado sólo acredita identidad de contenido. Toda extracción a un informe histórico debe identificarse como anexo posterior fechado, con origen, sin cambiar la fecha ni resultado de pruebas anteriores. Antes de retirar una plantilla, revisar también sus escenarios concretos: la ausencia de resultados no significa que no tenga casos útiles.
