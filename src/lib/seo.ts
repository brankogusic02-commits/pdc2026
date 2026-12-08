import { SITE } from '../site';
import { partnerCopy } from '../content/partners';
import { homeFaq } from '../content/faq';
import { translations, type Language } from '../i18n/translations';
import { LANGUAGES, langFromPath, localizePath, stripLang } from '../i18n/paths';
import { landingPages, landingPageOrder } from '../pages/landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from '../pages/b2bLandingPagesData';

// Public URL slug -> key in translations.partners.items
export const PARTNER_SLUGS = {
  husqvarna: 'husqvarna',
  'atlas-copco': 'atlasCopco',
  hilti: 'hilti',
} as const;
export type PartnerSlug = keyof typeof PARTNER_SLUGS;

export type PageSeo = {
  title: string;
  description: string;
  path: string; // canonical path, in the page's own language (/en/..., /de/...)
  lang: Language;
  locale: string; // Open Graph locale, e.g. de_DE
  /** hreflang alternates (hr, en, de, x-default) as absolute URLs; empty for pages that are not indexed. */
  alternates: { hreflang: string; href: string }[];
  image: string;
  noindex?: boolean;
  jsonLd: object[];
};

const DEFAULT_IMAGE = `${SITE.origin}/images/og-pdc.jpg`;

const OG_LOCALE: Record<Language, string> = { hr: 'hr_HR', en: 'en_GB', de: 'de_DE' };

/**
 * English and German text for the business JSON-LD block in index.html
 * (the Croatian one is written there by hand). Used when prerendering /en and /de;
 * `places` renames the entries of areaServed.
 */
export const BUSINESS_LD: Partial<Record<Language, { description: string; knowsAbout: string[]; places: Record<string, string> }>> = {
  en: {
    description: 'Diamond cutting, core drilling, new openings, and grinding and polishing of concrete in Rijeka, the Kvarner region and across Croatia.',
    knowsAbout: ['diamond concrete cutting', 'concrete core drilling', 'openings in concrete', 'concrete grinding', 'concrete polishing', 'Husqvarna Superfloor'],
    places: { 'Primorsko-goranska županija': 'Primorje-Gorski Kotar County', Istra: 'Istria', Hrvatska: 'Croatia' },
  },
  de: {
    description: 'Diamantschneiden, Kernbohrungen, neue Öffnungen sowie Schleifen und Polieren von Beton in Rijeka, der Kvarner-Bucht und in ganz Kroatien.',
    knowsAbout: ['Betonschneiden mit Diamantwerkzeug', 'Kernbohrungen in Beton', 'Öffnungen in Beton', 'Betonschleifen', 'Betonpolieren', 'Husqvarna Superfloor'],
    places: { 'Primorsko-goranska županija': 'Gespanschaft Primorje-Gorski Kotar', Istra: 'Istrien', Hrvatska: 'Kroatien' },
  },
};

const COUNTRY: Record<Language, string> = { hr: 'Hrvatska', en: 'Croatia', de: 'Kroatien' };

/** The same page in every language, for <link rel="alternate" hreflang> and the sitemap. Croatian is the default. */
export function alternatesFor(basePath: string): PageSeo['alternates'] {
  return [
    ...LANGUAGES.map((l) => ({ hreflang: l as string, href: `${SITE.origin}${localizePath(basePath, l)}` })),
    { hreflang: 'x-default', href: `${SITE.origin}${basePath}` },
  ];
}

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE.origin}${it.path}`,
  })),
});

const faqLd = (items: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.answer },
  })),
});

const serviceLd = (name: string, description: string, path: string, area: string[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE.origin}${path}`,
  provider: { '@id': `${SITE.origin}/#business` },
  areaServed: area.map((c) => ({ '@type': 'City', name: c })),
});

export const HOME_SEO = {
  hr: {
    title: 'Dijamantno rezanje, bušenje i brušenje betona Rijeka | PDC',
    description:
      'Dijamantno rezanje, bušenje i brušenje betona u Rijeci i na Kvarneru. Bez udaraca, praktički bez prašine. Besplatna procjena, odgovor isti radni dan.',
  },
  en: {
    title: 'Concrete cutting & core drilling Rijeka | PDC',
    description:
      'Diamond cutting, core drilling and concrete grinding in Rijeka and Kvarner. No impact, virtually no dust. Free estimate, same-day reply.',
  },
  de: {
    title: 'Betonschneiden & Kernbohrung Rijeka | PDC',
    description:
      'Diamantschneiden, Kernbohrungen und Betonschleifen in Rijeka und der Kvarner-Bucht. Erschütterungsfrei, staubarm. Kostenlose Einschätzung, Antwort am selben Tag.',
  },
} as const;

export function allPaths(): string[] {
  return [
    '/',
    ...landingPageOrder.map((s) => `/usluge/${s}`),
    ...b2bLandingPageOrder.map((s) => `/${s}`),
    '/galerija',
    ...Object.keys(PARTNER_SLUGS).map((s) => `/partners/${s}`),
    '/partners/habitat-glass',
    '/privatnost',
  ];
}

