> **ARCHIVO HISTÓRICO — trasladado el 04/12/2026.** Describe una etapa anterior. Sus estados, versiones, comandos y pendientes no son instrucciones vigentes. Consultar el [centro de documentación](../../README.md) y el inventario para conocer su reemplazo. El contenido conserva la evidencia de su fecha; los enlaces se ajustaron a la nueva ubicación.

# SEC01 — Recuperación y pendientes

Fecha: 24/10/2026 (America/Cayenne). Estado capturado antes de continuar la implementación. Rama `main`, HEAD `8466df03105677fe4b4a14b3fe4fdaded3fccf20`.

## Método y alcance

Fases 1–2 sin editar archivos: lectura de AGENTS.md y skills security-audit, code-review y testing-qa; informes E00; estado/diff de Git; manifiestos, configuración, scripts, logs y versiones instaladas. No se leyó `.env`, no se reinstaló, actualizó ni revirtió nada durante la recuperación. `npm ls` intentó escribir su log en la caché externa y no pudo; no modificó dependencias.

## Estado comprobado

- `package.json` y la entrada raíz de `package-lock.json` coinciden en dependencies/devDependencies. Next y eslint-config-next están fijados en **16.4.3**; el lock ya incluye sharp **0.35.5**, PostCSS **8.5.23**, nanoid **3.3.20** y zod de tooling **4.6.7**. El Zod 3 de Cloudinary sigue separado.
- **No estaban instalados esos cambios en la raíz**: Next **16.0.7**, eslint-config-next **16.0.3**, React/ReactDOM **19.2.0**, Prisma/@prisma/client **6.19.0**, sharp **0.34.5**. `npm ls` devuelve ELSPROBLEMS por Next incompatible con el manifiesto.
- Transitivas instaladas anteriores: axios 1.13.2, jws 3.2.2, ws 8.18.3, zod 3.25.76 (Cloudinary), effect 3.18.4, deepmerge-ts 7.1.5, defu 6.1.4, form-data 4.0.5, follow-redirects 1.15.11, qs 6.14.0, source-map-js 1.2.1. Node 22.19.0 / npm 11.1.0.
- La copia `.next-sec01-validation` existe con node_modules independiente, **parcial**: falta next/package.json. `output/sec01/isolated-install.log` solo tiene la cabecera, sin salida ni código final. El log npm `2026-10-24T03_48_50_441Z-debug-0.log` identifica `npm ci`, acaba durante descargas y no registra exit. No hay evidencia de una instalación SEC01 aún activa. La enumeración de líneas de comando por CIM fue denegada, por lo que no se certifica ausencia global de procesos Node. No se terminó ningún proceso ajeno.
- No existía `SEC01-IMPLEMENTACION.md` ni otro informe SEC01 terminado. Sí había respaldos, auditorías, herramientas y pruebas en `output/sec01`, `docs/audits/sec01-tools` y `tests/sec01-catalogo.test.cjs`.

## Atribución de cambios

La comparación SHA-256 con `output/sec01/hashes.before.json` (213 entradas, algunas rutas equivalentes con distinto separador) encuentra **solo package.json y package-lock.json distintos**. Los demás archivos registrados, incluida aplicación/configuración/documentación previa, coinciden. La estructura app/lib/prisma/public y los contratos de invitado se conservan.

| Grupo | Evidencia y atribución |
|---|---|
| Cambios SEC01 confirmados | `package.json`: next 16.0.7→16.4.3 y eslint-config-next 16.0.3→16.4.3 contra `package.before.json`; lock transitivo en `lock-changes.json` y comparación con `package-lock.before.json` |
| Artefactos SEC01 existentes | `tests/sec01-catalogo.test.cjs`, tres herramientas `sec01-tools`, `output/sec01/*`, copia aislada ignorada. Nombres, contenido y logs los vinculan a SEC01; Git no registra autoría de archivos sin seguimiento |
| Cambios previos conservados | `.gitignore` y tres documentos de reservas modificados; @axe-core/playwright, @playwright/test y web-vitals ya estaban en `package.before.json` aunque no en HEAD. No atribuirlos a SEC01 |
| Otros archivos sin seguimiento | `.agents`, AGENTS.md, documentos de rendimiento, auditorías/evidencia E00 y `npm-audit.json`; preexistentes al retomar. No eliminarlos ni asumir autoría del usuario/agente sin historial |

