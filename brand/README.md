# Kit de Marca y Activos Web — nimoX

Todos los archivos de este paquete han sido generados directamente desde vectores matemáticos puros (SVG) reconstruidos fielmente a partir de tu logotipo original, garantizando **cero pérdida de calidad** en cualquier resolución (4K, 8K, pantallas Retina e impresión).

## Paleta Oficial de Marca

| Token | Color | Hex | Uso |
| :--- | :--- | :--- | :--- |
| Deep Navy | Tipografía `nimo` | `#13192b` | Textos principales, headers, fondo dark mode |
| Terracotta | Principal `X` | `#db5d3c` | Botones CTA, acentos, enlaces activos |
| Burnt Terracotta | Pliegue `X` | `#c14b2f` | Hover de botones, sombras cálidas |
| Coral Highlight | Brillo `X` | `#ea7a5b` | Detalles luminosos, degradados |
| Warm Cream | Fondo original | `#faf8f4` | Fondo claro editorial |

## Estructura de Carpetas

- **`svg/`** — Vectores maestros (peso ~2 KB, resolución infinita). **Úsalos siempre que puedas en tu web** (header, footer, hero). Incluye versión principal, dark mode, monocromáticas e isotipo `X`.
- **`png/`** — Archivos 4K (`3840×1000` y `4096×4096`) con fondo transparente y compresión sin pérdida. Subcarpeta `png/web/` optimizada para carga ultrarrápida.
- **`webp/`** — WebP 4K **lossless** (sin pérdida de calidad) con fondo transparente, ideal para Google PageSpeed. Incluye subcarpeta `webp/web/`.
- **`avif/`** — Formato web de última generación (aún más ligero que WebP, transparencia incluida).
- **`jpg/`** — Máxima calidad (`quality=98`, subsampling `4:4:4`) en 4K UHD `3840×2160` (16:9) sobre fondo crema `#faf8f4`, blanco `#ffffff` y navy `#13192b`, además de versiones cuadradas `4096×4096`.
- **`favicons/`** — Paquete completo para navegadores, Google Search (`48×48`), iOS (`apple-touch-icon.png`), Android PWA (`192×192`, `512×512`, `maskable`), Safari pinned tab, Windows tiles, `site.webmanifest` y `browserconfig.xml`.
- **`social/`** — Imágenes Open Graph (`1200×630` en PNG/JPG/WebP, modo claro y oscuro), tarjeta X/Twitter (`1200×600`), avatares (`1080×1080`) y portada LinkedIn (`1584×396`).
- **`html-head-snippet.html`** — Código listo para copiar en el `<head>` de tu web.
- **`brand-tokens.css`** — Variables CSS listas para tu hoja de estilos.
