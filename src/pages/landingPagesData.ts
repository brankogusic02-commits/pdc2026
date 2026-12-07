import { POLISHING_GROUP, POLISHING_TOWN_FAQ, townCuttingPages, grindingTopicPages } from './townPagesData';

// Landing page content for service-specific pages.
// Each landing page reuses the homepage design system (colors, typography, cards).
// Content is written for Google Ads traffic and local SEO in the Rijeka / Kvarner area.

export type ServiceImageKey =
  | 'diamondCutting'
  | 'concreteDrilling'
  | 'openingCreation'
  | 'concreteGrinder'
  | 'concreteGrinderHeads';

export type LandingPageContent = {
  slug: string;
  breadcrumb: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageKey: ServiceImageKey;
    // How the hero image fills its square frame. Product shots on a white
    // background look best with 'contain'; defaults to 'cover'.
    imageFit?: 'cover' | 'contain';
    trustPoints: string[]; // 3 short badges under the hero
  };
  useCases: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  whyPrecise: {
    title: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  benefits: {
    title: string;
    items: { title: string; description: string }[];
  };
  serviceArea: {
    title: string;
    intro: string;
    cities: string[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    title: string;
    description: string;
  };
  // Optional equipment showcase – rendered only when present (used by the
  // concrete grinding pages to show the actual Husqvarna PG 5 machine).
  equipment?: {
    title: string;
    intro: string;
    items: { imageKey: ServiceImageKey; alt: string; caption: string }[];
  };
  // Optional grouping used for smart internal linking between pages that
  // describe the same service across different cities (e.g. concrete polishing
  // Rijeka / Opatija / Krk). Pages without a group are treated as standalone
  // core services.
  serviceGroup?: string;
  // The canonical page of a group – the only grouped page surfaced inside the
  // "other services" grid on pages outside the group.
  isGroupPrimary?: boolean;
  // Town this page is about (town pages only); links pages of the same town.
  town?: string;
  // Town-specific opening section shown before the use cases.
  localIntro?: { title: string; text: string };
};

type LandingPagesByLang = {
  hr: Record<string, LandingPageContent>;
  en: Record<string, LandingPageContent>;
  de: Record<string, LandingPageContent>;
};

const KVARNER_CITIES = ['Rijeka', 'Viškovo', 'Kastav', 'Opatija', 'Crikvenica', 'Krk', 'Kvarner'];

// --- Concrete grinding & polishing (city landing pages for Google Ads) ---------
// One service ("brušenje i poliranje betona") promoted across several Kvarner
// cities. Each city gets a unique title / H1 / meta / FAQ so the pages are not
// thin duplicates, while the shared structure keeps them on-brand and easy to
// maintain. Equipment focus: Husqvarna PG 5 planetary grinder + industrial
// vacuum with fine filtration = virtually dust-free execution.


type PolishingCity = {
  slug: string;
  name: string;
  hrLoc: string; // "u Rijeci" / "na Krku"
  enLoc: string; // "in Rijeka" / "on Krk"
  deLoc: string; // "in Rijeka" / "auf Krk"
  primary?: boolean;
};

const POLISHING_CITIES: PolishingCity[] = [
  { slug: 'rijeka', name: 'Rijeka', hrLoc: 'u Rijeci', enLoc: 'in Rijeka', deLoc: 'in Rijeka', primary: true },
  { slug: 'opatija', name: 'Opatija', hrLoc: 'u Opatiji', enLoc: 'in Opatija', deLoc: 'in Opatija' },
  { slug: 'krk', name: 'Krk', hrLoc: 'na Krku', enLoc: 'on Krk', deLoc: 'auf Krk' },
  { slug: 'crikvenica', name: 'Crikvenica', hrLoc: 'u Crikvenici', enLoc: 'in Crikvenica', deLoc: 'in Crikvenica' },
  { slug: 'viskovo', name: 'Viškovo', hrLoc: 'u Viškovu', enLoc: 'in Viškovo', deLoc: 'in Viškovo' },
  { slug: 'kastav', name: 'Kastav', hrLoc: 'u Kastvu', enLoc: 'in Kastav', deLoc: 'in Kastav' },
  { slug: 'novi-vinodolski', name: 'Novi Vinodolski', hrLoc: 'u Novom Vinodolskom', enLoc: 'in Novi Vinodolski', deLoc: 'in Novi Vinodolski' },
];

const polishingSlug = (city: PolishingCity) => `brusenje-i-poliranje-betona-${city.slug}`;

const polishingCities = (focus: string) => [focus, ...KVARNER_CITIES.filter((c) => c !== focus)];

function makePolishingHr(city: PolishingCity): LandingPageContent {
  return {
    slug: polishingSlug(city),
    breadcrumb: `Brušenje i poliranje betona ${city.name}`,
    serviceGroup: POLISHING_GROUP,
    isGroupPrimary: city.primary,
    town: city.primary ? undefined : city.slug,
    meta: {
      title: `Brušenje betona ${city.name} | Poliranje betona i brušeni podovi – PDC`,
      description: `Brušenje betona i poliranje betona ${city.hrLoc} i na Kvarneru: brušeni betonski podovi, terase, stepenice i hale. Husqvarna PG 5 s usisavačem, praktički bez prašine.`,
    },
    hero: {
      badge: 'Brušenje i poliranje betona',
      h1: `Brušenje betona ${city.hrLoc} – poliranje betona i brušeni podovi`,
      subtitle: `Strojno brušenje betona, izravnavanje i poliranje betonskih podova u stanovima, garažama, poslovnim i industrijskim prostorima ${city.hrLoc} i na cijelom Kvarneru. Brusimo Husqvarna PG 5 planetarnom brusilicom spojenom na industrijski usisavač – praktički bez prašine.`,
      ctaPrimary: 'Zatražite ponudu',
      ctaSecondary: 'Nazovite odmah',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Praktički bez prašine',
        'Ravna i čvrsta površina',
        'Husqvarna PG 5 + industrijski usisavač',
      ],
    },
    useCases: {
      title: 'Kada vam treba brušenje i poliranje betona',
      intro: `Dosad smo brusili terase, stepenice, hale i hodnike. Najčešći razlozi zbog kojih nas zovu ${city.hrLoc} i u okolici:`,
      items: [
        {
          title: 'Polirani betonski podovi',
          description:
            'Polirani beton za stanove, urede, kafiće i izložbene prostore – od mat do visokog sjaja, bez dodatnih obloga.',
        },
        {
          title: 'Priprema podloge prije obloga',
          description:
            'Brušenje i izravnavanje betona prije epoksida, mikrocementa, samorazlijevajuće mase, parketa ili pločica, da završni sloj dobro prianja.',
        },
        {
          title: 'Uklanjanje starih premaza i ljepila',
          description:
            'Skidanje starih boja, epoksidnih premaza, ostataka ljepila i tankih izravnavajućih slojeva s betona.',
        },
        {
          title: 'Garaže, hale i hodnici',
          description:
            'Brušenje i poliranje podova u garažama, radionicama, skladištima i halama – otporno na habanje i lako za održavanje.',
        },
      ],
    },
    whyPrecise: {
      title: 'Što daje strojno brušenje',
      intro:
        'Planetarna brusilica brusi cijelu površinu jednoliko, bez tragova kakve ostavljaju ručne brusilice.',
      items: [
        {
          title: 'Ravna podloga',
          description:
            'Ravna podloga preduvjet je za polaganje epoksida, mikrocementa, parketa ili pločica.',
        },
        {
          title: 'Tvrđa površina',
          description:
            'Brušenjem i poliranjem zatvaraju se pore betona: površina je gušća, manje se praši i lakše se održava.',
        },
      ],
    },
    benefits: {
      title: 'Što dobivate kad brušenje povjerite PDC-u',
      items: [
        {
          title: 'Praktički bez prašine',
          description:
            'Brusimo suho, a brusilica je spojena na industrijski usisavač s finom filtracijom koji prašinu skuplja na izvoru.',
        },
        {
          title: 'Od grubog skidanja do visokog sjaja',
          description:
            'Grubim segmentima skidamo premaze i izravnavamo, a finim brusnim pločama poliramo u više koraka do željenog sjaja.',
        },
      ],
    },
    serviceArea: {
      title: `Područje rada – ${city.name} i Kvarner`,
      intro: `Brusimo ${city.hrLoc} i u okolici te na cijelom Kvarneru.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `Česta pitanja o brušenju i poliranju betona ${city.hrLoc}`,
      items: [
        {
          question: 'Što je polirani beton i je li dovoljno otporan?',
          answer:
            'Polirani beton je betonski pod brušen i poliran u više koraka do željenog sjaja. Otporan je na habanje, nema fuga i lako se održava, pa je dobar izbor za garaže, poslovne prostore i stanove.',
        },
        {
          question: 'Može li se beton brusiti u useljenom prostoru?',
          answer:
            'Može. Husqvarna PG 5 spojena je na industrijski usisavač s finom filtracijom koji prašinu skuplja na izvoru, pa je rad praktički bez prašine. Zaštita namještaja i podova po dogovoru.',
        },
        {
          question: 'Možete li ukloniti staro ljepilo, epoksid ili boju s poda?',
          answer:
            'Možemo. Grubim dijamantnim segmentima skidamo stare premaze, ljepila, boje i tanke izravnavajuće slojeve, a zatim podlogu izbrusimo za novi pod ili premaz.',
        },
        {
          question: 'Kolike neravnine se mogu ukloniti brušenjem?',
          answer:
            'Brušenjem se uklanjaju izbočine, prijelazi i manje neravnine. Za veće razlike u visini brušenje kombiniramo s izravnavajućom masom – rješenje predlažemo nakon što vidimo pod.',
        },
      ],
    },
    finalCta: {
      title: `Trebate brušenje i poliranje betona ${city.hrLoc} ili na Kvarneru?`,
      description:
        'Pošaljite kvadraturu, fotografije poda i kratak opis željenog izgleda. Javljamo se s prijedlogom izvedbe i ponudom.',
    },
    equipment: {
      title: 'Oprema – Husqvarna PG 5 i industrijski usisavač',
      intro:
        'Brusimo Husqvarna PG 5 planetarnom brusilicom spojenom na industrijski usisavač s finom filtracijom – prašina se skuplja na izvoru, pa je rad praktički bez prašine.',
      items: [
        {
          imageKey: 'concreteGrinder',
          alt: 'Husqvarna PG 5 planetarna brusilica za beton',
          caption: 'Husqvarna PG 5 – planetarna brusilica za ravnomjerno brušenje i poliranje većih površina.',
        },
        {
          imageKey: 'concreteGrinderHeads',
          alt: 'Brusne glave i zaštitni vijenac za usisavanje prašine na Husqvarna PG 5',
          caption: 'Tri rotirajuće brusne glave i zaštitni vijenac spojen na usisavač – rad praktički bez prašine.',
        },
      ],
    },
  };
}

function makePolishingEn(city: PolishingCity): LandingPageContent {
  return {
    slug: polishingSlug(city),
    breadcrumb: `Concrete Polishing ${city.name}`,
    serviceGroup: POLISHING_GROUP,
    isGroupPrimary: city.primary,
    town: city.primary ? undefined : city.slug,
    meta: {
      title: `Concrete Grinding & Polishing ${city.name} | Virtually Dust-free – PDC`,
      description: `Machine grinding and polishing of concrete floors ${city.enLoc} and across Kvarner. Husqvarna PG 5 with an industrial vacuum – virtually dust-free. Request a quote.`,
    },
    hero: {
      badge: 'Concrete grinding & polishing',
      h1: `Concrete grinding and polishing ${city.enLoc} – flat, hard and glossy floors`,
      subtitle: `Machine grinding, levelling and polishing of concrete floors in apartments, garages, commercial and industrial spaces ${city.enLoc} and across Kvarner. We grind with a Husqvarna PG 5 planetary grinder connected to an industrial vacuum – virtually dust-free.`,
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Call us',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Virtually dust-free',
        'Flat, hard-wearing surface',
        'Husqvarna PG 5 + industrial vacuum',
      ],
    },
    useCases: {
      title: 'When concrete grinding and polishing is the right choice',
      intro: `So far we have ground terraces, stairs, halls and corridors. The most common reasons people call us ${city.enLoc} and nearby:`,
      items: [
        {
          title: 'Polished concrete floors',
          description:
            'Polished concrete for apartments, offices, cafés and showrooms – from matte to high gloss, with no extra floor covering.',
        },
        {
          title: 'Surface preparation before coatings',
          description:
            'Grinding and levelling concrete before epoxy, microcement, self-levelling compound, parquet or tiles, so the finish bonds well.',
        },
        {
          title: 'Removing old coatings and adhesives',
          description:
            'Removing old paint, epoxy coatings, glue residue and thin levelling layers from concrete.',
        },
        {
          title: 'Garages, halls and corridors',
          description:
            'Grinding and polishing floors in garages, workshops, warehouses and halls – wear-resistant and easy to maintain.',
        },
      ],
    },
    whyPrecise: {
      title: 'What machine grinding gives you',
      intro:
        'A planetary grinder works the whole surface evenly, without the marks that hand grinders leave.',
      items: [
        {
          title: 'A flat base',
          description:
            'A flat base is a prerequisite for laying epoxy, microcement, parquet or tiles.',
        },
        {
          title: 'A harder surface',
          description:
            'Grinding and polishing close the pores of the concrete: the surface is denser, dusts less and is easier to maintain.',
        },
      ],
    },
    benefits: {
      title: 'What you get when PDC grinds your floor',
      items: [
        {
          title: 'Virtually dust-free',
          description:
            'We grind dry, with the grinder connected to an industrial vacuum with fine filtration that captures dust at the source.',
        },
        {
          title: 'From coarse removal to high gloss',
          description:
            'Coarse segments remove coatings and level the floor; fine pads then polish it in several steps to the gloss you want.',
        },
      ],
    },
    serviceArea: {
      title: `Service area – ${city.name} and Kvarner`,
      intro: `We grind ${city.enLoc} and the surrounding area, and across the whole Kvarner region.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `FAQ about concrete grinding and polishing ${city.enLoc}`,
      items: [
        {
          question: 'What is polished concrete and is it durable enough?',
          answer:
            'Polished concrete is a concrete floor ground and polished in several steps to the desired gloss. It is wear-resistant, seamless and easy to maintain, which makes it a good choice for garages, commercial spaces and homes.',
        },
        {
          question: 'Can concrete be ground in an occupied space?',
          answer:
            'Yes. The Husqvarna PG 5 is connected to an industrial vacuum with fine filtration that captures dust at the source, so the work is virtually dust-free. Protection of furniture and floors by arrangement.',
        },
        {
          question: 'Can you remove old glue, epoxy or paint from the floor?',
          answer:
            'Yes. Using coarse diamond segments we remove old coatings, adhesives, paint and thin levelling layers, then grind the base ready for a new floor or coating.',
        },
        {
          question: 'How much unevenness can grinding remove?',
          answer:
            'Grinding removes high spots, transitions and minor unevenness. For larger height differences we combine grinding with a levelling compound – we propose a solution once we have seen the floor.',
        },
      ],
    },
    finalCta: {
      title: `Need concrete grinding and polishing ${city.enLoc} or in the Kvarner region?`,
      description:
        'Send us the floor area, photos and a short description of the look you want. We reply with an execution proposal and a quote.',
    },
    equipment: {
      title: 'Equipment – Husqvarna PG 5 and industrial vacuum',
      intro:
        'We grind with a Husqvarna PG 5 planetary grinder connected to an industrial vacuum with fine filtration – dust is captured at the source, so the work is virtually dust-free.',
      items: [
        {
          imageKey: 'concreteGrinder',
          alt: 'Husqvarna PG 5 planetary concrete grinder',
          caption: 'Husqvarna PG 5 – planetary grinder for even grinding and polishing of larger areas.',
        },
        {
          imageKey: 'concreteGrinderHeads',
          alt: 'Grinding heads and dust-extraction skirt on the Husqvarna PG 5',
          caption: 'Three rotating grinding heads and a dust skirt connected to the vacuum – virtually dust-free work.',
        },
      ],
    },
  };
}

