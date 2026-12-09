// Comprueba la identidad publicada de nimoX tras npm run build, sin servidor ni red.
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';

const read = path => readFile(path, 'utf8');
const brandRoot = 'brand';
const activeOrigin = (process.env.PUBLIC_SITE_URL?.trim() || 'https://nimox.es').replace(/\/+$/, '');

// Verificar favicons y archivos PWA copiados desde brand/favicons/
for (const [source, target] of [
  [`${brandRoot}/favicons/favicon.svg`, 'dist/favicon.svg'],
  [`${brandRoot}/favicons/favicon.ico`, 'dist/favicon.ico'],
  [`${brandRoot}/favicons/favicon.svg`, 'dist/favicons/favicon.svg'],
  [`${brandRoot}/favicons/favicon.ico`, 'dist/favicons/favicon.ico'],
  [`${brandRoot}/favicons/favicon-16x16.png`, 'dist/favicons/favicon-16x16.png'],
  [`${brandRoot}/favicons/favicon-32x32.png`, 'dist/favicons/favicon-32x32.png'],
  [`${brandRoot}/favicons/apple-touch-icon.png`, 'dist/favicons/apple-touch-icon.png'],
  [`${brandRoot}/favicons/safari-pinned-tab.svg`, 'dist/favicons/safari-pinned-tab.svg'],
  [`${brandRoot}/favicons/browserconfig.xml`, 'dist/favicons/browserconfig.xml'],
  [`${brandRoot}/favicons/android-chrome-192x192.png`, 'dist/favicons/android-chrome-192x192.png'],
  [`${brandRoot}/favicons/android-chrome-512x512.png`, 'dist/favicons/android-chrome-512x512.png'],
  [`${brandRoot}/favicons/android-chrome-maskable-512x512.png`, 'dist/favicons/android-chrome-maskable-512x512.png'],
]) {
  assert.deepEqual(await readFile(target), await readFile(source), target);
}
await access('dist/favicons/site.webmanifest');

// Comprobar todas las páginas de nimoX; la demo Huella conserva su propia identidad visual.
const pages = (await readdir('dist', { recursive: true }))
  .map(path => path.replaceAll('\\', '/'))
  .filter(path => path.endsWith('.html') && !path.startsWith('demos/'));

for (const page of pages) {
  const html = await read(`dist/${page}`);
  // Excluir únicamente las excepciones activas conservadas temporalmente (correo y subdominios de demos).
  const withoutAllowedLegacy = html
    .replace(/7dstudio\.es@gmail\.com/gi, '')
    .replace(/https:\/\/(?:peluqueria|asesoria)\.7dstudio\.es\/?/gi, '');
  assert.ok(!/7d\s?studio|logo-7dstudio|7dstudio-logo|7dstudio-isotipo|simbolo-7dstudio|simbolometal-7d/i.test(withoutAllowedLegacy), `Referencia comercial o recurso antiguo en ${page}`);
  assert.match(html, /src="\/_astro\/nimox-logo-primary\.[^" ]+\.svg"/, `Logo principal nimoX en ${page}`);
  assert.ok(html.includes('href="/favicons/apple-touch-icon.png"'), `Apple touch icon en ${page}`);
  assert.ok(html.includes('href="/favicons/site.webmanifest"'), `Web manifest en ${page}`);
  for (const [property, ext] of [['og:image', '.jpg'], ['twitter:image', '.png']]) {
    const match = html.match(new RegExp(`(?:property|name)="${property}" content="([^"]+)"`));
    assert.ok(match, `${property} presente en ${page}`);
    const url = new URL(match[1]);
    assert.equal(url.origin, activeOrigin, `${property} origin en ${page}`);
    assert.ok(url.pathname.endsWith(ext), `${property} extensión ${ext} en ${page}`);
    await access(`dist${url.pathname}`);
  }
  for (const [, resource] of html.matchAll(/(?:src|href)="(\/_astro\/nimox-[^"]+\.svg)"/g)) {
    await access(`dist${resource}`);
  }
}

const assets = await readdir('dist/_astro');
for (const [folder, file] of [
  ['svg', 'nimox-logo-primary.svg'],
  ['svg', 'nimox-logo-dark.svg'],
  ['svg', 'nimox-icon.svg'],
  ['social', 'og-image-dark-1200x630.jpg'],
  ['social', 'twitter-card-dark-1200x600.png'],
]) {
  const extension = file.slice(file.lastIndexOf('.'));
  const stem = file.slice(0, -extension.length);
  const built = assets.filter(name => name.startsWith(`${stem}.`) && name.endsWith(extension));
  assert.equal(built.length, 1, `Recurso único de brand/: ${file}`);
  assert.deepEqual(
    await readFile(`dist/_astro/${built[0]}`),
    await readFile(`${brandRoot}/${folder}/${file}`),
    `El recurso publicado debe proceder de brand/: ${file}`,
  );
}
assert.ok(assets.some(name => /^nimox-icon\..*\.svg$/.test(name)));
assert.ok(assets.some(name => /^nimox-logo-dark\..*\.svg$/.test(name)));
console.log(`OK: identidad nimoX verificada en ${pages.length} páginas (logos/isotipos SVG, favicons/PWA y tarjetas sociales).`);
