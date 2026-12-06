import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { SectionHead } from '../ui/bits';
import { Sign } from '../ui/Signs';
import { Breadcrumb, Section } from './LandingParts';
import { ContactSection } from './HomePage';

const L = {
  hr: {
    title: 'PDC i Habitat Glass',
    offer: 'Što radimo zajedno',
    services: ['Otvori i prolazi u betonu za staklene stijene i fasade (PDC)', 'Staklene ograde bez okvira (Habitat Glass)', 'Fasadni sustavi s točkastim pričvršćenjem (Habitat Glass)', 'Aluminijski sustavi s prekinutim termičkim mostom (Habitat Glass)'],
    cta: 'Zatražite ponudu za otvore i ugradnju stakla',
  },
  en: {
    title: 'PDC and Habitat Glass',
    offer: 'What we do together',
    services: ['Openings and passages in concrete for glass walls and façades (PDC)', 'Frameless glass balustrades (Habitat Glass)', 'Point-fixed façade systems (Habitat Glass)', 'Thermally broken aluminium systems (Habitat Glass)'],
    cta: 'Ask for a quote for openings and glazing',
  },
  de: {
    title: 'PDC und Habitat Glass',
    offer: 'Was wir gemeinsam machen',
    services: ['Öffnungen und Durchbrüche im Beton für Glaswände und Fassaden (PDC)', 'Rahmenlose Glasgeländer (Habitat Glass)', 'Punktgehaltene Fassadensysteme (Habitat Glass)', 'Thermisch getrennte Aluminiumsysteme (Habitat Glass)'],
    cta: 'Angebot für Öffnungen und Verglasung anfragen',
  },
};

export function HabitatGlassPage() {
  const { language } = useLanguage();
  const o = partnerCopy[language].habitatGlass;
  const l = L[language];
  return (
    <>
      <Breadcrumb current="Habitat Glass" />
      <section className="wrap pb-14 pt-6 md:pb-20">
        <p className="tag bg-plava px-2.5 py-1.5 text-[17px] text-white">PDC × Habitat Glass</p>
        <h1 className="display mt-5 max-w-5xl text-[2.9rem] sm:text-7xl">{l.title}</h1>
        <p className="mt-5 max-w-2xl text-xl text-ink-3">{o.subtitle}</p>
        <div className="prose-pdc mt-8 grid max-w-5xl gap-6 text-lg leading-relaxed text-ink-3 md:grid-cols-2">
          {o.intro.map((p: string) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>
      <Section tone="paper-2">
        <SectionHead title={l.offer} />
        <ul className="mt-8 max-w-4xl border-b-[3px] border-ink">
          {l.services.map((s) => (
            <li key={s} className="flex items-start gap-3 border-t-[3px] border-ink py-3.5 text-lg">
              <Sign kind="check" className="mt-0.5 h-7 w-7" />
              {s}
            </li>
          ))}
        </ul>
      </Section>
      <ContactSection source="partners/habitat-glass" title={l.cta} />
    </>
  );
}
