# Tipografías de FIMU

Fecha: 26/10/2026 (America/Cayenne).

Consolidación del 04/12/2026: referencia conservada y contrastada con app/fonts.ts. Para el estado del proyecto usar el [centro documental](../README.md). La guía anterior de la raíz está en el [archivo histórico](../archivo/raiz/TIPOGRAFIAS.md).

## Estado real: fuentes locales implementadas

**Manrope, Inter y Pacifico están implementadas mediante `next/font/local`.** Se descargaron exclusivamente los seis archivos autorizados desde `google/fonts`, sin dependencias nuevas. Black Ops One se retiró de la configuración activa. Los ejemplos de configuración siguientes corresponden al código instalado.

| Uso | Familia | Clases y variable |
|---|---|---|
| Títulos y productos, h1–h6 | Manrope | `.font-heading`, alias `.font-title`, `--font-heading` |
| Cuerpo, precios, navegación, botones, inputs y descripciones | Inter | `.font-body`, `--font-body` |
| Decoración | Pacifico | `.font-decorative`, alias `.font-accent`, `--font-decorative` |

`app/fonts.ts` carga las tres familias. `app/layout.tsx` importa sus exportaciones y aplica las clases `variable` al body. `app/globals.css` asigna las familias por función. Los componentes consumen clases sin importar fuentes individualmente; no se modificaron sus archivos ni la lógica de negocio.

`app/fonts/README.md` conserva procedencia, fecha y hashes de los seis archivos. La guía histórica `TIPOGRAFIAS.md` de la raíz queda sustituida por esta guía.

## Archivos instalados y procedencia

Los TTF son archivos originales, no fragmentos de cachés anteriores. Se validaron firma TrueType, checksum SFNT completo, familia interna, pesos, glifos españoles y carga real en Chrome. Manrope declara internamente `Manrope ExtraLight` porque su eje variable comienza en 200; cubre 200–800. Inter incluye los ejes de peso y tamaño óptico; Pacifico es regular 400.

Archivos descargados el 26/10/2026 desde la rama `main` del repositorio oficial Google Fonts:

