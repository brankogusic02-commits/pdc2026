import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { PARTNER_SLUGS, type PartnerSlug } from '../lib/seo';
import type { PicName } from '../ui/Pic';
import { SectionHead } from '../ui/bits';
import { Breadcrumb, PageHero, Section, TickList } from './LandingParts';
import { ContactSection } from './HomePage';

const PIC: Record<PartnerSlug, PicName> = { husqvarna: 'ws482', 'atlas-copco': 'qes40', hilti: 'hilti' };
const L = {
  hr: { acc: 'Pribor i oprema', feat: 'Karakteristike', about: 'O proizvođaču' },
  en: { acc: 'Accessories', feat: 'Features', about: 'About the manufacturer' },
  de: { acc: 'Zubehör', feat: 'Merkmale', about: 'Über den Hersteller' },
};

export function PartnerPage({ slug }: { slug: PartnerSlug }) {
  const { language, t } = useLanguage();
  const key = PARTNER_SLUGS[slug] as 'husqvarna' | 'hilti' | 'atlasCopco';
  const base = t.partners.items[key];
  const o = partnerCopy[language][key];
  const item = { ...base, description: o.description, features: o.features, equipment: { ...base.equipment, mainDescription: o.mainDescription, accessories: o.accessories } };
  const l = L[language];
  return (
    <>
      <Breadcrumb current={item.title} />
      <PageHero
        badge={item.title}
        image={PIC[slug]}
        alt={item.equipment.main}
        title={<h1 className="display text-[2rem] sm:text-5xl xl:text-[3.25rem]">{item.equipment.main}</h1>}
        sub={<p className="mt-5 max-w-2xl text-fg-2 sm:text-lg">{item.equipment.mainDescription}</p>}
      />
      <Section tone="paper-2">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {[{ h: l.feat, items: item.features }, { h: l.acc, items: item.equipment.accessories }].map((b) => (
            <div key={b.h}>
              <h2 className="display-md text-2xl sm:text-3xl">{b.h}</h2>
              <TickList items={b.items as string[]} className="mt-6" />
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHead title={l.about} lead={item.description} />
      </Section>
      <ContactSection source={`partners/${slug}`} />
    </>
  );
}
