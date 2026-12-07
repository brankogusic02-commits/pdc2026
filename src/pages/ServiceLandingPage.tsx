import { useParams } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { landingPages, landingPageOrder, type LandingPageSlug } from './landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SectionHead, FaqBlock, Review } from '../ui/bits';
import { signForSlug } from '../ui/Signs';
import { Pic } from '../ui/Pic';
import { Breadcrumb, Chips, IMAGE_FOR, ItemList, LandingHero, PIC_ALT, Section, SignLinks } from './LandingParts';
import type { PicName } from '../ui/Pic';

// Hero photo per page, so the same photo is not repeated across pages.
const HERO_PIC: Record<string, PicName> = {
  'rezanje-betona-rijeka': 'blade',
  'selektivno-rusenje-rijeka': 'saw-cart',
  'busenje-betona-rijeka': 'dm400',
  'dijamantno-busenje-rijeka': 'dm400',
};
import { ContactSection } from './HomePage';
import { BeforeAfter, GrindingPageBody, TrainedBadge } from './GrindingParts';
import { SITE } from '../site';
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
        sign={signForSlug(p.slug)}
        fit={polishing ? 'cover' : heroPic === 'dm400' ? 'contain' : p.hero.imageFit}
        alt={PIC_ALT[heroPic]?.[language] ?? p.hero.h1}
        media={polishing ? <BeforeAfter fill /> : undefined}
        language={language}
      />

      {/* One real Google review right under the board. The grinding pages get the one about grinding. */}
      <div className={`wrap mt-3 grid gap-3 lg:grid-cols-12 ${polishing ? 'mb-10 md:mb-12' : ''}`}>
        <div className={polishing ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <Review review={SITE.reviews[polishing ? 0 : 1]} />
        </div>
        {polishing && (
          <div className="lg:col-span-5 [&>div]:h-full [&>div]:bg-white">
            <TrainedBadge />
          </div>
        )}
      </div>

      {polishing ? (
        <>
          <GrindingPageBody page={p} />
          <Section tone="paper-2">
            <FaqBlock title={p.faq.title} items={p.faq.items} />
          </Section>
        </>
      ) : (
        <>
      <Section>
        <SectionHead title={p.useCases.title} lead={p.useCases.intro} />
        <ItemList items={p.useCases.items} />
      </Section>

      {p.equipment && (
        <Section tone="paper-2">
          <SectionHead title={p.equipment.title} lead={p.equipment.intro} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {p.equipment.items.map((it) => (
              <figure key={it.caption}>
                <Pic name={IMAGE_FOR[it.imageKey]} alt={it.alt} sizes="(min-width: 640px) 40vw, 100vw" className="aspect-[4/3] w-full bg-paper object-contain p-4" />
                <figcaption className="small mt-2 text-ink-3">{it.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section tone={p.equipment ? 'paper' : 'paper-2'}>
        <SectionHead title={p.whyPrecise.title} lead={p.whyPrecise.intro} />
        <ItemList items={p.whyPrecise.items} />
      </Section>

      <Section tone="wash">
        <SectionHead title={p.benefits.title} />
        <ItemList items={p.benefits.items} />
      </Section>

      <Section tone="paper-2">
        <SectionHead sign="pin" title={p.serviceArea.title} lead={p.serviceArea.intro} />
        <Chips items={p.serviceArea.cities} />
      </Section>

      <Section>
        <FaqBlock title={p.faq.title} items={p.faq.items} />
      </Section>

        </>
      )}

      <ContactSection source={`usluge/${p.slug}`} title={p.finalCta.title} />

      <Section>
        <SectionHead title={RELATED[language]} />
        <SignLinks links={[...related.map((r) => ({ to: `/usluge/${r.slug}`, label: r.breadcrumb })), ...relatedB2B.map((b) => ({ to: `/${b.slug}`, label: b.breadcrumb }))]} />
      </Section>
    </>
  );
}
