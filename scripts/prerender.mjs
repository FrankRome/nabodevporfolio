// Genera el HTML estático de cada idioma (/ y /en/) con el contenido ya renderizado,
// los metadatos SEO y el sitemap. Se ejecuta después de `vite build` y del build SSR.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, renderHead, LANG_PATH, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<html lang="es">', '<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`index.html no contiene ${marker}`);
}

for (const lang of Object.keys(LANG_PATH)) {
  const html = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', renderHead(lang))
    .replace('<!--app-html-->', render(lang));
  const outDir = path.join(dist, LANG_PATH[lang]);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`prerender: ${LANG_PATH[lang]} (${(html.length / 1024).toFixed(1)} KB)`);
}

const today = new Date().toISOString().slice(0, 10);
const alternates = Object.entries(LANG_PATH)
  .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`)
  .join('\n');
const urls = Object.values(LANG_PATH)
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
console.log('prerender: sitemap.xml');

fs.rmSync(ssrDir, { recursive: true, force: true });
