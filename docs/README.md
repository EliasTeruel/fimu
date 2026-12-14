# Centro de documentación de FIMU

Actualizado: **13/12/2026**, America/Cayenne. Este es el punto de entrada vigente. No hace falta recorrer las bitácoras para conocer el estado del proyecto.

Para auditar, leer en orden el [contexto para Claude](../informes/2026-12-12-reorganizacion-documental/CONTEXTO-PARA-CLAUDE.md), [AGENTS](../AGENTS.md) y [reglas de reservas](RESERVAS.md). El [índice de auditoría](../informes/2026-12-12-reorganizacion-documental/README.md) organiza la consulta posterior. Antes de ejecutar pruebas, revisar OPERACION y la guía del ejecutor.

## Por dónde empezar

| Quiero saber… | Documento | Qué contiene |
| --- | --- | --- |
| Qué hace el proyecto y cómo está organizado | [Proyecto y arquitectura](PROYECTO.md) | Funciones, tecnologías, archivos y reglas principales |
| Qué se mejoró y qué está comprobado | [Mejoras realizadas](MEJORAS.md) | Consolidado por área, evidencia y límites |
| Qué falta y en qué orden conviene avanzar | [Pendientes y nuevos análisis](PENDIENTES.md) | Prioridades, condiciones y criterios de cierre |
| Cómo ejecutar un pendiente concreto | [Issues y prompts](issues/README.md) | 21 fichas: qué, por qué, cuándo, alcance, documentación y prompt |
| Cómo probar, preparar una entrega o resolver un bloqueo | [Operación y validación](OPERACION.md) | Laboratorio, versiones, Docker, publicación y recuperación |
| Qué candidato revisar y cómo recuperarse | [Candidato y recuperación](CANDIDATO-Y-RECUPERACION.md) | Acceso a la ficha vigente y al ensayo histórico RC03 |
| Cómo preparar el destino y recuperar los servicios | [Despliegue y recuperación operativa](DESPLIEGUE-Y-RECUPERACION.md) | Ficha del hosting, retorno, backups y ensayo; verificación remota pendiente |
| Cómo funcionan las reservas | [Reservas y horarios](RESERVAS.md) | Duración, pausas, conflictos y limpieza automática |
| Qué recorridos manuales faltan | [Pruebas manuales](PRUEBAS-MANUALES.md) | Matriz pendiente para un entorno de pruebas definido |
| Cómo retomar el trabajo con un agente | [Continuidad](CONTINUIDAD.md) | Contexto mínimo, límites y punto siguiente |
| Dónde está un documento anterior | [Inventario completo](INVENTARIO.md) | Ubicación anterior/nueva y clasificación |

## Estado local al 13/12/2026

Next.js 16.4.5 según los manifiestos. El 12/12 se registraron [Prisma, lint, compilación y tipos en r1 y 431 pruebas aprobadas en r3](audits/VALIDACION-20261212.md). La suite de r1 falló. R3 sólo ejecutó pruebas e incluye casos que reproducen riesgos. Quedan pendientes recorridos E2E completos y comprobaciones remotas.

La [ficha de candidato y recuperación](DESPLIEGUE-Y-RECUPERACION.md) identifica review-20261212-r2 como referencia local anterior a esta edición documental. Producción y retorno siguen sin verificar. El control de WhatsApp está implementado localmente. Consultar [riesgos pendientes](issues/017-abuso-seguridad.md).

## Cómo leer los estados

**Implementado** significa que existe código. **Validado localmente** significa que pasó las pruebas descritas en un entorno controlado. **Pendiente de integración** requiere servicios de prueba reales. **Descartado** es un experimento que no se incorporó. **Por analizar** no implica un defecto confirmado. **Histórico** explica una etapa anterior y no dirige el trabajo actual.

## Organización

- [issues/](issues/README.md) desarrolla cada pendiente único en una ficha. PENDIENTES sigue siendo el índice central; actualizar ambos al avanzar. Las fichas no son tickets remotos ni autorizan acciones productivas por existir.

- Las guías de esta carpeta describen el estado vigente y evitan mezclarlo con instrucciones anteriores.
- [audits/](audits/README.md) conserva los informes técnicos que respaldan los resultados. Cada informe vale para su fecha, versión y alcance.
- [referencias/](referencias/README.md) contiene material de consulta específico.
- [archivo/](archivo/README.md) contiene documentación reemplazada, propuestas antiguas y estados intermedios. No se borró su contenido; se corrigieron enlaces y se marcó como histórico.
- `output/` contiene evidencias y paquetes locales ignorados por Git. Pueden faltar en otro checkout; no reemplazan la documentación versionable ni son datos productivos.
- `AGENTS.md`, instrucciones de herramientas, licencias de fuentes y README junto a pruebas/activos conservan su ubicación técnica. El inventario los enlaza; moverlos podría afectar su descubrimiento o distribución.

## Mantener esto actualizado

Registrar cada cambio una sola vez en MEJORAS. Actualizar la ficha y su resumen en PENDIENTES, enlazar evidencia fechada y conservar la trazabilidad en INVENTARIO.
