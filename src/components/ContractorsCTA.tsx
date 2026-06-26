import { Link } from 'react-router-dom';
import { ArrowRight, HardHat, Building2, Wrench, KeyRound, ClipboardList } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

type B2BLink = {
  slug: string;
  icon: typeof HardHat;
  hr: { title: string; description: string };
  en: { title: string; description: string };
  de: { title: string; description: string };
};

const B2B_LINKS: B2BLink[] = [
  {
    slug: 'kooperanti-za-rezanje-betona',
    icon: HardHat,
    hr: { title: 'Kooperanti za rezanje betona', description: 'Specijalistički podizvođač za zahtjevne faze izvedbe.' },
    en: { title: 'Concrete cutting subcontractor', description: 'Specialist subcontractor for demanding execution phases.' },
    de: { title: 'Betonschneide-Subunternehmer', description: 'Spezialisierter Subunternehmer für anspruchsvolle Ausführungsphasen.' },
  },
  {
    slug: 'industrijsko-rezanje-armiranog-betona',
    icon: Building2,
    hr: { title: 'Industrijsko rezanje', description: 'Kontrolirani zahvati u proizvodnim pogonima i halama.' },
    en: { title: 'Industrial cutting', description: 'Controlled interventions in production facilities and halls.' },
    de: { title: 'Industrielles Schneiden', description: 'Kontrollierte Eingriffe in Produktionsstätten und Hallen.' },
  },
  {
    slug: 'dijamantno-busenje-velikih-profila',
    icon: Wrench,
    hr: { title: 'Dijamantno bušenje velikih profila', description: 'Projektirani prolazi u armiranom betonu.' },
    en: { title: 'Large-diameter diamond drilling', description: 'Designed passages in reinforced concrete.' },
    de: { title: 'Diamantbohren großer Profile', description: 'Projektierte Durchgänge in Stahlbeton.' },
  },
  {
    slug: 'rezanje-betonskih-ploca-i-temelja',
    icon: ClipboardList,
    hr: { title: 'Rezanje ploča i temelja', description: 'Kontrolirani zahvati u nosivoj konstrukciji.' },
    en: { title: 'Slab and foundation cutting', description: 'Controlled interventions in load-bearing structures.' },
    de: { title: 'Platten- und Fundamentschneiden', description: 'Kontrollierte Eingriffe in tragende Konstruktionen.' },
  },
  {
    slug: 'probijanje-okna-dizala',
    icon: KeyRound,
    hr: { title: 'Probijanje okna dizala', description: 'Izrada okna dizala u postojećim objektima.' },
    en: { title: 'Lift shaft opening', description: 'Creating lift shafts in existing buildings.' },
    de: { title: 'Aufzugsschacht-Öffnung', description: 'Erstellung von Aufzugsschächten in bestehenden Gebäuden.' },
  },
];

const i18n: Record<string, Record<Language, string>> = {
  heading: {
    hr: 'Za izvođače, investitore i voditelje projekata',
    en: 'For contractors, investors and project managers',
    de: 'Für Auftragnehmer, Investoren und Projektleiter',
  },
  subheading: {
    hr: 'PDC radi i kao specijalistički podizvođač za zahtjevne faze izvedbe, industrijske zahvate i tehnički osjetljive intervencije u armiranom betonu. Pogledajte stranice posvećene suradnji s izvođačima i investitorima.',
    en: 'PDC also works as a specialist subcontractor for demanding execution phases, industrial interventions and technically sensitive work in reinforced concrete. Explore the pages dedicated to cooperation with contractors and investors.',
    de: 'PDC arbeitet auch als spezialisierter Subunternehmer für anspruchsvolle Ausführungsphasen, industrielle Eingriffe und technisch sensible Arbeiten in Stahlbeton. Entdecken Sie die Seiten zur Zusammenarbeit mit Auftragnehmern und Investoren.',
  },
  badge: {
    hr: 'B2B suradnja',
    en: 'B2B cooperation',
    de: 'B2B-Zusammenarbeit',
  },
  ctaLabel: {
    hr: 'Otvori stranicu',
    en: 'Open page',
    de: 'Seite öffnen',
  },
};

export function ContractorsCTA() {
  const { language } = useLanguage();

  const heading = i18n.heading[language];
  const subheading = i18n.subheading[language];
  const ctaLabel = i18n.ctaLabel[language];

  return (
    <section
      aria-label={heading}
      className="bg-blueprint py-20 text-white md:py-28"
    >
      <div className="container-pdc">
        <div className="mb-12 max-w-3xl">
          <span className="eyebrow mb-4 text-amber-400">
            <HardHat className="h-4 w-4" />
            {i18n.badge[language]}
          </span>
          <h2 className="text-3xl font-bold text-white md:text-5xl">{heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-graphite-200">{subheading}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {B2B_LINKS.map(({ slug, icon: Icon, ...langs }) => {
            const copy = langs[language];
            return (
              <Link
                key={slug}
                to={`/${slug}`}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-amber-500/40 hover:bg-white/10"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-amber-400">
                  {copy.title}
                </h3>
                <p className="text-sm leading-relaxed text-graphite-300">{copy.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