Git no tiene cambios staged. No hay cambios de fuentes de aplicación frente a HEAD. README sigue describiendo Next 15: documentación histórica desactualizada, no tecnología instalada ni cambio de SEC01.

## Correcciones y verificaciones anteriores

Los audits guardados describen el **lockfile candidato**, no una instalación verificada: producción pasó de 19 paquetes afectados (1 crítico, 16 altos, 2 moderados) a 15 (0 críticos, 13 altos, 2 moderados). Desaparecen next, sharp, postcss y nanoid. El audit completo candidato contiene 22 paquetes (18 altos, 4 moderados). No equivale a reparación efectiva del node_modules raíz o del despliegue.

Los logs `*.before.log` confirman seguridad **44/44**, reservas **44/44** y catálogo **3/3**, sin fallos. ESLint registra **2 errores anteriores en .backups/verify-reservas-cron.cjs** y 2 warnings en ImageEditor/middleware. TypeScript dejó un archivo vacío: compatible con éxito, pero sin código de salida persistido no se certifica esa ejecución aislada. No hay evidencia de build ni smoke HTTP/browser completados con Next 16.4.3. Las pruebas simulan fronteras Next/DB; no sustituyen un build/runtime actualizado.

## Pendientes, riesgos y próximo paso

1. Preservar estos respaldos y completar dependencias efectivas; no repetir la selección de Next ya preparada. Consultar audit y resolver transitivas compatibles pendientes, sin `audit fix --force`, overrides de majors, Prisma 7 ni downgrade Cloudinary.
2. Ejecutar TypeScript, ESLint, test:security, test:reservas y catálogo sobre el estado final; guardar comandos y códigos de salida. Distinguir fallos previos de regresiones.
3. Regenerar Prisma y ejecutar `npm run build` en copia independiente con variables sintéticas y sin `.env`; el build previo E00 tuvo EPERM y problemas de junction. Detener y documentar cualquier incompatibilidad.
4. Repetir audit de producción/completo y comparar GHSA, versiones y aplicabilidad. Los avisos de Prisma/configuración y Zod/Cloudinary pueden exigir cambios mayores no compatibles; documentarlos como pendientes si no hay solución soportada dentro del alcance.
5. Completar smoke local HTTP y, si el build permite, UI invitada/imágenes. Verificar integración de servicios en staging queda fuera de datos reales.
6. Cerrar `SEC01-IMPLEMENTACION.md` con evidencia real. No declarar aprobado mientras queden incompatibilidades, verificación incompleta o riesgos residuales sin resolver/aceptar.

Archivos previstos al continuar: package-lock.json (transitivas compatibles), package.json solo si una corrección lo requiere, herramientas SEC01, artefactos locales ignorados y los dos informes solicitados. Riesgo medio de compatibilidad Next/módulos nativos; no se modifica esquema, navegación, identidad, carrito ni reglas de reservas. No commits, push, deploy, migraciones reales ni E01. La autorización de continuación está explícita en el pedido de recuperación del usuario.

El resultado posterior se registra en [SEC01-IMPLEMENTACION.md](SEC01-IMPLEMENTACION.md); este documento conserva la fotografía de recuperación.

## Actualización al cierre de esta recuperación

Instalación raíz y aislada completadas; Next 16.4.3 efectivo, Prisma 6.19.3 efectivo y regenerado. TypeScript, 94 pruebas automáticas, 13 controles HTTP, recorrido UI sintético y build habitual/Turbopack pasaron. Se conserva la estructura y los cambios anteriores. SEC01 sigue **parcial**, por incompatibilidad de lint (8 errores nuevos de reglas sobre código existente, además de 2 anteriores) y avisos residuales Zod/deepmerge-ts. El usuario decidió explícitamente **«No; usar los informes existentes»** ante el envío del árbol a npm: no se reintentará audit, no queda permiso pendiente y la evaluación conserva la limitación de vigencia de los informes guardados. Esta decisión sustituye el paso de repetir audit del plan inicial, pero no acepta por sí sola los riesgos residuales. No se ejecutó E01. Ver el cierre para versiones, evidencia y próximos pasos precisos.
