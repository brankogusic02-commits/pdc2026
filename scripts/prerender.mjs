// Writes a static HTML file for every route, with the page's own <title>,
// description, canonical, Open Graph tags, JSON-LD and rendered content.
// Netlify serves /usluge/x from dist/usluge/x.html and unknown URLs from dist/404.html (status 404).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, getSeo, allPaths } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n</head>`);
}

async function page(route, seo, outFile) {
  const url = `https://pdc.hr${seo.path === '/' ? '/' : seo.path}`;
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:image', seo.image);
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', seo.image);
  html = seo.noindex
    ? html.replace(/\s*<link rel="canonical"[^>]*>/, '')
    : html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = html.replace(
    /<script type="application\/ld\+json" id="ld-page">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="ld-page">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  );
  html = html.replace('<!--app-->', await render(route));
  const file = path.join(dist, outFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return file;
}

for (const p of allPaths()) {
  const out = p === '/' ? 'index.html' : `${p.slice(1)}.html`;
  await page(p, getSeo(p), out);
  console.log('prerendered', p);
}
await page('/404', getSeo('/404'), '404.html');
console.log('prerendered 404');

// sitemap.xml from the same route list
const today = new Date().toISOString().slice(0, 10);
const urls = allPaths()
  .map((p) => `  <url><loc>https://pdc.hr${p}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('sitemap.xml written');
