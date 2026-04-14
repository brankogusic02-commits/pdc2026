import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

const ITEM_WIDTH = 400;
const ITEM_WIDTH_MOBILE = 280;
const GAP = 30;
const GAP_MOBILE = 15;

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

export function ScrollGallery() {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const totalDistance = (items.length - 1) * (ITEM_WIDTH + GAP);
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalDistance]);

  return (
    <section id="gallery">
      {/* Section header */}
      <div className="bg-gradient-to-b from-white to-slate-50 pt-20 pb-8">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
            <Camera className="h-4 w-4 text-[#E9B308]" />
            <span className="text-sm font-medium text-slate-700">{i18n.badge[language]}</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
            {i18n.sectionTitle[language]}
          </h2>
        </div>
      </div>

      {/* Scroll container - 300vh creates the scroll distance */}
      <div ref={containerRef} className="h-[300vh] relative">
        {/* Sticky wrapper keeps gallery centered while scrolling */}
        <div className="sticky top-0 h-screen w-[400px] max-sm:w-[280px] mx-auto flex items-center justify-start overflow-visible">
          <motion.div
            className="flex gap-[30px] max-sm:gap-[15px] will-change-transform"
            style={{ x }}
          >
            {items.map((item) => (
              <div
                key={`gallery-${item.id}`}
                className="flex-shrink-0 w-[400px] h-[500px] max-sm:w-[280px] max-sm:h-[350px] rounded-xl relative overflow-hidden bg-cover bg-center"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              >
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to bottom, transparent 60%, ${item.color})`,
                    mixBlendMode: 'multiply',
                  }}
                />
                {/* Content */}
                <div className="absolute bottom-8 left-8 z-10">
                  <span
                    className="text-sm font-mono block mb-2"
                    style={{ color: item.color }}
                  >
                    0{item.id}
                  </span>
                  <h3 className="text-[28px] font-semibold text-slate-50 mb-1">
                    {item.label[language]}
                  </h3>
                  <p className="text-sm text-slate-200/80">
                    {item.subtitle[language]}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* CTA below gallery */}
      <div className="bg-slate-50 py-12 text-center">
        <Link
          to="/galerija"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          <Camera className="h-4 w-4" />
          {i18n.viewAll[language]}
        </Link>
      </div>
    </section>
  );
}