| Origen oficial | Archivo original | Ruta instalada |
|---|---|---|
| [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) | `Manrope[wght].ttf` | `app/fonts/manrope/Manrope-variable.ttf` |
| Misma carpeta de Manrope | `OFL.txt` | `app/fonts/manrope/OFL.txt` |
| [Inter](https://github.com/google/fonts/tree/main/ofl/inter) | `Inter[opsz,wght].ttf` | `app/fonts/inter/Inter-variable.ttf` |
| Misma carpeta de Inter | `OFL.txt` | `app/fonts/inter/OFL.txt` |
| [Pacifico](https://github.com/google/fonts/tree/main/ofl/pacifico) | `Pacifico-Regular.ttf` | `app/fonts/pacifico/Pacifico-Regular.ttf` |
| Misma carpeta de Pacifico | `OFL.txt` | `app/fonts/pacifico/OFL.txt` |

Se conservan las tres licencias SIL OFL 1.1 completas, con autoría, cinco condiciones, terminación y disclaimer. No se consultó una API adicional para resolver el commit de `main`: los SHA-256 en `app/fonts/README.md` identifican exactamente los bytes incorporados. Para futuras sustituciones, conservar licencia y procedencia, y verificar familia, pesos y cobertura española. Los TTF se usan sin conversión.

## Configuración local activa

Contenido de `app/fonts.ts`, único punto de carga:

```ts
import localFont from "next/font/local";

export const headingFont = localFont({
  src: "./fonts/manrope/Manrope-variable.ttf",
  weight: "200 800",
  style: "normal",
  variable: "--font-heading",
  display: "swap",
});

export const bodyFont = localFont({
  src: "./fonts/inter/Inter-variable.ttf",
  weight: "100 900",
  style: "normal",
  variable: "--font-body",
  display: "swap",
});

export const decorativeFont = localFont({
  src: "./fonts/pacifico/Pacifico-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-decorative",
  display: "swap",
});
```

Importación en `app/layout.tsx`:

```tsx
import { headingFont, bodyFont, decorativeFont } from "./fonts";
```

Valor de `className` del body:

```tsx
className={`${headingFont.variable} ${bodyFont.variable} ${decorativeFont.variable} antialiased`}
```

Metadata, `lang="es"`, AuthProvider y children se conservaron. No hay referencias a `blackOps` ni loaders de Google en código activo.

Bloque tipográfico de `app/globals.css`. El body mantiene Inter y sus colores; el CSS posterior de precios, responsive y foco de E02/E06 se conserva íntegro:

```css
/* Alias conservados para los componentes existentes. */
h1, h2, h3, h4, h5, h6,
.font-heading, .font-title,
:is(h1, h2, h3, h4, h5, h6).font-body {
  font-family: var(--font-heading), Arial, sans-serif;
}

/* Los precios con ambas clases y los controles utilizan Inter. */
.font-body,
nav, button, input, select, textarea,
button.font-title, a.font-title, label.font-title,
nav .font-title:not(h1):not(h2):not(h3):not(h4):not(h5):not(h6) {
  font-family: var(--font-body), Arial, Helvetica, sans-serif;
}

.font-decorative, .font-accent {
  font-family: var(--font-decorative), cursive, serif;
}
```

Las clases antiguas quedan como alias semánticos, sin conservar Black Ops One. Los precios con `font-body font-title` en `app/components/ProductoCard.tsx` y `app/components/ProductoModal.tsx` usan Inter por el orden de las reglas CSS. Los controles con `font-title` usan Inter por especificidad. El selector de encabezados con `.font-body` garantiza Manrope en el h3 de ProductoCard sin editarlo. Los encabezados y la marca h1 de Navbar usan Manrope. El orden de clases en JSX no determina la cascada. Se conservaron tamaños, pesos de las clases existentes, espaciados, colores y lógica.

Ejemplos de uso:

```tsx
<h2 className="font-heading">Novedades</h2>
<p className="font-body">Descripción del producto</p>
<span className="font-decorative">Una pieza única</span>
```

## Cambiar cada familia manualmente

Los cambios se concentran en `app/fonts.ts`:

1. Para sustituir **Manrope**, colocar el nuevo archivo y su licencia en `app/fonts/encabezados/`. En `headingFont`, cambiar `src` a su ruta relativa, por ejemplo `./fonts/encabezados/NuevaFuente-Regular.woff2`, y `weight` a `"400"` si es un archivo regular estático. Conservar `--font-heading` y el nombre exportado.
2. Para sustituir **Inter**, hacer lo mismo en `bodyFont`, por ejemplo `src: "./fonts/texto/NuevaFuente-Regular.woff2"`. Conservar `--font-body`. Esto modifica el cuerpo y los controles que usan esa variable.
3. Para sustituir **Pacifico**, editar `decorativeFont`, por ejemplo `src: "./fonts/decoracion/NuevaFuente-Regular.woff2"`. Conservar `--font-decorative`; las clases decorativas y su alias seguirán funcionando.

Los nombres `NuevaFuente-Regular.woff2` son ejemplos: solo usar rutas a archivos auténticos previamente incorporados. Nunca declarar rangos de pesos o estilos que el archivo no soporte.

## Modificar pesos

El loader declara qué pesos están disponibles; CSS selecciona cuál usar. `font-normal`, `font-medium`, `font-semibold` y `font-bold` corresponden a 400, 500, 600 y 700. Manrope variable cubre 200–800, Inter variable 100–900, Pacifico regular solo 400. Para dos archivos estáticos auténticos, cambiar `src` por una lista y quitar el `weight` superior:

```ts
src: [
  { path: "./fonts/texto/NuevaFuente-Regular.woff2", weight: "400", style: "normal" },
  { path: "./fonts/texto/NuevaFuente-Bold.woff2", weight: "700", style: "normal" },
],
```

No añadir un peso 700 a Pacifico regular: podría producir negrita sintética. Para cursiva real hace falta el archivo correspondiente y una entrada `style: "italic"`; no se incluye en esta migración normal.

## Cambiar la fuente de toda la aplicación

Cambiar solo el body no reemplaza encabezados ni decoración explícitos. Para unificar todo en la familia de `bodyFont`, cambiar en el bloque tipográfico de `app/globals.css` las referencias `var(--font-heading)` y `var(--font-decorative)` por `var(--font-body)`. No cambiar los colores ni otras reglas. Si ya no se usan, retirar las declaraciones/imports/clases de headingFont y decorativeFont para evitar precargas innecesarias. Mantener las clases semánticas permite restaurar después las tres familias.

## Agregar una cuarta fuente

Incorporar archivo auténtico y licencia; agregar en `app/fonts.ts`, por ejemplo:

```ts
export const extraFont = localFont({
  src: "./fonts/extra/FuenteExtra-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-extra",
  display: "swap",
});
```

Importar `extraFont` en `app/layout.tsx` y añadir `${extraFont.variable}` a la clase del body. Añadir en `app/globals.css`:

```css
.font-extra { font-family: var(--font-extra), sans-serif; }
```

Usar `<span className="font-extra">Texto especial</span>`. No volver a declarar el loader en cada componente.

## Volver a la configuración anterior

Antes de migrar, guardar copias de `app/layout.tsx` y `app/globals.css` del árbol de trabajo actual: contienen cambios previos que no deben perderse mediante `git restore` indiscriminado. Si la migración falla, restituir solo los fragmentos tipográficos desde esas copias, retirar el import de `./fonts` y volver a las declaraciones de Google y a las clases variables originales. La configuración original usa Black Ops One 400 (`--font-title`), Inter (`--font-body`) y Pacifico 400 (`--font-accent`), todos con `subsets: ['latin']` y `display: 'swap'`.

Las copias de esta migración están en `output/typography-20261026/layout.before.tsx.txt` y `output/typography-20261026/globals.before.css`. Compararlas antes de restaurar para no eliminar cambios futuros. El rollback restaura también la dependencia de Google durante el build y su bloqueo offline conocido. Después de retirar el import, `app/fonts.ts` deja de estar conectado al layout; los assets pueden conservarse para retomar la migración.

## Validación local

Desde la raíz, sin instalaciones:

```powershell
node node_modules/typescript/bin/tsc --noEmit --incremental false
node node_modules/eslint/bin/eslint.js app/layout.tsx app/fonts.ts
rg -n 'Black_Ops_One|Black Ops One|blackOps|--font-title|--font-accent' app --glob '*.tsx' --glob '*.ts' --glob '*.css'
```

La búsqueda de referencias de código queda vacía (`rg` devuelve 1 cuando no encuentra coincidencias). Los alias `.font-title` y `.font-accent` son intencionados y no cargan la familia anterior. ESLint actual no tiene parser CSS ni Markdown. La comprobación específica `node output/typography-20261026/verify.cjs` valida binarios/licencias y 12 casos de cascada/carga en Chrome, con peticiones abortadas y sin servidor. Usa únicamente dependencias existentes; requiere Chrome. No se repitieron E01/E06.

Para el build, usar únicamente `docs/audits/sec01-tools/verify-e021.cjs` en modo `build` con `E022_FINAL=1`, después de preparar la copia aislada `.next-sec01-validation` y un checkpoint que registre y revise los cambios tipográficos autorizados. El runner compara hashes del proyecto, la copia y `output/e022/source-checkpoint.json`: no regenerar ese checkpoint a ciegas ni desactivar las assertions. Conservar evidencia histórica antes de una nueva ejecución, ya que el runner escribe en `output/e022/build.log` y `build.result.json`. Mantener `e021-build-guard.cjs`, entorno sintético sin .env y servidor aislado detenido. Solo entonces ejecutar una vez:

```powershell
$env:E022_FINAL = '1'
node docs/audits/sec01-tools/verify-e021.cjs build
Remove-Item Env:E022_FINAL
```

No usar `npm run build` directo como sustituto del runner protegido. El build anterior falló al descargar fuentes de Google; el único build de esta migración terminó con exit 0. Los archivos locales eliminan la descarga de fuentes durante compilación. Para cambios posteriores hay que volver a verificar hashes y copia; no ejecutar a ciegas el script de preparación archivado, que compara específicamente con el baseline previo a esta migración.

Tras disponer de una sesión local aislada autorizada, comprobar en DevTools las familias realmente renderizadas, las tres clases y h1–h6, precios, botones e inputs; revisar saltos de línea a 320, 390, 768 y 1280 px y acentos españoles. Cambiar una familia altera métricas y puede cambiar los saltos aun conservando tamaños y espaciados. No levantar servicios reales para esta revisión.

## Resultado de esta entrega

- TypeScript ejecutado: exit 0.
- Lint relevante: exit 0, sin errores ni warnings finales (`app/fonts.ts`, `app/layout.tsx` y los dos scripts de evidencia). Se corrigió un warning inicial de variable no utilizada en el generador del informe.
- Referencias antiguas: cero en código activo; tampoco se importa `next/font/google`. CSS compilado contiene las tres variables nuevas y no contiene Black Ops One.
- Verificación específica: tres binarios auténticos, tres OFL completas, cobertura española, checksum SFNT y **12/12 comprobaciones de carga/cascada** con Chrome aislado. CSS no tipográfico preservado. No se ejecutaron regresiones E01/E06 ni servicios reales.
- Build protegido existente: **una ejecución, exit 0, 33/33 páginas**. Prisma Client se generó localmente como parte del script existente; no hubo migraciones ni consultas a bases de datos. Advertencia previa de Next sobre `middleware`/`proxy`, fuera de alcance.
- Integridad: 86 archivos previos contrastados antes de sincronizar; solo dos archivos funcionales existentes cambiaron, más `app/fonts.ts` y seis assets nuevos. Checkpoint actualizado a 93 archivos. Guards y runner sin modificaciones. Sin archivos .env en la copia.
- Después del build solo se actualizó documentación, incluido `app/fonts/README.md` dentro del checkpoint. Se conservó el checkpoint exacto del build en `output/typography-20261026/source-checkpoint.build.json`, se sincronizó ese README y se verificaron nuevamente los 93 hashes sin recompilar.
- Preflight inicial: no pudo leer el manifiesto ausente del build anterior fallido. No se desactivaron assertions. Después del único build, el preflight existente pasó con 93 archivos y seis transportes bloqueados.
- Log incremental del build: 17 instalaciones del guard, dos intentos salientes denegados y dos conexiones IPC loopback permitidas para compilación. No se habilitaron conexiones externas; la protección existente es de proceso, no un firewall del sistema.
- **E02.2 queda cerrada técnicamente** al resolver su bloqueo de build; conserva las validaciones funcionales previas. E02.3 no iniciada. La comprobación de fuentes es aislada, no una nueva regresión visual de toda la aplicación.
- Evidencia: `output/e022/build.log`, `build.result.json`, `preflight.json` y `source-checkpoint.json`; respaldos históricos y comprobaciones en `output/typography-20261026/`. La única descarga realizada fue la de los seis archivos autorizados; sin instalaciones, .env, cambios de guards, servicios, commit, push ni deploy.

E02.4-U (27/10/2026): los nombres locales Manrope-variable.ttf e Inter-variable.ttf sustituyen los nombres originales con corchetes; los archivos remotos de procedencia, bytes, licencias y configuración tipográfica se conservan.
