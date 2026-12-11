> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01.3 — Aceptación temporal Prisma

> **Revisión atendida el 02/12/2026:** [SEC01.5](SEC015-REVISION-PRISMA-20261202.md) confirma el aviso vigente y la corrección de la librería en Docker. Prisma 6 sigue en 6.19.3; la vía soportada evaluada es preparar migración a 7.10.1. Dependencias sin modificar, remediación pendiente y aceptación no renovada. La autorización/fecha inferior es histórica.

Fecha: 25/10/2026. Responsable: propietario/mantenedor del proyecto FIMU.
**Autorizada expresamente por el usuario en la solicitud SEC01.3. Revisión obligatoria: 08/11/2026.** No representa firma ni aprobación corporativa.

Se acepta temporalmente GHSA-ggr8-5vv4-36mx en deepmerge-ts 7.1.5, vía prisma 6.19.3 → @prisma/config 6.19.3, exclusivamente para el uso observado de configuración/CLI/build. El riesgo es agotamiento de pila ante objetos cíclicos en ramas coincidentes. La configuración local observada es literal y no recibe HTTP. No se declara corregida la vulnerabilidad ni se garantiza inalcanzabilidad. No incluye futuras rutas públicas, objetos construidos desde entradas externas, Prisma 7 ni overrides incompatibles.

| Control | Evidencia actual | Estado |
|---|---|---|
| Configuración acíclica sin HTTP | prisma.config.ts:6–14, literales y URL string de entorno | Verificado por inspección estática; no se leyó .env |
| Configuración bajo control de cambios | git ls-files prisma.config.ts devuelve el archivo; git diff sin cambios en ese archivo | Versionada; protecciones/revisión obligatoria de rama no verificadas |
| CLI no expuesto por endpoints | Búsqueda de prisma/config, @prisma/config, deepmerge y ejecución de procesos en app/lib sin coincidencias relevantes | Verificado en código local; despliegue no atestado |
| Build aislado | Runner SEC01.1 usa copia ignorada y entorno sintético por allowlist | Disponible localmente; su ejecución SEC01.3 se registrará por separado |
| Límites tiempo/recursos de CI | No existe workflow en .github/workflows; solo .github/instructions | CI remoto, cuotas y timeouts pendientes de verificar por mantenedor |
| Secretos ausentes en builds no confiables | Runner local no hereda variables privadas ni copia .env | Control local; política del proveedor/PR externos pendiente de verificar |

No se modifican infraestructura ni permisos. Pendiente del mantenedor: comprobar aislamiento, límites y política de secretos del CI efectivo antes de ejecutar código no confiable. No se presume que el hecho de ser tooling lo haga seguro.

Revisión anticipada ante parche soportado, nueva fuente de configuración, exposición pública o incidentes de disponibilidad. En la revisión: consultar metadatos públicos individuales, evaluar parche soportado y registrar decisión/pruebas. No ejecutar npm audit ni enviar árbol privado. El plazo no es una tarea programada automática ni autorización de publicación.

Referencia: [análisis y fuentes GHSA](SEC01.2-RIESGOS-RESIDUALES.md). La aceptación no suple validación de staging ni los pendientes de publicación de SEC01.
