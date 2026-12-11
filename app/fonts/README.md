# Fuentes locales de FIMU

Instaladas el 26/10/2026 (America/Cayenne). Procedencia: repositorio oficial `google/fonts`, rama `main`. Se descargaron únicamente estos seis archivos mediante HTTPS, sin redirecciones. Los hashes identifican los bytes adquiridos; no se consultó una API adicional para resolver el commit.

Configuración central: `app/fonts.ts`. Guía de uso, sustitución, pesos y rollback: [docs/TIPOGRAFIAS.md](../../docs/referencias/TIPOGRAFIAS.md).

Manrope: títulos, peso variable 200–800. Inter: cuerpo e interfaz, peso variable 100–900. Pacifico: decoración, regular 400. Se conservan las licencias SIL OFL 1.1 originales completas junto a cada fuente, con sus avisos de autoría.

| Archivo | Bytes | SHA-256 |
|---|---:|---|
| [manrope/Manrope-variable.ttf](https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf) | 164700 | `3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6` |
| [manrope/OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt) | 4387 | `58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b` |
| [inter/Inter-variable.ttf](https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf) | 876576 | `29160a80ff49ddcab2c97711247e08b1fab27a484a329ce8b813d820dc559031` |
| [inter/OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt) | 4377 | `5b9321a4298cfeb6b34354164a1c3afc3db114569984c502b9b35d988fd58c57` |
| [pacifico/Pacifico-Regular.ttf](https://raw.githubusercontent.com/google/fonts/main/ofl/pacifico/Pacifico-Regular.ttf) | 329380 | `5b6c0d5334a7bf77dea52b975c5a0c408878c0f7115ed5b6fb151f634b7bf701` |
| [pacifico/OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/pacifico/OFL.txt) | 4389 | `a47e5daeda73568969395c656823102678f2eefb0d7d7ecb47aac4cc17e42204` |

Verificación: firma TrueType y checksum SFNT completo, metadatos de familia/ejes, cobertura española y carga FontFace real en Chrome. Se usó el lector ya incluido en Next, sin instalar herramientas. Evidencia: `output/typography-20261026/verification.json`.

Renombrado local E02.4-U (27/10/2026): Manrope[wght].ttf → Manrope-variable.ttf; Inter[opsz,wght].ttf → Inter-variable.ttf. Binarios y hashes intactos; URLs de procedencia originales conservadas. Nombres simples evitan la diferencia de codificación entre preload y CSS.
