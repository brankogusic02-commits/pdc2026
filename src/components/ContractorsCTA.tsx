import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ArrowRight, HardHat, Building2, Wrench, KeyRound, ClipboardList } from 'lucide-react';
import { useLanguage } from '../i18n';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/motion';

type B2BLink = {
  slug: string;
  icon: typeof HardHat;
  hr: { title: string; description: string };
  en: { title: string; description: string };
};

const B2B_LINKS: B2BLink[] = [
  {
    slug: 'kooperanti-za-rezanje-betona',
    icon: HardHat,
    hr: { title: 'Kooperanti za rezanje betona', description: 'Specijalistički podizvođač za zahtjevne faze izvedbe.' },
    en: { title: 'Concrete cutting subcontractor', description: 'Specialist subcontractor for demanding execution phases.' },
  },
  {
    slug: 'industrijsko-rezanje-armiranog-betona',
    icon: Building2,
    hr: { title: 'Industrijsko rezanje', description: 'Kontrolirani zahvati u proizvodnim pogonima i halama.' },
    en: { title: 'Industrial cutting', description: 'Controlled interventions in production facilities and halls.' },
  },
  {
    slug: 'dijamantno-busenje-velikih-profila',
    icon: Wrench,
    hr: { title: 'Dijamantno bušenje velikih profila', description: 'Projektirani prolazi u armiranom betonu.' },
    en: { title: 'Large-diameter diamond drilling', description: 'Designed passages in reinforced concrete.' },
  },
  {
    slug: 'rezanje-betonskih-ploca-i-temelja',
    icon: ClipboardList,
    hr: { title: 'Rezanje ploča i temelja', description: 'Kontrolirani zahvati u nosivoj konstrukciji.' },
    en: { title: 'Slab and foundation cutting', description: 'Controlled interventions in load-bearing structures.' },
  },
  {
    slug: 'probijanje-okna-dizala',
    icon: KeyRound,
    hr: { title: 'Probijanje okna dizala', description: 'Izrada okna dizala u postojećim objektima.' },
    en: { title: 'Lift shaft opening', description: 'Creating lift shafts in existing buildings.' },
  },
];

export function ContractorsCTA() {
  const { language } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const heading = language === 'hr'
    ? 'Za izvođače, investitore i voditelje projekata'
    : 'For contractors, investors and project managers';
  const subheading = language === 'hr'
    ? 'PDC radi i kao specijalistički podizvođač za zahtjevne faze izvedbe, industrijske zahvate i tehnički osjetljive intervencije u armiranom betonu. Pogledajte stranice posvećene suradnji s izvođačima i investitorima.'
    : 'PDC also works as a specialist subcontractor for demanding execution phases, industrial interventions and technically sensitive work in reinforced concrete. Explore the pages dedicated to cooperation with contractors and investors.';
  const ctaLabel = language === 'hr' ? 'Otvori stranicu' : 'Open page';

  return (
    <section
      ref={ref}
      aria-label={heading}
      className="py-20 md:py-24 border-t border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 text-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-3xl mb-10"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/20 border border-[#E9B308]/40 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            <HardHat className="h-4 w-4 text-[#E9B308]" />
            <span className="text-sm font-medium text-[#E9B308]">
              {language === 'hr' ? 'B2B suradnja' : 'B2B cooperation'}
            </span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{heading}</h2>
          <p className="text-slate-300 text-lg leading-relaxed">{subheading}</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {B2B_LINKS.map(({ slug, icon: Icon, hr, en }) => {
            const copy = language === 'hr' ? hr : en;
            return (
              <motion.div key={slug} variants={staggerItem}>
                <Link
                  to={`/${slug}`}
                  className="group block bg-slate-800/60 rounded-2xl p-6 border border-slate-700 hover:bg-slate-800 hover:border-[#E9B308]/40 transition-all duration-300"
                >
                  <motion.div
                    className="w-10 h-10 bg-[#E9B308]/15 rounded-xl flex items-center justify-center mb-4"
                    whileHover={{ scale: 1.15, rotate: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Icon className="h-5 w-5 text-[#E9B308]" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#E9B308] transition-colors">
                    {copy.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{copy.description}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-white mt-4">
                    {ctaLabel}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
