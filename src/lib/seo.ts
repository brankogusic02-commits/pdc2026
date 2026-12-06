import { SITE } from '../site';
import { partnerCopy } from '../content/partners';
import { homeFaq } from '../content/faq';
import { translations, type Language } from '../i18n/translations';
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
  path: string; // canonical path
  image: string;
  noindex?: boolean;
  jsonLd: object[];
};

const DEFAULT_IMAGE = `${SITE.origin}/images/og-pdc.jpg`;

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
      'Dijamantno rezanje, bušenje i brušenje betona u Rijeci i na Kvarneru. Bez udaraca i prašine, izlazak na teren u 24–48 h. Besplatna procjena.',
  },
  en: {
    title: 'Concrete cutting & core drilling Rijeka | PDC',
    description:
      'Diamond cutting, core drilling and concrete grinding in Rijeka and Kvarner. No impact, no dust, on site within 24–48 h. Free estimate.',
  },
  de: {
    title: 'Betonschneiden & Kernbohrung Rijeka | PDC',
    description:
      'Diamantschneiden, Kernbohrungen und Betonschleifen in Rijeka und der Kvarner-Bucht. Erschütterungsfrei, staubarm, vor Ort in 24–48 h.',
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
  ];
}

export function getSeo(rawPath: string, lang: Language = 'hr'): PageSeo {
  const path = rawPath.replace(/\/+$/, '') || '/';
  const t = translations[lang];
  const home = { name: 'PDC', path: '/' };

  if (path === '/') {
    return {
      ...HOME_SEO[lang],
      path,
      image: DEFAULT_IMAGE,
      jsonLd: [faqLd(homeFaq[lang])],
    };
  }

  const svc = path.match(/^\/usluge\/([^/]+)$/);
  if (svc && (landingPageOrder as readonly string[]).includes(svc[1])) {
    const p = landingPages[lang][svc[1] as (typeof landingPageOrder)[number]];
    return {
      title: p.meta.title,
      description: p.meta.description,
      path,
      image: DEFAULT_IMAGE,
      jsonLd: [
        serviceLd(p.hero.badge, p.meta.description, path, p.serviceArea.cities),
        breadcrumb([home, { name: p.breadcrumb, path }]),
        faqLd(p.faq.items),
      ],
    };
  }

  const b2b = path.slice(1);
  if ((b2bLandingPageOrder as readonly string[]).includes(b2b)) {
    const p = b2bLandingPages[lang][b2b as (typeof b2bLandingPageOrder)[number]];
    return {
      title: p.meta.title,
      description: p.meta.description,
      path,
      image: DEFAULT_IMAGE,
      jsonLd: [
        serviceLd(p.hero.badge, p.meta.description, path, ['Rijeka', 'Kvarner', 'Hrvatska']),
        breadcrumb([home, { name: p.breadcrumb, path }]),
        faqLd(p.faq.items),
      ],
    };
  }

  if (path === '/galerija') {
    const title = { hr: 'Oprema za rezanje, bušenje i brušenje betona | PDC Rijeka', en: 'Concrete cutting, drilling and grinding equipment | PDC Rijeka', de: 'Ausrüstung zum Betonschneiden, -bohren und -schleifen | PDC Rijeka' }[lang];
    const description = {
      hr: 'Fotografije dijamantnog rezanja, bušenja i opreme kojom PDC radi na gradilištima u Rijeci i na Kvarneru.',
      en: 'Photos of diamond cutting, core drilling and the equipment PDC uses on sites in Rijeka and Kvarner.',
      de: 'Fotos von Diamantschneiden, Kernbohrungen und der Ausrüstung von PDC in Rijeka und Kvarner.',
    }[lang];
    return { title, description, path, image: DEFAULT_IMAGE, jsonLd: [breadcrumb([home, { name: title.split(' |')[0], path }])] };
  }

  if (path === '/partners/habitat-glass') {
    const title = 'PDC & Habitat Glass | Otvori u betonu i ugradnja stakla';
    return {
      title: lang === 'hr' ? title : 'PDC & Habitat Glass | Concrete openings and glazing',
      description: partnerCopy[lang].habitatGlass.subtitle,
      path,
      image: `${SITE.origin}/images/habitat/habitat_1.jpg`,
      jsonLd: [breadcrumb([home, { name: 'Habitat Glass', path }])],
    };
  }

  const partner = path.match(/^\/partners\/([^/]+)$/);
  if (partner && partner[1] in PARTNER_SLUGS) {
    const key = PARTNER_SLUGS[partner[1] as PartnerSlug];
    const item = t.partners.items[key];
    const title = `${item.equipment.main.split(' – ')[0]} | Oprema PDC Rijeka`;
    return {
      title: lang === 'hr' ? title : `${item.equipment.main.split(' – ')[0]} | PDC equipment, Rijeka`,
      description: partnerCopy[lang][key].mainDescription.slice(0, 155).replace(/\s+\S*$/, '') + '…',
      path,
      image: `${SITE.origin}${item.image}`,
      jsonLd: [breadcrumb([home, { name: item.title, path }])],
    };
  }

  return {
    title: lang === 'hr' ? 'Stranica nije pronađena | PDC' : 'Page not found | PDC',
    description: 'Tražena stranica ne postoji.',
    path,
    image: DEFAULT_IMAGE,
    noindex: true,
    jsonLd: [],
  };
}