function makePolishingDe(city: PolishingCity): LandingPageContent {
  return {
    slug: polishingSlug(city),
    breadcrumb: `Betonschleifen ${city.name}`,
    serviceGroup: POLISHING_GROUP,
    isGroupPrimary: city.primary,
    town: city.primary ? undefined : city.slug,
    meta: {
      title: `Beton schleifen & polieren ${city.name} | Nahezu staubfrei – PDC`,
      description: `Maschinelles Schleifen und Polieren von Betonböden ${city.deLoc} und in der Kvarner-Region. Husqvarna PG 5 mit Industriesauger – nahezu staubfrei. Angebot anfordern.`,
    },
    hero: {
      badge: 'Beton schleifen & polieren',
      h1: `Beton schleifen und polieren ${city.deLoc} – ebene, harte und glänzende Böden`,
      subtitle: `Maschinelles Schleifen, Nivellieren und Polieren von Betonböden in Wohnungen, Garagen, Gewerbe- und Industrieflächen ${city.deLoc} und in der gesamten Kvarner-Region. Wir schleifen mit dem Husqvarna PG 5 Planetenschleifer und angeschlossenem Industriesauger – nahezu staubfrei.`,
      ctaPrimary: 'Angebot anfordern',
      ctaSecondary: 'Rufen Sie uns an',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Nahezu staubfrei',
        'Ebene, strapazierfähige Oberfläche',
        'Husqvarna PG 5 + Industriesauger',
      ],
    },
    useCases: {
      title: 'Wann Betonschleifen und -polieren die richtige Wahl ist',
      intro: `Bisher haben wir Terrassen, Treppen, Hallen und Flure geschliffen. Die häufigsten Anlässe ${city.deLoc} und Umgebung:`,
      items: [
        {
          title: 'Polierte Betonböden',
          description:
            'Polierter Beton für Wohnungen, Büros, Cafés und Showrooms – von matt bis Hochglanz, ohne zusätzlichen Belag.',
        },
        {
          title: 'Untergrundvorbereitung vor Beschichtungen',
          description:
            'Schleifen und Nivellieren von Beton vor Epoxid, Mikrozement, Ausgleichsmasse, Parkett oder Fliesen, damit der Belag gut haftet.',
        },
        {
          title: 'Entfernen alter Beschichtungen und Kleber',
          description:
            'Entfernen alter Farben, Epoxidbeschichtungen, Kleberreste und dünner Ausgleichsschichten vom Beton.',
        },
        {
          title: 'Garagen, Hallen und Flure',
          description:
            'Schleifen und Polieren von Böden in Garagen, Werkstätten, Lagern und Hallen – abriebfest und pflegeleicht.',
        },
      ],
    },
    whyPrecise: {
      title: 'Was maschinelles Schleifen bringt',
      intro:
        'Ein Planetenschleifer bearbeitet die ganze Fläche gleichmäßig, ohne die Spuren, die Handschleifer hinterlassen.',
      items: [
        {
          title: 'Ebener Untergrund',
          description:
            'Ein ebener Untergrund ist Voraussetzung für Epoxid, Mikrozement, Parkett oder Fliesen.',
        },
        {
          title: 'Härtere Oberfläche',
          description:
            'Schleifen und Polieren schließen die Poren des Betons: Die Oberfläche wird dichter, staubt weniger und ist leichter zu pflegen.',
        },
      ],
    },
    benefits: {
      title: 'Was Sie erhalten, wenn PDC Ihren Boden schleift',
      items: [
        {
          title: 'Nahezu staubfrei',
          description:
            'Wir schleifen trocken; der Schleifer ist an einen Industriesauger mit Feinfilterung angeschlossen, der den Staub an der Quelle erfasst.',
        },
        {
          title: 'Vom groben Abtrag bis Hochglanz',
          description:
            'Grobe Segmente entfernen Beschichtungen und nivellieren; feine Pads polieren anschließend in mehreren Schritten bis zum gewünschten Glanz.',
        },
      ],
    },
    serviceArea: {
      title: `Einsatzgebiet – ${city.name} und Kvarner`,
      intro: `Wir schleifen ${city.deLoc} und Umgebung sowie in der gesamten Kvarner-Region.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `Häufige Fragen zum Betonschleifen und -polieren ${city.deLoc}`,
      items: [
        {
          question: 'Was ist polierter Beton und ist er strapazierfähig genug?',
          answer:
            'Polierter Beton ist ein in mehreren Schritten geschliffener und polierter Betonboden. Er ist abriebfest, fugenlos und pflegeleicht und damit eine gute Wahl für Garagen, Gewerberäume und Wohnungen.',
        },
        {
          question: 'Kann Beton in bewohnten Räumen geschliffen werden?',
          answer:
            'Ja. Der Husqvarna PG 5 ist an einen Industriesauger mit Feinfilterung angeschlossen, der den Staub an der Quelle erfasst – die Arbeit ist nahezu staubfrei. Schutz von Möbeln und Böden nach Vereinbarung.',
        },
        {
          question: 'Können Sie alten Kleber, Epoxid oder Farbe vom Boden entfernen?',
          answer:
            'Ja. Mit groben Diamantsegmenten entfernen wir alte Beschichtungen, Kleber, Farbe und dünne Ausgleichsschichten und schleifen den Untergrund anschließend für einen neuen Boden oder Belag.',
        },
        {
          question: 'Wie viel Unebenheit lässt sich durch Schleifen entfernen?',
          answer:
            'Schleifen entfernt Hochpunkte, Übergänge und kleinere Unebenheiten. Bei größeren Höhenunterschieden kombinieren wir Schleifen mit Ausgleichsmasse – die Lösung schlagen wir vor, nachdem wir den Boden gesehen haben.',
        },
      ],
    },
    finalCta: {
      title: `Benötigen Sie Betonschleifen und -polieren ${city.deLoc} oder in der Kvarner-Region?`,
      description:
        'Senden Sie uns die Fläche, Fotos und eine kurze Beschreibung der gewünschten Optik. Wir melden uns mit einem Ausführungsvorschlag und einem Angebot.',
    },
    equipment: {
      title: 'Ausrüstung – Husqvarna PG 5 und Industriesauger',
      intro:
        'Wir schleifen mit einem Husqvarna PG 5 Planetenschleifer, der an einen Industriesauger mit Feinfilterung angeschlossen ist – der Staub wird an der Quelle erfasst, die Arbeit ist nahezu staubfrei.',
      items: [
        {
          imageKey: 'concreteGrinder',
          alt: 'Husqvarna PG 5 Planeten-Betonschleifer',
          caption: 'Husqvarna PG 5 – Planetenschleifer für gleichmäßiges Schleifen und Polieren größerer Flächen.',
        },
        {
          imageKey: 'concreteGrinderHeads',
          alt: 'Schleifköpfe und Absaugschürze am Husqvarna PG 5',
          caption: 'Drei rotierende Schleifköpfe und eine an den Sauger angeschlossene Absaugschürze – nahezu staubfreies Arbeiten.',
        },
      ],
    },
  };
}

function polishingPagesFor(make: (city: PolishingCity) => LandingPageContent, lang: 'hr' | 'en' | 'de'): Record<string, LandingPageContent> {
  return Object.fromEntries(
    POLISHING_CITIES.map((city) => {
      const page = make(city);
      // One question written for this town goes first.
      const local = POLISHING_TOWN_FAQ[city.slug]?.[lang];
      if (local) page.faq = { ...page.faq, items: [local, ...page.faq.items] };
      return [polishingSlug(city), page] as [string, LandingPageContent];
    }),
  );
}

const polishingPages = {
  hr: polishingPagesFor(makePolishingHr, 'hr'),
  en: polishingPagesFor(makePolishingEn, 'en'),
  de: polishingPagesFor(makePolishingDe, 'de'),
};

export const landingPages: LandingPagesByLang = {
  hr: {
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Rezanje betona Rijeka',
      meta: {
        title: 'Rezanje betona Rijeka | Dijamantno rezanje betona – PDC',
        description:
          'Dijamantno rezanje betona i armiranog betona u Rijeci i na Kvarneru. Zidna pila Husqvarna WS 482 HF, rez do 430 mm debljine, vodeno hlađenje. Zatražite ponudu.',
      },
      hero: {
        badge: 'Dijamantno rezanje betona',
        h1: 'Rezanje betona u Rijeci – dijamantno rezanje bez udaraca u konstrukciju',
        subtitle:
          'Dijamantno rezanje betona i armiranog betona za adaptacije i nove otvore u Rijeci, Viškovu, Kastvu, Opatiji, Crikvenici i na Krku. Režemo do 430 mm debljine, s vodenim hlađenjem.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Bez udaraca i štemanja',
          'Rez do 430 mm debljine',
          'Dolazak na teren na cijelom Kvarneru',
        ],
      },
      useCases: {
        title: 'Kada vam treba dijamantno rezanje betona',
        intro:
          'Rezanje se koristi kad štemanje ne dolazi u obzir zbog buke, prašine ili udaraca u konstrukciju. Najčešće situacije:',
        items: [
          {
            title: 'Adaptacije stanova i kuća',
            description:
              'Uklanjanje dijelova betonskih zidova kod spajanja prostorija ili otvaranja kuhinje prema dnevnom boravku.',
          },
          {
            title: 'Novi otvori u armiranom betonu',
            description:
              'Otvori za vrata, prozore, dizala i stubišta u postojećim zidovima i pločama. Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.',
          },
          {
            title: 'Rezovi za instalacije',
            description:
              'Utori i prolazi za ventilaciju, grijanje, vodovod i struju kroz betonske ploče i zidove.',
          },
          {
            title: 'Sanacije, podovi i temelji',
            description:
              'Uklanjanje oštećenih dijelova konstrukcije te rezanje podova i temelja u garažama, halama i pogonima.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je važna precizna izvedba',
        intro:
          'Dijamantna pila beton reže, a ne razbija, pa se ostatak konstrukcije ne trese, a rub ostaje ravan.',
        items: [
          {
            title: 'Bez udaraca u konstrukciju',
            description:
              'Pila ne prenosi udarne vibracije na susjedne zidove i ploče, pa ne nastaju pukotine kakve ostavlja štemanje.',
          },
          {
            title: 'Ravan rez bez dorade',
            description:
              'Rezovi su ravni i pravokutni, pa stolar ili zidar nastavlja bez dodatnog popravljanja i žbukanja.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad rezanje betona povjerite PDC-u',
        items: [
          {
            title: 'Zidna pila Husqvarna WS 482 HF',
            description:
              'Reže do 430 mm debljine, tiše od štemanja. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.',
          },
          {
            title: 'Vodeno hlađenje – praktički bez prašine',
            description:
              'Voda veže prašinu, a mulj skupljamo, pa radimo i u useljenim stanovima i uredima. Zaštita namještaja i podova po dogovoru.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro: 'Radimo u Rijeci i okolici te na cijelom Kvarneru.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o rezanju betona u Rijeci',
        items: [
          {
            question: 'Može li se beton rezati u namještenom stanu?',
            answer:
              'Može. Režemo s vodenim hlađenjem, pa je rad praktički bez prašine, a mulj skupljamo. Zaštita namještaja i podova folijom po dogovoru.',
          },
          {
            question: 'Hoće li rezanje ugroziti statiku zgrade?',
            answer:
              'Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju. Dijamantna pila, za razliku od štemanja, ne prenosi udarne vibracije na ostatak zgrade.',
          },
          {
            question: 'Koliko brzo možete doći u Rijeku ili Opatiju?',
            answer:
              'Za hitne radove u Rijeci, Viškovu, Kastvu i Opatiji najčešće u roku 24–48 sati. Za veće zahvate termin dogovaramo nakon pregleda.',
          },
          {
            question: 'Do koje debljine možete rezati beton?',
            answer:
              'Zidnom pilom Husqvarna WS 482 HF režemo armirani beton do 430 mm debljine. Za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate rezanje betona u Rijeci ili na Kvarneru?',
        description:
          'Pošaljite nacrt, fotografije ili kratak opis zahvata. Javljamo se s prijedlogom izvedbe i ponudom.',
      },
    },

    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Bušenje betona Rijeka',
      meta: {
        title: 'Bušenje betona Rijeka | Rupe za napu, klimu i odvod – PDC',
        description:
          'Bušenje rupa u betonu u stanovima i kućama u Rijeci i na Kvarneru: napa, klima, vodovod i odvodi. Ø 32–160 mm, vodeno hlađenje, praktički bez prašine.',
      },
      hero: {
        badge: 'Bušenje betona',
        h1: 'Bušenje betona u Rijeci – rupe za napu, klimu i odvod u stanu i kući',
        subtitle:
          'Bušimo rupe kroz betonske zidove i ploče u stanovima i kućama: za kuhinjsku napu, klima uređaj, vodovod i odvode. Dijamantnom krunom s vodenim hlađenjem, bez lomljenja pločica i žbuke oko rupe.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Ø 32–160 mm, dubina do 60 cm',
          'Vodeno hlađenje – praktički bez prašine',
          'Rad u useljenom stanu',
        ],
      },
      useCases: {
        title: 'Za što najčešće bušimo u stanovima i kućama',
        intro:
          'Najčešće je riječ o jednoj ili nekoliko rupa, kad se ugrađuje nova oprema ili mijenjaju instalacije:',
        items: [
          {
            title: 'Kuhinjska napa i ventilacija',
            description:
              'Rupa kroz zid za odvod zraka iz kuhinje ili kupaonice, bez lomljenja pločica i žbuke oko rupe.',
          },
          {
            title: 'Klima uređaj',
            description: 'Prolaz za bakrene cijevi, kabel i odvod kondenzata pri ugradnji klime.',
          },
          {
            title: 'Vodovod i odvodi',
            description: 'Rupe kroz zidove i ploče za cijevi vodovoda, kanalizacije i grijanja.',
          },
          {
            title: 'Struja i internet',
            description: 'Rupe za kabele i zaštitne cijevi kroz betonske zidove.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto dijamantna kruna, a ne udarna bušilica',
        intro: 'Kruna rupu reže, a ne razbija, pa nema udaraca u zid.',
        items: [
          {
            title: 'Bez pucanja oko rupe',
            description: 'Ne nastaju odlomljeni rubovi, a pločice i žbuka oko rupe ostaju cijele.',
          },
          {
            title: 'Armatura',
            description:
              'Prije bušenja u nosivim elementima provjerimo položaj; kruna armaturu reže čisto, bez lomljenja betona oko rupe.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad bušenje betona povjerite PDC-u',
        items: [
          {
            title: 'Čisto u useljenom stanu',
            description:
              'Bušimo s vodenim hlađenjem: voda veže prašinu, a mulj skupljamo. Tiše od štemanja. Zaštita namještaja i podova po dogovoru.',
          },
          {
            title: 'Okomito, vodoravno i pod kutom',
            description:
              'Promjeri od Ø 32 do Ø 160 mm, dubina do 60 cm. Veći otvor izrežemo zidnom pilom.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro: 'Bušimo u Rijeci i okolici te na cijelom Kvarneru.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o bušenju betona',
        items: [
          {
            question: 'Možete li izbušiti rupu za napu u armiranom betonu?',
            answer:
              'Možemo. Dijamantna kruna reže i beton i armaturu, bez lomljenja pločica i žbuke oko rupe.',
          },
          {
            question: 'Hoće li biti prašine?',
            answer:
              'Vrlo malo. Bušimo s vodenim hlađenjem, pa je rad praktički bez prašine, a mulj skupljamo.',
          },
          {
            question: 'Koliko velike i duboke rupe bušite?',
            answer:
              'Promjere od Ø 32 do Ø 160 mm, do 60 cm dubine. Veći otvor izrežemo zidnom pilom.',
          },
          {
            question: 'Koliko brzo možete doći?',
            answer:
              'Za hitne radove u Rijeci, Viškovu, Kastvu i Opatiji najčešće u roku 24–48 sati. Termin potvrđujemo kad znamo promjer, debljinu zida i lokaciju.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate rupu u betonu u stanu ili kući?',
        description:
          'Recite nam promjer, debljinu zida i gdje rupa treba biti – javljamo se s terminom i ponudom.',
      },
    },

    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Dijamantno bušenje Rijeka',
      meta: {
        title: 'Dijamantno bušenje betona Rijeka | Prolazi u armiranom betonu – PDC',
        description:
          'Dijamantno bušenje betona: prolazi u armiranom betonu za građevinske projekte i instalacije u Rijeci i na Kvarneru. Ø 32–160 mm, dubina do 60 cm, prema projektu.',
      },
      hero: {
        badge: 'Dijamantno bušenje',
        h1: 'Dijamantno bušenje betona u Rijeci – prolazi u armiranom betonu prema projektu',
        subtitle:
          'Bušimo prolaze za instalacije kroz armiranobetonske zidove, ploče, grede i temelje na gradilištima novogradnje i rekonstrukcija. Promjeri do Ø 160 mm, dubina do 60 cm.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Do Ø 160 mm i 60 cm dubine',
          'Bušenje prema projektu',
          'Hilti i Husqvarna DM 400 sa stalkom',
        ],
      },
      useCases: {
        title: 'Kada se koristi dijamantno bušenje',
        intro:
          'Za prolaze na gradilištu, kroz debeli armirani beton i prema projektu instalacija:',
        items: [
          {
            title: 'Prolazi za instalacije',
            description:
              'Prolazi za ventilaciju, odvodnju, vodovod, protupožarne sustave i kabele u novogradnji i rekonstrukcijama.',
          },
          {
            title: 'Nosivi zidovi, grede i stupovi',
            description: 'Prolazi koje je predvidio projektant, na mjestima i u promjerima iz projekta.',
          },
          {
            title: 'Ploče, temelji i podrumski zidovi',
            description: 'Bušenje kroz debele ploče i armirane temelje, do 60 cm dubine.',
          },
          {
            title: 'Pod kutom i u skučenom prostoru',
            description:
              'Bušilicu na stalku postavljamo i pod kutom te ondje gdje je pristup ograničen.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto dijamantno bušenje za armirani beton',
        intro: 'Kruna reže beton i armaturu, umjesto da ih razbija udarcem.',
        items: [
          {
            title: 'Armatura',
            description:
              'Prije bušenja u nosivim elementima provjerimo položaj; kruna armaturu reže čisto, bez lomljenja betona oko rupe.',
          },
          {
            title: 'Rupa prema projektu',
            description:
              'Položaj, promjer i kut bušenja slijede projekt. Kad je potrebno, prije bušenja se dogovaramo s projektantom i nadzorom.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad dijamantno bušenje povjerite PDC-u',
        items: [
          {
            title: 'Oprema za velik broj prolaza',
            description:
              'Hilti DD 250-E i DD 150-U te Husqvarna DM 400 sa stalkom. Bušilica sama prilagođava snagu, pa kruna ne zapinje u armaturi.',
          },
          {
            title: 'Uredno gradilište',
            description:
              'Bušimo s vodenim hlađenjem, mulj skupljamo, a radno mjesto počistimo nakon bušenja. Tiše od štemanja i bez udaraca u konstrukciju.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro: 'Bušimo u Rijeci i okolici te na cijelom Kvarneru.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o dijamantnom bušenju',
        items: [
          {
            question: 'Koje dubine i promjere možete izvesti?',
            answer:
              'Promjere od Ø 32 do Ø 160 mm i dubinu do 60 cm, u armiranom betonu, cigli i kamenu. Veći otvor izrežemo zidnom pilom (do 430 mm debljine); za deblje elemente pošaljite mjere i fotografije, predložit ćemo rješenje.',
          },
          {
            question: 'Po čemu se dijamantno bušenje razlikuje od običnog?',
            answer:
              'Dijamantna kruna reže beton i armaturu umjesto da ih razbija udarcem: rupa je točnog promjera, rub ostaje čist, a konstrukcija se ne trese.',
          },
          {
            question: 'Radite li prema projektu?',
            answer:
              'Da. Bušimo prema nacrtima i projektu instalacija, a po potrebi se prije bušenja dogovorimo s projektantom i nadzorom.',
          },
          {
            question: 'Koliko traje izvedba?',
            answer:
              'Manji broj prolaza najčešće završimo u jednom danu. Veći broj prolaza planiramo prema rasporedu gradilišta.',
          },
        ],
      },
      finalCta: {
        title: 'Dijamantno bušenje prema projektu – Rijeka i Kvarner',
        description:
          'Pošaljite projekt ili popis prolaza (promjer, debljina elementa, broj rupa). Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
    },

    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Izrada otvora Rijeka',
      meta: {
        title: 'Izrada otvora u betonu Rijeka | Vrata, prozori, prolazi – PDC',
        description:
          'Izrada otvora za vrata, prozore i prolaze u armiranom betonu u Rijeci i na Kvarneru. Dijamantna zidna pila, ravni rubovi, rez do 430 mm debljine. Zatražite ponudu.',
      },
      hero: {
        badge: 'Izrada otvora u betonu',
        h1: 'Izrada otvora u betonu – Rijeka, Opatija, Krk i cijeli Kvarner',
        subtitle:
          'Novi otvori za vrata, prozore i prolaze u armiranom betonu, izrezani dijamantnom pilom prema rješenju statičara.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'openingCreation',
        trustPoints: [
          'Ravni rubovi bez dorade',
          'Rez do 430 mm debljine',
          'Izvedba prema nacrtu',
        ],
      },
      useCases: {
        title: 'Kada vam treba izrada otvora u betonu',
        intro:
          'Kod veće adaptacije često se postavlja isto pitanje: kako napraviti otvor u betonu, a da se ne ugrozi zgrada. Najčešći slučajevi:',
        items: [
          {
            title: 'Vrata i prozori',
            description:
              'Novi otvori za ulazna i unutarnja vrata, francuske prozore i balkonska vrata u postojećim betonskim zidovima.',
          },
          {
            title: 'Spajanje prostorija',
            description: 'Širenje postojećih ili izrada novih prolaza, npr. između kuhinje i dnevnog boravka.',
          },
          {
            title: 'Otvori u ploči',
            description: 'Otvori u ploči za dizalo, stubište ili instalacijski kanal.',
          },
          {
            title: 'Tehnički otvori',
            description:
              'Otvori za ventilacijske kanale i veće instalacije kroz zidove i ploče. Okrugle prolaze do Ø 160 mm bušimo krunom.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je važna precizna izvedba otvora',
        intro: 'Otvor u nosivom zidu zahvat je u konstrukciji zgrade.',
        items: [
          {
            title: 'Statika i nadvoj',
            description:
              'Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.',
          },
          {
            title: 'Ravni rubovi',
            description:
              'Dijamantna pila daje ravne, pravokutne rubove, spremne za ugradnju stolarije uz malo završne obrade. Nema udaraca, pa susjedne pločice i žbuka ostaju cijele.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad izradu otvora povjerite PDC-u',
        items: [
          {
            title: 'Zidna pila Husqvarna WS 482 HF',
            description:
              'Reže do 430 mm debljine. Za deblje zidove pošaljite mjere i fotografije, predložit ćemo rješenje.',
          },
          {
            title: 'Rad u useljenim objektima',
            description:
              'Režemo s vodenim hlađenjem – praktički bez prašine i tiše od štemanja. Zaštita zajedničkih prostora i namještaja po dogovoru.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro: 'Otvore u betonu izrađujemo u Rijeci i na cijelom Kvarneru.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o izradi otvora',
        items: [
          {
            question: 'Mogu li dobiti novi otvor za vrata u nosivom zidu?',
            answer:
              'Možete. Za otvore u nosivim zidovima rješenje i nadvoj određuje statičar (projektant); mi režemo prema tom rješenju.',
          },
          {
            question: 'Kako izgleda rub otvora nakon izvedbe?',
            answer:
              'Ravan i čist, bez lomljenog betona. Otvor je spreman za ugradnju stolarije uz malo završne obrade.',
          },
          {
            question: 'Koliko obično traje izrada otvora?',
            answer:
              'Otvor za vrata najčešće izrežemo u jednom radnom danu. Za veće otvore i otvore u ploči rok dajemo nakon uvida u nacrt.',
          },
          {
            question: 'Možete li raditi dok stanari žive u zgradi?',
            answer:
              'Možemo. Režemo s vodenim hlađenjem, praktički bez prašine i tiše od štemanja. Zaštita zajedničkih prostora po dogovoru.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate novi otvor u betonskom zidu?',
        description:
          'Pošaljite nacrt ili fotografiju zida s mjerama – javljamo se s prijedlogom izvedbe, rokom i ponudom.',
      },
    },

    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selektivno rušenje Rijeka',
      meta: {
        title: 'Selektivno rušenje Rijeka | Kontrolirano uklanjanje betona – PDC',
        description:
          'Selektivno rušenje betona u Rijeci i na Kvarneru: rezanjem i bušenjem uklanjamo samo zadani dio konstrukcije, bez udaraca u ostatak objekta. Zatražite ponudu.',
      },
      hero: {
        badge: 'Selektivno rušenje',
        h1: 'Selektivno rušenje u Rijeci – uklanjamo samo ono što treba',
        subtitle:
          'Rezanjem i dijamantnim bušenjem uklanjamo zadane dijelove betonske konstrukcije, bez udaraca u ostatak objekta. Za adaptacije, rekonstrukcije i sanacije.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Rezanje umjesto razbijanja',
          'Bez udaraca u ostatak objekta',
          'Manje šute i dorade',
        ],
      },
      useCases: {
        title: 'Kada vam treba selektivno rušenje',
        intro:
          'Selektivno rušenje je pravi pristup kad treba ukloniti samo dio konstrukcije, a da ne strada ostatak objekta. Najčešće situacije:',
        items: [
          {
            title: 'Zidovi',
            description: 'Uklanjanje zidova ili njihovih dijelova kod spajanja prostorija ili promjene tlocrta.',
          },
          {
            title: 'Dijelovi ploča i podova',
            description:
              'Izrezivanje dijela ploče za otvor, dizalo, stubište ili popravak instalacija ispod poda.',
          },
          {
            title: 'Oštećeni elementi',
            description: 'Uklanjanje samo oštećenog dijela grede, stupa ili nadvoja, dok zdravi dio ostaje.',
          },
          {
            title: 'Zgrade koje se koriste',
            description:
              'Rušenje u stambenim i poslovnim zgradama u kojima prostor mora ostati u uporabi tijekom radova.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto kontrolirano rušenje',
        intro: 'Rezanjem i bušenjem element se odvaja po zadanim linijama, umjesto da se razbija.',
        items: [
          {
            title: 'Bez udaraca u konstrukciju',
            description: 'Nema štemanja ni udaraca strojem, pa ne nastaju pukotine u dijelovima koji ostaju.',
          },
          {
            title: 'Manje šute i popravaka',
            description:
              'Uklanja se samo zadani dio, pa je manje šute, manje oštećenih instalacija i manje popravaka.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad selektivno rušenje povjerite PDC-u',
        items: [
          {
            title: 'Rezanje i bušenje kod istog izvođača',
            description:
              'Režemo do 430 mm debljine i bušimo do Ø 160 mm, pa ne treba čekati drugog izvođača.',
          },
          {
            title: 'Usklađeno s drugim izvođačima',
            description:
              'Radove planiramo tako da stolari, instalateri i zidari mogu nastaviti bez nepotrebnog čekanja.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro: 'Radimo u Rijeci i na cijelom Kvarneru, u stambenim i poslovnim objektima.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o selektivnom rušenju',
        items: [
          {
            question: 'Je li selektivno rušenje sigurno za ostatak zgrade?',
            answer:
              'Jest, kad se izvodi rezanjem i bušenjem, bez udaraca u ostatak zgrade, a za nosive elemente prema rješenju statičara.',
          },
          {
            question: 'Trebam li statičara prije rušenja?',
            answer:
              'Kod zahvata u nosivoj konstrukciji – da. Rješenje određuje statičar (projektant); mi režemo prema tom rješenju.',
          },
          {
            question: 'Možete li raditi u zgradi koja se koristi?',
            answer:
              'Možemo. Režemo s vodenim hlađenjem, bez udaraca i tiše od štemanja, a raspored radova dogovaramo tako da što manje smeta susjedima.',
          },
          {
            question: 'Uključuje li usluga odvoz šute?',
            answer:
              'Po dogovoru. U ponudi navodimo je li odvoz šute uključen ili ga preuzima drugi izvođač.',
          },
          {
            question: 'Koliko traje selektivno rušenje?',
            answer:
              'Ovisi o veličini zahvata. Manji zahvati najčešće traju jedan do dva dana, a veće rekonstrukcije izvodimo u etapama.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate kontrolirano rušenje na Kvarneru?',
        description:
          'Opišite što treba ukloniti i do kada – javljamo se s prijedlogom izvedbe i ponudom.',
      },
    },
    ...polishingPages.hr,
    ...grindingTopicPages.hr,
    ...townCuttingPages.hr,
  },

  en: {
    // English versions mirror the Croatian pages (same facts, same structure).
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Concrete Cutting Rijeka',
      meta: {
        title: 'Concrete Cutting Rijeka | Vibration-free Diamond Sawing – PDC',
        description:
          'Diamond cutting of concrete and reinforced concrete in Rijeka and the Kvarner region. Husqvarna WS 482 HF wall saw, cuts up to 430 mm thick, water-cooled.',
      },
      hero: {
        badge: 'Diamond concrete cutting',
        h1: 'Concrete cutting in Rijeka – precise, with no impact on the structure',
        subtitle:
          'Diamond cutting of reinforced concrete for renovations and new openings in Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. We cut up to 430 mm thick, water-cooled.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: ['No impact, no jackhammering', 'Cuts up to 430 mm thick', 'On site across Kvarner'],
      },
      useCases: {
        title: 'When concrete cutting is the right approach',
        intro:
          'Cutting is used when jackhammering is not an option because of noise, dust or impact on the structure. Typical situations:',
        items: [
          { title: 'Apartment and house renovations', description: 'Removing parts of concrete walls when merging rooms or opening a kitchen to the living room.' },
          { title: 'New openings in reinforced concrete', description: 'Openings for doors, windows, lifts and staircases in existing walls and slabs. For openings in load-bearing walls, the solution and lintel are specified by a structural engineer (designer); we cut to that solution.' },
          { title: 'Cuts for installations', description: 'Channels and passages for ventilation, heating, plumbing and electrics through concrete slabs and walls.' },
          { title: 'Repairs, floors and foundations', description: 'Removing damaged parts of a structure and cutting floors and foundations in garages, halls and plants.' },
        ],
      },
      whyPrecise: {
        title: 'Why precise execution matters',
        intro: 'A diamond saw cuts concrete instead of breaking it, so the rest of the structure is not shaken and the edge stays straight.',
        items: [
          { title: 'No impact on the structure', description: 'The saw does not transmit impact vibrations to neighbouring walls and slabs, so there are none of the cracks jackhammering leaves.' },
          { title: 'Straight cut, no rework', description: 'Cuts are straight and rectangular, so the carpenter or mason can carry on without extra patching and plastering.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete cutting',
        items: [
          { title: 'Husqvarna WS 482 HF wall saw', description: 'Cuts up to 430 mm thick and is quieter than jackhammering. For thicker elements, send us measurements and photos and we will propose a solution.' },
          { title: 'Water cooling – virtually dust-free', description: 'Water binds the dust and we collect the slurry, so we can work in occupied apartments and offices. Protection of furniture and floors by arrangement.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We work in Rijeka and the surrounding area, and across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete cutting in Rijeka',
        items: [
          { question: 'Can concrete be cut in a furnished apartment?', answer: 'Yes. We cut with water cooling, so the work is virtually dust-free, and we collect the slurry. Covering furniture and floors with foil by arrangement.' },
          { question: 'Will cutting compromise the building structure?', answer: 'For openings in load-bearing walls, the solution and lintel are specified by a structural engineer (designer); we cut to that solution. Unlike jackhammering, a diamond saw does not transmit impact vibrations to the rest of the building.' },
          { question: 'How fast can you come to Rijeka or Opatija?', answer: 'For urgent work in Rijeka, Viškovo, Kastav and Opatija, in most cases within 24–48 hours. Larger jobs are scheduled after an inspection.' },
          { question: 'How thick can you cut concrete?', answer: 'With the Husqvarna WS 482 HF wall saw we cut reinforced concrete up to 430 mm thick. For thicker elements, send us measurements and photos and we will propose a solution.' },
        ],
      },
      finalCta: {
        title: 'Need concrete cutting in Rijeka or the Kvarner region?',
        description: 'Send us a drawing, photos or a short description of the job. We reply with an execution proposal and a quote.',
      },
    },
    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Concrete Drilling Rijeka',
      meta: {
        title: 'Concrete Drilling Rijeka | Holes for Hoods, AC and Drains – PDC',
        description:
          'Drilling holes in concrete in apartments and houses in Rijeka and Kvarner: range hoods, AC, plumbing and drains. Ø 32–160 mm, water-cooled, virtually dust-free.',
      },
      hero: {
        badge: 'Concrete drilling',
        h1: 'Concrete drilling in Rijeka – holes for hoods, AC and drains in apartments and houses',
        subtitle:
          'We drill holes through concrete walls and slabs in apartments and houses: for kitchen hoods, air conditioning, plumbing and drains. With a water-cooled diamond core bit, without breaking tiles or plaster around the hole.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: ['Ø 32–160 mm, up to 60 cm deep', 'Water cooling – virtually dust-free', 'Work in occupied homes'],
      },
      useCases: {
        title: 'What we usually drill for in apartments and houses',
        intro: 'Usually one or a few holes, when new equipment is installed or pipes and cables are changed:',
        items: [
          { title: 'Kitchen hood and ventilation', description: 'A hole through the wall for kitchen or bathroom extraction, without breaking tiles or plaster around it.' },
          { title: 'Air conditioning', description: 'A passage for copper pipes, cable and the condensate drain when an AC unit is installed.' },
          { title: 'Plumbing and drains', description: 'Holes through walls and slabs for water, sewage and heating pipes.' },
          { title: 'Power and internet', description: 'Holes for cables and conduits through concrete walls.' },
        ],
      },
      whyPrecise: {
        title: 'Why a diamond core bit and not a hammer drill',
        intro: 'The core bit cuts the hole instead of breaking it, so there is no hammering on the wall.',
        items: [
          { title: 'No cracking around the hole', description: 'No chipped edges, and the tiles and plaster around the hole stay intact.' },
          { title: 'Rebar', description: 'Before drilling into load-bearing elements we check the position; the core bit cuts rebar cleanly, without breaking the concrete around the hole.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete drilling',
        items: [
          { title: 'Clean work in an occupied home', description: 'We drill with water cooling: water binds the dust and we collect the slurry. Quieter than jackhammering. Protection of furniture and floors by arrangement.' },
          { title: 'Vertical, horizontal and angled', description: 'Diameters from Ø 32 to Ø 160 mm, depth up to 60 cm. Larger openings are cut with a wall saw.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We drill in Rijeka and the surrounding area, and across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete drilling',
        items: [
          { question: 'Can you drill a hole for a range hood in reinforced concrete?', answer: 'Yes. A diamond core bit cuts both concrete and rebar, without breaking the tiles or plaster around the hole.' },
          { question: 'Will there be dust?', answer: 'Very little. We drill with water cooling, so the work is virtually dust-free, and we collect the slurry.' },
          { question: 'How large and deep can you drill?', answer: 'Diameters from Ø 32 to Ø 160 mm, up to 60 cm deep. Larger openings are cut with a wall saw.' },
          { question: 'How fast can you come?', answer: 'For urgent work in Rijeka, Viškovo, Kastav and Opatija, in most cases within 24–48 hours. We confirm the time once we know the diameter, wall thickness and location.' },
        ],
      },
      finalCta: {
        title: 'Need a hole in concrete in your apartment or house?',
        description: 'Tell us the diameter, wall thickness and where the hole should be – we reply with a time slot and a quote.',
      },
    },
    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Diamond Drilling Rijeka',
      meta: {
        title: 'Diamond Drilling Rijeka | Passages in Reinforced Concrete – PDC',
        description:
          'Diamond drilling of passages in reinforced concrete for building projects and installations in Rijeka and Kvarner. Ø 32–160 mm, depth up to 60 cm, to drawings.',
      },
      hero: {
        badge: 'Diamond drilling',
        h1: 'Diamond drilling in Rijeka – passages in reinforced concrete to drawings',
        subtitle:
          'We drill service passages through reinforced concrete walls, slabs, beams and foundations on new-build and reconstruction sites. Diameters up to Ø 160 mm, depth up to 60 cm.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: ['Up to Ø 160 mm and 60 cm deep', 'Drilling to drawings', 'Hilti and Husqvarna DM 400 on a stand'],
      },
      useCases: {
        title: 'When diamond drilling is used',
        intro: 'For passages on building sites, through thick reinforced concrete and to the installation drawings:',
        items: [
          { title: 'Service passages', description: 'Passages for ventilation, drainage, plumbing, fire protection systems and cables in new builds and reconstructions.' },
          { title: 'Load-bearing walls, beams and columns', description: 'Passages specified by the designer, at the positions and diameters shown in the drawings.' },
          { title: 'Slabs, foundations and basement walls', description: 'Drilling through thick slabs and reinforced foundations, up to 60 cm deep.' },
          { title: 'Angled and in tight spaces', description: 'The stand-mounted drill can be set at an angle and used where access is limited.' },
        ],
      },
      whyPrecise: {
        title: 'Why diamond drilling for reinforced concrete',
        intro: 'The core bit cuts concrete and rebar instead of breaking them by impact.',
        items: [
          { title: 'Rebar', description: 'Before drilling into load-bearing elements we check the position; the core bit cuts rebar cleanly, without breaking the concrete around the hole.' },
          { title: 'Holes to drawings', description: 'Position, diameter and angle follow the drawings. When needed, we agree the details with the designer and site supervision before drilling.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your diamond drilling',
        items: [
          { title: 'Equipment for many passages', description: 'Hilti DD 250-E and DD 150-U, plus a Husqvarna DM 400 on a stand. The drill adjusts its power by itself, so the bit does not jam in the rebar.' },
          { title: 'A tidy site', description: 'We drill with water cooling, collect the slurry and clean up after drilling. Quieter than jackhammering and with no impact on the structure.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We drill in Rijeka and the surrounding area, and across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about diamond drilling',
        items: [
          { question: 'What depths and diameters can you handle?', answer: 'Diameters from Ø 32 to Ø 160 mm and depths up to 60 cm, in reinforced concrete, brick and stone. Larger openings are cut with a wall saw (up to 430 mm thick); for thicker elements, send us measurements and photos and we will propose a solution.' },
          { question: 'How is diamond drilling different from regular drilling?', answer: 'A diamond core bit cuts concrete and rebar instead of breaking them by impact: the hole has an exact diameter, the edge stays clean and the structure is not shaken.' },
          { question: 'Do you work to drawings?', answer: 'Yes. We drill to the drawings and the installation design, and when needed we agree the details with the designer and site supervision before drilling.' },
          { question: 'How long does it take?', answer: 'A small number of passages is usually done in one day. Larger numbers are scheduled around the site programme.' },
        ],
      },
      finalCta: {
        title: 'Diamond drilling to drawings – Rijeka and Kvarner',
        description: 'Send us the drawings or a list of passages (diameter, element thickness, number of holes). We reply with an execution proposal, time slot and quote.',
      },
    },
    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Openings in Concrete Rijeka',
      meta: {
        title: 'Concrete Openings Rijeka | Doors, Windows, Passages – PDC',
        description:
          'Openings for doors, windows and passages in reinforced concrete in Rijeka and Kvarner. Diamond wall saw, straight edges, cuts up to 430 mm thick.',
      },
      hero: {
        badge: 'Concrete openings',
        h1: 'Openings in concrete – Rijeka, Opatija, Krk and the whole Kvarner region',
        subtitle:
          'New openings for doors, windows and passages in reinforced concrete, cut with a diamond saw to the structural engineer’s solution.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'openingCreation',
        trustPoints: ['Straight edges, no rework', 'Cuts up to 430 mm thick', 'Executed to drawings'],
      },
      useCases: {
        title: 'When you need an opening in concrete',
        intro: 'In larger renovations the same question comes up: how to make an opening in concrete without putting the building at risk. Typical cases:',
        items: [
          { title: 'Doors and windows', description: 'New openings for entrance and internal doors, French windows and balcony doors in existing concrete walls.' },
          { title: 'Merging rooms', description: 'Widening existing openings or creating new passages, e.g. between kitchen and living room.' },
          { title: 'Openings in slabs', description: 'Openings in a slab for a lift, staircase or service shaft.' },
          { title: 'Technical openings', description: 'Openings for ventilation ducts and larger installations through walls and slabs. Round passages up to Ø 160 mm are core drilled.' },
        ],
      },
      whyPrecise: {
        title: 'Why precise execution of openings matters',
        intro: 'An opening in a load-bearing wall is an intervention in the structure of the building.',
        items: [
          { title: 'Structure and lintel', description: 'For openings in load-bearing walls, the solution and lintel are specified by a structural engineer (designer); we cut to that solution.' },
          { title: 'Straight edges', description: 'A diamond saw leaves straight, rectangular edges, ready for door and window frames with little finishing. No impact, so neighbouring tiles and plaster stay intact.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your openings',
        items: [
          { title: 'Husqvarna WS 482 HF wall saw', description: 'Cuts up to 430 mm thick. For thicker walls, send us measurements and photos and we will propose a solution.' },
          { title: 'Work in occupied buildings', description: 'We cut with water cooling – virtually dust-free and quieter than jackhammering. Protection of common areas and furniture by arrangement.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We make openings in concrete in Rijeka and across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete openings',
        items: [
          { question: 'Can I get a new door opening in a load-bearing wall?', answer: 'Yes. For openings in load-bearing walls, the solution and lintel are specified by a structural engineer (designer); we cut to that solution.' },
          { question: 'What does the opening edge look like?', answer: 'Straight and clean, with no broken concrete. The opening is ready for door or window frames with little finishing.' },
          { question: 'How long does it usually take?', answer: 'A door opening is usually cut in one working day. For larger openings and openings in slabs we give a timeframe after seeing the drawing.' },
          { question: 'Can you work while tenants live in the building?', answer: 'Yes. We cut with water cooling, virtually dust-free and quieter than jackhammering. Protection of common areas by arrangement.' },
        ],
      },
      finalCta: {
        title: 'Need a new opening in a concrete wall?',
        description: 'Send us a drawing or a photo of the wall with measurements – we reply with an execution proposal, timeframe and quote.',
      },
    },
    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selective Demolition Rijeka',
      meta: {
        title: 'Selective Demolition Rijeka | Controlled Concrete Removal – PDC',
        description:
          'Selective concrete demolition in Rijeka and Kvarner: by cutting and drilling we remove only the specified part of the structure, with no impact on the rest.',
      },
      hero: {
        badge: 'Selective demolition',
        h1: 'Selective demolition in Rijeka – we remove only what needs to go',
        subtitle:
          'By cutting and diamond drilling we remove specified parts of a concrete structure, with no impact on the rest of the building. For renovations, reconstructions and repairs.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: ['Cutting instead of breaking', 'No impact on the rest of the building', 'Less debris and rework'],
      },
      useCases: {
        title: 'When selective demolition is needed',
        intro: 'Selective demolition is the right approach when only part of a structure has to be removed without damaging the rest of the building. Typical situations:',
        items: [
          { title: 'Walls', description: 'Removing walls or parts of them when merging rooms or changing a layout.' },
          { title: 'Parts of slabs and floors', description: 'Cutting out part of a slab for an opening, lift, staircase or repairs to pipes below the floor.' },
          { title: 'Damaged elements', description: 'Removing only the damaged part of a beam, column or lintel while the sound part stays.' },
          { title: 'Buildings in use', description: 'Demolition in residential and commercial buildings that must stay in use during the works.' },
        ],
      },
      whyPrecise: {
        title: 'Why controlled demolition',
        intro: 'By cutting and drilling, the element is separated along set lines instead of being broken.',
        items: [
          { title: 'No impact on the structure', description: 'No jackhammering and no machine impacts, so no cracks form in the parts that remain.' },
          { title: 'Less debris and repairs', description: 'Only the specified part is removed, so there is less debris, less damage to services and fewer repairs.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your selective demolition',
        items: [
          { title: 'Cutting and drilling from one contractor', description: 'We cut up to 430 mm thick and drill up to Ø 160 mm, so there is no waiting for another contractor.' },
          { title: 'Coordinated with other trades', description: 'We plan the work so that carpenters, installers and masons can carry on without unnecessary waiting.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We work in Rijeka and across the whole Kvarner region, in residential and commercial buildings.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about selective demolition',
        items: [
          { question: 'Is selective demolition safe for the rest of the building?', answer: 'Yes, when it is done by cutting and drilling, with no impact on the rest of the building, and for load-bearing elements to the structural engineer’s solution.' },
          { question: 'Do I need a structural engineer before demolition?', answer: 'For work on load-bearing structures – yes. The solution is specified by a structural engineer (designer); we cut to that solution.' },
          { question: 'Can you work in a building that is in use?', answer: 'Yes. We cut with water cooling, with no impact and quieter than jackhammering, and we agree the schedule so that it disturbs neighbours as little as possible.' },
          { question: 'Does the service include debris removal?', answer: 'By arrangement. The quote states whether debris removal is included or handled by another contractor.' },
          { question: 'How long does selective demolition take?', answer: 'It depends on the size of the job. Smaller jobs usually take one to two days; larger reconstructions are done in phases.' },
        ],
      },
      finalCta: {
        title: 'Need controlled demolition in the Kvarner region?',
        description: 'Describe what needs to be removed and by when – we reply with an execution proposal and a quote.',
      },
    },
    ...polishingPages.en,
    ...grindingTopicPages.en,
    ...townCuttingPages.en,
  },

  de: {
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Betonschneiden Rijeka',
      meta: {
        title: 'Betonschneiden Rijeka | Vibrationsfreies Diamantschneiden – PDC',
        description:
          'Diamantschneiden von Beton und Stahlbeton in Rijeka und der Kvarner-Region. Wandsäge Husqvarna WS 482 HF, Schnitte bis 430 mm Stärke, wassergekühlt.',
      },
      hero: {
        badge: 'Diamantschneiden von Beton',
        h1: 'Betonschneiden in Rijeka – präzise und ohne Schläge auf die Konstruktion',
        subtitle:
          'Diamantschneiden von Stahlbeton für Sanierungen und neue Öffnungen in Rijeka, Viškovo, Kastav, Opatija, Crikvenica und Krk. Wir schneiden bis 430 mm Stärke, wassergekühlt.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Ohne Schläge und Stemmen', 'Schnitte bis 430 mm Stärke', 'Einsatz in der ganzen Kvarner-Region'],
      },
      useCases: {
        title: 'Wann Sie Diamantschneiden von Beton benötigen',
        intro:
          'Schneiden wird eingesetzt, wenn Stemmen wegen Lärm, Staub oder Schlägen auf die Konstruktion nicht in Frage kommt. Typische Situationen:',
        items: [
          { title: 'Sanierung von Wohnungen und Häusern', description: 'Entfernen von Teilen von Betonwänden beim Zusammenlegen von Räumen oder beim Öffnen der Küche zum Wohnzimmer.' },
          { title: 'Neue Öffnungen in Stahlbeton', description: 'Öffnungen für Türen, Fenster, Aufzüge und Treppen in bestehenden Wänden und Decken. Bei Öffnungen in tragenden Wänden legt der Statiker (Tragwerksplaner) die Lösung und den Sturz fest; wir schneiden nach dieser Lösung.' },
          { title: 'Schnitte für Installationen', description: 'Schlitze und Durchführungen für Lüftung, Heizung, Wasser und Elektro durch Betondecken und -wände.' },
          { title: 'Sanierungen, Böden und Fundamente', description: 'Entfernen beschädigter Bauteile sowie Schneiden von Böden und Fundamenten in Garagen, Hallen und Betrieben.' },
        ],
      },
      whyPrecise: {
        title: 'Warum präzise Ausführung wichtig ist',
        intro: 'Eine Diamantsäge schneidet den Beton, statt ihn zu zerschlagen – der Rest der Konstruktion wird nicht erschüttert und die Kante bleibt gerade.',
        items: [
          { title: 'Keine Schläge auf die Konstruktion', description: 'Die Säge überträgt keine Schlagvibrationen auf benachbarte Wände und Decken, daher entstehen keine Risse wie beim Stemmen.' },
          { title: 'Gerader Schnitt ohne Nacharbeit', description: 'Die Schnitte sind gerade und rechtwinklig, sodass Tischler oder Maurer ohne zusätzliches Ausbessern und Verputzen weiterarbeiten.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihren Beton schneidet',
        items: [
          { title: 'Wandsäge Husqvarna WS 482 HF', description: 'Schneidet bis 430 mm Stärke und ist leiser als Stemmen. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { title: 'Wasserkühlung – nahezu staubfrei', description: 'Das Wasser bindet den Staub, den Schlamm fangen wir auf – so arbeiten wir auch in bewohnten Wohnungen und Büros. Schutz von Möbeln und Böden nach Vereinbarung.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet – Rijeka und Kvarner',
        intro: 'Wir arbeiten in Rijeka und Umgebung sowie in der gesamten Kvarner-Region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Häufige Fragen zum Betonschneiden in Rijeka',
        items: [
          { question: 'Kann Beton in einer möblierten Wohnung geschnitten werden?', answer: 'Ja. Wir schneiden mit Wasserkühlung, die Arbeit ist nahezu staubfrei, und den Schlamm fangen wir auf. Abdecken von Möbeln und Böden mit Folie nach Vereinbarung.' },
          { question: 'Gefährdet das Schneiden die Statik des Gebäudes?', answer: 'Bei Öffnungen in tragenden Wänden legt der Statiker (Tragwerksplaner) die Lösung und den Sturz fest; wir schneiden nach dieser Lösung. Anders als beim Stemmen überträgt die Diamantsäge keine Schlagvibrationen auf das übrige Gebäude.' },
          { question: 'Wie schnell können Sie in Rijeka oder Opatija sein?', answer: 'Bei dringenden Arbeiten in Rijeka, Viškovo, Kastav und Opatija meist innerhalb von 24–48 Stunden. Größere Arbeiten planen wir nach einer Besichtigung.' },
          { question: 'Bis zu welcher Stärke können Sie Beton schneiden?', answer: 'Mit der Wandsäge Husqvarna WS 482 HF schneiden wir Stahlbeton bis 430 mm Stärke. Bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
        ],
      },
      finalCta: {
        title: 'Benötigen Sie Betonschneiden in Rijeka oder in der Kvarner-Region?',
        description: 'Senden Sie uns eine Zeichnung, Fotos oder eine kurze Beschreibung. Wir melden uns mit einem Ausführungsvorschlag und einem Angebot.',
      },
    },
    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Betonbohren Rijeka',
      meta: {
        title: 'Betonbohren Rijeka | Löcher für Haube, Klima und Abfluss – PDC',
        description:
          'Kernbohrungen in Beton in Wohnungen und Häusern in Rijeka und Kvarner: Dunstabzug, Klimaanlage, Wasser und Abfluss. Ø 32–160 mm, wassergekühlt, nahezu staubfrei.',
      },
      hero: {
        badge: 'Betonbohren',
        h1: 'Betonbohren in Rijeka – Löcher für Dunstabzug, Klima und Abfluss in Wohnung und Haus',
        subtitle:
          'Wir bohren Löcher durch Betonwände und -decken in Wohnungen und Häusern: für Dunstabzugshaube, Klimaanlage, Wasserleitung und Abfluss. Mit wassergekühlter Diamantbohrkrone, ohne Fliesen oder Putz um das Loch zu beschädigen.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: ['Ø 32–160 mm, bis 60 cm tief', 'Wasserkühlung – nahezu staubfrei', 'Arbeit in bewohnten Räumen'],
      },
      useCases: {
        title: 'Wofür wir in Wohnungen und Häusern meist bohren',
        intro: 'Meist geht es um eines oder wenige Löcher, wenn neue Geräte eingebaut oder Leitungen erneuert werden:',
        items: [
          { title: 'Dunstabzug und Lüftung', description: 'Ein Loch durch die Wand für die Abluft aus Küche oder Bad, ohne Fliesen oder Putz um das Loch zu beschädigen.' },
          { title: 'Klimaanlage', description: 'Eine Durchführung für Kupferleitungen, Kabel und Kondensatablauf beim Einbau einer Klimaanlage.' },
          { title: 'Wasser und Abfluss', description: 'Löcher durch Wände und Decken für Wasser-, Abwasser- und Heizungsrohre.' },
          { title: 'Strom und Internet', description: 'Löcher für Kabel und Schutzrohre durch Betonwände.' },
        ],
      },
      whyPrecise: {
        title: 'Warum Diamantbohrkrone und nicht Schlagbohrer',
        intro: 'Die Bohrkrone schneidet das Loch, statt es zu schlagen – die Wand wird nicht erschüttert.',
        items: [
          { title: 'Keine Risse um das Loch', description: 'Keine ausgebrochenen Kanten; Fliesen und Putz um das Loch bleiben intakt.' },
          { title: 'Bewehrung', description: 'Vor dem Bohren in tragenden Bauteilen prüfen wir die Lage; die Bohrkrone schneidet die Bewehrung sauber, ohne den Beton um das Loch auszubrechen.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC für Sie bohrt',
        items: [
          { title: 'Sauber in bewohnten Räumen', description: 'Wir bohren mit Wasserkühlung: Das Wasser bindet den Staub, den Schlamm fangen wir auf. Leiser als Stemmen. Schutz von Möbeln und Böden nach Vereinbarung.' },
          { title: 'Senkrecht, waagerecht und schräg', description: 'Durchmesser von Ø 32 bis Ø 160 mm, Tiefe bis 60 cm. Größere Öffnungen schneiden wir mit der Wandsäge.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet – Rijeka und Kvarner',
        intro: 'Wir bohren in Rijeka und Umgebung sowie in der gesamten Kvarner-Region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Häufige Fragen zum Betonbohren',
        items: [
          { question: 'Können Sie ein Loch für die Dunstabzugshaube in Stahlbeton bohren?', answer: 'Ja. Die Diamantbohrkrone schneidet Beton und Bewehrung, ohne Fliesen oder Putz um das Loch zu beschädigen.' },
          { question: 'Entsteht Staub?', answer: 'Sehr wenig. Wir bohren mit Wasserkühlung, die Arbeit ist nahezu staubfrei, und den Schlamm fangen wir auf.' },
          { question: 'Wie groß und wie tief können Sie bohren?', answer: 'Durchmesser von Ø 32 bis Ø 160 mm, bis 60 cm tief. Größere Öffnungen schneiden wir mit der Wandsäge.' },
          { question: 'Wie schnell können Sie kommen?', answer: 'Bei dringenden Arbeiten in Rijeka, Viškovo, Kastav und Opatija meist innerhalb von 24–48 Stunden. Den Termin bestätigen wir, sobald wir Durchmesser, Wandstärke und Ort kennen.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie ein Loch in Beton in Wohnung oder Haus?',
        description: 'Nennen Sie uns Durchmesser, Wandstärke und die Stelle des Lochs – wir melden uns mit Termin und Angebot.',
      },
    },
    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Diamantbohren Rijeka',
      meta: {
        title: 'Diamantbohren Rijeka | Durchführungen in Stahlbeton – PDC',
        description:
          'Diamantbohren von Durchführungen in Stahlbeton für Bauprojekte und Installationen in Rijeka und Kvarner. Ø 32–160 mm, Tiefe bis 60 cm, nach Plan.',
      },
      hero: {
        badge: 'Diamantbohren',
        h1: 'Diamantbohren in Rijeka – Durchführungen in Stahlbeton nach Plan',
        subtitle:
          'Wir bohren Installationsdurchführungen durch Stahlbetonwände, Decken, Träger und Fundamente auf Neubau- und Sanierungsbaustellen. Durchmesser bis Ø 160 mm, Tiefe bis 60 cm.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: ['Bis Ø 160 mm und 60 cm Tiefe', 'Bohren nach Plan', 'Hilti und Husqvarna DM 400 mit Ständer'],
      },
      useCases: {
        title: 'Wann Diamantbohren eingesetzt wird',
        intro: 'Für Durchführungen auf der Baustelle, durch dicken Stahlbeton und nach dem Installationsplan:',
        items: [
          { title: 'Installationsdurchführungen', description: 'Durchführungen für Lüftung, Entwässerung, Wasser, Brandschutzsysteme und Kabel in Neubau und Sanierung.' },
          { title: 'Tragende Wände, Träger und Stützen', description: 'Vom Planer vorgesehene Durchführungen, an den Stellen und in den Durchmessern laut Plan.' },
          { title: 'Decken, Fundamente und Kellerwände', description: 'Bohren durch dicke Decken und bewehrte Fundamente, bis 60 cm tief.' },
          { title: 'Schräg und auf engem Raum', description: 'Das Ständerbohrgerät lässt sich auch schräg aufstellen und dort einsetzen, wo der Zugang begrenzt ist.' },
        ],
      },
      whyPrecise: {
        title: 'Warum Diamantbohren für Stahlbeton',
        intro: 'Die Bohrkrone schneidet Beton und Bewehrung, statt sie durch Schläge zu zerstören.',
        items: [
          { title: 'Bewehrung', description: 'Vor dem Bohren in tragenden Bauteilen prüfen wir die Lage; die Bohrkrone schneidet die Bewehrung sauber, ohne den Beton um das Loch auszubrechen.' },
          { title: 'Bohrung nach Plan', description: 'Lage, Durchmesser und Winkel folgen dem Plan. Bei Bedarf stimmen wir uns vor dem Bohren mit Planer und Bauleitung ab.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC für Sie diamantbohrt',
        items: [
          { title: 'Ausrüstung für viele Durchführungen', description: 'Hilti DD 250-E und DD 150-U sowie Husqvarna DM 400 mit Ständer. Das Gerät passt seine Leistung selbst an, sodass die Krone in der Bewehrung nicht hängen bleibt.' },
          { title: 'Saubere Baustelle', description: 'Wir bohren mit Wasserkühlung, fangen den Schlamm auf und räumen nach dem Bohren auf. Leiser als Stemmen und ohne Schläge auf die Konstruktion.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet – Rijeka und Kvarner',
        intro: 'Wir bohren in Rijeka und Umgebung sowie in der gesamten Kvarner-Region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Häufige Fragen zum Diamantbohren',
        items: [
          { question: 'Welche Tiefen und Durchmesser sind möglich?', answer: 'Durchmesser von Ø 32 bis Ø 160 mm und Tiefen bis 60 cm, in Stahlbeton, Ziegel und Naturstein. Größere Öffnungen schneiden wir mit der Wandsäge (bis 430 mm Stärke); bei dickeren Bauteilen senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { question: 'Wie unterscheidet sich Diamantbohren vom normalen Bohren?', answer: 'Die Diamantbohrkrone schneidet Beton und Bewehrung, statt sie durch Schläge zu zerstören: Das Loch hat einen genauen Durchmesser, die Kante bleibt sauber, und die Konstruktion wird nicht erschüttert.' },
          { question: 'Arbeiten Sie nach Plan?', answer: 'Ja. Wir bohren nach Zeichnungen und Installationsplan und stimmen uns bei Bedarf vor dem Bohren mit Planer und Bauleitung ab.' },
          { question: 'Wie lange dauert die Ausführung?', answer: 'Wenige Durchführungen erledigen wir meist an einem Tag. Größere Mengen planen wir nach dem Bauablauf.' },
        ],
      },
      finalCta: {
        title: 'Diamantbohren nach Plan – Rijeka und Kvarner',
        description: 'Senden Sie uns die Pläne oder eine Liste der Durchführungen (Durchmesser, Bauteilstärke, Anzahl). Wir melden uns mit Ausführungsvorschlag, Termin und Angebot.',
      },
    },
    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Öffnungen in Beton Rijeka',
      meta: {
        title: 'Öffnungen in Beton Rijeka | Türen, Fenster, Durchgänge – PDC',
        description:
          'Öffnungen für Türen, Fenster und Durchgänge in Stahlbeton in Rijeka und Kvarner. Diamant-Wandsäge, gerade Kanten, Schnitte bis 430 mm Stärke.',
      },
      hero: {
        badge: 'Öffnungen in Beton',
        h1: 'Öffnungen in Beton – Rijeka, Opatija, Krk und die ganze Kvarner-Region',
        subtitle:
          'Neue Öffnungen für Türen, Fenster und Durchgänge in Stahlbeton, mit der Diamantsäge nach der Lösung des Statikers geschnitten.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'openingCreation',
        trustPoints: ['Gerade Kanten ohne Nacharbeit', 'Schnitte bis 430 mm Stärke', 'Ausführung nach Plan'],
      },
      useCases: {
        title: 'Wann Sie eine Öffnung in Beton benötigen',
        intro: 'Bei größeren Umbauten stellt sich oft dieselbe Frage: wie man eine Öffnung in Beton herstellt, ohne das Gebäude zu gefährden. Typische Fälle:',
        items: [
          { title: 'Türen und Fenster', description: 'Neue Öffnungen für Eingangs- und Innentüren, französische Fenster und Balkontüren in bestehenden Betonwänden.' },
          { title: 'Räume zusammenlegen', description: 'Erweitern bestehender oder Herstellen neuer Durchgänge, z. B. zwischen Küche und Wohnzimmer.' },
          { title: 'Öffnungen in Decken', description: 'Öffnungen in der Decke für Aufzug, Treppe oder Installationsschacht.' },
          { title: 'Technische Öffnungen', description: 'Öffnungen für Lüftungskanäle und größere Installationen durch Wände und Decken. Runde Durchführungen bis Ø 160 mm bohren wir mit der Krone.' },
        ],
      },
      whyPrecise: {
        title: 'Warum präzise Ausführung bei Öffnungen wichtig ist',
        intro: 'Eine Öffnung in einer tragenden Wand ist ein Eingriff in die Konstruktion des Gebäudes.',
        items: [
          { title: 'Statik und Sturz', description: 'Bei Öffnungen in tragenden Wänden legt der Statiker (Tragwerksplaner) die Lösung und den Sturz fest; wir schneiden nach dieser Lösung.' },
          { title: 'Gerade Kanten', description: 'Die Diamantsäge hinterlässt gerade, rechtwinklige Kanten, bereit für den Einbau von Türen und Fenstern mit wenig Nacharbeit. Keine Schläge, daher bleiben benachbarte Fliesen und Putz intakt.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihre Öffnungen herstellt',
        items: [
          { title: 'Wandsäge Husqvarna WS 482 HF', description: 'Schneidet bis 430 mm Stärke. Bei dickeren Wänden senden Sie uns Maße und Fotos, wir schlagen eine Lösung vor.' },
          { title: 'Arbeit in bewohnten Gebäuden', description: 'Wir schneiden mit Wasserkühlung – nahezu staubfrei und leiser als Stemmen. Schutz von Gemeinschaftsflächen und Möbeln nach Vereinbarung.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet – Rijeka und Kvarner',
        intro: 'Wir stellen Öffnungen in Beton in Rijeka und in der gesamten Kvarner-Region her.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Häufige Fragen zu Öffnungen in Beton',
        items: [
          { question: 'Kann ich eine neue Türöffnung in einer tragenden Wand bekommen?', answer: 'Ja. Bei Öffnungen in tragenden Wänden legt der Statiker (Tragwerksplaner) die Lösung und den Sturz fest; wir schneiden nach dieser Lösung.' },
          { question: 'Wie sieht die Kante der Öffnung aus?', answer: 'Gerade und sauber, ohne ausgebrochenen Beton. Die Öffnung ist mit wenig Nacharbeit bereit für Türen oder Fenster.' },
          { question: 'Wie lange dauert es in der Regel?', answer: 'Eine Türöffnung schneiden wir meist an einem Arbeitstag. Für größere Öffnungen und Deckenöffnungen nennen wir die Dauer, nachdem wir die Zeichnung gesehen haben.' },
          { question: 'Können Sie arbeiten, während Bewohner im Gebäude leben?', answer: 'Ja. Wir schneiden mit Wasserkühlung, nahezu staubfrei und leiser als Stemmen. Schutz von Gemeinschaftsflächen nach Vereinbarung.' },
        ],
      },
      finalCta: {
        title: 'Benötigen Sie eine neue Öffnung in einer Betonwand?',
        description: 'Senden Sie uns eine Zeichnung oder ein Foto der Wand mit Maßen – wir melden uns mit Ausführungsvorschlag, Dauer und Angebot.',
      },
    },
    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selektiver Rückbau Rijeka',
      meta: {
        title: 'Selektiver Rückbau Rijeka | Kontrollierter Betonabtrag – PDC',
        description:
          'Selektiver Rückbau von Beton in Rijeka und Kvarner: Durch Schneiden und Bohren entfernen wir nur den festgelegten Teil der Konstruktion, ohne Schläge auf den Rest.',
      },
      hero: {
        badge: 'Selektiver Rückbau',
        h1: 'Selektiver Rückbau in Rijeka – wir entfernen nur, was weg muss',
        subtitle:
          'Durch Schneiden und Diamantbohren entfernen wir festgelegte Teile einer Betonkonstruktion, ohne Schläge auf das übrige Gebäude. Für Umbauten, Rekonstruktionen und Sanierungen.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Schneiden statt Zerschlagen', 'Keine Schläge auf das übrige Gebäude', 'Weniger Schutt und Nacharbeit'],
      },
      useCases: {
        title: 'Wann selektiver Rückbau nötig ist',
        intro: 'Selektiver Rückbau ist der richtige Ansatz, wenn nur ein Teil der Konstruktion entfernt werden muss, ohne den Rest des Gebäudes zu beschädigen. Typische Situationen:',
        items: [
          { title: 'Wände', description: 'Entfernen von Wänden oder Wandteilen beim Zusammenlegen von Räumen oder beim Ändern des Grundrisses.' },
          { title: 'Teile von Decken und Böden', description: 'Ausschneiden eines Deckenteils für eine Öffnung, einen Aufzug, eine Treppe oder Reparaturen an Leitungen unter dem Boden.' },
          { title: 'Beschädigte Bauteile', description: 'Entfernen nur des beschädigten Teils eines Trägers, einer Stütze oder eines Sturzes, während der intakte Teil bleibt.' },
          { title: 'Genutzte Gebäude', description: 'Rückbau in Wohn- und Geschäftsgebäuden, die während der Arbeiten in Nutzung bleiben müssen.' },
        ],
      },
      whyPrecise: {
        title: 'Warum kontrollierter Rückbau',
        intro: 'Durch Schneiden und Bohren wird das Bauteil entlang festgelegter Linien abgetrennt, statt es zu zerschlagen.',
        items: [
          { title: 'Keine Schläge auf die Konstruktion', description: 'Kein Stemmen und keine Maschinenschläge, daher entstehen keine Risse in den verbleibenden Teilen.' },
          { title: 'Weniger Schutt und Reparaturen', description: 'Nur der festgelegte Teil wird entfernt – weniger Schutt, weniger beschädigte Leitungen und weniger Reparaturen.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihren Rückbau ausführt',
        items: [
          { title: 'Schneiden und Bohren aus einer Hand', description: 'Wir schneiden bis 430 mm Stärke und bohren bis Ø 160 mm – kein Warten auf einen weiteren Unternehmer.' },
          { title: 'Abgestimmt mit anderen Gewerken', description: 'Wir planen die Arbeiten so, dass Tischler, Installateure und Maurer ohne unnötige Wartezeit weiterarbeiten können.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet – Rijeka und Kvarner',
        intro: 'Wir arbeiten in Rijeka und in der gesamten Kvarner-Region, in Wohn- und Geschäftsgebäuden.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Häufige Fragen zum selektiven Rückbau',
        items: [
          { question: 'Ist selektiver Rückbau sicher für das übrige Gebäude?', answer: 'Ja, wenn er durch Schneiden und Bohren ausgeführt wird, ohne Schläge auf das übrige Gebäude, und bei tragenden Bauteilen nach der Lösung des Statikers.' },
          { question: 'Brauche ich vor dem Rückbau einen Statiker?', answer: 'Bei Eingriffen in die tragende Konstruktion – ja. Die Lösung legt der Statiker (Tragwerksplaner) fest; wir schneiden nach dieser Lösung.' },
          { question: 'Können Sie in einem genutzten Gebäude arbeiten?', answer: 'Ja. Wir schneiden mit Wasserkühlung, ohne Schläge und leiser als Stemmen, und stimmen den Ablauf so ab, dass die Nachbarn möglichst wenig gestört werden.' },
          { question: 'Ist der Schuttabtransport enthalten?', answer: 'Nach Vereinbarung. Im Angebot steht, ob der Schuttabtransport enthalten ist oder von einem anderen Unternehmer übernommen wird.' },
          { question: 'Wie lange dauert selektiver Rückbau?', answer: 'Das hängt vom Umfang ab. Kleinere Arbeiten dauern meist ein bis zwei Tage, größere Rekonstruktionen führen wir in Etappen aus.' },
        ],
      },
      finalCta: {
        title: 'Benötigen Sie kontrollierten Rückbau in der Kvarner-Region?',
        description: 'Beschreiben Sie, was entfernt werden soll und bis wann – wir melden uns mit einem Ausführungsvorschlag und einem Angebot.',
      },
    },
    ...polishingPages.de,
    ...grindingTopicPages.de,
    ...townCuttingPages.de,
  },
};

// Ordered list used in navigation, sitemap and internal linking.
export const landingPageOrder = [
  'rezanje-betona-rijeka',
  'busenje-betona-rijeka',
  'dijamantno-busenje-rijeka',
  'izrada-otvora-rijeka',
  'selektivno-rusenje-rijeka',
  'brusenje-i-poliranje-betona-rijeka',
  'brusenje-i-poliranje-betona-opatija',
  'brusenje-i-poliranje-betona-krk',
  'brusenje-i-poliranje-betona-crikvenica',
  'brusenje-i-poliranje-betona-viskovo',
  'brusenje-i-poliranje-betona-kastav',
  'brusenje-i-poliranje-betona-novi-vinodolski',
  // Detailed grinding pages
  'husqvarna-superfloor-polirani-beton',
  'brusenje-terasa-i-stepenica',
  'brusenje-podova-hala-i-garaza',
  // Cutting & drilling per town
  'rezanje-i-busenje-betona-opatija',
  'rezanje-i-busenje-betona-krk',
  'rezanje-i-busenje-betona-crikvenica',
  'rezanje-i-busenje-betona-viskovo',
  'rezanje-i-busenje-betona-kastav',
  'rezanje-i-busenje-betona-novi-vinodolski',
  'rezanje-i-busenje-betona-matulji',
  'rezanje-i-busenje-betona-kostrena',
  'rezanje-i-busenje-betona-bakar',
  'rezanje-i-busenje-betona-gorski-kotar',
  'rezanje-i-busenje-betona-istra',
] as const;

export type LandingPageSlug = (typeof landingPageOrder)[number];
