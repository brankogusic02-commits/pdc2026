import type { Language } from './translations';

// Croatian lives at the bare URLs; English and German sit under /en and /de.
export const LANGUAGES: readonly Language[] = ['hr', 'en', 'de'];

const PREFIX = /^\/(en|de)(?=\/|$)/;

/** Language of a URL path: /en/... and /de/... are English and German, everything else Croatian. */
export function langFromPath(pathname: string): Language {
  return (pathname.match(PREFIX)?.[1] as Language | undefined) ?? 'hr';
}

/** The Croatian (unprefixed) path of a page, without a trailing slash: /en/galerija -> /galerija, /de/ -> /. */
export function stripLang(pathname: string): string {
  return pathname.replace(PREFIX, '').replace(/\/+$/, '') || '/';
}

/** The same page in another language. Query and hash are kept: /#kontakt -> /en/#kontakt. */
export function localizePath(to: string, lang: Language): string {
  if (!to.startsWith('/') || to.startsWith('//')) return to; // #anchor, external URL
  const cut = to.search(/[?#]/);
  const base = stripLang(cut === -1 ? to : to.slice(0, cut));
  const rest = cut === -1 ? '' : to.slice(cut);
  if (lang === 'hr') return base + rest;
  return (base === '/' ? `/${lang}/` : `/${lang}${base}`) + rest;
}
