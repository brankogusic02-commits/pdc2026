import { useLanguage } from '../i18n';
import { b2bLandingPages, b2bLandingPageOrder, type B2BLandingPageSlug } from './b2bLandingPagesData';
import { landingPages } from './landingPagesData';
import { SectionHead, FaqBlock, Review } from '../ui/bits';
import { SITE } from '../site';
import { Sign, signForSlug } from '../ui/Signs';
import { Breadcrumb, Chips, IMAGE_FOR, ItemList, LandingHero, PIC_ALT, Section, SignLinks } from './LandingParts';
import type { PicName } from '../ui/Pic';

// Hero photo per page, so the same photo is not repeated across pages.
const HERO_PIC: Partial<Record<B2BLandingPageSlug, PicName>> = {
  'kooperanti-za-rezanje-betona': 'drill-setup',
  'industrijsko-rezanje-armiranog-betona': 'ws482',
  'rezanje-betonskih-ploca-i-temelja': 'cutting',
  'dijamantno-busenje-velikih-profila': 'dm400',
};
import { ContactSection } from './HomePage';

const OTHER = { hr: 'Ostale usluge za izvođače', en: 'More for contractors', de: 'Weitere Leistungen für Bauunternehmen' };

export function B2BLandingPage({ slug }: { slug: B2BLandingPageSlug }) {
  const { language } = useLanguage();
  const p = b2bLandingPages[language][slug];
  const heroPic: PicName = HERO_PIC[slug] ?? IMAGE_FOR[p.hero.imageKey];
  const lp = landingPages[language];

  const links = [
    ...b2bLandingPageOrder.filter((s) => s !== slug).map((s) => ({ to: `/${s}`, label: b2bLandingPages[language][s].breadcrumb })),
    ...(p.relatedConsumerSlug && p.relatedConsumerSlug in lp
      ? [{ to: `/usluge/${p.relatedConsumerSlug}`, label: lp[p.relatedConsumerSlug as keyof typeof lp].breadcrumb }]
      : []),
  ];

  return (
    <>
      <Breadcrumb current={p.breadcrumb} />
      <LandingHero
        badge={p.hero.badge}
        h1={p.hero.h1}
        subtitle={p.hero.subtitle}
        ctaPrimary={p.hero.ctaPrimary}
        ctaSecondary={p.hero.ctaSecondary}
        trustPoints={p.hero.trustPoints}
        image={heroPic}
        sign={signForSlug(slug)}
        fit={heroPic === 'dm400' ? 'contain' : undefined}
        alt={PIC_ALT[heroPic]?.[language] ?? p.hero.h1}
        language={language}
      />

      <div className="wrap mt-3">
        <Review review={SITE.reviews[1]} />
      </div>

      <Section>
        <SectionHead title={p.scenarios.title} lead={p.scenarios.intro} />
        <ItemList items={p.scenarios.items} />
      </Section>

      <Section tone="paper-2">
        <SectionHead title={p.whySpecialist.title} lead={p.whySpecialist.intro} />
        <ItemList items={p.whySpecialist.items} />
      </Section>

      <Section tone="ink">
        <SectionHead dark title={p.whyChoose.title} />
        <ItemList dark items={p.whyChoose.items} />
      </Section>

      <Section>
        <SectionHead title={p.cooperation.title} lead={p.cooperation.intro} />
        <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
          {p.cooperation.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 border-t-[3px] border-ink py-3.5 text-lg">
              <Sign kind="check" className="mt-0.5 h-7 w-7" />
              {b}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper-2">
        <SectionHead title={p.siteTypes.title} lead={p.siteTypes.intro} />
        <Chips items={p.siteTypes.items} />
      </Section>

      <Section>
        <FaqBlock title={p.faq.title} items={p.faq.items} />
      </Section>

      <ContactSection source={p.slug} title={p.finalCta.title} />

      <Section>
        <SectionHead title={OTHER[language]} />
        <SignLinks links={links} />
      </Section>
    </>
  );
}
