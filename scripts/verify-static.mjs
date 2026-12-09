// Verifica el artefacto generado, sin red ni mutaciones de la aplicación.
import assert from 'node:assert/strict';
import { readFile, readdir, access, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const read = file => readFile(file, 'utf8');
const activeOrigin = (process.env.PUBLIC_SITE_URL?.trim() || 'https://7dstudio.es').replace(/\/+$/, '');
const sitemapFiles = (await readdir('dist')).filter(name => /^sitemap.*\.xml$/.test(name));
const sitemap = (await Promise.all(sitemapFiles.map(name => read(join('dist', name))))).join('\n');
const pending = ['/aviso-legal/', '/politica-de-privacidad/', '/politica-de-cookies/', '/condiciones-de-contratacion/'];
for (const route of pending) {
  const html = await read(`dist${route}index.html`);
  assert.match(html, /name="robots" content="noindex, follow"/);
  assert.ok(!sitemap.includes(`${activeOrigin}${route}`), `Legal pendiente en sitemap: ${route}`);
}
assert.ok(sitemap.includes(`${activeOrigin}/contacto/`));
assert.ok(!sitemap.includes('/demos/'));
assert.ok(!sitemap.includes('/404'));
await access('dist/404.html');
const manifest = JSON.parse(await read('dist/favicons/site.webmanifest'));
assert.equal(manifest.short_name, 'nimoX');
for (const icon of manifest.icons) {
  await access(`dist${icon.src}`);
}
for (const file of ['dist/index.html', 'dist/404.html']) {
  const html = await read(file);
  assert.ok(!/serviceWorker/.test(html));
  assert.ok(html.includes('href="/favicons/site.webmanifest"'));
  for (const [, url] of html.matchAll(/(?:href|src)="(\/(?:_astro\/[^"?#]+|favicon\.(?:svg|ico)|favicons\/[^"?#]+))"/g)) {
    await access(`dist${url}`);
  }
}
await mkdir('.impeccable/review/phase3', { recursive: true });
await writeFile('.impeccable/review/phase3/static.json', JSON.stringify({ legalNoindex: pending, legalExcluded: true, contactIndexed: true, demosExcluded: true, custom404: true, manifestValid: true, localResourcesExist: true }, null, 2));
console.log('OK: 404, manifest e iconos PWA, recursos locales, legales pendientes noindex/fuera de sitemap; Contacto conservado.');
