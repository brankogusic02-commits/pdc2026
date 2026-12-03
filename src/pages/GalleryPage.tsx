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
};

const gallery: GalleryItem[] = [
  {
    id: 'equipment-lineup',
    src: '/images/gallery/bs-980110.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Profesionalna dijamantna oprema u punom sastavu',
      description:
        'Kompletan set dijamantne tehnike koji koristimo na gradilištima u Rijeci i Kvarneru – zidne pile, ručne rezačice i sustavi za dijamantno bušenje renomiranih proizvođača.',
      alt: 'Kompletan set profesionalne dijamantne opreme PDC-a u industrijskom prostoru',
    },
    en: {
      title: 'Full professional diamond equipment lineup',
      description:
        'Complete set of diamond tools we use on construction sites in Rijeka and Kvarner – wall saws, handheld cutters and diamond drilling systems from top manufacturers.',
      alt: 'Full set of PDC professional diamond equipment in an industrial space',
    },
  },
  {
    id: 'diamond-drilling-setup',
    src: '/images/gallery/gq-741228.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Priprema sustava za dijamantno bušenje',
      description:
        'Operater postavlja dijamantnu bušilicu prije bušenja velikih profila u armiranom betonu. Radimo s vodenim hlađenjem i aktivnom kontrolom momenta, prema projektnoj dokumentaciji.',
      alt: 'PDC operater priprema profesionalni sustav za dijamantno bušenje armiranog betona',
    },
    en: {
      title: 'Diamond drilling system setup',
      description:
        'Operator setting up the diamond drill before drilling large diameters in reinforced concrete. We work with water cooling and active torque control, per project documentation.',
      alt: 'PDC operator preparing a professional diamond drilling system for reinforced concrete',
    },
  },
  {
    id: 'floor-saw',
    src: '/images/gallery/rb-128844.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Mobilna podna pila na gradilištu',
      description:
        'Profesionalna podna pila za rezanje debljih betonskih ploča i industrijskih podova. Mobilni sustav za kontrolirane rezove u podzemnim garažama, halama i tehničkim prostorima.',
      alt: 'Operater sa profesionalnom podnom pilom u podzemnoj garaži',
    },
    en: {
      title: 'Mobile floor saw on site',
      description:
        'Professional floor saw for cutting thick concrete slabs and industrial floors. A mobile system for controlled cuts in underground garages, halls and technical spaces.',
      alt: 'Operator with a professional floor saw in an underground garage',
    },
  },
  {
    id: 'opening-result',
    src: '/images/gallery/ut-737323.jpg',
    aspect: 'portrait',
    hr: {
      title: 'Čisti otvor u armiranom betonu nakon dijamantnog rezanja',
      description:
        'Pravokutan otvor izveden dijamantnom zidnom pilom u armiranom betonu. Precizna izvedba bez udarnih vibracija i bez oštećenja okolne konstrukcije – spreman za ugradnju stolarije.',
      alt: 'Čist pravokutni otvor u armiranobetonskom zidu s dijamantnom zidnom pilom u pozadini',
    },
    en: {
      title: 'Clean opening in reinforced concrete after diamond cutting',
      description:
        'Rectangular opening executed with a diamond wall saw in reinforced concrete. Precise execution without impact vibrations or damage to the surrounding structure – ready for carpentry installation.',
      alt: 'Clean rectangular opening in a reinforced concrete wall with a diamond wall saw in the background',
    },
  },
  {
    id: 'wall-saw-track',
    src: '/images/gallery/yt-174526.jpg',
    aspect: 'landscape',
    hr: {
      title: 'Zidna pila na tračnom vodećem sustavu',
      description:
        'Postavljanje zidne pile na tračnicu prije rezanja armirane ploče. Tračni vodeći sustav omogućuje milimetarsku preciznost i potpuno ravne, čiste rezove u debelom betonu.',
      alt: 'Operater postavlja profesionalnu zidnu pilu na tračni vodeći sustav za rezanje betona',
    },
    en: {
      title: 'Wall saw on a track guide system',
      description:
        'Setting up the wall saw on its track before cutting a reinforced slab. The track guide system enables millimeter precision and perfectly straight, clean cuts in thick concrete.',
      alt: 'Operator setting up a professional wall saw on a track guide system for concrete cutting',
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
  hr: { title: 'Galerija', lead: 'Oprema kojom radimo i prizori s gradilišta.' },
  en: { title: 'Gallery', lead: 'The equipment we use and scenes from site.' },
  de: { title: 'Galerie', lead: 'Unsere Ausrüstung und Eindrücke von der Baustelle.' },
};

export function GalleryPage() {
  const { language } = useLanguage();
  const c = COPY[language];
  const lang = language === 'hr' ? 'hr' : 'en';
  return (
    <>
      <section className="py-16 md:py-24">
        <div className="wrap">
          <SectionHead as="h1" title={c.title} lead={c.lead} />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:ml-[16.666%] md:grid-cols-2">
            {gallery.map((g, i) => (
              <figure key={g.id} className={g.aspect === 'portrait' ? 'md:row-span-2' : ''}>
                <Pic
                  name={PIC[g.src]}
                  alt={g[lang].alt}
                  priority={i < 2}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className={`w-full ${g.fit === 'contain' ? 'aspect-[4/3] bg-paper-light object-contain p-6' : g.aspect === 'portrait' ? 'aspect-[4/5] object-cover' : 'aspect-[3/2] object-cover'}`}
                />
                <figcaption className="mt-4 border-t border-ink pt-3">
                  <span className="label text-ink-mute">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="mt-1 text-xl font-bold">{g[lang].title}</h2>
                  <p className="mt-1 text-ink-3">{g[lang].description}</p>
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
