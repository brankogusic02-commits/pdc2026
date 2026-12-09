import { useLanguage } from '../i18n';
import { Pic, type PicName } from '../ui/Pic';
import { SectionHead } from '../ui/bits';
import { ContactSection } from './HomePage';

// Gallery: equipment and on-site work. Replace these with PDC's own job photos when available.

type GalleryItem = {
  id: string;
  src: string;
  aspect: 'landscape' | 'portrait';
  // 'cover' (default) fills the frame; 'contain' shows the whole image on a
  // white background – used for product shots photographed on white.
  fit?: 'cover' | 'contain';
  hr: {
    title: string;
    description: string;
    alt: string;
  };
  en: {
    title: string;
    description: string;
    alt: string;
  };
  de: {
    title: string;
    description: string;
    alt: string;
  };
};

const gallery: GalleryItem[] = [
  {
    id: 'equipment-lineup',
    src: '/images/gallery/bs-980110.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Dijamantna tehnika za beton',
      description:
        'Zidne pile, ručne rezačice i bušilice za dijamantno rezanje i bušenje betona. Ovom vrstom opreme radimo na gradilištima u Rijeci i na Kvarneru. Foto: Husqvarna.',
      alt: 'Zidne pile, ručne rezačice i bušilice za dijamantno rezanje betona',
    },
    en: {
      title: 'Diamond equipment for concrete',
      description:
        'Wall saws, handheld cutters and drills for diamond cutting and drilling of concrete. This is the kind of equipment we use on sites in Rijeka and Kvarner. Photo: Husqvarna.',
      alt: 'Wall saws, handheld cutters and drills for diamond concrete cutting',
    },
    de: {
      title: 'Diamanttechnik für Beton',
      description:
        'Wandsägen, Handtrennschleifer und Bohrgeräte zum Diamantschneiden und Kernbohren von Beton. Mit dieser Art von Ausrüstung arbeiten wir auf Baustellen in Rijeka und der Kvarner-Bucht. Foto: Husqvarna.',
      alt: 'Wandsägen, Handtrennschleifer und Bohrgeräte zum Diamantschneiden von Beton',
    },
  },
  {
    id: 'diamond-drilling-setup',
    src: '/images/gallery/gq-741228.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Dijamantna bušilica na stalku',
      description:
        'Bušilica se pričvrsti na stalak, pa rupa ide ravno i točno na mjesto. Bušimo do Ø 160 mm, uz vodeno hlađenje. Foto: proizvođač opreme.',
      alt: 'Dijamantna bušilica na stalku za bušenje armiranog betona',
    },
    en: {
      title: 'Stand-mounted diamond drill',
      description:
        'The drill is fixed to a stand so the hole runs straight and exactly where it should. We drill up to Ø 160 mm, with water cooling. Photo: equipment manufacturer.',
      alt: 'Stand-mounted diamond drill for reinforced concrete',
    },
    de: {
      title: 'Kernbohrgerät im Bohrständer',
      description:
        'Das Bohrgerät wird am Ständer befestigt, damit die Bohrung gerade und genau an der richtigen Stelle sitzt. Wir bohren bis Ø 160 mm, wassergekühlt. Foto: Gerätehersteller.',
      alt: 'Kernbohrgerät im Bohrständer zum Bohren von Stahlbeton',
    },
  },
  {
    id: 'floor-saw',
    src: '/images/gallery/rb-128844.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Podna pila za betonske ploče',
      description:
        'Podna pila reže betonske ploče i podove odozgo, npr. za kanale i dilatacije u garažama i halama. Foto: Husqvarna.',
      alt: 'Podna pila za rezanje betonskog poda u garaži',
    },
    en: {
      title: 'Floor saw for concrete slabs',
      description:
        'A floor saw cuts slabs and floors from above, for example trenches and joints in garages and halls. Photo: Husqvarna.',
      alt: 'Floor saw cutting a concrete floor in a garage',
    },
    de: {
      title: 'Fugenschneider für Betonplatten',
      description:
        'Der Fugenschneider schneidet Betonplatten und Böden von oben, zum Beispiel für Kanäle und Dehnungsfugen in Garagen und Hallen. Foto: Husqvarna.',
      alt: 'Fugenschneider beim Schneiden eines Betonbodens in einer Garage',
    },
  },
  {
    id: 'opening-result',
    src: '/images/gallery/ut-737323.jpg',
    aspect: 'portrait',
    hr: {
      title: 'Otvor izrezan zidnom pilom',
      description:
        'Ovako izgleda otvor izrezan dijamantnom zidnom pilom: ravni rubovi, bez udaraca u ostatak zida, spreman za ugradnju stolarije. Foto: Husqvarna.',
      alt: 'Čist pravokutni otvor u armiranobetonskom zidu s dijamantnom zidnom pilom u pozadini',
    },
    en: {
      title: 'Opening cut with a wall saw',
      description:
        'This is what an opening cut with a diamond wall saw looks like: straight edges, no impact on the rest of the wall, ready for the frame. Photo: Husqvarna.',
      alt: 'Clean rectangular opening in a reinforced concrete wall with a diamond wall saw in the background',
    },
    de: {
      title: 'Mit der Wandsäge geschnittene Öffnung',
      description:
        'So sieht eine mit der Diamant-Wandsäge geschnittene Öffnung aus: gerade Kanten, keine Schläge in die übrige Wand, bereit für den Einbau von Türen oder Fenstern. Foto: Husqvarna.',
      alt: 'Saubere rechteckige Öffnung in einer Stahlbetonwand, im Hintergrund die Diamant-Wandsäge',
    },
  },
  {
    id: 'wall-saw-track',
    src: '/images/gallery/yt-174526.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Zidna pila na tračnici',
      description:
        'Pila se vodi po tračnici pričvršćenoj na zid, pa je rez ravan. Režemo do 730 mm debljine, u više prolaza. Foto: Husqvarna.',
      alt: 'Zidna pila na tračnici za rezanje betona',
    },
    en: {
      title: 'Wall saw on a track',
      description:
        'The saw runs on a track fixed to the wall, so the cut is straight. We cut up to 730 mm thick, in several passes. Photo: Husqvarna.',
      alt: 'Wall saw on a track for concrete cutting',
    },
    de: {
      title: 'Wandsäge auf der Schiene',
      description:
        'Die Säge läuft auf einer an der Wand befestigten Schiene, der Schnitt wird gerade. Wir schneiden bis 730 mm Stärke, in mehreren Durchgängen. Foto: Husqvarna.',
      alt: 'Wandsäge auf der Schiene zum Betonschneiden',
    },
  },
  {
    id: 'pg5-grinder',
    src: '/images/husqvarna-pg5.png',
    aspect: 'portrait',
    fit: 'contain',
    hr: {
      title: 'Husqvarna PG 5 – planetarna brusilica za beton',
      description:
        'Profesionalna planetarna brusilica kojom brusimo i poliramo betonske podove u stanovima, garažama te poslovnim i industrijskim prostorima. Pokriva veće površine brzo i daje ravnomjeran, ravan rezultat.',
      alt: 'Husqvarna PG 5 planetarna brusilica za brušenje i poliranje betona',
    },
    en: {
      title: 'Husqvarna PG 5 – planetary concrete grinder',
      description:
        'Professional planetary grinder we use to grind and polish concrete floors in apartments, garages, commercial and industrial spaces. It covers larger areas quickly with an even, flat result.',
      alt: 'Husqvarna PG 5 planetary grinder for concrete grinding and polishing',
    },
    de: {
      title: 'Husqvarna PG 5 – Planetenschleifer für Beton',
      description:
        'Professioneller Planetenschleifer, mit dem wir Betonböden in Wohnungen, Garagen sowie Gewerbe- und Industrieräumen schleifen und polieren. Er bearbeitet größere Flächen schnell und liefert ein gleichmäßiges, ebenes Ergebnis.',
      alt: 'Husqvarna PG 5 Planetenschleifer zum Schleifen und Polieren von Beton',
    },
  },
  {
    id: 'pg5-heads',
    src: '/images/husqvarna-pg5-heads.png',
    aspect: 'landscape',
    fit: 'contain',
    hr: {
      title: 'Brusne glave i sustav za usisavanje prašine',
      description:
        'Tri rotirajuće brusne glave i zaštitni vijenac spojen na industrijski usisavač. Prašina se skuplja na izvoru, pa brušenje izvodimo praktički bez prašine – idealno za useljene prostore.',
      alt: 'Brusne glave i zaštitni vijenac za usisavanje prašine na Husqvarna PG 5',
    },
    en: {
      title: 'Grinding heads and dust-extraction system',
      description:
        'Three rotating grinding heads and a protective skirt connected to an industrial vacuum. Dust is captured at the source, so grinding is practically dust-free – ideal for occupied spaces.',
      alt: 'Grinding heads and dust-extraction skirt on the Husqvarna PG 5',
    },
    de: {
      title: 'Schleifköpfe und Staubabsaugung',
      description:
        'Drei rotierende Schleifköpfe und eine Schutzmanschette, die an einen Industriesauger angeschlossen ist. Der Staub wird an der Quelle erfasst, das Schleifen erfolgt praktisch staubfrei – ideal für bewohnte Räume.',
      alt: 'Schleifköpfe und Absaugmanschette am Husqvarna PG 5',
    },
  },
];

