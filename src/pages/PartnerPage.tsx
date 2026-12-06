import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { PARTNER_SLUGS, type PartnerSlug } from '../lib/seo';
import { Pic, type PicName } from '../ui/Pic';
import { SectionHead } from '../ui/bits';
import { Breadcrumb, Section } from './LandingParts';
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
      <section className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="label inline-block bg-signal px-2 py-1 text-ink">{item.title}</p>
          <h1 className="display mt-6 text-5xl sm:text-6xl">{item.equipment.main}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-3">{item.equipment.mainDescription}</p>
        </div>
        <div className="lg:col-span-5">
          <Pic name={PIC[slug]} priority alt={item.equipment.main} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full object-cover" />
        </div>
      </section>
      <Section tone="paper-2">
        <div className="grid gap-12 lg:grid-cols-2">
          {[{ h: l.feat, items: item.features }, { h: l.acc, items: item.equipment.accessories }].map((b) => (
            <div key={b.h}>
              <h2 className="display-md text-3xl">{b.h}</h2>
              <ul className="mt-6 border-b border-ink">
                {b.items.map((x: string) => (
                  <li key={x} className="flex gap-3 border-t border-ink py-3.5">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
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
