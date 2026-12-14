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

La [procedencia, licencias y hashes](../../app/fonts/README.md) se mantienen junto a los archivos. Ver [anexo histórico E02](../audits/E02-CIERRE.md) para la migración y [operación](../OPERACION.md) antes de validar cambios.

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
