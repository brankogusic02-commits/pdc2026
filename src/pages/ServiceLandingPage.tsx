import { useParams } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { landingPages, landingPageOrder, type LandingPageSlug } from './landingPagesData';
import { POLISHING_GROUP } from './townPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SectionHead } from '../ui/bits';
import { Pic } from '../ui/Pic';
import { Breadcrumb, Chips, FaqSection, IMAGE_FOR, ItemList, LandingHero, LinkIndex, PIC_ALT, PLINTH_PICS, Section, SplitSection } from './LandingParts';
import type { PicName } from '../ui/Pic';

// Hero photo per page, so the same photo is not repeated across pages.
const HERO_PIC: Record<string, PicName> = {
  'rezanje-betona-rijeka': 'blade',
  'selektivno-rusenje-rijeka': 'saw-cart',
  'busenje-betona-rijeka': 'dm400',
  'dijamantno-busenje-rijeka': 'dm400',
  'husqvarna-superfloor-polirani-beton': 'sf-after',
  'brusenje-terasa-i-stepenica': 'grinder',
  'rezanje-i-busenje-betona-opatija': 'hero-wall',
  'rezanje-i-busenje-betona-krk': 'saw-cart',
  'rezanje-i-busenje-betona-crikvenica': 'blade',
  'rezanje-i-busenje-betona-viskovo': 'drilling',
  'rezanje-i-busenje-betona-kastav': 'opening',
  'rezanje-i-busenje-betona-novi-vinodolski': 'lineup',
  'rezanje-i-busenje-betona-matulji': 'drill-setup',
  'rezanje-i-busenje-betona-kostrena': 'hero-wall',
  'rezanje-i-busenje-betona-bakar': 'saw-cart',
  'rezanje-i-busenje-betona-gorski-kotar': 'drilling',
  'rezanje-i-busenje-betona-istra': 'blade',
};
// Second photo further down the page, different from the hero.
const SIDE_PIC: Record<string, PicName> = {
  'rezanje-betona-rijeka': 'opening',
  'izrada-otvora-rijeka': 'hero-wall',
  'busenje-betona-rijeka': 'drilling',
  'dijamantno-busenje-rijeka': 'drilling',
  'selektivno-rusenje-rijeka': 'lineup',
  'rezanje-i-busenje-betona-opatija': 'dm400',
  'rezanje-i-busenje-betona-krk': 'drilling',
  'rezanje-i-busenje-betona-crikvenica': 'opening',
  'rezanje-i-busenje-betona-viskovo': 'hero-wall',
  'rezanje-i-busenje-betona-kastav': 'saw-cart',
  'rezanje-i-busenje-betona-novi-vinodolski': 'drill-setup',
  'rezanje-i-busenje-betona-matulji': 'opening',
  'rezanje-i-busenje-betona-kostrena': 'dm400',
  'rezanje-i-busenje-betona-bakar': 'drilling',
  'rezanje-i-busenje-betona-gorski-kotar': 'lineup',
  'rezanje-i-busenje-betona-istra': 'opening',
};
import { ContactSection } from './HomePage';
import { GrindingPageBody, GrindingTeaser, GrindingUses } from './GrindingParts';
import { GRIND_TEASER } from '../content/crossSell';
import { TOWNS } from './townPagesData';

const GRIND_PREFIX = { hr: 'Brušenje i poliranje betona', en: 'Concrete grinding and polishing', de: 'Beton schleifen und polieren' };
const RIJEKA_LOC = { hr: 'u Rijeci', en: 'in Rijeka', de: 'in Rijeka' };
const FORM_NOTE = {
  hr: { title: 'Trebate i brušenje poda?', text: 'U polju „Što treba“ odaberite Brušenje / poliranje i upišite približnu kvadraturu. Fotografije poda pomažu da odmah predložimo izgled i postupak.' },
  en: { title: 'Need floor grinding too?', text: 'Under “What do you need” choose Grinding / polishing and add the approximate floor area. Photos of the floor help us propose a look and method straight away.' },
  de: { title: 'Auch Boden schleifen?', text: 'Wählen Sie bei „Was wird benötigt“ Schleifen / Polieren und geben Sie die ungefähre Fläche an. Fotos vom Boden helfen uns, gleich Optik und Verfahren vorzuschlagen.' },
};
import { NotFoundPage } from './NotFoundPage';
import { ClientProof } from '../ui/Reviews';

// The page whose job the client's photo shows.
const PROOF_SLUG = 'rezanje-betona-rijeka';

const RELATED = { hr: 'Povezane usluge', en: 'Related services', de: 'Verwandte Leistungen' };

