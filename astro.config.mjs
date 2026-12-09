import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { legal, legalLinks } from './src/data/legal.ts';

// Dominio operativo actual (7dstudio.es). Preparado para migrar a https://nimox.es
// mediante PUBLIC_SITE_URL o actualizando este valor tras autorización expresa.
const siteUrl = (process.env.PUBLIC_SITE_URL?.trim() || 'https://7dstudio.es').replace(/\/+$/, '');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  vite: {
    build: {
      // Evita incrustar los SVG de brand/ como data: URI para mantener URLs HTTPS válidas en JSON-LD y caché inmutable.
      assetsInlineLimit: (filePath) => (filePath.includes('brand') ? false : undefined),
    },
  },
  integrations: [sitemap({
    filter: (page) => {
      const pathname = new URL(page).pathname;
      const isLegalPage = legalLinks.some((link) => link.href !== '/contacto/' && link.href === pathname);
      return !pathname.startsWith('/demos/') && (legal.publicationReady || !isLegalPage);
    },
  })],
});
