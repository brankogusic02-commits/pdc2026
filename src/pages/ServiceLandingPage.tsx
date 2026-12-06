import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { landingPages, landingPageOrder, type LandingPageSlug } from './landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SectionHead, FaqList, Arrow } from '../ui/bits';
import { Pic } from '../ui/Pic';
import { Breadcrumb, Chips, IMAGE_FOR, ItemList, LandingHero, PIC_ALT, Section } from './LandingParts';
import type { PicName } from '../ui/Pic';

// Hero photo per page, so the same photo is not repeated across pages.
const HERO_PIC: Record<string, PicName> = {
  'rezanje-betona-rijeka': 'blade',
  'selektivno-rusenje-rijeka': 'saw-cart',
  'busenje-betona-rijeka': 'dm400',
  'dijamantno-busenje-rijeka': 'dm400',
};
import { ContactSection } from './HomePage';
import { GrindingPageBody } from './GrindingParts';
import { NotFoundPage } from './NotFoundPage';

const RELATED = { hr: 'Povezane usluge', en: 'Related services', de: 'Verwandte Leistungen' };

export function ServiceLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();

  if (!slug || !(landingPageOrder as readonly string[]).includes(slug)) return <NotFoundPage />;
  const p = landingPages[language][slug as LandingPageSlug];

  const polishing = p.slug.startsWith('brusenje-i-poliranje-betona');
  const heroPic: PicName = polishing ? 'sf-hall' : HERO_PIC[p.slug] ?? IMAGE_FOR[p.hero.imageKey];
  const others = landingPageOrder.filter((s) => s !== p.slug).map((s) => landingPages[language][s]);
  const related = [
    ...others.filter((o) => p.serviceGroup && o.serviceGroup === p.serviceGroup),
    ...others.filter((o) => !(p.serviceGroup && o.serviceGroup === p.serviceGroup) && (!o.serviceGroup || o.isGroupPrimary)),
  ];
  const relatedB2B = b2bLandingPageOrder.map((s) => b2bLandingPages[language][s]).filter((b) => b.relatedConsumerSlug === p.slug);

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
        fit={polishing ? 'cover' : heroPic === 'dm400' ? 'contain' : p.hero.imageFit}
        alt={PIC_ALT[heroPic]?.[language] ?? p.hero.h1}
      />

      {polishing ? (
        <>
          <GrindingPageBody page={p} />
          <Section>
            <SectionHead num="05" title={p.faq.title} />
            <div className="mt-10 md:ml-[16.666%]">
              <FaqList items={p.faq.items} />
            </div>
          </Section>
        </>
      ) : (
        <>
      {p.equipment && (
        <Section tone="paper-2">
          <SectionHead title={p.equipment.title} lead={p.equipment.intro} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:ml-[16.666%]">
            {p.equipment.items.map((it) => (
              <figure key={it.caption}>
                <Pic name={IMAGE_FOR[it.imageKey]} alt={it.alt} sizes="(min-width: 640px) 40vw, 100vw" className="aspect-[4/3] w-full bg-paper-light object-contain p-4" />
                <figcaption className="mt-3 text-sm text-ink-3">{it.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <SectionHead num="01" title={p.useCases.title} lead={p.useCases.intro} />
        <ItemList items={p.useCases.items} />
      </Section>

      <Section tone="paper-2">
        <SectionHead num="02" title={p.whyPrecise.title} lead={p.whyPrecise.intro} />
        <ItemList items={p.whyPrecise.items} />
      </Section>

      <Section tone="ink">
        <SectionHead dark num="03" title={p.benefits.title} />
        <ItemList dark items={p.benefits.items} />
      </Section>

      <Section>
        <SectionHead num="04" title={p.serviceArea.title} lead={p.serviceArea.intro} />
        <Chips items={p.serviceArea.cities} />
      </Section>

      <Section>
        <SectionHead num="05" title={p.faq.title} />
        <div className="mt-10 md:ml-[16.666%]">
          <FaqList items={p.faq.items} />
        </div>
      </Section>

        </>
      )}

      <ContactSection num="06" source={`usluge/${p.slug}`} title={p.finalCta.title} />

      <Section>
        <SectionHead title={RELATED[language]} />
        <ul className="mt-10 grid border-b border-ink md:ml-[16.666%] md:grid-cols-2 md:gap-x-10">
          {[...related.map((r) => ({ to: `/usluge/${r.slug}`, label: r.breadcrumb })), ...relatedB2B.map((b) => ({ to: `/${b.slug}`, label: b.breadcrumb }))].map((l) => (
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
