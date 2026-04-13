import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/navigation/BottomNav';
import { useLanguage } from '../i18n';
import { useSeo } from '../hooks/useSeo';
import { AnimatedSection, StaggerGrid, StaggerItem } from '../lib/AnimatedSection';

// Gallery page – photo gallery of PDC equipment and on-site work.
// Reuses the site's existing design system (same cards, typography, palette).

const PHONE_NUMBER = '+385919451637';

type GalleryItem = {
  id: string;
  src: string;
  aspect: 'landscape' | 'portrait';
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
    de: {
      title: 'Professionelle Diamantausrüstung im Gesamtaufbau',
      description:
        'Kompletter Satz an Diamantwerkzeugen, die wir auf Baustellen in Rijeka und Kvarner einsetzen – Wandsägen, Handschneider und Diamantbohrsysteme namhafter Hersteller.',
      alt: 'Kompletter Satz professioneller PDC-Diamantausrüstung in einem Industrieraum',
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
    de: {
      title: 'Vorbereitung des Diamantbohrsystems',
      description:
        'Der Bediener richtet die Diamantbohrmaschine vor dem Bohren großer Durchmesser in Stahlbeton ein. Wir arbeiten mit Wasserkühlung und aktiver Drehmomentkontrolle gemäß Projektdokumentation.',
      alt: 'PDC-Bediener bereitet ein professionelles Diamantbohrsystem für Stahlbeton vor',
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
    de: {
      title: 'Mobile Bodensäge auf der Baustelle',
      description:
        'Professionelle Bodensäge zum Schneiden dicker Betonplatten und Industrieböden. Ein mobiles System für kontrollierte Schnitte in Tiefgaragen, Hallen und Technikräumen.',
      alt: 'Bediener mit einer professionellen Bodensäge in einer Tiefgarage',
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
    de: {
      title: 'Saubere Öffnung im Stahlbeton nach Diamantschnitt',
      description:
        'Rechteckige Öffnung mit einer Diamantwandsäge im Stahlbeton ausgeführt. Präzise Ausführung ohne Stoßvibrationen und ohne Beschädigung der umliegenden Konstruktion – bereit für den Einbau von Tischlerarbeiten.',
      alt: 'Saubere rechteckige Öffnung in einer Stahlbetonwand mit einer Diamantwandsäge im Hintergrund',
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
    de: {
      title: 'Wandsäge auf Schienenführungssystem',
      description:
        'Aufbau der Wandsäge auf der Schiene vor dem Schneiden einer bewehrten Platte. Das Schienenführungssystem ermöglicht millimetergenaue Präzision und perfekt gerade, saubere Schnitte in dickem Beton.',
      alt: 'Bediener richtet eine professionelle Wandsäge auf einem Schienenführungssystem zum Betonschneiden ein',
    },
  },
];

export function GalleryPage() {
  const { language, t } = useLanguage();

  useSeo({
    title:
      ({ hr: 'Galerija – dijamantna oprema i izvedba | PDC', en: 'Gallery – Diamond Equipment and Execution | PDC', de: 'Galerie – Diamantausrüstung und Ausführung | PDC' } as Record<string, string>)[language],
    description:
      ({ hr: 'Galerija profesionalne dijamantne opreme PDC-a i primjera izvedbe rezanja i bušenja armiranog betona u Rijeci i Kvarneru.', en: 'Gallery of PDC professional diamond equipment and examples of concrete cutting and drilling work in Rijeka and Kvarner.', de: 'Galerie der professionellen Diamantausrüstung von PDC und Beispiele für Betonschneid- und Bohrarbeiten in Rijeka und Kvarner.' } as Record<string, string>)[language],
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
                {({ hr: 'Početna', en: 'Home', de: 'Startseite' } as Record<string, string>)[language]}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-900 font-medium">
              {({ hr: 'Galerija', en: 'Gallery', de: 'Galerie' } as Record<string, string>)[language]}
            </li>
          </ol>
        </nav>

        {/* Hero header */}
        <section className="container mx-auto px-4 py-12 md:py-20">
          <AnimatedSection className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
              <Camera className="h-4 w-4 text-[#E9B308]" />
              <span className="text-sm font-medium text-slate-700">
                {({ hr: 'Galerija opreme i izvedbe', en: 'Equipment and work gallery', de: 'Galerie der Ausrüstung und Arbeiten' } as Record<string, string>)[language]}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              {({ hr: 'Dijamantna oprema i izvedba – uvid u naš rad', en: 'Diamond equipment and execution – a look at our work', de: 'Diamantausrüstung und Ausführung – ein Einblick in unsere Arbeit' } as Record<string, string>)[language]}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              {({ hr: 'Profesionalna oprema i primjeri izvedbe dijamantnog rezanja i bušenja armiranog betona. Svaki prikaz kratko opisuje što vidite i u kojoj se fazi rada primjenjuje.', en: 'Professional equipment and examples of diamond cutting and drilling work in reinforced concrete. Each item briefly describes what you see and where it is used on site.', de: 'Professionelle Ausrüstung und Beispiele für Diamantschneid- und Bohrarbeiten in Stahlbeton. Jeder Eintrag beschreibt kurz, was Sie sehen und in welcher Arbeitsphase es eingesetzt wird.' } as Record<string, string>)[language]}
            </p>
          </AnimatedSection>
        </section>

        {/* Gallery grid */}
        <section className="py-10 md:py-16 border-y border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <StaggerGrid className="grid md:grid-cols-2 gap-8 md:gap-10">
              {gallery.map((item) => {
                const copy = item[language as keyof Pick<GalleryItem, 'hr' | 'en' | 'de'>];
                return (
                  <StaggerItem key={item.id}>
                  <figure
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div
                      className={`relative overflow-hidden bg-slate-100 ${
                        item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[3/2]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={copy.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-6 md:p-8">
                      <h2 className="text-xl font-semibold text-slate-900 mb-2">
                        {copy.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed">{copy.description}</p>
                    </figcaption>
                  </figure>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <AnimatedSection direction="scale" className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 md:p-14 text-center shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                {({ hr: 'Trebate sličnu izvedbu na svom projektu?', en: 'Need similar execution on your project?', de: 'Benötigen Sie eine ähnliche Ausführung für Ihr Projekt?' } as Record<string, string>)[language]}
              </h2>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                {({ hr: 'Javite nam opis zahvata ili pošaljite nacrt. Javljamo se s prijedlogom izvedbe i ponudom.', en: 'Send us a description or drawings. We respond with an execution proposal and quote.', de: 'Senden Sie uns eine Beschreibung oder Zeichnungen. Wir antworten mit einem Ausführungsvorschlag und Angebot.' } as Record<string, string>)[language]}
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
            </AnimatedSection>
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