const PIC: Record<string, PicName> = {
  '/images/gallery/bs-980110.jpg': 'lineup',
  '/images/gallery/gq-741228.jpg': 'drill-setup',
  '/images/gallery/rb-128844.jpg': 'saw-cart',
  '/images/gallery/ut-737323.jpg': 'hero-wall',
  '/images/gallery/yt-174526.jpg': 'blade',
  '/images/husqvarna-pg5.png': 'grinder',
  '/images/husqvarna-pg5-heads.png': 'grinder-heads',
};

const COPY = {
  hr: { title: 'Oprema', lead: 'Strojevi i alat kojima režemo, bušimo i brusimo beton. Fotografije su od proizvođača opreme, ne s naših gradilišta.' },
  en: { title: 'Equipment', lead: 'The machines and tools we use to cut, drill and grind concrete. Photos are from the equipment makers, not from our sites.' },
  de: { title: 'Ausrüstung', lead: 'Maschinen und Werkzeuge, mit denen wir Beton schneiden, bohren und schleifen. Die Fotos stammen von den Herstellern, nicht von unseren Baustellen.' },
};

export function GalleryPage() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <>
      <section className="tone-hall pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="wrap">
          <SectionHead as="h1" title={c.title} lead={c.lead} />
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-16">
            {gallery.map((g, i) => (
              <figure key={g.id} className={g.aspect === 'portrait' ? 'md:row-span-2' : ''}>
                <div className={PIC[g.src] === 'grinder-heads' ? 'plinth-flat' : g.fit === 'contain' ? 'plinth' : 'lit'}>
                  <Pic
                    name={PIC[g.src]}
                    alt={g[language].alt}
                    priority={i < 2}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className={`w-full ${g.fit === 'contain' ? 'aspect-[4/3] object-contain p-8' : g.aspect === 'portrait' ? 'aspect-[4/5] object-cover' : 'aspect-[3/2] object-cover'}`}
                  />
                </div>
                <figcaption className="mt-5">
                  <h2 className="display-md text-xl">{g[language].title}</h2>
                  <p className="mt-2 text-fg-2">{g[language].description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <ContactSection source="galerija" />
    </>
  );
}
