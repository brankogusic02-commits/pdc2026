import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { b2bLandingPages, b2bLandingPageOrder, type B2BLandingPageSlug } from './b2bLandingPagesData';
import { landingPages } from './landingPagesData';
import { SectionHead, FaqList, Arrow } from '../ui/bits';
import { Breadcrumb, Chips, IMAGE_FOR, ItemList, LandingHero, Section } from './LandingParts';
import { ContactSection } from './HomePage';

const OTHER = { hr: 'Ostale usluge za izvođače', en: 'More for contractors', de: 'Weitere Leistungen für Bauunternehmen' };

export function B2BLandingPage({ slug }: { slug: B2BLandingPageSlug }) {
  const { language } = useLanguage();
  const p = b2bLandingPages[language][slug];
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
        image={IMAGE_FOR[p.hero.imageKey]}
        alt={p.hero.h1}
      />

      <Section>
        <SectionHead num="01" title={p.scenarios.title} lead={p.scenarios.intro} />
        <ItemList items={p.scenarios.items} />
      </Section>

      <Section tone="paper-2">
        <SectionHead num="02" title={p.whySpecialist.title} lead={p.whySpecialist.intro} />
        <ItemList items={p.whySpecialist.items} />
      </Section>

      <Section tone="ink">
        <SectionHead dark num="03" title={p.whyChoose.title} />
        <ItemList dark items={p.whyChoose.items} />
      </Section>

      <Section>
        <SectionHead num="04" title={p.cooperation.title} lead={p.cooperation.intro} />
        <ul className="mt-10 border-b border-ink md:ml-[16.666%]">
          {p.cooperation.bullets.map((b) => (
            <li key={b} className="flex gap-3 border-t border-ink py-4 text-lg">
              <span className="mt-2.5 h-2 w-2 shrink-0 bg-signal" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper-2">
        <SectionHead num="05" title={p.siteTypes.title} lead={p.siteTypes.intro} />
        <Chips items={p.siteTypes.items} />
      </Section>

      <Section>
        <SectionHead num="06" title={p.faq.title} />
        <div className="mt-10 md:ml-[16.666%]">
          <FaqList items={p.faq.items} />
        </div>
      </Section>

      <ContactSection source={p.slug} title={p.finalCta.title} />

      <Section>
        <SectionHead title={OTHER[language]} />
        <ul className="mt-10 grid border-b border-ink md:ml-[16.666%] md:grid-cols-2 md:gap-x-10">
          {links.map((l) => (
            <li key={l.to} className="border-t border-ink">
              <Link to={l.to} className="group flex items-center justify-between py-4 text-lg font-semibold">
                {l.label}
                <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