/**
 * Head data for a page. `rawPath` may carry the language prefix (/en/galerija) or be the
 * Croatian path with `lang` given separately; all URLs in the result are in that language.
 */
export function getSeo(rawPath: string, lang: Language = langFromPath(rawPath)): PageSeo {
  const base = stripLang(rawPath);
  const path = localizePath(base, lang);
  const t = translations[lang];
  const home = { name: 'PDC', path: localizePath('/', lang) };
  const common = { path, lang, locale: OG_LOCALE[lang], alternates: alternatesFor(base), image: DEFAULT_IMAGE };

  if (base === '/') {
    return { ...common, ...HOME_SEO[lang], jsonLd: [faqLd(homeFaq[lang])] };
  }

  const svc = base.match(/^\/usluge\/([^/]+)$/);
  if (svc && (landingPageOrder as readonly string[]).includes(svc[1])) {
    const p = landingPages[lang][svc[1] as (typeof landingPageOrder)[number]];
    return {
      ...common,
      title: p.meta.title,
      description: p.meta.description,
      jsonLd: [
        serviceLd(p.hero.badge, p.meta.description, path, p.serviceArea.cities),
        breadcrumb([home, { name: p.breadcrumb, path }]),
        faqLd(p.faq.items),
      ],
    };
  }

  const b2b = base.slice(1);
  if ((b2bLandingPageOrder as readonly string[]).includes(b2b)) {
    const p = b2bLandingPages[lang][b2b as (typeof b2bLandingPageOrder)[number]];
    return {
      ...common,
      title: p.meta.title,
      description: p.meta.description,
      jsonLd: [
        serviceLd(p.hero.badge, p.meta.description, path, ['Rijeka', 'Kvarner', COUNTRY[lang]]),
        breadcrumb([home, { name: p.breadcrumb, path }]),
        faqLd(p.faq.items),
      ],
    };
  }

  if (base === '/galerija') {
    const title = { hr: 'Oprema za rezanje, bušenje i brušenje betona | PDC Rijeka', en: 'Concrete cutting, drilling and grinding equipment | PDC Rijeka', de: 'Ausrüstung zum Betonschneiden, -bohren und -schleifen | PDC Rijeka' }[lang];
    const description = {
      hr: 'Strojevi s kojima PDC reže, buši i brusi beton: Husqvarna, Hilti i Atlas Copco. Fotografije proizvođača.',
      en: 'The machines PDC cuts, drills and grinds concrete with: Husqvarna, Hilti and Atlas Copco. Manufacturer photos.',
      de: 'Die Maschinen, mit denen PDC Beton schneidet, bohrt und schleift: Husqvarna, Hilti und Atlas Copco. Herstellerfotos.',
    }[lang];
    return { ...common, title, description, jsonLd: [breadcrumb([home, { name: title.split(' |')[0], path }])] };
  }

  if (base === '/partners/habitat-glass') {
    const title = {
      hr: 'PDC & Habitat Glass | Otvori u betonu i ugradnja stakla',
      en: 'PDC & Habitat Glass | Concrete openings and glazing',
      de: 'PDC & Habitat Glass | Betonöffnungen und Verglasung',
    }[lang];
    return {
      ...common,
      title,
      description: partnerCopy[lang].habitatGlass.subtitle,
      jsonLd: [breadcrumb([home, { name: 'Habitat Glass', path }])],
    };
  }

  if (base === '/privatnost') {
    const title = { hr: 'Privatnost i kolačići | PDC', en: 'Privacy and cookies | PDC', de: 'Datenschutz und Cookies | PDC' }[lang];
    const description = {
      hr: 'Koje podatke PDC prikuplja preko obrasca, chata i kolačića, zašto i koliko dugo.',
      en: 'What data PDC collects through the form, chat and cookies, why and for how long.',
      de: 'Welche Daten PDC über Formular, Chat und Cookies erhebt, wozu und wie lange.',
    }[lang];
    return { ...common, title, description, jsonLd: [breadcrumb([home, { name: title.split(' |')[0], path }])] };
  }

  const partner = base.match(/^\/partners\/([^/]+)$/);
  if (partner && partner[1] in PARTNER_SLUGS) {
    const key = PARTNER_SLUGS[partner[1] as PartnerSlug];
    const item = t.partners.items[key];
    const suffix = { hr: 'Oprema PDC Rijeka', en: 'PDC equipment, Rijeka', de: 'PDC-Ausrüstung, Rijeka' }[lang];
    return {
      ...common,
      title: `${item.equipment.main.split(' – ')[0]} | ${suffix}`,
      description: partnerCopy[lang][key].mainDescription.slice(0, 155).replace(/\s+\S*$/, '') + '…',
      image: `${SITE.origin}${item.image}`,
      jsonLd: [breadcrumb([home, { name: item.title, path }])],
    };
  }

  return {
    ...common,
    alternates: [],
    title: { hr: 'Stranica nije pronađena | PDC', en: 'Page not found | PDC', de: 'Seite nicht gefunden | PDC' }[lang],
    description: { hr: 'Tražena stranica ne postoji.', en: 'The page you are looking for does not exist.', de: 'Die gesuchte Seite existiert nicht.' }[lang],
    noindex: true,
    jsonLd: [],
  };
}
