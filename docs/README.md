# Centro de documentación de FIMU

Actualizado: **05/12/2026**, America/Cayenne. Este es el punto de entrada vigente. No hace falta recorrer las bitácoras para conocer el estado del proyecto.

## Por dónde empezar

| Quiero saber… | Documento | Qué contiene |
| --- | --- | --- |
| Qué hace el proyecto y cómo está organizado | [Proyecto y arquitectura](PROYECTO.md) | Funciones, tecnologías, archivos y reglas principales |
| Qué se mejoró y qué está comprobado | [Mejoras realizadas](MEJORAS.md) | Consolidado por área, evidencia y límites |
| Qué falta y en qué orden conviene avanzar | [Pendientes y nuevos análisis](PENDIENTES.md) | Prioridades, condiciones y criterios de cierre |
| Cómo ejecutar un pendiente concreto | [Issues y prompts](issues/README.md) | 21 fichas: qué, por qué, cuándo, alcance, documentación y prompt |
| Cómo probar, preparar una entrega o resolver un bloqueo | [Operación y validación](OPERACION.md) | Laboratorio, versiones, Docker, publicación y recuperación |
| Qué candidato revisar y cómo recuperarse | [Candidato y recuperación](CANDIDATO-Y-RECUPERACION.md) | Entrega r15, verificación y matriz de reversión por cambio |
| Cómo preparar el destino y recuperar los servicios | [Despliegue y recuperación operativa](DESPLIEGUE-Y-RECUPERACION.md) | Ficha del hosting, retorno, backups y ensayo; verificación remota pendiente |
| Cómo funcionan las reservas | [Reservas y horarios](RESERVAS.md) | Duración, pausas, conflictos y limpieza automática |
| Qué recorridos manuales faltan | [Pruebas manuales](PRUEBAS-MANUALES.md) | Matriz pendiente para un entorno de pruebas definido |
| Cómo retomar el trabajo con un agente | [Continuidad](CONTINUIDAD.md) | Contexto mínimo, límites y punto siguiente |
| Dónde está un documento anterior | [Inventario completo](INVENTARIO.md) | Ubicación anterior/nueva y clasificación |

## Estado en una mirada

- **Último cambio local:** E08.2, coordinación de sesión/rol en AuthProvider; snapshot review-20261205-r3. El seguimiento se mantiene en [PENDIENTES](PENDIENTES.md). Incluye E08.1/OP02/E07.1/E04.2 anteriores; el ZIP r15 conserva la entrega RC03 y no contiene estas mejoras posteriores.

- **Implementado localmente:** identidad y permisos, reservas configurables, mejoras de catálogo/grilla/imágenes/modal, Prisma 7, guardado administrativo y editor bajo demanda.
- **Última revisión completa:** E08.2 (05/12), 417/417 pruebas, build, TypeScript, lint y Prisma aprobados; cinco advertencias lint preexistentes. Los 26 recorridos de catálogo corresponden a E07.1 (04/12); no son una nueva ejecución de navegador. Los ensayos anteriores conservan su evidencia fechada.
- **Candidato revisado localmente:** r15 con documentación actualizada, integridad y recuperación de fuentes ensayadas. **Pendiente antes de publicar:** integraciones reales de prueba, conexiones/TLS, permisos, CI y destino/recuperación operativa del despliegue y datos.
- **No verificado ahora:** estado actual del sitio publicado, salud del cron, configuración remota ni datos de producción. La activación de reservas del 23/10 es evidencia histórica, no una comprobación del 04/12.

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

Al cerrar una mejora: actualizar MEJORAS y PENDIENTES, añadir evidencia fechada, registrar alcance y limitaciones, y renovar CONTINUIDAD. Archivar la guía que se reemplaza y actualizar el inventario/enlaces. No acumular varios encabezados de «estado vigente» en un mismo documento. No sumar cantidades de pruebas de diferentes ejecuciones como si fueran una sola suite.
