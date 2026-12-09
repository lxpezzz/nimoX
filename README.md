# nimoX · v1

Web corporativa estática de **nimoX** (diseño web, SEO local y productos QR/NFC en Castellón), construida con Astro, TypeScript y tipografía Manrope Variable autohospedada mediante Fontsource. Hero cinematográfico con GSAP y ScrollTrigger cargados bajo demanda en escritorio con proporción adecuada y sin preferencia de movimiento reducido. Sin rastreadores, cookies no necesarias ni frameworks cliente.

## Desarrollo

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

Subir únicamente el contenido de `dist/` al directorio público del servidor (LucusHost). La tipografía se sirve localmente; no se realizan peticiones a Google Fonts.

## Identidad visual y carpeta `brand/`

`brand/` contiene el kit oficial de identidad corporativa de **nimoX** (`svg/`, `png/`, `webp/`, `avif/`, `jpg/`, `favicons/`, `social/`, `brand-tokens.css` y `html-head-snippet.html`).

- `src/data/brand.ts` centraliza los logotipos SVG (`nimox-logo-primary.svg`, `nimox-logo-dark.svg`), el isotipo `X` (`nimox-icon.svg`) y las tarjetas sociales (`og-image-dark-1200x630.jpg`, `twitter-card-dark-1200x600.png`). Vite publica únicamente los recursos importados con hash para renovar la caché.
- `public/favicon.svg`, `public/favicon.ico` y `public/favicons/*` contienen el paquete completo de favicons, Apple Touch Icon, Safari pinned tab, `site.webmanifest` y `browserconfig.xml` de nimoX.
- `src/styles/global.css` expone los tokens oficiales `--nimox-navy`, `--nimox-terracotta`, `--nimox-terracotta-dark`, `--nimox-terracotta-deep`, `--nimox-coral-light` y `--nimox-cream`.
- Tras compilar, ejecutar `node scripts/verify-brand.mjs` para verificar que los recursos publicados en todas las páginas de nimoX coinciden exactamente con `brand/`. La demo `/demos/huella/` conserva su identidad propia de ejemplo.

## Configuración de marca y dominio

- `src/data/site.ts` centraliza el nombre comercial (`nimoX`), el dominio principal (`https://nimox.es`), teléfono, WhatsApp, navegación y estado de formularios.
- `astro.config.mjs` y `src/data/site.ts` admiten la variable de entorno `PUBLIC_SITE_URL` para sobrescribir el dominio si es necesario.
- **Antes de activar `nimox.es` en producción**, verificar DNS, certificado SSL (para `nimox.es` y `www.nimox.es`) y las redirecciones 301 desde el dominio anterior. De momento se mantienen temporalmente el correo en `src/data/legal.ts` (`7dstudio.es@gmail.com`) y los subdominios de las demos (`src/data/projects.ts`) hasta completar su traslado.

## Hero cinematográfico

La cabecera es fija (`z-index: 50`), fuera de `main` y de cualquier capa animada. Su altura medida compensa las anclas y la reserva móvil; el fondo papel adquiere 97% de opacidad al hacer scroll.

- `src/components/home/Hero.astro`: escena con proyector en escritorio amplio (`>= 1024px`, `aspect-ratio >= 136/100`) y pared limpia en móvil/tablet.
- `src/data/hero-scene.ts`: dimensiones y coordenadas de proyección para `src/images/hero/hero-projector.webp` y `src/images/hero/hero-wall-mobile.webp`.
- `src/scripts/hero-projection.ts` y `src/scripts/cinematic-hero.ts`: homografía CSS `matrix3d` y timeline reversible con ScrollTrigger cargada bajo demanda.
- Móvil, movimiento reducido y modo sin JavaScript conservan todo el contenido esencial sin depender de GSAP.

## Contenido, formularios y bloqueos antes de producción

- `src/data/projects.ts`: proyectos reales (`PSICOINFANTIL CASTELLÓN`, `TAPNOVA`) y demos conceptuales (`MARGEN`, `VALERO`, `HUELLA`).
- `src/data/legal.ts`: datos del titular y condiciones legales. Mantener `publicationReady: false` hasta revisar los textos legales, confirmar proveedores de alojamiento/correo y completar la migración de dominio/correo corporativo.
- `.env.example`: copiar a `.env` si se desea sobrescribir `PUBLIC_WEB3FORMS_KEY` o definir `PUBLIC_SITE_URL`. Nunca subir archivos `.env` al repositorio.

## Verificación estática

```sh
npm run check
npm run build
node scripts/verify-brand.mjs
node scripts/verify-static.mjs
```

La licencia de Manrope se distribuye en `public/manrope-OFL.txt`.
