import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/navigation/BottomNav';
import { useLanguage } from '../i18n';
import { useSeo } from '../hooks/useSeo';

// Gallery page – photo gallery of PDC equipment and on-site work.
// Reuses the site's existing design system (same cards, typography, palette).

const PHONE_NUMBER = '+385919451637';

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

export function GalleryPage() {
  const { language, t } = useLanguage();

  useSeo({
    title:
      language === 'hr'
        ? 'Galerija – dijamantna oprema i izvedba | PDC'
        : 'Gallery – Diamond Equipment and Execution | PDC',
    description:
      language === 'hr'
        ? 'Galerija profesionalne opreme PDC-a i primjera izvedbe – dijamantno rezanje i bušenje te brušenje i poliranje betona (Husqvarna PG 5) u Rijeci i Kvarneru.'
        : 'Gallery of PDC professional equipment and work examples – diamond cutting and drilling plus concrete grinding and polishing (Husqvarna PG 5) in Rijeka and Kvarner.',
    canonicalPath: '/galerija',
  });

  return (
    <div className="min-h-screen pb-20 bg-white">
      <Header />

      <main>
        {/* Breadcrumb + back link */}
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <li>
              <Link to="/" className="hover:text-slate-900 transition-colors">
                {language === 'hr' ? 'Početna' : 'Home'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-900 font-medium">
              {language === 'hr' ? 'Galerija' : 'Gallery'}
            </li>
          </ol>
        </nav>

        {/* Hero header */}
        <section className="container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
              <Camera className="h-4 w-4 text-[#E9B308]" />
              <span className="text-sm font-medium text-slate-700">
                {language === 'hr' ? 'Galerija opreme i izvedbe' : 'Equipment and work gallery'}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              {language === 'hr'
                ? 'Dijamantna oprema i izvedba – uvid u naš rad'
                : 'Diamond equipment and execution – a look at our work'}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              {language === 'hr'
                ? 'Profesionalna oprema i primjeri izvedbe – dijamantno rezanje i bušenje armiranog betona te brušenje i poliranje betonskih podova. Svaki prikaz kratko opisuje što vidite i u kojoj se fazi rada primjenjuje.'
                : 'Professional equipment and examples of work – diamond cutting and drilling of reinforced concrete plus grinding and polishing of concrete floors. Each item briefly describes what you see and where it is used on site.'}
            </p>
          </div>
        </section>

        {/* Gallery grid */}
        <section className="py-10 md:py-16 border-y border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {gallery.map((item) => {
                const copy = language === 'hr' ? item.hr : item.en;
                return (
                  <figure
                    key={item.id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div
                      className={`relative overflow-hidden ${
                        item.fit === 'contain' ? 'bg-white p-6' : 'bg-slate-100'
                      } ${item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[3/2]'}`}
                    >
                      <img
                        src={item.src}
                        alt={copy.alt}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full ${
                          item.fit === 'contain' ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                    <figcaption className="p-6 md:p-8">
                      <h2 className="text-xl font-semibold text-slate-900 mb-2">
                        {copy.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed">{copy.description}</p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 md:p-14 text-center shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                {language === 'hr'
                  ? 'Trebate sličnu izvedbu na svom projektu?'
                  : 'Need similar execution on your project?'}
              </h2>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                {language === 'hr'
                  ? 'Javite nam opis zahvata ili pošaljite nacrt. Javljamo se s prijedlogom izvedbe i ponudom.'
                  : 'Send us a description or drawings. We respond with an execution proposal and quote.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="px-8 py-4 bg-[#E9B308] text-slate-900 font-semibold rounded-xl hover:bg-yellow-400 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                >
                  <Phone className="h-5 w-5" />
                  +385 91 945 1637
                </a>
                <Link
                  to="/#contact"
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="h-5 w-5" />
                  {t.contact.title}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />

      <footer className="py-12 border-t border-slate-200 bg-slate-50" role="contentinfo">
        <div className="container mx-auto px-4 text-center text-slate-600">
          © 2026 <span className="font-semibold text-slate-900">PDC</span>. {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}
