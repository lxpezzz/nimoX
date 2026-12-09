import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { legal, legalLinks } from './src/data/legal.ts';

// Dominio principal de producción (https://nimox.es). Sobrescribible con PUBLIC_SITE_URL.
const siteUrl = (process.env.PUBLIC_SITE_URL?.trim() || 'https://nimox.es').replace(/\/+$/, '');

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
