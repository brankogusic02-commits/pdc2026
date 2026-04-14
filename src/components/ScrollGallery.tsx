import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

interface GalleryItem {
  id: number;
  color: string;
  image: string;
  label: Record<Language, string>;
  subtitle: Record<Language, string>;
}

const items: GalleryItem[] = [
  {
    id: 1,
    color: '#E9B308',
    image: '/images/hero.jpg',
    label: { hr: 'PDC na terenu', en: 'PDC on site', de: 'PDC vor Ort' },
    subtitle: { hr: 'Profesionalno dijamantno rezanje', en: 'Professional diamond cutting', de: 'Professionelles Diamantschneiden' },
  },
  {
    id: 2,
    color: '#F97316',
    image: '/images/gallery/bs-980110.jpg',
    label: { hr: 'Dijamantna oprema', en: 'Diamond Equipment', de: 'Diamantausrüstung' },
    subtitle: { hr: 'Profesionalni set u punom sastavu', en: 'Full professional lineup', de: 'Professionelles Komplett-Set' },
  },
  {
    id: 3,
    color: '#64748B',
    image: '/images/gallery/gq-741228.jpg',
    label: { hr: 'Dijamantno bušenje', en: 'Diamond Drilling', de: 'Diamantbohren' },
    subtitle: { hr: 'Priprema sustava za velike profile', en: 'System setup for large diameters', de: 'Systemvorbereitung für große Profile' },
  },
  {
    id: 4,
    color: '#0369A1',
    image: '/images/gallery/rb-128844.jpg',
    label: { hr: 'Podna pila', en: 'Floor Saw', de: 'Bodensäge' },
    subtitle: { hr: 'Mobilni sustav na gradilištu', en: 'Mobile system on site', de: 'Mobiles System auf der Baustelle' },
  },
  {
    id: 5,
    color: '#1E293B',
    image: '/images/gallery/ut-737323.jpg',
    label: { hr: 'Precizni otvori', en: 'Precision Openings', de: 'Präzise Öffnungen' },
    subtitle: { hr: 'Čist rez u armiranom betonu', en: 'Clean cut in reinforced concrete', de: 'Sauberer Schnitt in Stahlbeton' },
  },
  {
    id: 6,
    color: '#334155',
    image: '/images/gallery/yt-174526.jpg',
    label: { hr: 'Zidna pila', en: 'Wall Saw', de: 'Wandsäge' },
    subtitle: { hr: 'Tračni vodeći sustav', en: 'Track guide system', de: 'Schienenführungssystem' },
  },
];

const i18n = {
  sectionTitle: { hr: 'Galerija', en: 'Gallery', de: 'Galerie' } as Record<Language, string>,
  badge: { hr: 'Naša oprema i izvedba', en: 'Our equipment & execution', de: 'Unsere Ausrüstung & Ausführung' } as Record<Language, string>,
  viewAll: { hr: 'Pogledaj cijelu galeriju', en: 'View full gallery', de: 'Vollständige Galerie ansehen' } as Record<Language, string>,
};

// Card dimensions
const CARD_W = 380;
const CARD_W_SM = 260;
const GAP = 20;
const GAP_SM = 12;

export function ScrollGallery() {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Total strip width minus one viewport worth of cards ≈ how far we need to translate
  const totalStrip = items.length * (CARD_W + GAP) - GAP;
  // We want the last card's right edge to align with the right edge of the viewport
  // so we translate by (totalStrip - 100vw). Using a large enough value here;
  // the CSS clamp on the sticky wrapper handles the actual viewport.
  const x = useTransform(scrollYProgress, [0, 1], [0, -(totalStrip - 300)]);

  return (
    <section id="gallery" className="overflow-hidden">
      {/* Section header - compact */}
      <div className="pt-16 md:pt-20 pb-6 md:pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-4">
          <Camera className="h-4 w-4 text-[#E9B308]" />
          <span className="text-sm font-medium text-slate-700">{i18n.badge[language]}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
          {i18n.sectionTitle[language]}
        </h2>
      </div>

      {/* Scroll-driven horizontal strip */}
      <div ref={containerRef} className="h-[160vh] md:h-[200vh] relative">
        <div className="sticky top-[10vh] md:top-[10vh] h-[60vh] md:h-[70vh] flex items-center overflow-visible">
          <motion.div
            className="flex pl-4 md:pl-12 will-change-transform"
            style={{
              x,
              gap: `${GAP}px`,
            }}
          >
            {items.map((item) => (
              <div
                key={`gallery-${item.id}`}
                className="flex-shrink-0 rounded-2xl relative overflow-hidden bg-cover bg-center"
                style={{
                  width: `clamp(${CARD_W_SM}px, 30vw, ${CARD_W}px)`,
                  height: 'clamp(260px, 45vh, 400px)',
                  backgroundImage: `url(${item.image})`,
                }}
              >
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to bottom, transparent 50%, ${item.color}dd)`,
                    mixBlendMode: 'multiply',
                  }}
                />
                {/* Content */}
                <div className="absolute bottom-5 left-5 md:bottom-7 md:left-7 z-10">
                  <span
                    className="text-xs font-mono block mb-1.5 opacity-80"
                    style={{ color: item.color }}
                  >
                    0{item.id}
                  </span>
                  <h3 className="text-lg md:text-2xl font-semibold text-slate-50 mb-0.5 leading-tight">
                    {item.label[language]}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-200/80">
                    {item.subtitle[language]}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CTA below gallery - compact */}
      <div className="py-8 md:py-10 text-center bg-slate-50/50">
        <Link
          to="/galerija"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300 shadow-md hover:shadow-lg text-sm"
        >
          <Camera className="h-4 w-4" />
          {i18n.viewAll[language]}
        </Link>
      </div>
    </section>
  );
}
