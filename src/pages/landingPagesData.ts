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
// HEPA vacuum = fully dust-free execution.

const POLISHING_GROUP = 'concrete-polishing';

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
];

const polishingSlug = (city: PolishingCity) => `brusenje-i-poliranje-betona-${city.slug}`;

const polishingCities = (focus: string) => [focus, ...KVARNER_CITIES.filter((c) => c !== focus)];

function makePolishingHr(city: PolishingCity): LandingPageContent {
  return {
    slug: polishingSlug(city),
    breadcrumb: `Brušenje i poliranje betona ${city.name}`,
    serviceGroup: POLISHING_GROUP,
    isGroupPrimary: city.primary,
    meta: {
      title: `Brušenje i poliranje betona ${city.name} | Bez prašine – PDC`,
      description: `Profesionalno strojno brušenje i poliranje betonskih podova ${city.hrLoc} i na Kvarneru. Husqvarna PG 5 i industrijski usisavač – rad potpuno bez prašine. Zatražite ponudu.`,
    },
    hero: {
      badge: 'Brušenje i poliranje betona',
      h1: `Brušenje i poliranje betona ${city.hrLoc} – ravni, čvrsti i sjajni podovi bez prašine`,
      subtitle: `Strojno brušenje, izravnavanje i poliranje betonskih podova za stanove, garaže, poslovne i industrijske prostore ${city.hrLoc} i na cijelom Kvarneru. Radimo Husqvarna PG 5 planetarnom brusilicom uz industrijski usisavač – bez prašine i bez nereda.`,
      ctaPrimary: 'Zatražite ponudu',
      ctaSecondary: 'Nazovite odmah',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Rad potpuno bez prašine',
        'Ravna i čvrsta površina',
        'Husqvarna PG 5 + industrijski usisavač',
      ],
    },
    useCases: {
      title: 'Kada vam treba brušenje i poliranje betona',
      intro: `Strojno brušenje betona koristi se kad je potrebno izravnati, očistiti ili oplemeniti betonsku podlogu – brzo, čisto i bez prašine. Najčešće situacije u kojima nas zovu ${city.hrLoc} i okolici:`,
      items: [
        {
          title: 'Polirani betonski podovi',
          description:
            'Izrada poliranog betona za stanove, urede, kafiće, showroome i moderne interijere – od mat satenskog do visokog sjaja, bez dodatnih obloga.',
        },
        {
          title: 'Priprema podloge prije obloga',
          description:
            'Brušenje i izravnavanje betona prije polaganja epoksida, mikrocementa, samorazlijevajućih masa, parketa ili pločica – za savršeno prianjanje završnog sloja.',
        },
        {
          title: 'Uklanjanje starih premaza i ljepila',
          description:
            'Skidanje starih boja, epoksidnih premaza, ostataka ljepila, izravnavajućih masa i tankih estriha s betonske podloge.',
        },
        {
          title: 'Izravnavanje neravnina i visokih točaka',
          description:
            'Uklanjanje visokih točaka, prijelaza i nepravilnosti na podu, zaglađivanje hrapavih ili oštećenih betonskih površina.',
        },
        {
          title: 'Garaže, skladišta i industrijski podovi',
          description:
            'Brušenje i poliranje podova u garažama, radionicama, skladištima i proizvodnim halama – otporno na habanje i lako za održavanje.',
        },
      ],
    },
    whyPrecise: {
      title: 'Zašto kvalitetno brušenje betona čini razliku',
      intro:
        'Razlika između dobrog i lošeg brušenja vidi se tek kasnije – u ravnini poda, trajnosti površine i tome hoće li završni sloj dobro prianjati.',
      items: [
        {
          title: 'Ravna i izravnata podloga',
          description:
            'Planetarno brušenje daje ujednačeno ravnu podlogu, što je preduvjet za kvalitetno polaganje epoksida, mikrocementa, parketa ili pločica bez naknadnih problema.',
        },
        {
          title: 'Trajna i otporna površina',
          description:
            'Brušenjem i poliranjem zatvaraju se pore betona i dobiva se gušća, tvrđa površina koja se manje pili i lakše održava.',
        },
        {
          title: 'Estetika poliranog betona',
          description:
            'Polirani beton je moderno, izdržljivo i bezfugno rješenje – od mat do visokog sjaja, prilagođeno prostoru i namjeni.',
        },
        {
          title: 'Rad bez prašine',
          description:
            'Brušenje uz industrijski usisavač znači rad u useljenim stanovima, uredima i poslovnim prostorima praktički bez prašine i bez nereda.',
        },
      ],
    },
    benefits: {
      title: 'Što dobivate kad brušenje i poliranje betona povjerite PDC-u',
      items: [
        {
          title: 'Rad bez prašine – Husqvarna PG 5 + usisavač',
          description:
            'Husqvarna PG 5 planetarnu brusilicu spajamo na snažan industrijski usisavač s finom filtracijom, pa prašina ide ravno u usisavač – bez oblaka prašine po prostoru.',
        },
        {
          title: 'Profesionalna planetarna oprema',
          description:
            'Planetarno brušenje pokriva veće površine brzo i daje ujednačen, ravan rezultat – za razliku od ručnih brusilica koje ostavljaju tragove.',
        },
        {
          title: 'Različite granulacije i poliranje',
          description:
            'Od grubog skidanja premaza i izravnavanja do finog poliranja u više koraka – sve do željenog stupnja sjaja i glatkoće.',
        },
        {
          title: 'Brz izlazak na teren u Kvarneru',
          description:
            `Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk. Za radove ${city.hrLoc} i okolici termin dogovaramo brzo, uz besplatnu procjenu.`,
        },
      ],
    },
    serviceArea: {
      title: `Područje rada – ${city.name} i Kvarner`,
      intro: `Brušenje i poliranje betona izvodimo ${city.hrLoc} i okolici, ali redovito izlazimo i na područje cijelog Kvarnera.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `Česta pitanja o brušenju i poliranju betona ${city.hrLoc}`,
      items: [
        {
          question: 'Što je polirani beton i je li dovoljno otporan?',
          answer:
            'Polirani beton je betonska podloga mehanički brušena i polirana u više koraka do željenog sjaja. Vrlo je otporan na habanje i opterećenje, lako se održava i nema fuga, pa je idealan za garaže, poslovne prostore i moderne interijere.',
        },
        {
          question: 'Radi li se brušenje betona bez prašine u useljenom prostoru?',
          answer:
            'Da. Husqvarna PG 5 brusilica spojena je na industrijski usisavač s finom filtracijom, tako da se prašina skuplja na izvoru. Zato radimo i u namještenim stanovima, uredima i aktivnim poslovnim prostorima.',
        },
        {
          question: 'Možete li ukloniti staro ljepilo, epoksid ili boju s poda?',
          answer:
            'Možemo. Grubim dijamantnim segmentima skidamo stare premaze, ljepila, boje i tanke izravnavajuće slojeve, a zatim podlogu izbrusimo do željene ravnine i hrapavosti za novi pod ili premaz.',
        },
        {
          question: 'Kolike neravnine se mogu ukloniti brušenjem?',
          answer:
            'Brušenjem se uklanjaju visoke točke, prijelazi i manje neravnine te se površina izravnava i zaglađuje. Za veće razlike u visini kombiniramo brušenje s izravnavajućim masama – rješenje predlažemo nakon uvida u stanje poda.',
        },
        {
          question: 'Kako se određuje cijena brušenja i poliranja betona?',
          answer:
            'Cijena ovisi o kvadraturi, stanju i tvrdoći betona, željenom rezultatu (priprema podloge ili poliranje do sjaja) te pristupačnosti prostora. Ponudu dajemo nakon uvida ili izlaska na teren – procjena je besplatna.',
        },
      ],
    },
    finalCta: {
      title: `Trebate brušenje i poliranje betona ${city.hrLoc} ili na Kvarneru?`,
      description:
        'Pošaljite nam kvadraturu, fotografije poda i kratak opis željenog rezultata. Javljamo se s prijedlogom izvedbe i ponudom.',
    },
    equipment: {
      title: 'Oprema – Husqvarna PG 5 i industrijski usisavač',
      intro:
        'Brušenje i poliranje izvodimo profesionalnom Husqvarna PG 5 planetarnom brusilicom spojenom na snažan industrijski usisavač s finom filtracijom – prašina ide ravno u usisavač, a vi dobivate ravan i čist pod bez nereda.',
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
    meta: {
      title: `Concrete Grinding & Polishing ${city.name} | Dust-free – PDC`,
      description: `Professional concrete floor grinding and polishing ${city.enLoc} and across Kvarner. Husqvarna PG 5 grinder with an industrial vacuum – completely dust-free. Request a quote.`,
    },
    hero: {
      badge: 'Concrete grinding & polishing',
      h1: `Concrete grinding and polishing ${city.enLoc} – flat, hard and glossy floors with no dust`,
      subtitle: `Machine grinding, levelling and polishing of concrete floors for apartments, garages, commercial and industrial spaces ${city.enLoc} and across Kvarner. We use a Husqvarna PG 5 planetary grinder with an industrial vacuum – dust-free and mess-free.`,
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Call us',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Completely dust-free work',
        'Flat, hard-wearing surface',
        'Husqvarna PG 5 + industrial vacuum',
      ],
    },
    useCases: {
      title: 'When concrete grinding and polishing is the right choice',
      intro: `Machine grinding is used whenever a concrete surface needs to be levelled, cleaned or refined – fast, clean and dust-free ${city.enLoc} and the surrounding area.`,
      items: [
        {
          title: 'Polished concrete floors',
          description:
            'Polished concrete for apartments, offices, cafés, showrooms and modern interiors – from a matte satin finish to high gloss, with no extra coverings.',
        },
        {
          title: 'Surface preparation before coatings',
          description:
            'Grinding and levelling concrete before epoxy, microcement, self-levelling compounds, parquet or tiles – for perfect adhesion of the finish.',
        },
        {
          title: 'Removing old coatings and adhesives',
          description:
            'Removing old paint, epoxy coatings, glue residue, levelling compounds and thin screeds from the concrete base.',
        },
        {
          title: 'Levelling high spots and unevenness',
          description:
            'Removing high spots, transitions and irregularities, smoothing rough or damaged concrete surfaces.',
        },
        {
          title: 'Garages, warehouses and industrial floors',
          description:
            'Grinding and polishing floors in garages, workshops, warehouses and production halls – wear-resistant and easy to maintain.',
        },
      ],
    },
    whyPrecise: {
      title: 'Why quality grinding makes the difference',
      intro:
        'The difference between good and bad grinding shows up later – in floor flatness, surface durability and whether the finish bonds well.',
      items: [
        {
          title: 'Flat, levelled base',
          description:
            'Planetary grinding delivers an evenly flat base, which is a prerequisite for laying epoxy, microcement, parquet or tiles without later problems.',
        },
        {
          title: 'Durable, hard-wearing surface',
          description:
            'Grinding and polishing close the pores of the concrete, creating a denser, harder surface that dusts less and is easier to maintain.',
        },
        {
          title: 'The look of polished concrete',
          description:
            'Polished concrete is a modern, durable, seamless solution – from matte to high gloss, tailored to the space and its use.',
        },
        {
          title: 'Dust-free work',
          description:
            'Grinding with an industrial vacuum means work in occupied apartments, offices and commercial spaces with practically no dust or mess.',
        },
      ],
    },
    benefits: {
      title: 'What you get when PDC handles your concrete grinding',
      items: [
        {
          title: 'Dust-free work – Husqvarna PG 5 + vacuum',
          description:
            'The Husqvarna PG 5 planetary grinder is connected to a powerful industrial vacuum with fine filtration, so dust goes straight into the vacuum – no dust clouds in the space.',
        },
        {
          title: 'Professional planetary equipment',
          description:
            'Planetary grinding covers larger areas quickly and delivers an even, flat result – unlike hand grinders that leave marks.',
        },
        {
          title: 'Different grits and polishing',
          description:
            'From coarse coating removal and levelling to fine multi-step polishing – all the way to the desired level of gloss and smoothness.',
        },
        {
          title: 'Fast response across Kvarner',
          description:
            `We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. For work ${city.enLoc} and nearby we schedule quickly, with a free assessment.`,
        },
      ],
    },
    serviceArea: {
      title: `Service area – ${city.name} and Kvarner`,
      intro: `We grind and polish concrete ${city.enLoc} and the surrounding area, with regular coverage across the whole Kvarner region.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `FAQ about concrete grinding and polishing ${city.enLoc}`,
      items: [
        {
          question: 'What is polished concrete and is it durable enough?',
          answer:
            'Polished concrete is a concrete base mechanically ground and polished in several steps to the desired gloss. It is highly wear-resistant, easy to maintain and seamless, making it ideal for garages, commercial spaces and modern interiors.',
        },
        {
          question: 'Can concrete be ground dust-free in an occupied space?',
          answer:
            'Yes. The Husqvarna PG 5 grinder is connected to an industrial vacuum with fine filtration, so dust is captured at the source. That is why we can work in furnished apartments, offices and active commercial spaces.',
        },
        {
          question: 'Can you remove old glue, epoxy or paint from the floor?',
          answer:
            'Yes. Using coarse diamond segments we remove old coatings, adhesives, paint and thin levelling layers, then grind the base to the required flatness and roughness for a new floor or coating.',
        },
        {
          question: 'How much unevenness can grinding remove?',
          answer:
            'Grinding removes high spots, transitions and minor unevenness, levelling and smoothing the surface. For larger height differences we combine grinding with levelling compounds – we propose a solution after inspecting the floor.',
        },
        {
          question: 'How is the price determined?',
          answer:
            'Price depends on the area, the condition and hardness of the concrete, the desired result (surface prep or polishing to a gloss) and accessibility. We provide a quote after an inspection or site visit – assessment is free.',
        },
      ],
    },
    finalCta: {
      title: `Need concrete grinding and polishing ${city.enLoc} or in Kvarner?`,
      description:
        'Send us the floor area, photos and a short description of the result you want. We respond with an execution proposal and a quote.',
    },
    equipment: {
      title: 'Equipment – Husqvarna PG 5 and industrial vacuum',
      intro:
        'We grind and polish with a professional Husqvarna PG 5 planetary grinder connected to a powerful industrial vacuum with fine filtration – dust goes straight into the vacuum, leaving you with a flat, clean floor and no mess.',
      items: [
        {
          imageKey: 'concreteGrinder',
          alt: 'Husqvarna PG 5 planetary concrete grinder',
          caption: 'Husqvarna PG 5 – planetary grinder for even grinding and polishing of larger areas.',
        },
        {
          imageKey: 'concreteGrinderHeads',
          alt: 'Grinding heads and dust-extraction skirt on the Husqvarna PG 5',
          caption: 'Three rotating grinding heads and a dust skirt connected to the vacuum – practically dust-free work.',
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
    meta: {
      title: `Beton schleifen & polieren ${city.name} | Staubfrei – PDC`,
      description: `Professionelles Schleifen und Polieren von Betonböden ${city.deLoc} und in der Kvarner-Region. Husqvarna PG 5 mit Industriesauger – komplett staubfrei. Angebot anfordern.`,
    },
    hero: {
      badge: 'Beton schleifen & polieren',
      h1: `Beton schleifen und polieren ${city.deLoc} – ebene, harte und glänzende Böden ohne Staub`,
      subtitle: `Maschinelles Schleifen, Nivellieren und Polieren von Betonböden für Wohnungen, Garagen, Gewerbe- und Industrieflächen ${city.deLoc} und in der gesamten Kvarner-Region. Wir arbeiten mit dem Husqvarna PG 5 Planetenschleifer und Industriesauger – staubfrei und ohne Schmutz.`,
      ctaPrimary: 'Angebot anfordern',
      ctaSecondary: 'Rufen Sie uns an',
      imageKey: 'concreteGrinder',
      imageFit: 'contain',
      trustPoints: [
        'Komplett staubfreie Arbeit',
        'Ebene, strapazierfähige Oberfläche',
        'Husqvarna PG 5 + Industriesauger',
      ],
    },
    useCases: {
      title: 'Wann Betonschleifen und -polieren die richtige Wahl ist',
      intro: `Maschinelles Schleifen wird eingesetzt, wenn eine Betonfläche nivelliert, gereinigt oder veredelt werden muss – schnell, sauber und staubfrei ${city.deLoc} und Umgebung.`,
      items: [
        {
          title: 'Polierte Betonböden',
          description:
            'Polierter Beton für Wohnungen, Büros, Cafés, Showrooms und moderne Innenräume – von mattem Satin bis Hochglanz, ohne zusätzliche Beläge.',
        },
        {
          title: 'Untergrundvorbereitung vor Beschichtungen',
          description:
            'Schleifen und Nivellieren von Beton vor Epoxid, Mikrozement, Ausgleichsmassen, Parkett oder Fliesen – für perfekte Haftung der Beschichtung.',
        },
        {
          title: 'Entfernen alter Beschichtungen und Kleber',
          description:
            'Entfernen alter Farben, Epoxidbeschichtungen, Kleberreste, Ausgleichsmassen und dünner Estriche vom Betonuntergrund.',
        },
        {
          title: 'Nivellieren von Unebenheiten',
          description:
            'Entfernen von Hochpunkten, Übergängen und Unregelmäßigkeiten, Glätten rauer oder beschädigter Betonflächen.',
        },
        {
          title: 'Garagen, Lager und Industrieböden',
          description:
            'Schleifen und Polieren von Böden in Garagen, Werkstätten, Lagern und Produktionshallen – abriebfest und pflegeleicht.',
        },
      ],
    },
    whyPrecise: {
      title: 'Warum hochwertiges Schleifen den Unterschied macht',
      intro:
        'Der Unterschied zwischen gutem und schlechtem Schleifen zeigt sich später – in der Ebenheit des Bodens, der Haltbarkeit der Oberfläche und der Haftung der Beschichtung.',
      items: [
        {
          title: 'Ebener, nivellierter Untergrund',
          description:
            'Planetenschleifen liefert einen gleichmäßig ebenen Untergrund – Voraussetzung für das Verlegen von Epoxid, Mikrozement, Parkett oder Fliesen ohne spätere Probleme.',
        },
        {
          title: 'Strapazierfähige, harte Oberfläche',
          description:
            'Schleifen und Polieren schließen die Poren des Betons und erzeugen eine dichtere, härtere Oberfläche, die weniger staubt und leichter zu pflegen ist.',
        },
        {
          title: 'Optik von poliertem Beton',
          description:
            'Polierter Beton ist eine moderne, langlebige, fugenlose Lösung – von matt bis hochglänzend, abgestimmt auf Raum und Nutzung.',
        },
        {
          title: 'Staubfreie Arbeit',
          description:
            'Schleifen mit Industriesauger ermöglicht Arbeiten in bewohnten Wohnungen, Büros und Gewerberäumen praktisch ohne Staub und Schmutz.',
        },
      ],
    },
    benefits: {
      title: 'Was Sie erhalten, wenn PDC Ihren Beton schleift',
      items: [
        {
          title: 'Staubfrei – Husqvarna PG 5 + Sauger',
          description:
            'Der Husqvarna PG 5 Planetenschleifer ist an einen leistungsstarken Industriesauger mit Feinfilterung angeschlossen, sodass der Staub direkt in den Sauger geht – keine Staubwolken im Raum.',
        },
        {
          title: 'Professionelle Planetentechnik',
          description:
            'Planetenschleifen deckt größere Flächen schnell ab und liefert ein gleichmäßiges, ebenes Ergebnis – anders als Handschleifer, die Spuren hinterlassen.',
        },
        {
          title: 'Verschiedene Körnungen und Polieren',
          description:
            'Vom groben Entfernen von Beschichtungen und Nivellieren bis zum feinen mehrstufigen Polieren – bis zum gewünschten Glanz- und Glättegrad.',
        },
        {
          title: 'Schnelle Einsätze in der Kvarner-Region',
          description:
            `Wir decken Rijeka, Viškovo, Kastav, Opatija, Crikvenica und Krk ab. Für Arbeiten ${city.deLoc} und Umgebung vereinbaren wir kurzfristig Termine, mit kostenloser Einschätzung.`,
        },
      ],
    },
    serviceArea: {
      title: `Einsatzgebiet – ${city.name} und Kvarner`,
      intro: `Wir schleifen und polieren Beton ${city.deLoc} und Umgebung, mit regelmäßiger Abdeckung der gesamten Kvarner-Region.`,
      cities: polishingCities(city.name),
    },
    faq: {
      title: `Häufige Fragen zum Betonschleifen und -polieren ${city.deLoc}`,
      items: [
        {
          question: 'Was ist polierter Beton und ist er strapazierfähig genug?',
          answer:
            'Polierter Beton ist ein in mehreren Schritten mechanisch geschliffener und polierter Betonuntergrund. Er ist sehr abriebfest, pflegeleicht und fugenlos und damit ideal für Garagen, Gewerberäume und moderne Innenräume.',
        },
        {
          question: 'Kann Beton in bewohnten Räumen staubfrei geschliffen werden?',
          answer:
            'Ja. Der Husqvarna PG 5 Schleifer ist an einen Industriesauger mit Feinfilterung angeschlossen, sodass der Staub an der Quelle erfasst wird. Deshalb können wir in möblierten Wohnungen, Büros und aktiven Gewerberäumen arbeiten.',
        },
        {
          question: 'Können Sie alten Kleber, Epoxid oder Farbe vom Boden entfernen?',
          answer:
            'Ja. Mit groben Diamantsegmenten entfernen wir alte Beschichtungen, Kleber, Farbe und dünne Ausgleichsschichten und schleifen den Untergrund anschließend auf die erforderliche Ebenheit und Rauheit für einen neuen Boden oder Belag.',
        },
        {
          question: 'Wie viel Unebenheit lässt sich durch Schleifen entfernen?',
          answer:
            'Schleifen entfernt Hochpunkte, Übergänge und kleinere Unebenheiten und glättet die Fläche. Bei größeren Höhenunterschieden kombinieren wir Schleifen mit Ausgleichsmassen – die Lösung schlagen wir nach Begutachtung des Bodens vor.',
        },
        {
          question: 'Wie wird der Preis bestimmt?',
          answer:
            'Der Preis hängt von der Fläche, dem Zustand und der Härte des Betons, dem gewünschten Ergebnis (Vorbereitung oder Polieren bis zum Glanz) und der Zugänglichkeit ab. Wir erstellen ein Angebot nach Begutachtung oder Vor-Ort-Termin – die Einschätzung ist kostenlos.',
        },
      ],
    },
    finalCta: {
      title: `Benötigen Sie Betonschleifen und -polieren ${city.deLoc} oder in Kvarner?`,
      description:
        'Senden Sie uns die Fläche, Fotos und eine kurze Beschreibung des gewünschten Ergebnisses. Wir melden uns mit einem Ausführungsvorschlag und einem Angebot.',
    },
    equipment: {
      title: 'Ausrüstung – Husqvarna PG 5 und Industriesauger',
      intro:
        'Wir schleifen und polieren mit einem professionellen Husqvarna PG 5 Planetenschleifer, der an einen leistungsstarken Industriesauger mit Feinfilterung angeschlossen ist – der Staub geht direkt in den Sauger, und Sie erhalten einen ebenen, sauberen Boden ohne Schmutz.',
      items: [
        {
          imageKey: 'concreteGrinder',
          alt: 'Husqvarna PG 5 Planeten-Betonschleifer',
          caption: 'Husqvarna PG 5 – Planetenschleifer für gleichmäßiges Schleifen und Polieren größerer Flächen.',
        },
        {
          imageKey: 'concreteGrinderHeads',
          alt: 'Schleifköpfe und Absaugschürze am Husqvarna PG 5',
          caption: 'Drei rotierende Schleifköpfe und eine an den Sauger angeschlossene Absaugschürze – praktisch staubfreies Arbeiten.',
        },
      ],
    },
  };
}

function polishingPagesFor(make: (city: PolishingCity) => LandingPageContent): Record<string, LandingPageContent> {
  return Object.fromEntries(
    POLISHING_CITIES.map((city) => [polishingSlug(city), make(city)] as [string, LandingPageContent]),
  );
}

const polishingPages = {
  hr: polishingPagesFor(makePolishingHr),
  en: polishingPagesFor(makePolishingEn),
  de: polishingPagesFor(makePolishingDe),
};

export const landingPages: LandingPagesByLang = {
  hr: {
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Rezanje betona Rijeka',
      meta: {
        title: 'Rezanje betona Rijeka | Dijamantno rezanje bez vibracija – PDC',
        description:
          'Precizno dijamantno rezanje betona i armiranog betona u Rijeci i Kvarneru. Bez vibracija, bez oštećenja statike, brz izlazak na teren. Zatražite ponudu.',
      },
      hero: {
        badge: 'Dijamantno rezanje betona',
        h1: 'Rezanje betona u Rijeci – precizno, bez vibracija i bez oštećenja statike',
        subtitle:
          'Dijamantno rezanje armiranog betona za adaptacije, nove otvore i zahtjevne građevinske zahvate u Rijeci, Viškovu, Kastvu, Opatiji, Crikvenici i na Krku.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Bez vibracija i štemanja',
          'Očuvanje nosive strukture',
          'Brz izlazak na teren u Kvarneru',
        ],
      },
      useCases: {
        title: 'Kada vam treba dijamantno rezanje betona',
        intro:
          'Rezanje betona koristi se kad klasično štemanje nije opcija – bilo zbog buke, prašine, vibracija ili rizika za nosivu strukturu. Tipične situacije u kojima nas investitori i izvođači zovu:',
        items: [
          {
            title: 'Adaptacije stanova i kuća',
            description:
              'Uklanjanje dijelova betonskih zidova kod spajanja prostorija, premještanja kupaonica ili otvaranja kuhinje prema dnevnom boravku – bez oštećenja susjednih stanova.',
          },
          {
            title: 'Novi otvori u armiranom betonu',
            description:
              'Izrada otvora za vrata, prozore, dizala i stepeništa u postojećim betonskim konstrukcijama, uz kontroliranu pripremu oslonca.',
          },
          {
            title: 'Rezovi za instalacije',
            description:
              'Precizni utori i prolazi za ventilaciju, grijanje, vodovod i elektriku kroz betonske ploče i zidove.',
          },
          {
            title: 'Rekonstrukcije i sanacije',
            description:
              'Kontrolirano uklanjanje oštećenih dijelova konstrukcije, temelja, nadvoja i greda kod sanacije starijih objekata.',
          },
          {
            title: 'Industrijski i infrastrukturni projekti',
            description:
              'Rezanje podova, temelja i zidova u proizvodnim pogonima, garažama i javnim objektima bez prekida susjednih procesa.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto precizna izvedba rezanja betona čini razliku',
        intro:
          'Kod rezanja betona razlika između dobrog i lošeg pristupa vidi se tek nakon što su radovi završeni – u statici, rokovima i troškovima saniranja nepotrebne štete.',
        items: [
          {
            title: 'Očuvanje statičkog integriteta',
            description:
              'Dijamantno rezanje ne prenosi udarne vibracije na ostatak konstrukcije, pa se ne stvaraju mikropukotine u susjednim elementima niti se narušava nosivost ploče ili zida.',
          },
          {
            title: 'Kontrolirana izvedba po mjeri',
            description:
              'Rez se planira milimetarski, prema statičkom proračunu i stvarnim dimenzijama otvora. Nema “probijanja koliko ispadne” – rez ide točno ondje gdje je predviđen.',
          },
          {
            title: 'Manje nepotrebne štete',
            description:
              'Čisti, ravni rezovi znače manje popravaka, manje žbuke, manje saniranja i znatno čišći nastavak radova za ostale izvođače.',
          },
          {
            title: 'Sigurnost tijekom adaptacije',
            description:
              'Radovi se izvode na način koji štiti stanare, namještaj i susjedne prostore – što je posebno važno kod zahvata u naseljenim stambenim zgradama.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad rezanje betona povjerite PDC-u',
        items: [
          {
            title: 'Brz izlazak na teren u Kvarneru',
            description:
              'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk. Kod hitnih intervencija obično izlazimo u roku od 24–48 sati od poziva.',
          },
          {
            title: 'Rad bez prašine gdje je tehnički moguće',
            description:
              'Koristimo sustave s vodenim hlađenjem i industrijskim usisavanjem, što omogućuje rad u namještenim stanovima, uredima i aktivnim poslovnim prostorima.',
          },
          {
            title: 'Profesionalna dijamantna oprema',
            description:
              'Husqvarna zidne pile visoke frekvencije omogućuju rezove do 730 mm dubine u jednom prolazu, uz kontrolirane vibracije i minimalnu buku.',
          },
          {
            title: 'Čista i precizna izvedba',
            description:
              'Ravni, pravokutni rezovi bez dodatne obrade – spremni za nastavak radova drugih izvođača bez zastoja i popravaka.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Primarno područje rada je Rijeka i okolica, no redovito izlazimo i izvan gradskih granica na području cijelog Kvarnera.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o rezanju betona u Rijeci',
        items: [
          {
            question: 'Može li se beton rezati u namještenom stanu bez prašine?',
            answer:
              'Da. Kod dijamantnog rezanja koristimo vodeno hlađenje i industrijsko usisavanje, tako da u stambenim prostorima radimo praktički bez prašine. Namještaj se dodatno zaštićuje folijom po dogovoru.',
          },
          {
            question: 'Hoće li rezanje ugroziti statiku zgrade?',
            answer:
              'Rezanje se planira prema statičkom proračunu i stvarnom rasporedu armature. Dijamantno rezanje ne prenosi udarne vibracije na okolnu konstrukciju, za razliku od štemanja, pa je puno sigurnije kod zahvata u starijim i višekatnim objektima.',
          },
          {
            question: 'Koliko brzo možete izaći u Rijeku ili Opatiju?',
            answer:
              'Kod hitnih intervencija na području Rijeke, Viškova, Kastva i Opatije najčešće izlazimo u roku od 24 do 48 sati. Za veće projekte termin se dogovara tijekom procjene na licu mjesta.',
          },
          {
            question: 'Do koje dubine možete rezati beton?',
            answer:
              'Našom opremom izvodimo rezove u armiranom betonu do približno 700 mm dubine u jednom prolazu. Za veće debljine koristimo kombinaciju rezanja i dijamantnog bušenja.',
          },
          {
            question: 'Kako se određuje cijena rezanja betona?',
            answer:
              'Cijena ovisi o debljini betona, količini armature, pristupačnosti gradilišta i ukupnoj dužini reza. Ponudu dajemo nakon uvida u projekt ili izlaska na lokaciju – procjena je besplatna.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate rezanje betona u Rijeci ili Kvarneru?',
        description:
          'Pošaljite nam nacrt, fotografije ili kratki opis zahvata. Javljamo se s konkretnim prijedlogom izvedbe i ponudom.',
      },
    },

    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Bušenje betona Rijeka',
      meta: {
        title: 'Bušenje betona Rijeka | Precizno bušenje bez oštećenja – PDC',
        description:
          'Profesionalno bušenje betona i armiranog betona u Rijeci i Kvarneru. Rupe za instalacije, nape, klime i ventilaciju – čisto, precizno i bez vibracija.',
      },
      hero: {
        badge: 'Bušenje betona',
        h1: 'Bušenje betona u Rijeci – čisto, precizno i bez oštećenja okoline',
        subtitle:
          'Bušenje rupa u armiranom betonu za instalacije, ventilaciju, vodovod, elektriku i klimatizaciju – u stambenim i poslovnim objektima diljem Rijeke i Kvarnera.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Bez pucanja i oštećenja oko rupe',
          'Bez prašine u stambenim prostorima',
          'Rad u naseljenim zgradama',
        ],
      },
      useCases: {
        title: 'Kada vam treba bušenje betona',
        intro:
          'Bušenje betona je najčišći način da kroz ploču ili zid provedete instalaciju bez oštećenja konstrukcije i okolnih prostora. Najčešće situacije:',
        items: [
          {
            title: 'Rupe za kuhinjsku napu i ventilaciju',
            description:
              'Precizne rupe kroz armirani beton za odvod zraka iz kuhinje, kupaonice ili ventilacijskih kanala – bez lomljenja pločica i žbuke oko rupe.',
          },
          {
            title: 'Instalacije klima uređaja',
            description:
              'Bušenje prolaza za bakrene cijevi i odvod kondenzata split-sustava kod ugradnje klima uređaja u stanove i poslovne prostore.',
          },
          {
            title: 'Vodovod, kanalizacija i grijanje',
            description:
              'Vertikalni i horizontalni prolazi kroz betonske ploče i zidove za cijevi vodovoda, kanalizacije i sustava centralnog grijanja.',
          },
          {
            title: 'Elektro i telekom instalacije',
            description:
              'Rupe za provlačenje kablova i zaštitnih cijevi kroz nosive betonske zidove, bez oštećenja okolne strukture i armature.',
          },
          {
            title: 'Sidrenja i konstrukcijski spojevi',
            description:
              'Precizno bušenje za kemijska i mehanička sidra kod ugradnje nosača, ograda, čeličnih konstrukcija i montažnih elemenata.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je način bušenja važniji nego što se misli',
        intro:
          'Loše bušenje rupe kroz beton stvara probleme koji se vide tek kasnije – od lomljenja pločica do presječene armature u nosivom zidu.',
        items: [
          {
            title: 'Bez pucanja betona oko rupe',
            description:
              'Dijamantnom krunom rupa se reže, a ne razbija. Ne nastaju mikropukotine ni odlomljeni rubovi, a susjedne pločice i žbuka ostaju netaknuti.',
          },
          {
            title: 'Kontrolirano bušenje kroz armaturu',
            description:
              'Dijamantno bušenje presijeca armaturu čisto, bez povlačenja i trganja. Time se štiti okolni beton i ne ugrožava se nosivost zida.',
          },
          {
            title: 'Precizan promjer i položaj',
            description:
              'Rupa izlazi točno ondje gdje je predviđena, promjera točno onoga koji instalater treba. Nema naknadnog proširivanja i krpanja.',
          },
          {
            title: 'Čisto gradilište i namještaj',
            description:
              'Vodeno hlađenje i prihvat mulja omogućuju rad u namještenim stanovima, uredima i trgovinama bez posljedica po prostor.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad bušenje betona povjerite PDC-u',
        items: [
          {
            title: 'Brz izlazak na teren u Kvarneru',
            description:
              'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – područje pokrivamo redovito, pa je i hitno bušenje najčešće moguće u roku od jednog do dva dana.',
          },
          {
            title: 'Bušenje bez vibracija i prašine',
            description:
              'Koristimo profesionalne dijamantne bušilice s vodenim hlađenjem. Rad je tih, čist i prihvatljiv i u stambenim zgradama pod normalnim korištenjem.',
          },
          {
            title: 'Širok raspon promjera',
            description:
              'Izvodimo rupe od manjih profila do velikih otvora za ventilacijske sustave – vertikalno, horizontalno i pod kutom.',
          },
          {
            title: 'Stručna procjena prije izvedbe',
            description:
              'Prije bušenja provjeravamo raspored armature, instalacija i nosivih elemenata – da ne dođe do neugodnih iznenađenja tijekom rada.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Bušenje betona izvodimo diljem Kvarnera. Redovito radimo u Rijeci i široj okolici, ali izlazimo i na udaljenije lokacije na području županije.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o bušenju betona',
        items: [
          {
            question: 'Možete li izbušiti rupu za napu u armiranom betonu?',
            answer:
              'Da. Specijalizirani smo za izradu prolaza za kuhinjske nape, ventilaciju i klima uređaje u armiranom betonu – bez lomljenja pločica i žbuke oko rupe te bez oštećenja nosive konstrukcije.',
          },
          {
            question: 'Radi li vaša oprema bez prašine?',
            answer:
              'Dijamantno bušenje koristi vodeno hlađenje, što eliminira prašinu tijekom rada. Kod suhih sustava rabimo industrijske usisavače. U oba slučaja prostor ostaje čist za daljnji rad.',
          },
          {
            question: 'Možete li bušiti u nenosivim i nosivim zidovima?',
            answer:
              'Možemo, ali kod nosivih zidova prije bušenja procijenimo raspored armature i statičku funkciju elementa kako bi rupa bila sigurno pozicionirana.',
          },
          {
            question: 'Koliko brzo možete izaći na lokaciju?',
            answer:
              'U Rijeci, Viškovu, Kastvu i Opatiji najčešće izlazimo unutar 24–48 sati. Točan termin potvrđujemo čim dobijemo osnovne informacije o zahvatu.',
          },
          {
            question: 'Koliko košta bušenje rupe u betonu?',
            answer:
              'Cijena ovisi o promjeru rupe, dubini i količini armature u betonu. Za konkretan iznos javite nam što točno treba izbušiti – ponuda je besplatna.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate bušenje betona u Rijeci ili okolici?',
        description:
          'Recite nam promjer, dubinu i lokaciju rupe – javljamo se s terminom izlaska i okvirnim troškom.',
      },
    },

    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Dijamantno bušenje Rijeka',
      meta: {
        title: 'Dijamantno bušenje Rijeka | Precizno bušenje armiranog betona – PDC',
        description:
          'Dijamantno bušenje armiranog betona u Rijeci i Kvarneru za zahtjevne instalacije i konstrukcijske prolaze. Čisto, tiho, bez vibracija. Zatražite ponudu.',
      },
      hero: {
        badge: 'Dijamantno bušenje',
        h1: 'Dijamantno bušenje u Rijeci – za zahtjevne prolaze u armiranom betonu',
        subtitle:
          'Specijalizirano dijamantno bušenje za projektirane prolaze kroz armirani beton, temelje i nosive zidove. Precizno, tiho i bez rizika za konstrukciju.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Bušenje kroz armaturu bez trganja',
          'Tih rad u naseljenim zgradama',
          'Precizna izvedba prema nacrtu',
        ],
      },
      useCases: {
        title: 'Kada se koristi dijamantno bušenje',
        intro:
          'Dijamantno bušenje je rješenje za situacije u kojima klasična bušilica više nije opcija – kroz debeli armirani beton, pod kontroliranim vibracijama i prema projektu.',
        items: [
          {
            title: 'Projektirani prolazi kroz nosive zidove',
            description:
              'Bušenje predviđeno statičkim projektom kroz nosive zidove, grede i stupove – uz minimalni utjecaj na konstrukciju.',
          },
          {
            title: 'Instalacijski prolazi velikih promjera',
            description:
              'Prolazi za ventilaciju, odvodnju, protupožarne sustave i telekom kabele u novogradnji i rekonstrukcijama.',
          },
          {
            title: 'Temelji, ploče i podrumski zidovi',
            description:
              'Bušenje kroz debele betonske ploče, podne konstrukcije i armirane temelje kod sanacija i dogradnji.',
          },
          {
            title: 'Bušenje pod kutom i u skučenim uvjetima',
            description:
              'Izvedba nestandardnih bušenja – pod određenim kutom ili u prostorima s ograničenim pristupom, gdje je potrebna posebna oprema.',
          },
          {
            title: 'Industrijski i infrastrukturni zahvati',
            description:
              'Radovi u proizvodnim pogonima, podzemnim garažama, mostovima i drugim objektima gdje je potrebno bušenje bez prekidanja okolnih procesa.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto je dijamantna tehnika prava izvedba za armirani beton',
        intro:
          'U armiranom betonu svaka rupa prolazi kroz barem nekoliko željeznih šipki. Način na koji se bušilica odnosi prema armaturi direktno utječe na nosivost elementa.',
        items: [
          {
            title: 'Čisto presijecanje armature',
            description:
              'Dijamantna kruna presijeca armaturu glatko, bez udaraca i trzaja. Ne nastaje ispucavanje betona oko šipki, a nosivost elementa ostaje predvidiva.',
          },
          {
            title: 'Rupa prema projektu',
            description:
              'Pozicija, promjer i kut bušenja slijede statički projekt i izvedbenu dokumentaciju. To je ključno kad investitor i nadzor traže točnu dokumentaciju izvedbe.',
          },
          {
            title: 'Bez udarnih vibracija na objekt',
            description:
              'Dijamantno bušenje ne prenosi udare na okolnu konstrukciju, što je presudno kod starijih zgrada, višekatnica i objekata u kojima su aktivni drugi procesi.',
          },
          {
            title: 'Tih rad za urbane lokacije',
            description:
              'Razina buke omogućuje izvedbu i u stambenim zonama te u objektima gdje druge struke paralelno rade.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate angažiranjem PDC-a za dijamantno bušenje',
        items: [
          {
            title: 'Oprema za zahtjevne zadatke',
            description:
              'Hilti DD 250-E i DD 150-U – profesionalni sustavi dijamantnog bušenja s aktivnom kontrolom momenta, vodenim hlađenjem i stabilnom postoljem.',
          },
          {
            title: 'Izvedba prema dokumentaciji',
            description:
              'Radimo po nacrtima i statičkim proračunima. Po potrebi koordiniramo s projektantima i nadzorom prije zahvata.',
          },
          {
            title: 'Brzo pokrivanje Rijeke i Kvarnera',
            description:
              'Redovito izlazimo u Rijeci, Viškovu, Kastvu, Opatiji, Crikvenici i na Krku – i za jednokratne zahvate i za velike projekte.',
          },
          {
            title: 'Kontrolirana i uredna izvedba',
            description:
              'Rad s vodenim hlađenjem, prihvat mulja i čišćenje radnog mjesta nakon izvedbe – spremno za nastavak drugih radova.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Dijamantno bušenje izvodimo primarno u Rijeci i okolici, ali redovito radimo i na području cijelog Kvarnera.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o dijamantnom bušenju',
        items: [
          {
            question: 'Po čemu se dijamantno bušenje razlikuje od običnog bušenja?',
            answer:
              'Dijamantna kruna reže beton i armaturu, umjesto da ih razbija udarcem. To znači preciznu rupu, bez oštećenja okoline, bez udarnih vibracija i s kontroliranim utjecajem na nosivost elementa.',
          },
          {
            question: 'Možete li raditi po izvedbenom projektu i statici?',
            answer:
              'Da. Radimo prema nacrtima, izvedbenim detaljima i statičkom proračunu. Po potrebi se koordiniramo s projektantom i nadzornim inženjerom prije početka bušenja.',
          },
          {
            question: 'Je li dijamantno bušenje primjenjivo u naseljenim zgradama?',
            answer:
              'Jest. Razina buke i odsutnost udarnih vibracija omogućuju rad u stambenim objektima, uredima i poslovnim prostorima bez značajnih smetnji za korisnike.',
          },
          {
            question: 'Koje dubine i promjere možete izvesti?',
            answer:
              'Našom opremom izvodimo širok raspon promjera u armiranom betonu, uključujući velike prolaze za ventilaciju i infrastrukturu. Za specifične dimenzije javite nam detalje projekta.',
          },
          {
            question: 'Koliko traje izvedba?',
            answer:
              'Manje intervencije obično završimo u istom danu. Veći projekti s više bušenja planiraju se prema rasporedu gradilišta i logistici pristupa lokaciji.',
          },
        ],
      },
      finalCta: {
        title: 'Dijamantno bušenje po projektu – Rijeka i Kvarner',
        description:
          'Pošaljite nam projektnu dokumentaciju ili opis zahvata. Javljamo se s prijedlogom izvedbe, terminom i ponudom.',
      },
    },

    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Izrada otvora Rijeka',
      meta: {
        title: 'Izrada otvora u betonu Rijeka | Vrata, prozori, prolazi – PDC',
        description:
          'Izrada otvora za vrata, prozore i prolaze u armiranom betonu u Rijeci i Kvarneru. Kontrolirana izvedba uz očuvanje statike objekta. Zatražite ponudu.',
      },
      hero: {
        badge: 'Izrada otvora u betonu',
        h1: 'Izrada otvora u betonu – Rijeka, Opatija, Krk i cijeli Kvarner',
        subtitle:
          'Novi otvori za vrata, prozore i prolaze u armiranom betonu, izvedeni precizno i kontrolirano, uz očuvanje nosivosti i statičkog integriteta zgrade.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'openingCreation',
        trustPoints: [
          'Očuvanje statike objekta',
          'Precizni rubovi bez dorade',
          'Planirana izvedba prema nacrtu',
        ],
      },
      useCases: {
        title: 'Kada vam treba izrada otvora u betonu',
        intro:
          'Svaka veća adaptacija prije ili kasnije završava na istom pitanju – kako probiti otvor u betonu bez da se ugrozi zgrada. Najčešći slučajevi:',
        items: [
          {
            title: 'Novi otvori za vrata i prozore',
            description:
              'Probijanje novih otvora za ulazna i unutarnja vrata, francuske prozore i balkonska vrata u postojećim betonskim zidovima.',
          },
          {
            title: 'Spajanje prostorija',
            description:
              'Širenje postojećih otvora ili izrada novih prolaza kod spajanja kuhinje i dnevnog boravka, dodavanja dressing roomova i sličnih zahvata.',
          },
          {
            title: 'Otvori za dizala i stepeništa',
            description:
              'Izrada otvora u ploči za dodavanje dizala, stepeništa ili vertikalnih kanala u stambenim i poslovnim objektima.',
          },
          {
            title: 'Tehnički otvori i prolazi',
            description:
              'Otvori za ventilaciju, tehnički spojevi između prostorija i prolazi za veće instalacijske sustave kroz betonske zidove i ploče.',
          },
          {
            title: 'Sanacije i rekonstrukcije',
            description:
              'Zamjena oštećenih dijelova betonskog zida ili dodavanje novih otvora kod kompleksnih sanacija starijih objekata.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto kod otvora svaki milimetar ima težinu',
        intro:
          'Otvor u betonu nije samo šupljina u zidu – to je zahvat u nosivoj konstrukciji. Način izvedbe direktno utječe na statiku i troškove saniranja.',
        items: [
          {
            title: 'Očuvanje statike objekta',
            description:
              'Prije zahvata analizira se uloga zida u nosivoj konstrukciji. Otvor se izrađuje tako da ne ugrozi prijenos opterećenja, uz pripremu pravilnog oslonca iznad otvora.',
          },
          {
            title: 'Čisti rubovi bez naknadne dorade',
            description:
              'Dijamantno rezanje daje ravne, pravokutne rubove otvora – spremne za ugradnju stolarije bez dodatne obrade i bez velike količine žbuke.',
          },
          {
            title: 'Kontroliran utjecaj na susjedne prostore',
            description:
              'Rezanje bez udarnih vibracija štiti susjedne stanove, pločice, žbuku i instalacije – što je posebno bitno kod zahvata u naseljenim višekatnicama.',
          },
          {
            title: 'Precizna priprema za daljnje radove',
            description:
              'Otvor izlazi točno u dimenzijama i na poziciji predviđenoj projektom, tako da stolarija i ostale struke nastavljaju rad bez zastoja.',
          },
        ],
      },
      benefits: {
        title: 'Što dobivate kad izradu otvora povjerite PDC-u',
        items: [
          {
            title: 'Planirana, a ne improvizirana izvedba',
            description:
              'Otvor se prije početka pozicionira i odmjerava, a zahvat se koordinira s ostalim izvođačima kako ne bi došlo do zastoja na gradilištu.',
          },
          {
            title: 'Precizna dijamantna oprema',
            description:
              'Profesionalna Husqvarna oprema za zidno piljenje i Hilti sustavi dijamantnog bušenja omogućuju izvedbu otvora bilo koje standardne veličine.',
          },
          {
            title: 'Čist rad u namještenim objektima',
            description:
              'Otvori se mogu izvesti i u namještenim stanovima i aktivnim poslovnim prostorima, bez kritičnih razina prašine i buke.',
          },
          {
            title: 'Dostupnost u cijelom Kvarneru',
            description:
              'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – redovito pokrivamo cijelu regiju, uz brz odaziv na hitne zahvate.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Izradu otvora u betonu izvodimo u Rijeci i cijelom Kvarneru, od gradskih naselja do udaljenijih lokacija po županiji.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o izradi otvora',
        items: [
          {
            question: 'Mogu li dobiti novi otvor za vrata u nosivom zidu?',
            answer:
              'Da, ali prije zahvata treba utvrditi ulogu zida u konstrukciji i pripremiti rješenje za oslonac iznad otvora. Kod nosivih zidova radimo isključivo uz adekvatnu statičku analizu.',
          },
          {
            question: 'Kako izgleda rub otvora nakon izvedbe?',
            answer:
              'Dijamantno rezanje daje ravne, čiste rubove. Nema lomljenog betona i velikih količina žbuke – otvor je spreman za ugradnju stolarije uz minimalnu završnu obradu.',
          },
          {
            question: 'Ugrožava li izrada otvora ostatak zgrade?',
            answer:
              'Uz ispravan pristup ne ugrožava. Ne koristimo udarne tehnike, pa se ne prenose vibracije na ostatak zgrade, a otvor se pozicionira tako da se ne naruši statika.',
          },
          {
            question: 'Koliko obično traje izrada otvora?',
            answer:
              'Standardni otvor za vrata najčešće se izvodi u jednom radnom danu. Veći otvori i zahvati u ploči planiraju se prema složenosti projekta.',
          },
          {
            question: 'Možete li raditi u zgradi dok stanari žive u njoj?',
            answer:
              'Možemo. Radimo tehnikama s niskom razinom prašine i buke, uz zaštitu zajedničkih prostora, tako da stanari mogu nastaviti normalno koristiti svoje prostore.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate novi otvor u betonskom zidu?',
        description:
          'Pošaljite nam nacrt ili fotografiju zida – javljamo se s procjenom izvedbe, rokom i ponudom.',
      },
    },

    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selektivno rušenje Rijeka',
      meta: {
        title: 'Selektivno rušenje Rijeka | Kontrolirano uklanjanje betona – PDC',
        description:
          'Selektivno i kontrolirano rušenje betona u Rijeci i Kvarneru. Uklanjanje dijelova konstrukcije bez rizika za ostatak objekta. Zatražite ponudu.',
      },
      hero: {
        badge: 'Selektivno rušenje',
        h1: 'Selektivno rušenje u Rijeci – kontrolirano, sigurno, bez nepotrebne štete',
        subtitle:
          'Uklanjanje točno određenih dijelova betonske konstrukcije bez ugrožavanja ostatka objekta. Rješenje za adaptacije, rekonstrukcije i zahtjevne sanacije.',
        ctaPrimary: 'Zatražite ponudu',
        ctaSecondary: 'Nazovite odmah',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Kontrolirano uklanjanje bez udara',
          'Očuvanje ostatka konstrukcije',
          'Manje otpada i manje dorade',
        ],
      },
      useCases: {
        title: 'Kada vam treba selektivno rušenje',
        intro:
          'Selektivno rušenje je pravi pristup kad se treba ukloniti samo dio konstrukcije, bez da pritom strada ostatak objekta. Najčešće situacije:',
        items: [
          {
            title: 'Uklanjanje pregradnih i nenosivih zidova',
            description:
              'Precizno uklanjanje dijelova zidova kod spajanja prostorija ili prerade tlocrta, bez štete za susjedne prostore.',
          },
          {
            title: 'Djelomično uklanjanje ploča i podova',
            description:
              'Kontrolirano probijanje dijelova betonskih ploča za novi otvor, dizalo, stepenište ili sanaciju instalacija ispod poda.',
          },
          {
            title: 'Sanacije oštećenih elemenata',
            description:
              'Uklanjanje samo oštećenog dijela betonskog elementa (greda, stup, nadvoj) uz zadržavanje i ponovnu integraciju zdravog dijela konstrukcije.',
          },
          {
            title: 'Adaptacije u naseljenim objektima',
            description:
              'Rušenje u stambenim zgradama i poslovnim prostorima gdje stanari ili zaposlenici moraju ostati u funkciji tijekom izvedbe radova.',
          },
          {
            title: 'Priprema za dogradnje i rekonstrukcije',
            description:
              'Ciljano uklanjanje dijelova postojeće konstrukcije kao priprema za nove betonske elemente, čelične konstrukcije ili nove instalacijske sustave.',
          },
        ],
      },
      whyPrecise: {
        title: 'Zašto kontrolirana izvedba rušenja čuva projekt',
        intro:
          'Brutalno rušenje stvara više problema nego što ih rješava – od ugrožene statike do nepotrebnog otpada i popravaka. Kontrolirani pristup štiti i objekt i budžet.',
        items: [
          {
            title: 'Očuvanje statičkog integriteta',
            description:
              'Svaki rez se planira tako da se opterećenja ne prenesu na nepredviđene elemente i da se ne stvore pukotine u dijelovima konstrukcije koji se zadržavaju.',
          },
          {
            title: 'Kontrolirana izvedba bez udaraca',
            description:
              'Kombinacijom rezanja i bušenja uklanja se točno ono što treba – bez udara bagerom, bez nekontroliranog probijanja i bez riziničnih vibracija.',
          },
          {
            title: 'Manje otpada i manje troškova sanacije',
            description:
              'Precizno uklanjanje znači manje odvoza šute, manje oštećenja instalacija i manje dodatnih popravaka nakon završetka rušenja.',
          },
          {
            title: 'Sigurnost za ljude i okolinu',
            description:
              'Kontrolirano rušenje omogućuje rad i u objektima koji su pod korištenjem, uz minimalne smetnje za ostale stanare i djelatnike.',
          },
        ],
      },
      benefits: {
        title: 'Zašto investitori biraju PDC za selektivno rušenje',
        items: [
          {
            title: 'Iskustvo u zahtjevnim uvjetima',
            description:
              'Više od desetljeće iskustva u izvedbi selektivnog rušenja u Rijeci i Kvarneru – od manjih adaptacija do velikih rekonstrukcija.',
          },
          {
            title: 'Kombinacija rezanja i bušenja',
            description:
              'Koristimo istu opremu kao za rezanje i dijamantno bušenje, što omogućuje kontrolirano odvajanje točno definiranih dijelova konstrukcije.',
          },
          {
            title: 'Koordinacija s drugim izvođačima',
            description:
              'Rad planiramo tako da se ne blokiraju ostale struke na gradilištu – stolari, instalateri i zidari mogu nastaviti posao bez nepotrebnog čekanja.',
          },
          {
            title: 'Brz izlazak i pokrivenost regije',
            description:
              'Pokrivamo Rijeku, Viškovo, Kastav, Opatiju, Crikvenicu i Krk, uz brz odaziv na hitne zahvate sanacije i rekonstrukcije.',
          },
        ],
      },
      serviceArea: {
        title: 'Područje rada – Rijeka i Kvarner',
        intro:
          'Selektivno rušenje izvodimo u Rijeci i na području cijelog Kvarnera, i u stambenim i u poslovnim objektima.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'Česta pitanja o selektivnom rušenju',
        items: [
          {
            question: 'Je li selektivno rušenje sigurno za ostatak zgrade?',
            answer:
              'Jest, pod uvjetom da se izvodi kontroliranim tehnikama i nakon analize statičke uloge elementa koji se uklanja. Upravo po tome se razlikuje od klasičnog rušenja.',
          },
          {
            question: 'Možete li raditi u zgradi koja je u funkciji?',
            answer:
              'Možemo. Koristimo tehnike s niskom razinom buke i bez udarnih vibracija, a rad organiziramo tako da minimalno smeta korisnicima susjednih prostora.',
          },
          {
            question: 'Uključuje li usluga i odvoz šute?',
            answer:
              'Prema dogovoru. U ponudi se može definirati je li odvoz šute i zbrinjavanje otpada uključeno u uslugu ili ga preuzima drugi izvođač.',
          },
          {
            question: 'Trebam li statičara prije rušenja?',
            answer:
              'Kod zahvata u nosivoj konstrukciji – da. Ako trebate, možemo ukazati na potrebu statičke analize i uskladiti izvedbu s projektantom ili nadzorom.',
          },
          {
            question: 'Koliko traje selektivno rušenje?',
            answer:
              'Ovisi o veličini i kompleksnosti zahvata. Manji zahvati najčešće se završavaju u jednom do dva dana, dok se veće rekonstrukcije planiraju etapno.',
          },
        ],
      },
      finalCta: {
        title: 'Trebate kontrolirano rušenje u Kvarneru?',
        description:
          'Opišite što treba ukloniti i u kojem roku – javljamo se s prijedlogom izvedbe, koordinacijom i ponudom.',
      },
    },
    ...polishingPages.hr,
  },

  en: {
    // English versions use the same structure.
    // Since the primary market is Croatian, the EN copy is shorter and mirrors the HR pages.
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Concrete Cutting Rijeka',
      meta: {
        title: 'Concrete Cutting Rijeka | Vibration-free Diamond Sawing – PDC',
        description:
          'Precision diamond concrete cutting in Rijeka and the Kvarner region. No vibrations, no damage to structural integrity, fast on-site response.',
      },
      hero: {
        badge: 'Diamond concrete cutting',
        h1: 'Concrete cutting in Rijeka – precise, vibration-free, statics-safe',
        subtitle:
          'Diamond cutting of reinforced concrete for renovations, new openings and demanding construction works in Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: [
          'No vibrations or chiseling',
          'Structural integrity preserved',
          'Fast response across Kvarner',
        ],
      },
      useCases: {
        title: 'When concrete cutting is the right approach',
        intro:
          'Concrete cutting is used whenever traditional chiseling is not an option – because of noise, dust, vibration or structural risk.',
        items: [
          {
            title: 'Apartment and house renovations',
            description:
              'Removing parts of concrete walls when merging rooms, relocating bathrooms or opening up a kitchen – without damaging neighbouring units.',
          },
          {
            title: 'New openings in reinforced concrete',
            description:
              'Creating openings for doors, windows, lifts and staircases in existing concrete structures, with a controlled support preparation.',
          },
          {
            title: 'Cuts for installations',
            description:
              'Precise channels and passages for HVAC, heating, water and electrical systems through concrete slabs and walls.',
          },
          {
            title: 'Reconstructions and repairs',
            description:
              'Controlled removal of damaged parts of the structure during renovations of older buildings.',
          },
          {
            title: 'Industrial and infrastructure projects',
            description:
              'Cutting of floors, foundations and walls in production facilities, garages and public buildings without halting surrounding processes.',
          },
        ],
      },
      whyPrecise: {
        title: 'Why precise cutting makes the difference',
        intro:
          'With concrete cutting, the difference between a good and a bad approach only shows after the work is done – in statics, deadlines and repair costs.',
        items: [
          {
            title: 'Structural integrity preserved',
            description:
              'Diamond cutting does not transmit impact vibrations to the rest of the structure, so no micro-cracks are created and the load-bearing function of slabs and walls is not compromised.',
          },
          {
            title: 'Controlled, measured execution',
            description:
              'Each cut is planned to the millimeter, based on static analysis and real opening dimensions – no improvised breakthroughs.',
          },
          {
            title: 'Less unnecessary damage',
            description:
              'Clean, straight cuts mean less patching, less plaster work, less repair and a significantly cleaner site for the next contractor.',
          },
          {
            title: 'Safety during renovations',
            description:
              'Work is carried out in a way that protects tenants, furniture and neighbouring spaces – which is especially important in occupied residential buildings.',
          },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete cutting',
        items: [
          {
            title: 'Fast response in Kvarner',
            description:
              'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk. Urgent jobs are typically addressed within 24–48 hours.',
          },
          {
            title: 'Dust-free work where technically possible',
            description:
              'Water-cooled systems and industrial vacuums allow work in furnished apartments, offices and active commercial spaces.',
          },
          {
            title: 'Professional diamond equipment',
            description:
              'Husqvarna high-frequency wall saws deliver cuts up to 730 mm depth in a single pass, with controlled vibration and minimal noise.',
          },
          {
            title: 'Clean, precise execution',
            description:
              'Straight, rectangular cuts with no further processing – ready for the next contractor without delays and rework.',
          },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro:
          'Our primary service area is Rijeka and its surroundings, with regular coverage across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete cutting in Rijeka',
        items: [
          {
            question: 'Can concrete be cut in a furnished apartment without dust?',
            answer:
              'Yes. Diamond cutting uses water cooling and industrial vacuums, so work in residential spaces is practically dust-free. Furniture can be additionally covered on request.',
          },
          {
            question: 'Will cutting compromise the building statics?',
            answer:
              'Cuts are planned based on static analysis and the actual rebar layout. Diamond cutting does not transmit impact vibrations, which makes it much safer than chiseling in older and multi-storey buildings.',
          },
          {
            question: 'How fast can you come to Rijeka or Opatija?',
            answer:
              'For urgent jobs in Rijeka, Viškovo, Kastav and Opatija, we typically come within 24 to 48 hours. Larger projects are scheduled after an on-site assessment.',
          },
          {
            question: 'How deep can you cut concrete?',
            answer:
              'Our equipment delivers cuts up to approximately 700 mm in a single pass. For thicker elements, we combine cutting and diamond drilling.',
          },
          {
            question: 'How is the price determined?',
            answer:
              'Price depends on concrete thickness, amount of rebar, site accessibility and total cut length. We provide quotes after reviewing the project – assessment is free of charge.',
          },
        ],
      },
      finalCta: {
        title: 'Need concrete cutting in Rijeka or Kvarner?',
        description:
          'Send us a drawing, photo or short description of the job. We respond with a concrete execution proposal and quote.',
      },
    },
    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Concrete Drilling Rijeka',
      meta: {
        title: 'Concrete Drilling Rijeka | Precision Core Drilling – PDC',
        description:
          'Professional concrete core drilling in Rijeka and Kvarner. Holes for installations, range hoods, AC units and ventilation – clean, precise, vibration-free.',
      },
      hero: {
        badge: 'Concrete drilling',
        h1: 'Concrete drilling in Rijeka – clean, precise, no surrounding damage',
        subtitle:
          'Drilling holes in reinforced concrete for installations, ventilation, plumbing, electrical and HVAC systems across Rijeka and the Kvarner region.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'No cracking around the hole',
          'Dust-free in residential spaces',
          'Works in occupied buildings',
        ],
      },
      useCases: {
        title: 'When concrete drilling is needed',
        intro: 'The cleanest way to route installations through a slab or wall without damaging the structure or surrounding spaces.',
        items: [
          { title: 'Range hood and ventilation holes', description: 'Precise holes through reinforced concrete for kitchen hoods, bathroom extractors and ventilation ducts – without breaking tiles and plaster around the hole.' },
          { title: 'AC installations', description: 'Drilling passages for copper piping and condensate lines of split AC systems in apartments and commercial spaces.' },
          { title: 'Plumbing, sewage and heating', description: 'Vertical and horizontal passages through slabs and walls for water, sewage and central heating pipes.' },
          { title: 'Electrical and telecom', description: 'Holes for cables and protective conduits through load-bearing concrete walls without damaging the surrounding structure.' },
          { title: 'Anchors and structural connections', description: 'Precise drilling for chemical and mechanical anchors for brackets, railings, steel structures and prefabricated elements.' },
        ],
      },
      whyPrecise: {
        title: 'Why the drilling method matters more than it seems',
        intro: 'Poor drilling creates problems that only show later – from broken tiles to severed rebar in a load-bearing wall.',
        items: [
          { title: 'No cracking around the hole', description: 'A diamond core drill cuts the hole instead of breaking it. No micro-cracks, no chipped edges, and surrounding tiles and plaster stay intact.' },
          { title: 'Controlled drilling through rebar', description: 'Diamond drilling cuts through rebar cleanly, protecting the surrounding concrete and not compromising wall load-bearing.' },
          { title: 'Exact diameter and position', description: 'The hole ends up exactly where it is needed, at exactly the diameter the installer requires. No enlargement or patching later.' },
          { title: 'Clean site and furniture', description: 'Water cooling and slurry collection make it possible to work in furnished apartments, offices and shops without affecting the space.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your concrete drilling',
        items: [
          { title: 'Fast response in Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – we cover the region regularly, so urgent drilling is usually possible within one to two days.' },
          { title: 'No vibrations, no dust', description: 'Professional diamond core drills with water cooling. Quiet, clean and acceptable even in fully occupied residential buildings.' },
          { title: 'Wide range of diameters', description: 'From smaller profiles to large openings for ventilation systems – vertically, horizontally and at an angle.' },
          { title: 'Expert assessment before execution', description: 'Before drilling we verify the rebar and installation layout so there are no unpleasant surprises during the work.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We provide concrete drilling across the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete drilling',
        items: [
          { question: 'Can you drill a hole for a range hood in reinforced concrete?', answer: 'Yes. We specialize in creating passages for kitchen hoods, ventilation and AC units in reinforced concrete – without breaking the tiles and plaster around the hole or damaging the structure.' },
          { question: 'Is your equipment dust-free?', answer: 'Diamond drilling uses water cooling, which eliminates dust during work. For dry systems we use industrial vacuums. In both cases the space remains clean for further work.' },
          { question: 'Can you drill in both non-load-bearing and load-bearing walls?', answer: 'Yes, but for load-bearing walls we first assess the rebar layout and static role of the element to position the hole safely.' },
          { question: 'How fast can you come to site?', answer: 'In Rijeka, Viškovo, Kastav and Opatija we usually come within 24–48 hours. We confirm the exact time after receiving basic information about the job.' },
          { question: 'How much does drilling cost?', answer: 'The price depends on hole diameter, depth and the amount of rebar. Let us know what needs to be drilled and we will send you a quote – assessment is free.' },
        ],
      },
      finalCta: {
        title: 'Need concrete drilling in Rijeka or Kvarner?',
        description: 'Tell us the diameter, depth and location – we respond with a time slot and a price estimate.',
      },
    },
    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Diamond Drilling Rijeka',
      meta: {
        title: 'Diamond Drilling Rijeka | Precision Drilling in Reinforced Concrete – PDC',
        description:
          'Specialized diamond drilling in reinforced concrete in Rijeka and Kvarner – demanding installations and structural passages. Clean, quiet, vibration-free.',
      },
      hero: {
        badge: 'Diamond drilling',
        h1: 'Diamond drilling in Rijeka – for demanding passages in reinforced concrete',
        subtitle:
          'Specialized diamond drilling for designed passages through reinforced concrete, foundations and load-bearing walls. Precise, quiet, with no risk to the structure.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'concreteDrilling',
        trustPoints: ['Clean cuts through rebar', 'Quiet work in occupied buildings', 'Execution per drawings'],
      },
      useCases: {
        title: 'When diamond drilling is used',
        intro: 'Diamond drilling is the answer when a standard drill is not an option – through thick reinforced concrete, under controlled vibration, based on a drawing.',
        items: [
          { title: 'Designed passages through load-bearing walls', description: 'Drilling specified in static design through load-bearing walls, beams and columns – with minimal impact on the structure.' },
          { title: 'Large-diameter installation passages', description: 'Passages for ventilation, drainage, fire protection systems and telecom cables in new construction and reconstruction.' },
          { title: 'Foundations, slabs and basement walls', description: 'Drilling through thick slabs, floor structures and reinforced foundations during repairs and extensions.' },
          { title: 'Angled drilling and tight spaces', description: 'Non-standard drilling – at an angle or in areas with limited access, where specialized equipment is required.' },
          { title: 'Industrial and infrastructure work', description: 'Work in production facilities, underground garages, bridges and other objects where drilling must not interrupt surrounding processes.' },
        ],
      },
      whyPrecise: {
        title: 'Why diamond technique is the right approach for reinforced concrete',
        intro: 'In reinforced concrete, every hole goes through at least several steel bars. How the drill treats the rebar directly affects the element load-bearing capacity.',
        items: [
          { title: 'Clean cuts through rebar', description: 'Diamond core bits cut rebar smoothly, without impacts or jerks. No concrete chipping around the bars, and the element load-bearing capacity remains predictable.' },
          { title: 'Hole per drawings', description: 'Position, diameter and angle follow the static design and construction drawings. Critical when the investor and supervisor require accurate execution documentation.' },
          { title: 'No impact vibrations on the building', description: 'Diamond drilling does not transfer impacts to the surrounding structure, which is essential in older buildings and high-rises.' },
          { title: 'Quiet operation for urban sites', description: 'Noise levels allow execution in residential zones and in buildings where other trades work in parallel.' },
        ],
      },
      benefits: {
        title: 'What you get by hiring PDC for diamond drilling',
        items: [
          { title: 'Equipment for demanding tasks', description: 'Hilti DD 250-E and DD 150-U – professional diamond drilling systems with active torque control, water cooling and stable base mounting.' },
          { title: 'Execution per documentation', description: 'We work to drawings and static analyses. We coordinate with designers and supervision as needed before the job.' },
          { title: 'Fast Rijeka / Kvarner coverage', description: 'We regularly work in Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk – for single jobs and large projects.' },
          { title: 'Controlled, tidy execution', description: 'Water cooling, slurry collection and site cleanup after the job – ready for the next trades.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We perform diamond drilling primarily in Rijeka and surroundings, with regular coverage of the whole Kvarner region.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about diamond drilling',
        items: [
          { question: 'How is diamond drilling different from regular drilling?', answer: 'A diamond core bit cuts concrete and rebar, instead of breaking them by impact. That means a precise hole, no damage to the surroundings, no impact vibrations and a controlled influence on the load-bearing element.' },
          { question: 'Can you work from construction drawings and statics?', answer: 'Yes. We work from drawings, construction details and static analyses. We coordinate with the designer and supervising engineer before drilling when required.' },
          { question: 'Can diamond drilling be used in occupied buildings?', answer: 'Yes. Noise levels and the absence of impact vibrations allow work in residential buildings, offices and commercial spaces without significant disturbance.' },
          { question: 'What depths and diameters can you handle?', answer: 'Our equipment covers a wide range of diameters in reinforced concrete, including large passages for ventilation and infrastructure. Share your project details and we will confirm.' },
          { question: 'How long does it take?', answer: 'Smaller jobs are usually done on the same day. Larger projects are scheduled based on site logistics.' },
        ],
      },
      finalCta: {
        title: 'Diamond drilling per drawings – Rijeka and Kvarner',
        description: 'Send us the project documentation or a description of the job. We respond with an execution proposal, time slot and quote.',
      },
    },
    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: 'Openings in Concrete Rijeka',
      meta: {
        title: 'Concrete Openings Rijeka | Doors, Windows, Passages – PDC',
        description:
          'Creating openings for doors, windows and passages in reinforced concrete in Rijeka and Kvarner. Controlled execution with structural integrity preserved.',
      },
      hero: {
        badge: 'Concrete openings',
        h1: 'Creating openings in concrete – Rijeka, Opatija, Krk and the whole Kvarner',
        subtitle:
          'New openings for doors, windows and passages in reinforced concrete, delivered precisely and with full preservation of structural integrity.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'openingCreation',
        trustPoints: ['Structural integrity preserved', 'Precise edges, no rework', 'Planned execution per drawings'],
      },
      useCases: {
        title: 'When you need an opening in concrete',
        intro: 'Every major renovation eventually faces the same question – how to break through concrete without compromising the building. Typical cases:',
        items: [
          { title: 'New door and window openings', description: 'Creating new openings for entrance and internal doors, French windows and balcony doors in existing concrete walls.' },
          { title: 'Merging rooms', description: 'Widening existing openings or creating new passages when merging kitchen and living room, adding dressing rooms and similar layout changes.' },
          { title: 'Openings for lifts and staircases', description: 'Creating openings in slabs for new lifts, staircases or vertical shafts in residential and commercial buildings.' },
          { title: 'Technical openings and passages', description: 'Openings for ventilation, technical connections between rooms and passages for larger installation systems.' },
          { title: 'Repairs and reconstructions', description: 'Replacing damaged parts of a concrete wall or adding new openings in complex renovations of older buildings.' },
        ],
      },
      whyPrecise: {
        title: 'Why every millimeter matters with openings',
        intro: 'An opening in concrete is not just a hole in a wall – it is an intervention in a load-bearing structure. The execution method directly affects statics and repair costs.',
        items: [
          { title: 'Structural integrity preserved', description: 'Before the work, we analyze the wall role in the load-bearing structure. The opening is made so that load transfer is not compromised, with a proper support above the opening.' },
          { title: 'Clean edges, no rework', description: 'Diamond cutting delivers straight, rectangular opening edges – ready for carpentry installation without extra processing and without large amounts of plaster.' },
          { title: 'Controlled impact on neighbouring spaces', description: 'Cutting without impact vibrations protects neighbouring apartments, tiles, plaster and installations – especially important in occupied buildings.' },
          { title: 'Precise preparation for next trades', description: 'The opening matches drawings exactly, so carpentry and other trades continue without delays.' },
        ],
      },
      benefits: {
        title: 'What you get when PDC handles your openings',
        items: [
          { title: 'Planned, not improvised execution', description: 'The opening is positioned and measured in advance, and the job is coordinated with other contractors to avoid site delays.' },
          { title: 'Precise diamond equipment', description: 'Husqvarna wall sawing equipment and Hilti diamond drilling systems enable openings of any standard size.' },
          { title: 'Clean work in occupied buildings', description: 'Openings can be made in furnished apartments and active commercial spaces without critical dust and noise levels.' },
          { title: 'Availability across Kvarner', description: 'Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk – we cover the whole region with fast response for urgent jobs.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We create openings in concrete in Rijeka and the whole Kvarner region, from urban neighbourhoods to more remote locations.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about concrete openings',
        items: [
          { question: 'Can I get a new door opening in a load-bearing wall?', answer: 'Yes, but before the work we determine the wall role and prepare a support solution above the opening. We only work on load-bearing walls with adequate static analysis.' },
          { question: 'What does the opening edge look like?', answer: 'Diamond cutting delivers straight, clean edges. No broken concrete and no large amounts of plaster – the opening is ready for carpentry installation with minimal finishing.' },
          { question: 'Does creating an opening compromise the rest of the building?', answer: 'Not with the right approach. We do not use impact techniques, so no vibrations are transferred to the rest of the building, and the opening is positioned to preserve statics.' },
          { question: 'How long does it usually take?', answer: 'A standard door opening is typically made in one working day. Larger openings and slab interventions are scheduled based on project complexity.' },
          { question: 'Can you work while tenants live in the building?', answer: 'Yes. We work with low dust and noise techniques, protecting common areas so that tenants can continue to use their spaces normally.' },
        ],
      },
      finalCta: {
        title: 'Need a new opening in a concrete wall?',
        description: 'Send us a drawing or a photo of the wall – we respond with an execution estimate, schedule and quote.',
      },
    },
    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selective Demolition Rijeka',
      meta: {
        title: 'Selective Demolition Rijeka | Controlled Concrete Removal – PDC',
        description:
          'Selective and controlled concrete demolition in Rijeka and Kvarner. Removing parts of a structure without risk to the rest of the building.',
      },
      hero: {
        badge: 'Selective demolition',
        h1: 'Selective demolition in Rijeka – controlled, safe, minimal collateral damage',
        subtitle:
          'Removing specific parts of a concrete structure without endangering the rest of the building. The right approach for renovations, reconstructions and complex repairs.',
        ctaPrimary: 'Request a quote',
        ctaSecondary: 'Call us',
        imageKey: 'diamondCutting',
        trustPoints: ['Controlled removal, no impact', 'Rest of structure preserved', 'Less waste, less rework'],
      },
      useCases: {
        title: 'When selective demolition is needed',
        intro: 'Selective demolition is the right approach when only part of a structure needs to be removed without damaging the rest of the building.',
        items: [
          { title: 'Removing partition and non-load-bearing walls', description: 'Precise removal of wall parts when merging rooms or reshaping a layout, without damaging neighbouring spaces.' },
          { title: 'Partial slab and floor removal', description: 'Controlled breakthrough of slab parts for new openings, lifts, staircases or repairs of installations below the floor.' },
          { title: 'Repairs of damaged elements', description: 'Removing only the damaged part of a concrete element (beam, column, lintel) while keeping and reintegrating the healthy part of the structure.' },
          { title: 'Renovations in occupied buildings', description: 'Demolition in residential buildings and commercial spaces where tenants or employees must remain operational during the works.' },
          { title: 'Preparation for extensions and reconstructions', description: 'Targeted removal of parts of the existing structure as preparation for new concrete elements, steel structures or new installation systems.' },
        ],
      },
      whyPrecise: {
        title: 'Why controlled demolition saves the project',
        intro: 'Brutal demolition creates more problems than it solves – from compromised statics to unnecessary waste and rework. A controlled approach protects both the building and the budget.',
        items: [
          { title: 'Structural integrity preserved', description: 'Every cut is planned so that loads are not transferred to unintended elements and no cracks are formed in parts of the structure that remain.' },
          { title: 'Controlled, impact-free execution', description: 'A combination of cutting and drilling removes exactly what is needed – no excavator impacts, no uncontrolled breakthroughs, no risky vibrations.' },
          { title: 'Less waste and less repair cost', description: 'Precise removal means less debris, less damage to installations and less additional repair after demolition is finished.' },
          { title: 'Safety for people and surroundings', description: 'Controlled demolition enables work in buildings that remain in use, with minimal disturbance to tenants and staff.' },
        ],
      },
      benefits: {
        title: 'Why investors choose PDC for selective demolition',
        items: [
          { title: 'Experience in demanding conditions', description: 'More than a decade of selective demolition experience in Rijeka and Kvarner – from small renovations to large reconstructions.' },
          { title: 'Combining cutting and drilling', description: 'We use the same equipment as for cutting and diamond drilling, which enables controlled separation of precisely defined parts of the structure.' },
          { title: 'Coordination with other trades', description: 'The job is planned so that other trades on site are not blocked – carpenters, installers and masons can continue their work without unnecessary waiting.' },
          { title: 'Fast response and regional coverage', description: 'We cover Rijeka, Viškovo, Kastav, Opatija, Crikvenica and Krk, with fast response for urgent repairs and reconstructions.' },
        ],
      },
      serviceArea: {
        title: 'Service area – Rijeka and Kvarner',
        intro: 'We perform selective demolition in Rijeka and the whole Kvarner region, in residential and commercial buildings.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'FAQ about selective demolition',
        items: [
          { question: 'Is selective demolition safe for the rest of the building?', answer: 'Yes, provided it is carried out with controlled techniques and after analysis of the static role of the removed element. That is precisely what differentiates it from traditional demolition.' },
          { question: 'Can you work in a building that is in use?', answer: 'Yes. We use low-noise techniques with no impact vibrations and organize the work to minimize disturbance for neighbouring spaces.' },
          { question: 'Does the service include debris removal?', answer: 'By agreement. The quote can define whether debris removal and waste handling are included in the service or handled by another contractor.' },
          { question: 'Do I need a structural engineer before demolition?', answer: 'For interventions in load-bearing structures – yes. If needed, we can indicate when static analysis is required and align the execution with the designer or supervising engineer.' },
          { question: 'How long does selective demolition take?', answer: 'Depends on size and complexity. Smaller jobs are typically done in one to two days, while larger reconstructions are scheduled in phases.' },
        ],
      },
      finalCta: {
        title: 'Need controlled demolition in Kvarner?',
        description: 'Describe what needs to be removed and by when – we respond with an execution proposal, coordination plan and quote.',
      },
    },
    ...polishingPages.en,
  },

  de: {
    'rezanje-betona-rijeka': {
      slug: 'rezanje-betona-rijeka',
      breadcrumb: 'Betonschneiden Rijeka',
      meta: {
        title: 'Betonschneiden Rijeka | Vibrationsfreies Diamantschneiden – PDC',
        description:
          'Pr\u00e4zises Diamantschneiden von Beton und Stahlbeton in Rijeka und der Region Kvarner. Ohne Vibrationen, ohne Besch\u00e4digung der Statik, schneller Vor-Ort-Einsatz.',
      },
      hero: {
        badge: 'Diamantschneiden von Beton',
        h1: 'Betonschneiden in Rijeka \u2013 pr\u00e4zise, vibrationsfrei und ohne Besch\u00e4digung der Statik',
        subtitle:
          'Diamantschneiden von Stahlbeton f\u00fcr Sanierungen, neue \u00d6ffnungen und anspruchsvolle Bauarbeiten in Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica und Krk.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'diamondCutting',
        trustPoints: [
          'Ohne Vibrationen und Stemmen',
          'Erhaltung der Tragstruktur',
          'Schneller Einsatz in Kvarner',
        ],
      },
      useCases: {
        title: 'Wann Sie Diamantschneiden von Beton ben\u00f6tigen',
        intro:
          'Betonschneiden wird eingesetzt, wenn herk\u00f6mmliches Stemmen keine Option ist \u2013 sei es wegen L\u00e4rm, Staub, Vibrationen oder Risiko f\u00fcr die Tragstruktur.',
        items: [
          {
            title: 'Wohnungs- und Haussanierungen',
            description:
              'Entfernung von Betonwandteilen beim Zusammenlegen von R\u00e4umen, Verlegen von B\u00e4dern oder \u00d6ffnen der K\u00fcche zum Wohnzimmer \u2013 ohne Besch\u00e4digung der Nachbarwohnungen.',
          },
          {
            title: 'Neue \u00d6ffnungen in Stahlbeton',
            description:
              'Herstellung von \u00d6ffnungen f\u00fcr T\u00fcren, Fenster, Aufz\u00fcge und Treppen in bestehenden Betonkonstruktionen mit kontrollierter Auflager-Vorbereitung.',
          },
          {
            title: 'Schnitte f\u00fcr Installationen',
            description:
              'Pr\u00e4zise Schlitze und Durchf\u00fchrungen f\u00fcr L\u00fcftung, Heizung, Wasser- und Elektroinstallationen durch Betondecken und -w\u00e4nde.',
          },
          {
            title: 'Rekonstruktionen und Sanierungen',
            description:
              'Kontrollierte Entfernung besch\u00e4digter Konstruktionsteile bei der Sanierung \u00e4lterer Geb\u00e4ude.',
          },
          {
            title: 'Industrie- und Infrastrukturprojekte',
            description:
              'Schneiden von B\u00f6den, Fundamenten und W\u00e4nden in Produktionsanlagen, Garagen und \u00f6ffentlichen Geb\u00e4uden ohne Unterbrechung der umliegenden Prozesse.',
          },
        ],
      },
      whyPrecise: {
        title: 'Warum pr\u00e4zises Schneiden den Unterschied macht',
        intro:
          'Beim Betonschneiden zeigt sich der Unterschied zwischen einem guten und einem schlechten Ansatz erst nach Abschluss der Arbeiten \u2013 in der Statik, den Fristen und den Reparaturkosten.',
        items: [
          {
            title: 'Erhaltung der statischen Integrit\u00e4t',
            description:
              'Diamantschneiden \u00fcbertr\u00e4gt keine Sto\u00dfvibrationen auf den Rest der Konstruktion, sodass keine Mikrorisse entstehen und die Tragf\u00e4higkeit von Decken und W\u00e4nden nicht beeintr\u00e4chtigt wird.',
          },
          {
            title: 'Kontrollierte, ma\u00dfgenaue Ausf\u00fchrung',
            description:
              'Jeder Schnitt wird millimetergenau geplant, basierend auf der statischen Berechnung und den tats\u00e4chlichen \u00d6ffnungsma\u00dfen \u2013 keine improvisierten Durchbr\u00fcche.',
          },
          {
            title: 'Weniger unn\u00f6tige Sch\u00e4den',
            description:
              'Saubere, gerade Schnitte bedeuten weniger Nachbesserungen, weniger Putzarbeiten und eine deutlich sauberere Baustelle f\u00fcr den n\u00e4chsten Auftragnehmer.',
          },
          {
            title: 'Sicherheit w\u00e4hrend der Sanierung',
            description:
              'Die Arbeiten werden so ausgef\u00fchrt, dass Bewohner, M\u00f6bel und benachbarte R\u00e4ume gesch\u00fctzt sind \u2013 besonders wichtig bei Eingriffen in bewohnten Wohngeb\u00e4uden.',
          },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihr Betonschneiden \u00fcbernimmt',
        items: [
          {
            title: 'Schneller Einsatz in Kvarner',
            description:
              'Wir decken Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica und Krk ab. Dringende Auftr\u00e4ge werden in der Regel innerhalb von 24\u201348 Stunden bearbeitet.',
          },
          {
            title: 'Staubfreies Arbeiten, wo technisch m\u00f6glich',
            description:
              'Wassergek\u00fchlte Systeme und Industriestaubsauger erm\u00f6glichen Arbeiten in m\u00f6blierten Wohnungen, B\u00fcros und aktiven Gewerber\u00e4umen.',
          },
          {
            title: 'Professionelle Diamantausr\u00fcstung',
            description:
              'Husqvarna-Hochfrequenz-Wands\u00e4gen liefern Schnitte bis 730 mm Tiefe in einem Durchgang, mit kontrollierten Vibrationen und minimaler L\u00e4rmbelastung.',
          },
          {
            title: 'Saubere und pr\u00e4zise Ausf\u00fchrung',
            description:
              'Gerade, rechtwinklige Schnitte ohne Nachbearbeitung \u2013 bereit f\u00fcr den n\u00e4chsten Auftragnehmer ohne Verz\u00f6gerungen und Nacharbeit.',
          },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet \u2013 Rijeka und Kvarner',
        intro:
          'Unser prim\u00e4res Einsatzgebiet ist Rijeka und Umgebung, mit regelm\u00e4\u00dfiger Abdeckung der gesamten Region Kvarner.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'H\u00e4ufig gestellte Fragen zum Betonschneiden in Rijeka',
        items: [
          {
            question: 'Kann Beton in einer m\u00f6blierten Wohnung staubfrei geschnitten werden?',
            answer:
              'Ja. Beim Diamantschneiden verwenden wir Wasserk\u00fchlung und Industriestaubsauger, sodass die Arbeiten in Wohnr\u00e4umen praktisch staubfrei ausgef\u00fchrt werden. M\u00f6bel k\u00f6nnen auf Wunsch zus\u00e4tzlich mit Folie abgedeckt werden.',
          },
          {
            question: 'Gef\u00e4hrdet das Schneiden die Geb\u00e4udestatik?',
            answer:
              'Schnitte werden auf Grundlage der statischen Berechnung und der tats\u00e4chlichen Bewehrungsanordnung geplant. Diamantschneiden \u00fcbertr\u00e4gt keine Sto\u00dfvibrationen, was es bei \u00e4lteren und mehrest\u00f6ckigen Geb\u00e4uden wesentlich sicherer macht als Stemmen.',
          },
          {
            question: 'Wie schnell k\u00f6nnen Sie nach Rijeka oder Opatija kommen?',
            answer:
              'Bei dringenden Eins\u00e4tzen in Rijeka, Vi\u0161kovo, Kastav und Opatija sind wir in der Regel innerhalb von 24 bis 48 Stunden vor Ort. Gr\u00f6\u00dfere Projekte werden nach einer Vor-Ort-Besichtigung geplant.',
          },
          {
            question: 'Bis zu welcher Tiefe k\u00f6nnen Sie Beton schneiden?',
            answer:
              'Unsere Ausr\u00fcstung erm\u00f6glicht Schnitte in Stahlbeton bis ca. 700 mm Tiefe in einem Durchgang. Bei gr\u00f6\u00dferen Dicken kombinieren wir Schneiden und Diamantbohren.',
          },
          {
            question: 'Wie wird der Preis f\u00fcr das Betonschneiden bestimmt?',
            answer:
              'Der Preis h\u00e4ngt von der Betonst\u00e4rke, der Bewehrungsmenge, der Zug\u00e4nglichkeit der Baustelle und der Gesamtschnittl\u00e4nge ab. Wir erstellen Angebote nach Pr\u00fcfung des Projekts \u2013 die Begutachtung ist kostenlos.',
          },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie Betonschneiden in Rijeka oder Kvarner?',
        description:
          'Senden Sie uns eine Zeichnung, Fotos oder eine kurze Beschreibung der Arbeiten. Wir melden uns mit einem konkreten Ausf\u00fchrungsvorschlag und Angebot.',
      },
    },
    'busenje-betona-rijeka': {
      slug: 'busenje-betona-rijeka',
      breadcrumb: 'Betonbohren Rijeka',
      meta: {
        title: 'Betonbohren Rijeka | Pr\u00e4zises Kernbohren – PDC',
        description:
          'Professionelles Betonbohren in Rijeka und Kvarner. Bohrungen f\u00fcr Installationen, Dunstabz\u00fcge, Klimaanlagen und L\u00fcftung \u2013 sauber, pr\u00e4zise, vibrationsfrei.',
      },
      hero: {
        badge: 'Betonbohren',
        h1: 'Betonbohren in Rijeka \u2013 sauber, pr\u00e4zise und ohne Besch\u00e4digung der Umgebung',
        subtitle:
          'Bohren von L\u00f6chern in Stahlbeton f\u00fcr Installationen, L\u00fcftung, Wasserversorgung, Elektrik und Klimaanlagen in Wohn- und Gewerbebauten in Rijeka und Kvarner.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: [
          'Kein Rei\u00dfen oder Besch\u00e4digen um das Bohrloch',
          'Staubfrei in Wohnr\u00e4umen',
          'Arbeiten in bewohnten Geb\u00e4uden',
        ],
      },
      useCases: {
        title: 'Wann Sie Betonbohren ben\u00f6tigen',
        intro: 'Der sauberste Weg, eine Installation durch eine Decke oder Wand zu f\u00fchren, ohne die Konstruktion und umliegende R\u00e4ume zu besch\u00e4digen.',
        items: [
          { title: 'Bohrungen f\u00fcr Dunstabzugshaube und L\u00fcftung', description: 'Pr\u00e4zise Bohrungen durch Stahlbeton f\u00fcr K\u00fcchenabluft, Badezimmerentl\u00fcftung und L\u00fcftungskan\u00e4le \u2013 ohne Besch\u00e4digung von Fliesen und Putz um das Bohrloch.' },
          { title: 'Klimaanlagen-Installation', description: 'Bohren von Durchf\u00fchrungen f\u00fcr Kupferleitungen und Kondensatableitung von Split-Klimaanlagen in Wohnungen und Gewerber\u00e4umen.' },
          { title: 'Wasser, Abwasser und Heizung', description: 'Vertikale und horizontale Durchf\u00fchrungen durch Betondecken und -w\u00e4nde f\u00fcr Wasser-, Abwasser- und Zentralheizungsleitungen.' },
          { title: 'Elektro- und Telekommunikationsinstallationen', description: 'Bohrungen f\u00fcr Kabel und Schutzrohre durch tragende Betonw\u00e4nde ohne Besch\u00e4digung der umgebenden Struktur.' },
          { title: 'Verankerungen und Konstruktionsverbindungen', description: 'Pr\u00e4zises Bohren f\u00fcr chemische und mechanische D\u00fcbel f\u00fcr Konsolen, Gel\u00e4nder, Stahlkonstruktionen und Fertigbauteile.' },
        ],
      },
      whyPrecise: {
        title: 'Warum die Bohrmethode wichtiger ist, als man denkt',
        intro: 'Schlechtes Bohren verursacht Probleme, die sich erst sp\u00e4ter zeigen \u2013 von gebrochenen Fliesen bis zu durchtrennter Bewehrung in einer tragenden Wand.',
        items: [
          { title: 'Kein Rei\u00dfen des Betons um das Bohrloch', description: 'Eine Diamantkrone schneidet das Loch, statt es aufzubrechen. Keine Mikrorisse, keine abgeplatzten Kanten, und umliegende Fliesen und Putz bleiben intakt.' },
          { title: 'Kontrolliertes Bohren durch Bewehrung', description: 'Diamantbohren schneidet die Bewehrung sauber, ohne Ziehen und Rei\u00dfen. So wird der umgebende Beton gesch\u00fctzt und die Tragf\u00e4higkeit der Wand nicht gef\u00e4hrdet.' },
          { title: 'Exakter Durchmesser und Position', description: 'Das Bohrloch sitzt genau dort, wo es ben\u00f6tigt wird, mit exakt dem Durchmesser, den der Installateur braucht. Kein nachtr\u00e4gliches Erweitern und Ausbessern.' },
          { title: 'Saubere Baustelle und M\u00f6bel', description: 'Wasserk\u00fchlung und Schlammaufnahme erm\u00f6glichen Arbeiten in m\u00f6blierten Wohnungen, B\u00fcros und Gesch\u00e4ften ohne Beeintr\u00e4chtigung des Raums.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihr Betonbohren \u00fcbernimmt',
        items: [
          { title: 'Schneller Einsatz in Kvarner', description: 'Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica, Krk \u2013 wir decken die Region regelm\u00e4\u00dfig ab, sodass dringende Bohrungen meist innerhalb von ein bis zwei Tagen m\u00f6glich sind.' },
          { title: 'Bohren ohne Vibrationen und Staub', description: 'Professionelle Diamantkernbohrer mit Wasserk\u00fchlung. Leise, sauber und akzeptabel auch in voll bewohnten Wohngeb\u00e4uden.' },
          { title: 'Breites Spektrum an Durchmessern', description: 'Von kleineren Profilen bis zu gro\u00dfen \u00d6ffnungen f\u00fcr L\u00fcftungssysteme \u2013 vertikal, horizontal und unter einem Winkel.' },
          { title: 'Fachkundige Bewertung vor der Ausf\u00fchrung', description: 'Vor dem Bohren pr\u00fcfen wir die Bewehrungs- und Installationsanordnung, damit es w\u00e4hrend der Arbeit keine unangenehmen \u00dcberraschungen gibt.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet \u2013 Rijeka und Kvarner',
        intro: 'Wir f\u00fchren Betonbohrungen in der gesamten Region Kvarner durch.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'H\u00e4ufig gestellte Fragen zum Betonbohren',
        items: [
          { question: 'K\u00f6nnen Sie ein Loch f\u00fcr eine Dunstabzugshaube in Stahlbeton bohren?', answer: 'Ja. Wir sind auf die Herstellung von Durchf\u00fchrungen f\u00fcr K\u00fcchenhauben, L\u00fcftung und Klimaanlagen in Stahlbeton spezialisiert \u2013 ohne Besch\u00e4digung der Fliesen und des Putzes um das Bohrloch und ohne Beeintr\u00e4chtigung der Tragkonstruktion.' },
          { question: 'Arbeitet Ihre Ausr\u00fcstung staubfrei?', answer: 'Diamantbohren verwendet Wasserk\u00fchlung, die den Staub w\u00e4hrend der Arbeit eliminiert. Bei Trockensystemen setzen wir Industriestaubsauger ein. In beiden F\u00e4llen bleibt der Raum sauber f\u00fcr weitere Arbeiten.' },
          { question: 'K\u00f6nnen Sie sowohl in nichttragenden als auch in tragenden W\u00e4nden bohren?', answer: 'Ja, aber bei tragenden W\u00e4nden beurteilen wir zun\u00e4chst die Bewehrungsanordnung und die statische Funktion des Elements, um das Bohrloch sicher zu positionieren.' },
          { question: 'Wie schnell k\u00f6nnen Sie vor Ort sein?', answer: 'In Rijeka, Vi\u0161kovo, Kastav und Opatija sind wir in der Regel innerhalb von 24\u201348 Stunden vor Ort. Den genauen Termin best\u00e4tigen wir nach Erhalt der grundlegenden Informationen zum Auftrag.' },
          { question: 'Was kostet das Bohren eines Lochs in Beton?', answer: 'Der Preis h\u00e4ngt vom Bohrloch-Durchmesser, der Tiefe und der Bewehrungsmenge ab. Teilen Sie uns mit, was genau gebohrt werden muss \u2013 das Angebot ist kostenlos.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie Betonbohren in Rijeka oder Kvarner?',
        description: 'Nennen Sie uns Durchmesser, Tiefe und Lage \u2013 wir melden uns mit einem Termin und einer Kostensch\u00e4tzung.',
      },
    },
    'dijamantno-busenje-rijeka': {
      slug: 'dijamantno-busenje-rijeka',
      breadcrumb: 'Diamantbohren Rijeka',
      meta: {
        title: 'Diamantbohren Rijeka | Pr\u00e4zises Bohren in Stahlbeton \u2013 PDC',
        description:
          'Spezialisiertes Diamantbohren in Stahlbeton in Rijeka und Kvarner \u2013 f\u00fcr anspruchsvolle Installationen und Konstruktionsdurchf\u00fchrungen. Sauber, leise, vibrationsfrei.',
      },
      hero: {
        badge: 'Diamantbohren',
        h1: 'Diamantbohren in Rijeka \u2013 f\u00fcr anspruchsvolle Durchf\u00fchrungen in Stahlbeton',
        subtitle:
          'Spezialisiertes Diamantbohren f\u00fcr geplante Durchf\u00fchrungen durch Stahlbeton, Fundamente und tragende W\u00e4nde. Pr\u00e4zise, leise und ohne Risiko f\u00fcr die Konstruktion.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'concreteDrilling',
        trustPoints: ['Saubere Schnitte durch Bewehrung', 'Leises Arbeiten in bewohnten Geb\u00e4uden', 'Ausf\u00fchrung nach Pl\u00e4nen'],
      },
      useCases: {
        title: 'Wann Diamantbohren eingesetzt wird',
        intro: 'Diamantbohren ist die L\u00f6sung, wenn ein Standardbohrer nicht mehr ausreicht \u2013 durch dicken Stahlbeton, unter kontrollierten Vibrationen und nach Plan.',
        items: [
          { title: 'Geplante Durchf\u00fchrungen durch tragende W\u00e4nde', description: 'Bohrungen gem\u00e4\u00df statischem Entwurf durch tragende W\u00e4nde, Tr\u00e4ger und St\u00fctzen \u2013 mit minimaler Auswirkung auf die Konstruktion.' },
          { title: 'Gro\u00dfdurchmesser-Installationsdurchf\u00fchrungen', description: 'Durchf\u00fchrungen f\u00fcr L\u00fcftung, Entw\u00e4sserung, Brandschutzsysteme und Telekommunikationskabel bei Neubau und Sanierung.' },
          { title: 'Fundamente, Decken und Kellerw\u00e4nde', description: 'Bohren durch dicke Betondecken, Bodenkonstruktionen und bewehrte Fundamente bei Sanierungen und Erweiterungen.' },
          { title: 'Schr\u00e4gbohren und enge Verh\u00e4ltnisse', description: 'Nicht-Standard-Bohrungen \u2013 unter einem bestimmten Winkel oder in R\u00e4umen mit eingeschr\u00e4nktem Zugang, wo Spezialausr\u00fcstung erforderlich ist.' },
          { title: 'Industrie- und Infrastrukturarbeiten', description: 'Arbeiten in Produktionsanlagen, Tiefgaragen, an Br\u00fccken und anderen Bauwerken, wo das Bohren die umliegenden Prozesse nicht unterbrechen darf.' },
        ],
      },
      whyPrecise: {
        title: 'Warum die Diamanttechnik der richtige Ansatz f\u00fcr Stahlbeton ist',
        intro: 'In Stahlbeton geht jedes Bohrloch durch mindestens mehrere Stahlst\u00e4be. Wie der Bohrer mit der Bewehrung umgeht, beeinflusst direkt die Tragf\u00e4higkeit des Elements.',
        items: [
          { title: 'Sauberes Schneiden der Bewehrung', description: 'Diamantkronen schneiden die Bewehrung glatt, ohne Schl\u00e4ge oder Rucken. Kein Abplatzen des Betons um die St\u00e4be, und die Tragf\u00e4higkeit des Elements bleibt vorhersehbar.' },
          { title: 'Bohrloch nach Plan', description: 'Position, Durchmesser und Winkel folgen dem statischen Entwurf und den Ausf\u00fchrungszeichnungen. Entscheidend, wenn Bauherr und Bauleitung eine genaue Ausf\u00fchrungsdokumentation verlangen.' },
          { title: 'Keine Sto\u00dfvibrationen am Geb\u00e4ude', description: 'Diamantbohren \u00fcbertr\u00e4gt keine Schl\u00e4ge auf die umgebende Konstruktion \u2013 entscheidend bei \u00e4lteren Geb\u00e4uden und Hochh\u00e4usern.' },
          { title: 'Leiser Betrieb f\u00fcr st\u00e4dtische Standorte', description: 'Der L\u00e4rmpegel erlaubt die Ausf\u00fchrung in Wohngebieten und in Geb\u00e4uden, in denen andere Gewerke parallel arbeiten.' },
        ],
      },
      benefits: {
        title: 'Was Sie durch die Beauftragung von PDC f\u00fcr Diamantbohren erhalten',
        items: [
          { title: 'Ausr\u00fcstung f\u00fcr anspruchsvolle Aufgaben', description: 'Hilti DD 250-E und DD 150-U \u2013 professionelle Diamantbohrsysteme mit aktiver Drehmomentsteuerung, Wasserk\u00fchlung und stabilem St\u00e4nder.' },
          { title: 'Ausf\u00fchrung gem\u00e4\u00df Dokumentation', description: 'Wir arbeiten nach Zeichnungen und statischen Berechnungen. Bei Bedarf koordinieren wir uns vor dem Einsatz mit Planern und Bauleitung.' },
          { title: 'Schnelle Abdeckung Rijeka / Kvarner', description: 'Wir arbeiten regelm\u00e4\u00dfig in Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica und Krk \u2013 f\u00fcr Einzelauftr\u00e4ge und gro\u00dfe Projekte.' },
          { title: 'Kontrollierte, saubere Ausf\u00fchrung', description: 'Wasserk\u00fchlung, Schlammaufnahme und Reinigung der Baustelle nach der Arbeit \u2013 bereit f\u00fcr die n\u00e4chsten Gewerke.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet \u2013 Rijeka und Kvarner',
        intro: 'Wir f\u00fchren Diamantbohrungen vorrangig in Rijeka und Umgebung durch, mit regelm\u00e4\u00dfiger Abdeckung der gesamten Region Kvarner.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'H\u00e4ufig gestellte Fragen zum Diamantbohren',
        items: [
          { question: 'Worin unterscheidet sich Diamantbohren vom normalen Bohren?', answer: 'Eine Diamantkrone schneidet Beton und Bewehrung, anstatt sie durch Schlag zu zertr\u00fcmmern. Das bedeutet ein pr\u00e4zises Bohrloch, keine Besch\u00e4digung der Umgebung, keine Sto\u00dfvibrationen und einen kontrollierten Einfluss auf die Tragf\u00e4higkeit des Elements.' },
          { question: 'K\u00f6nnen Sie nach Ausf\u00fchrungspl\u00e4nen und Statik arbeiten?', answer: 'Ja. Wir arbeiten nach Zeichnungen, Ausf\u00fchrungsdetails und statischen Berechnungen. Bei Bedarf stimmen wir uns vor dem Bohren mit dem Planer und dem bauleitenden Ingenieur ab.' },
          { question: 'Kann Diamantbohren in bewohnten Geb\u00e4uden eingesetzt werden?', answer: 'Ja. Der L\u00e4rmpegel und das Fehlen von Sto\u00dfvibrationen erm\u00f6glichen Arbeiten in Wohngeb\u00e4uden, B\u00fcros und Gewerber\u00e4umen ohne wesentliche St\u00f6rung.' },
          { question: 'Welche Tiefen und Durchmesser k\u00f6nnen Sie ausf\u00fchren?', answer: 'Unsere Ausr\u00fcstung deckt ein breites Spektrum an Durchmessern in Stahlbeton ab, einschlie\u00dflich gro\u00dfer Durchf\u00fchrungen f\u00fcr L\u00fcftung und Infrastruktur. Teilen Sie uns Ihre Projektdetails mit und wir best\u00e4tigen.' },
          { question: 'Wie lange dauert die Ausf\u00fchrung?', answer: 'Kleinere Auftr\u00e4ge werden in der Regel am selben Tag abgeschlossen. Gr\u00f6\u00dfere Projekte werden nach Baustellenlogistik geplant.' },
        ],
      },
      finalCta: {
        title: 'Diamantbohren nach Plan \u2013 Rijeka und Kvarner',
        description: 'Senden Sie uns die Projektdokumentation oder eine Beschreibung des Auftrags. Wir melden uns mit einem Ausf\u00fchrungsvorschlag, Termin und Angebot.',
      },
    },
    'izrada-otvora-rijeka': {
      slug: 'izrada-otvora-rijeka',
      breadcrumb: '\u00d6ffnungen in Beton Rijeka',
      meta: {
        title: 'Beton\u00f6ffnungen Rijeka | T\u00fcren, Fenster, Durchg\u00e4nge \u2013 PDC',
        description:
          '\u00d6ffnungsherstellung f\u00fcr T\u00fcren, Fenster und Durchg\u00e4nge in Stahlbeton in Rijeka und Kvarner. Kontrollierte Ausf\u00fchrung mit Erhaltung der Geb\u00e4udestatik.',
      },
      hero: {
        badge: '\u00d6ffnungen in Beton',
        h1: '\u00d6ffnungsherstellung in Beton \u2013 Rijeka, Opatija, Krk und ganz Kvarner',
        subtitle:
          'Neue \u00d6ffnungen f\u00fcr T\u00fcren, Fenster und Durchg\u00e4nge in Stahlbeton, pr\u00e4zise und kontrolliert ausgef\u00fchrt, unter voller Erhaltung der Tragf\u00e4higkeit und statischen Integrit\u00e4t des Geb\u00e4udes.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'openingCreation',
        trustPoints: ['Erhaltung der Geb\u00e4udestatik', 'Pr\u00e4zise Kanten ohne Nacharbeit', 'Geplante Ausf\u00fchrung nach Zeichnungen'],
      },
      useCases: {
        title: 'Wann Sie eine \u00d6ffnung in Beton ben\u00f6tigen',
        intro: 'Jede gr\u00f6\u00dfere Sanierung steht irgendwann vor derselben Frage \u2013 wie durchbricht man Beton, ohne das Geb\u00e4ude zu gef\u00e4hrden. Typische F\u00e4lle:',
        items: [
          { title: 'Neue T\u00fcr- und Fenster\u00f6ffnungen', description: 'Herstellung neuer \u00d6ffnungen f\u00fcr Eingangs- und Innent\u00fcren, Franz\u00f6sische Fenster und Balkont\u00fcren in bestehenden Betonw\u00e4nden.' },
          { title: 'R\u00e4ume zusammenlegen', description: 'Erweitern bestehender \u00d6ffnungen oder Herstellung neuer Durchg\u00e4nge beim Zusammenlegen von K\u00fcche und Wohnzimmer, Anbau von Ankleidezimmern und \u00e4hnlichen Grundriss\u00e4nderungen.' },
          { title: '\u00d6ffnungen f\u00fcr Aufz\u00fcge und Treppen', description: 'Herstellung von \u00d6ffnungen in Decken f\u00fcr neue Aufz\u00fcge, Treppen oder vertikale Sch\u00e4chte in Wohn- und Gewerbebauten.' },
          { title: 'Technische \u00d6ffnungen und Durchf\u00fchrungen', description: '\u00d6ffnungen f\u00fcr L\u00fcftung, technische Verbindungen zwischen R\u00e4umen und Durchf\u00fchrungen f\u00fcr gr\u00f6\u00dfere Installationssysteme.' },
          { title: 'Sanierungen und Rekonstruktionen', description: 'Austausch besch\u00e4digter Betonwandteile oder Herstellung neuer \u00d6ffnungen bei komplexen Sanierungen \u00e4lterer Geb\u00e4ude.' },
        ],
      },
      whyPrecise: {
        title: 'Warum bei \u00d6ffnungen jeder Millimeter z\u00e4hlt',
        intro: 'Eine \u00d6ffnung in Beton ist nicht nur ein Loch in der Wand \u2013 es ist ein Eingriff in die Tragkonstruktion. Die Ausf\u00fchrungsmethode beeinflusst direkt die Statik und die Reparaturkosten.',
        items: [
          { title: 'Erhaltung der Geb\u00e4udestatik', description: 'Vor den Arbeiten wird die Rolle der Wand in der Tragkonstruktion analysiert. Die \u00d6ffnung wird so hergestellt, dass die Last\u00fcbertragung nicht beeintr\u00e4chtigt wird, mit einem ordnungsgem\u00e4\u00dfen Sturz \u00fcber der \u00d6ffnung.' },
          { title: 'Saubere Kanten ohne Nacharbeit', description: 'Diamantschneiden liefert gerade, rechtwinklige \u00d6ffnungskanten \u2013 bereit f\u00fcr den Tischlereinbau ohne zus\u00e4tzliche Bearbeitung und ohne gro\u00dfe Putzmengen.' },
          { title: 'Kontrollierte Auswirkung auf Nachbarr\u00e4ume', description: 'Schneiden ohne Sto\u00dfvibrationen sch\u00fctzt Nachbarwohnungen, Fliesen, Putz und Installationen \u2013 besonders wichtig in bewohnten Mehrstockgeb\u00e4uden.' },
          { title: 'Pr\u00e4zise Vorbereitung f\u00fcr Folgegewerke', description: 'Die \u00d6ffnung entspricht exakt den Zeichnungen, sodass Tischler und andere Gewerke ohne Verz\u00f6gerungen weiterarbeiten k\u00f6nnen.' },
        ],
      },
      benefits: {
        title: 'Was Sie erhalten, wenn PDC Ihre \u00d6ffnungen herstellt',
        items: [
          { title: 'Geplante, nicht improvisierte Ausf\u00fchrung', description: 'Die \u00d6ffnung wird vorab positioniert und vermessen, und die Arbeiten werden mit anderen Auftragnehmern koordiniert, um Verz\u00f6gerungen auf der Baustelle zu vermeiden.' },
          { title: 'Pr\u00e4zise Diamantausr\u00fcstung', description: 'Husqvarna-Wands\u00e4gen und Hilti-Diamantbohrsysteme erm\u00f6glichen die Herstellung von \u00d6ffnungen jeder Standardgr\u00f6\u00dfe.' },
          { title: 'Saubere Arbeit in bewohnten Geb\u00e4uden', description: '\u00d6ffnungen k\u00f6nnen auch in m\u00f6blierten Wohnungen und aktiven Gewerber\u00e4umen hergestellt werden, ohne kritische Staub- und L\u00e4rmbelastung.' },
          { title: 'Verf\u00fcgbarkeit in ganz Kvarner', description: 'Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica, Krk \u2013 wir decken die gesamte Region mit schnellem Einsatz bei dringenden Auftr\u00e4gen ab.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet \u2013 Rijeka und Kvarner',
        intro: 'Wir stellen \u00d6ffnungen in Beton in Rijeka und der gesamten Region Kvarner her, von st\u00e4dtischen Wohngebieten bis zu entlegeneren Standorten.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'H\u00e4ufig gestellte Fragen zu Beton\u00f6ffnungen',
        items: [
          { question: 'Kann ich eine neue T\u00fcr\u00f6ffnung in einer tragenden Wand erhalten?', answer: 'Ja, aber vor den Arbeiten wird die Rolle der Wand bestimmt und eine St\u00fcrz-L\u00f6sung \u00fcber der \u00d6ffnung vorbereitet. An tragenden W\u00e4nden arbeiten wir ausschlie\u00dflich mit ausreichender statischer Analyse.' },
          { question: 'Wie sehen die Kanten der \u00d6ffnung aus?', answer: 'Diamantschneiden liefert gerade, saubere Kanten. Kein gebrochener Beton und keine gro\u00dfen Putzmengen \u2013 die \u00d6ffnung ist mit minimaler Nachbearbeitung bereit f\u00fcr den Tischlereinbau.' },
          { question: 'Gef\u00e4hrdet die \u00d6ffnungsherstellung den Rest des Geb\u00e4udes?', answer: 'Nicht mit dem richtigen Ansatz. Wir verwenden keine Schlagtechniken, sodass keine Vibrationen auf den Rest des Geb\u00e4udes \u00fcbertragen werden, und die \u00d6ffnung wird so positioniert, dass die Statik erhalten bleibt.' },
          { question: 'Wie lange dauert die Herstellung einer \u00d6ffnung normalerweise?', answer: 'Eine Standard-T\u00fcr\u00f6ffnung wird in der Regel an einem Arbeitstag hergestellt. Gr\u00f6\u00dfere \u00d6ffnungen und Deckeneingriffe werden nach Projektkomplexit\u00e4t geplant.' },
          { question: 'K\u00f6nnen Sie arbeiten, w\u00e4hrend Mieter im Geb\u00e4ude wohnen?', answer: 'Ja. Wir arbeiten mit staub- und l\u00e4rmarmen Techniken und sch\u00fctzen die Gemeinschaftsbereiche, sodass die Mieter ihre R\u00e4ume weiterhin normal nutzen k\u00f6nnen.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie eine neue \u00d6ffnung in einer Betonwand?',
        description: 'Senden Sie uns eine Zeichnung oder ein Foto der Wand \u2013 wir melden uns mit einer Ausf\u00fchrungseinsch\u00e4tzung, einem Zeitplan und einem Angebot.',
      },
    },
    'selektivno-rusenje-rijeka': {
      slug: 'selektivno-rusenje-rijeka',
      breadcrumb: 'Selektiver R\u00fcckbau Rijeka',
      meta: {
        title: 'Selektiver R\u00fcckbau Rijeka | Kontrollierter Betonabbruch \u2013 PDC',
        description:
          'Selektiver und kontrollierter Betonabbruch in Rijeka und Kvarner. Entfernung von Konstruktionsteilen ohne Risiko f\u00fcr den Rest des Geb\u00e4udes.',
      },
      hero: {
        badge: 'Selektiver R\u00fcckbau',
        h1: 'Selektiver R\u00fcckbau in Rijeka \u2013 kontrolliert, sicher, ohne unn\u00f6tige Sch\u00e4den',
        subtitle:
          'Entfernung gezielter Teile einer Betonkonstruktion ohne Gef\u00e4hrdung des restlichen Geb\u00e4udes. Die richtige L\u00f6sung f\u00fcr Sanierungen, Rekonstruktionen und anspruchsvolle Instandsetzungen.',
        ctaPrimary: 'Angebot anfordern',
        ctaSecondary: 'Jetzt anrufen',
        imageKey: 'diamondCutting',
        trustPoints: ['Kontrollierte Entfernung ohne Schl\u00e4ge', 'Erhaltung der Restkonstruktion', 'Weniger Abfall und weniger Nacharbeit'],
      },
      useCases: {
        title: 'Wann selektiver R\u00fcckbau ben\u00f6tigt wird',
        intro: 'Selektiver R\u00fcckbau ist der richtige Ansatz, wenn nur ein Teil der Konstruktion entfernt werden muss, ohne den Rest des Geb\u00e4udes zu besch\u00e4digen.',
        items: [
          { title: 'Entfernung von Trenn- und nichttragenden W\u00e4nden', description: 'Pr\u00e4zise Entfernung von Wandteilen beim Zusammenlegen von R\u00e4umen oder Umgestaltung des Grundrisses ohne Besch\u00e4digung benachbarter R\u00e4ume.' },
          { title: 'Teilweiser Decken- und Bodenabbruch', description: 'Kontrolliertes Durchbrechen von Deckenteilen f\u00fcr neue \u00d6ffnungen, Aufz\u00fcge, Treppen oder Reparatur von Installationen unter dem Boden.' },
          { title: 'Sanierung besch\u00e4digter Elemente', description: 'Entfernung nur des besch\u00e4digten Teils eines Betonelements (Tr\u00e4ger, St\u00fctze, Sturz) unter Beibehaltung und Wiedereinbindung des intakten Konstruktionsteils.' },
          { title: 'Sanierungen in bewohnten Geb\u00e4uden', description: 'R\u00fcckbau in Wohn- und Gewerbebauten, in denen Mieter oder Besch\u00e4ftigte w\u00e4hrend der Arbeiten weiterhin im Betrieb bleiben m\u00fcssen.' },
          { title: 'Vorbereitung f\u00fcr Erweiterungen und Rekonstruktionen', description: 'Gezieltes Entfernen von Teilen der bestehenden Konstruktion als Vorbereitung f\u00fcr neue Betonelemente, Stahlkonstruktionen oder neue Installationssysteme.' },
        ],
      },
      whyPrecise: {
        title: 'Warum kontrollierter R\u00fcckbau das Projekt sch\u00fctzt',
        intro: 'Brutaler Abbruch schafft mehr Probleme als er l\u00f6st \u2013 von gef\u00e4hrdeter Statik bis zu unn\u00f6tigem Abfall und Nacharbeit. Ein kontrollierter Ansatz sch\u00fctzt sowohl das Geb\u00e4ude als auch das Budget.',
        items: [
          { title: 'Erhaltung der statischen Integrit\u00e4t', description: 'Jeder Schnitt wird so geplant, dass Lasten nicht auf unbeabsichtigte Elemente \u00fcbertragen werden und keine Risse in den verbleibenden Konstruktionsteilen entstehen.' },
          { title: 'Kontrollierte, schlagfreie Ausf\u00fchrung', description: 'Eine Kombination aus Schneiden und Bohren entfernt genau das, was n\u00f6tig ist \u2013 keine Baggerschl\u00e4ge, keine unkontrollierten Durchbr\u00fcche, keine riskanten Vibrationen.' },
          { title: 'Weniger Abfall und weniger Reparaturkosten', description: 'Pr\u00e4zise Entfernung bedeutet weniger Bauschutt, weniger Installationssch\u00e4den und weniger zus\u00e4tzliche Reparaturen nach dem Abbruch.' },
          { title: 'Sicherheit f\u00fcr Menschen und Umgebung', description: 'Kontrollierter R\u00fcckbau erm\u00f6glicht Arbeiten in genutzten Geb\u00e4uden mit minimaler St\u00f6rung f\u00fcr Mieter und Personal.' },
        ],
      },
      benefits: {
        title: 'Warum Bauherren PDC f\u00fcr selektiven R\u00fcckbau w\u00e4hlen',
        items: [
          { title: 'Erfahrung unter anspruchsvollen Bedingungen', description: 'Mehr als ein Jahrzehnt Erfahrung im selektiven R\u00fcckbau in Rijeka und Kvarner \u2013 von kleinen Sanierungen bis zu gro\u00dfen Rekonstruktionen.' },
          { title: 'Kombination aus Schneiden und Bohren', description: 'Wir verwenden die gleiche Ausr\u00fcstung wie f\u00fcr das Schneiden und Diamantbohren, was eine kontrollierte Trennung pr\u00e4zise definierter Konstruktionsteile erm\u00f6glicht.' },
          { title: 'Koordination mit anderen Gewerken', description: 'Die Arbeiten werden so geplant, dass andere Gewerke auf der Baustelle nicht blockiert werden \u2013 Tischler, Installateure und Maurer k\u00f6nnen ihre Arbeit ohne unn\u00f6tiges Warten fortsetzen.' },
          { title: 'Schneller Einsatz und regionale Abdeckung', description: 'Wir decken Rijeka, Vi\u0161kovo, Kastav, Opatija, Crikvenica und Krk ab, mit schnellem Einsatz bei dringenden Sanierungen und Rekonstruktionen.' },
        ],
      },
      serviceArea: {
        title: 'Einsatzgebiet \u2013 Rijeka und Kvarner',
        intro: 'Wir f\u00fchren selektiven R\u00fcckbau in Rijeka und der gesamten Region Kvarner durch, sowohl in Wohn- als auch in Gewerbebauten.',
        cities: KVARNER_CITIES,
      },
      faq: {
        title: 'H\u00e4ufig gestellte Fragen zum selektiven R\u00fcckbau',
        items: [
          { question: 'Ist selektiver R\u00fcckbau sicher f\u00fcr den Rest des Geb\u00e4udes?', answer: 'Ja, vorausgesetzt, er wird mit kontrollierten Techniken und nach Analyse der statischen Rolle des entfernten Elements durchgef\u00fchrt. Genau das unterscheidet ihn vom herk\u00f6mmlichen Abbruch.' },
          { question: 'K\u00f6nnen Sie in einem genutzten Geb\u00e4ude arbeiten?', answer: 'Ja. Wir verwenden l\u00e4rmarme Techniken ohne Sto\u00dfvibrationen und organisieren die Arbeiten so, dass die St\u00f6rung f\u00fcr benachbarte R\u00e4ume minimal ist.' },
          { question: 'Umfasst die Leistung auch den Schuttabtransport?', answer: 'Nach Vereinbarung. Im Angebot kann festgelegt werden, ob der Schuttabtransport und die Entsorgung in der Leistung enthalten sind oder von einem anderen Auftragnehmer \u00fcbernommen werden.' },
          { question: 'Brauche ich einen Statiker vor dem R\u00fcckbau?', answer: 'Bei Eingriffen in die Tragkonstruktion \u2013 ja. Bei Bedarf k\u00f6nnen wir auf die Notwendigkeit einer statischen Analyse hinweisen und die Ausf\u00fchrung mit dem Planer oder der Bauleitung abstimmen.' },
          { question: 'Wie lange dauert selektiver R\u00fcckbau?', answer: 'Abh\u00e4ngig von Umfang und Komplexit\u00e4t. Kleinere Eingriffe werden in der Regel in ein bis zwei Tagen abgeschlossen, w\u00e4hrend gr\u00f6\u00dfere Rekonstruktionen in Phasen geplant werden.' },
        ],
      },
      finalCta: {
        title: 'Brauchen Sie kontrollierten R\u00fcckbau in Kvarner?',
        description: 'Beschreiben Sie, was entfernt werden muss und bis wann \u2013 wir melden uns mit einem Ausf\u00fchrungsvorschlag, einer Koordinationsplanung und einem Angebot.',
      },
    },
    ...polishingPages.de,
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
] as const;

export type LandingPageSlug = (typeof landingPageOrder)[number];
