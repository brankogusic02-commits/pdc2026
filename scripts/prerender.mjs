// Writes a static HTML file for every route in every language, with the page's own
// <html lang>, <title>, description, canonical, hreflang alternates, Open Graph tags,
// JSON-LD and rendered content. Croatian is at /, English under /en, German under /de.
// Netlify serves /usluge/x from dist/usluge/x.html, /en/ from dist/en/index.html and unknown
// URLs from dist/404.html (status 404); /en/* and /de/* get their own 404 through public/_redirects.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, getSeo, allPaths, SITE, LANGUAGES, localizePath, BUSINESS_LD } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n</head>`);
}

// The business JSON-LD in index.html is written in Croatian; /en and /de pages get its text in their language.
const BUSINESS_RE = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
function businessLd(html, lang) {
  const text = BUSINESS_LD[lang];
  if (!text) return html;
  if (!BUSINESS_RE.test(html)) throw new Error('Business JSON-LD block not found in index.html');
  return html.replace(BUSINESS_RE, (_, open, json, close) => {
    const { places, ...translated } = text;
    const data = { ...JSON.parse(json), ...translated };
    data.areaServed = data.areaServed.map((name) => places[name] ?? name);
    return `${open}\n    ${JSON.stringify(data, null, 2).replace(/</g, '\\u003c').replace(/\n/g, '\n    ')}\n  ${close}`;
  });
}

/** dist file for a URL path: / -> index.html, /en/ -> en/index.html, /en/galerija -> en/galerija.html */
const fileFor = (urlPath) => (urlPath.endsWith('/') ? `${urlPath.slice(1)}index.html` : `${urlPath.slice(1)}.html`);

const written = new Map(); // URL path -> { html, lang }

async function page(route, seo, outFile) {
  const url = `${SITE.origin}${seo.path}`;
  let html = template;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${seo.lang}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  html = setMeta(html, 'property', 'og:locale', seo.locale);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:image', seo.image);
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', seo.image);
  // Canonical is the page's own language URL, followed by the same page in the other languages.
  const hreflang = seo.alternates.map((a) => `\n  <link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`).join('');
  html = seo.noindex
    ? html.replace(/\s*<link rel="canonical"[^>]*>/, '')
    : html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />${hreflang}`);
  html = businessLd(html, seo.lang);
  html = html.replace(
    /<script type="application\/ld\+json" id="ld-page">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="ld-page">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  );
  html = html.replace('<!--app-->', await render(route));
  const file = path.join(dist, outFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  written.set(route, { html, lang: seo.lang });
  return file;
}

for (const lang of LANGUAGES) {
  for (const p of allPaths()) {
    const route = localizePath(p, lang);
    await page(route, getSeo(p, lang), fileFor(route));
  }
  const notFound = localizePath('/404', lang);
  await page(notFound, getSeo('/404', lang), fileFor(notFound));
  console.log(`prerendered ${allPaths().length} pages + 404 (${lang})`);
}

// Every internal link must lead to a page that exists and stay in the language of the page it is on.
const PAGE_LINK = /<a\b[^>]*?\shref="(\/[^"#?]*)[^"]*"[^>]*>/g;
const problems = [];
for (const [route, { html, lang }] of written) {
  const prefix = lang === 'hr' ? '' : `/${lang}`;
  for (const [tag, href] of html.matchAll(PAGE_LINK)) {
    if (/\.[a-z0-9]+$/i.test(href)) continue; // files (images, PDFs), not pages
    if (!written.has(href)) problems.push(`${route}: broken link ${href}`);
    else if (/\shreflang="/i.test(tag)) continue; // language switch
    else if (written.get(href).lang !== lang || !href.startsWith(`${prefix}/`)) problems.push(`${route}: link ${href} leaves the page language (${lang})`);
  }
  if (!/<form[^>]*\sname="upit"[^>]*\sdata-netlify="true"/.test(html) && !route.endsWith('/404') && !route.endsWith('/privatnost')) {
    problems.push(`${route}: Netlify form "upit" is missing from the prerendered HTML`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  throw new Error(`${problems.length} link/form problem(s) in the prerendered pages`);
}
console.log(`checked internal links on ${written.size} pages`);

// sitemap.xml from the same route list: every page in every language, each with its hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const urls = allPaths()
  .flatMap((p) =>
    LANGUAGES.map((lang) => {
      const seo = getSeo(p, lang);
      const alts = seo.alternates.map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`).join('');
      return `  <url>\n    <loc>${SITE.origin}${seo.path}</loc>\n    <lastmod>${today}</lastmod>${alts}\n  </url>`;
    }),
  )
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
console.log('sitemap.xml written');

// llms.txt: public/llms.txt holds the hand-written facts; the reviews and the list of
// pages are added here from the same data as the site, so new pages are never missing.
const withText = SITE.reviews.filter((r) => r.text);
const reviews = [
  '## Customer reviews',
  '',
  `Google reviews shown on pdc.hr: ${SITE.reviews.length}, each rated ${Math.min(...SITE.reviews.map((r) => r.stars))} out of 5 stars. Source: ${SITE.googleReviews}`,
  '',
  ...withText.map((r) => `- ${r.name} (${r.stars}/5): "${r.text}"`),
];
const LANG_NAME = { hr: 'Croatian (Hrvatski)', en: 'English', de: 'German (Deutsch)' };
const pages = [
  '## All pages',
  '',
  'Every page of the site exists in Croatian (no prefix), English (/en/) and German (/de/), each at its own URL. Each town has its own page.',
  ...LANGUAGES.flatMap((lang) => [
    '',
    `### ${LANG_NAME[lang]}`,
    '',
    ...allPaths()
      .filter((p) => p !== '/privatnost')
      .map((p) => {
        const seo = getSeo(p, lang);
        return `- [${seo.title.replace(/[[\]]/g, '')}](${SITE.origin}${seo.path}): ${seo.description}`;
      }),
  ]),
];
const llmsFile = path.join(dist, 'llms.txt');
fs.writeFileSync(llmsFile, `${fs.readFileSync(llmsFile, 'utf8').trimEnd()}\n\n${reviews.join('\n')}\n\n${pages.join('\n')}\n`);
console.log('llms.txt written');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
