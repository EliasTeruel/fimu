# Continuidad para retomar el proyecto

Actualizada: **05/12/2026**. Leer [README](README.md), [MEJORAS](MEJORAS.md) y el mismo [PENDIENTES](PENDIENTES.md) que se mantiene como cola central.

## Estado actual

- Repositorio fimu2025 dentro de fimu, Windows/PowerShell. Usar npm.cmd si npm.ps1 está bloqueado. Hay trabajo acumulado sin commit: inspeccionar Git y preservar cambios ajenos. Base de diffs: 8466df03105677fe4b4a14b3fe4fdaded3fccf20.
- Next 16.4.3, React 19.2.0 y Prisma/client/adapter 7.10.1. No repetir instalaciones o migraciones realizadas sin causa.
- Última mejora funcional: E08.2, coordinación de sesión/rol en AuthProvider. La interfaz no es la autorización del servidor. E08.1 ya exceptúa sólo dos GET públicos; E07.1 entrega primera página junto a categorías; E04.2 difiere ReservaConfig; OP02 retiró el cierre global de Node de dev:clean.
- Última revisión funcional: snapshot review-20261205-r3, **417/417 pruebas**, Prisma, build, tipos y lint aprobados; cinco advertencias lint anteriores. Evidencia output/e071-20261204/review-r5. Los recorridos de navegador anteriores conservan su propia fecha/alcance.
- Última organización documental: 21 fichas en [issues](issues/README.md), con instrucciones específicas y enlaces desde PENDIENTES. La creación de fichas no ejecutó ni cerró sus trabajos.
- El ZIP r15 corresponde a RC03 local y no contiene las mejoras posteriores. R12 es una referencia anterior. Ninguno es un fallback productivo confirmado. Renovación de entrega: [ISSUE-021](issues/021-renovar-candidato.md).

## Cómo continuar

Elegir una ficha desde PENDIENTES y leer su alcance, condiciones de inicio, documentación y criterios de cierre. Su prompt permite iniciar el trabajo con contexto. Mantener actualizados ese mismo archivo y la ficha; añadir evidencia en audits cuando corresponda. No crear colas paralelas ni marcar análisis como implementación.

E08 sigue parcial por mediciones de páginas/proveedores; E07 requiere métricas reales antes de decidir SSR. Idempotencia y mantenimiento acotado son opciones locales. Recuperación operativa, integración, entornos y cron necesitan los recursos y alcances indicados en sus fichas. Comprobar conexiones disponibles antes de asumir acceso: el usuario indicó que conectaría Vercel y Supabase, pero no hay verificación remota registrada.

No repetir imports de modales públicos descartados, E04.1/E04.2, E07.1, OP02 o E08.1/E08.2 como si siguieran pendientes. Las etapas anteriores están documentadas en MEJORAS y audits, y las guías reemplazadas en archivo.

## Límites persistentes

No leer, imprimir ni copiar .env, credenciales o datos personales. App/build/pruebas en copia permitida, Docker sin red y variables sintéticas; localhost no aísla producción. Separación de entornos pospuesta por el propietario: retomar su decisión antes de crear recursos reales.

No publicar, activar cron, enviar mensajes, migrar ni restaurar servicios reales como parte de una prueba local. No git reset/clean, cierre global de Node o detención de contenedores ajenos. No repetir checks verdes sin cambios o dudas nuevas. Documentación sola se verifica con enlaces, cobertura e integridad, sin ejecutar la app.
