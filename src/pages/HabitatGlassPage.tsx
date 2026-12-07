import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { Breadcrumb, Section, TickList } from './LandingParts';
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
      <section className="tone-hall pb-16 pt-6 md:pb-24 md:pt-12">
        <div className="wrap">
          <h1 className="display max-w-4xl text-[2rem] sm:text-5xl xl:text-[3.5rem]">{l.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-fg sm:text-xl">{o.subtitle}</p>
          <div className="mt-10 grid max-w-5xl gap-x-12 gap-y-5 border-t border-rule pt-8 text-fg-2 md:grid-cols-2">
            {o.intro.map((p: string) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </section>
      <Section tone="paper-2">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="display text-[1.75rem] sm:text-4xl lg:col-span-5">{l.offer}</h2>
          <TickList items={l.services} className="lg:col-span-7" />
        </div>
      </Section>
      <ContactSection source="partners/habitat-glass" title={l.cta} />
    </>
  );
}
