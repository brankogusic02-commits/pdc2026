import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { PARTNER_SLUGS, type PartnerSlug } from '../lib/seo';
import { Pic, type PicName } from '../ui/Pic';
import { SectionHead } from '../ui/bits';
import { Sign } from '../ui/Signs';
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
      <section className="on-blue wrap pt-3">
        <div className="board">
          <div className="board-in grid lg:grid-cols-12">
            <div className="px-4 pb-7 pt-5 sm:p-8 lg:col-span-7 lg:p-11">
              <p className="font-cond text-[19px] font-semibold leading-tight text-plava-pale sm:text-[22px]">{item.title}</p>
              <h1 className="display mt-3 text-[2.6rem] sm:text-6xl">{item.equipment.main}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">{item.equipment.mainDescription}</p>
            </div>
            <div className="border-t-[3px] border-white bg-plava-deep lg:col-span-5 lg:border-l-[3px] lg:border-t-0">
              <Pic name={PIC[slug]} priority alt={item.equipment.main} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {[{ h: l.feat, items: item.features }, { h: l.acc, items: item.equipment.accessories }].map((b) => (
            <div key={b.h}>
              <h2 className="display-md text-[2rem] sm:text-[2.5rem]">{b.h}</h2>
              <ul className="mt-5 border-b-[3px] border-ink">
                {b.items.map((x: string) => (
                  <li key={x} className="flex items-start gap-3 border-t-2 border-line py-3 first:border-t-[3px] first:border-ink">
                    <Sign kind="check" className="mt-0.5 h-6 w-6" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="paper-2">
        <SectionHead title={l.about} lead={item.description} />
      </Section>
      <ContactSection source={`partners/${slug}`} />
    </>
  );
}
