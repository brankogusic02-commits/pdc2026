import { useLanguage } from '../i18n';
import { b2bLandingPages, b2bLandingPageOrder, type B2BLandingPageSlug } from './b2bLandingPagesData';
import { landingPages } from './landingPagesData';
import { SectionHead } from '../ui/bits';
import { Breadcrumb, Chips, FaqSection, IMAGE_FOR, ItemList, LandingHero, LinkIndex, PIC_ALT, Section, SplitSection, TickList } from './LandingParts';
import type { PicName } from '../ui/Pic';

// Hero photo per page, so the same photo is not repeated across pages.
const HERO_PIC: Partial<Record<B2BLandingPageSlug, PicName>> = {
  'kooperanti-za-rezanje-betona': 'drill-setup',
  'industrijsko-rezanje-armiranog-betona': 'ws482',
  'rezanje-betonskih-ploca-i-temelja': 'cutting',
  'dijamantno-busenje-velikih-profila': 'dm400',
};
const SIDE_PIC: Partial<Record<B2BLandingPageSlug, PicName>> = {
  'kooperanti-za-rezanje-betona': 'lineup',
  'industrijsko-rezanje-armiranog-betona': 'blade',
  'rezanje-betonskih-ploca-i-temelja': 'saw-cart',
  'dijamantno-busenje-velikih-profila': 'drilling',
};
import { ContactSection } from './HomePage';

const OTHER = { hr: 'Ostale usluge za izvođače', en: 'More for contractors', de: 'Weitere Leistungen für Bauunternehmen' };

export function B2BLandingPage({ slug }: { slug: B2BLandingPageSlug }) {
  const { language } = useLanguage();
  const p = b2bLandingPages[language][slug];
  const heroPic: PicName = HERO_PIC[slug] ?? IMAGE_FOR[p.hero.imageKey];
  const sidePic: PicName = SIDE_PIC[slug] ?? (heroPic === 'ws482' ? 'opening' : 'ws482');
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
        fit={heroPic === 'dm400' ? 'contain' : undefined}
        alt={PIC_ALT[heroPic]?.[language] ?? p.hero.h1}
      />

      <Section>
        <SectionHead title={p.scenarios.title} lead={p.scenarios.intro} />
        <ItemList items={p.scenarios.items} />
      </Section>

      <Section tone="paper-2">
        <SectionHead title={p.whySpecialist.title} lead={p.whySpecialist.intro} />
        <ItemList items={p.whySpecialist.items} />
      </Section>

      <SplitSection title={p.whyChoose.title} items={p.whyChoose.items} pic={sidePic} alt={PIC_ALT[sidePic]?.[language] ?? p.whyChoose.title} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[1.75rem] sm:text-4xl lg:text-[2.5rem]">{p.cooperation.title}</h2>
            <p className="mt-5 text-fg-2">{p.cooperation.intro}</p>
          </div>
          <TickList items={p.cooperation.bullets} className="self-start lg:col-span-7" />
        </div>
      </Section>

      <Section tone="paper-2">
        <SectionHead title={p.siteTypes.title} lead={p.siteTypes.intro} />
        <Chips items={p.siteTypes.items} />
      </Section>

      <FaqSection title={p.faq.title} items={p.faq.items} />

      <ContactSection source={p.slug} title={p.finalCta.title} />

      <LinkIndex title={OTHER[language]} links={links} />
    </>
  );
}