export function ServiceLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();

  if (!slug || !(landingPageOrder as readonly string[]).includes(slug)) return <NotFoundPage />;
  const p = landingPages[language][slug as LandingPageSlug];

  const polishing = p.serviceGroup === POLISHING_GROUP;
  const heroPic: PicName = HERO_PIC[p.slug] ?? (polishing ? 'sf-hall' : IMAGE_FOR[p.hero.imageKey]);
  const sidePic: PicName = SIDE_PIC[p.slug] ?? 'lineup';
  const others = landingPageOrder.filter((s) => s !== p.slug).map((s) => landingPages[language][s]);
  // Same town first (e.g. grinding <-> cutting in Krk), then the same service in
  // other towns, then the main page of every other service.
  const sameTown = others.filter((o) => p.town && o.town === p.town);
  const sameGroup = others.filter((o) => p.serviceGroup && o.serviceGroup === p.serviceGroup && !sameTown.includes(o));
  const core = others.filter((o) => !sameTown.includes(o) && !sameGroup.includes(o) && !o.town && (!o.serviceGroup || o.isGroupPrimary || o.serviceGroup === POLISHING_GROUP));
  const related = [...sameTown, ...sameGroup, ...core];
  // Grinding section for cutting & drilling pages: the town's own text, or Rijeka's on the Rijeka pages.
  const grindKey = p.town ?? (p.slug.endsWith('-rijeka') ? 'rijeka' : undefined);
  const grindLoc = grindKey === 'rijeka' ? RIJEKA_LOC[language] : TOWNS.find((t) => t.slug === grindKey)?.copy[language].loc;
  const grindPage = `brusenje-i-poliranje-betona-${grindKey}`;
  const grind =
    !polishing && grindKey && GRIND_TEASER[grindKey]
      ? {
          title: `${GRIND_PREFIX[language]} ${grindLoc}`,
          text: GRIND_TEASER[grindKey][language],
          moreTo: `/usluge/${(landingPageOrder as readonly string[]).includes(grindPage) ? grindPage : 'brusenje-i-poliranje-betona-rijeka'}`,
        }
      : undefined;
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
        fit={heroPic === 'dm400' || heroPic === 'grinder' ? 'contain' : polishing ? 'cover' : p.hero.imageFit}
        alt={PIC_ALT[heroPic]?.[language] ?? p.hero.h1}
      />

      {polishing ? (
        <>
          <GrindingPageBody page={p} />
          <FaqSection title={p.faq.title} items={p.faq.items} />
        </>
      ) : (
        <>
          <Section>
            {/* Town pages open with a paragraph about that town instead of the generic intro. */}
            <SectionHead title={p.localIntro?.title ?? p.useCases.title} lead={p.localIntro?.text ?? p.useCases.intro} />
            <ItemList items={p.useCases.items} />
          </Section>

          {grind && (
            <>
              <GrindingTeaser title={grind.title} text={grind.text} moreTo={grind.moreTo} />
              <GrindingUses loc={grindLoc} townGrindTo={grind.moreTo} />
            </>
          )}

          {p.slug === PROOF_SLUG && <ClientProof />}

          {p.equipment && (
            <Section tone="ink">
              <SectionHead title={p.equipment.title} lead={p.equipment.intro} />
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12">
                {p.equipment.items.map((it) => {
                  const pic = IMAGE_FOR[it.imageKey];
                  const plinth = PLINTH_PICS.includes(pic);
                  return (
                    <figure key={it.caption}>
                      <div className={pic === 'grinder-heads' ? 'plinth-flat' : plinth ? 'plinth' : 'lit'}>
                        <Pic name={pic} alt={it.alt} sizes="(min-width: 640px) 45vw, 100vw" className={`aspect-[4/3] w-full ${plinth ? 'object-contain p-6' : 'object-cover'}`} />
                      </div>
                      <figcaption className="small mt-3 text-fg-2">{it.caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </Section>
          )}

          <Section tone="paper-2">
            <SectionHead title={p.whyPrecise.title} lead={p.whyPrecise.intro} />
            <ItemList items={p.whyPrecise.items} />
          </Section>

          <SplitSection title={p.benefits.title} items={p.benefits.items} pic={sidePic} alt={PIC_ALT[sidePic]?.[language] ?? p.benefits.title} />

          <Section>
            <SectionHead title={p.serviceArea.title} lead={p.serviceArea.intro} />
            <Chips items={p.serviceArea.cities} />
          </Section>

          <FaqSection title={p.faq.title} items={p.faq.items} tone="paper-2" />
        </>
      )}

      <ContactSection
        source={`usluge/${p.slug}`}
        title={p.finalCta.title}
        lead={p.town ? p.finalCta.description : undefined}
        note={grind ? FORM_NOTE[language] : undefined}
        reviewsWithoutPhoto={p.slug === PROOF_SLUG}
      />

      <LinkIndex
        title={RELATED[language]}
        links={[...related.map((r) => ({ to: `/usluge/${r.slug}`, label: r.breadcrumb })), ...relatedB2B.map((b) => ({ to: `/${b.slug}`, label: b.breadcrumb }))]}
      />
    </>
  );
}
