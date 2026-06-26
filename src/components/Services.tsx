import { ServiceAccordion } from './services/ServiceAccordion';
import { useLanguage } from '../i18n';

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-concrete-100 py-20 md:py-28">
      <div className="container-pdc">
        <div className="mb-14 max-w-3xl">
          <span className="eyebrow eyebrow-amber mb-4">
            <span className="kerf-bar !w-6" />
            {t.nav.services}
          </span>
          <h2 className="heading-kerf text-4xl font-bold text-graphite-950 md:text-5xl">{t.services.title}</h2>
          <p className="mt-5 text-lg text-graphite-600 md:text-xl">{t.services.subtitle}</p>
        </div>
        <ServiceAccordion />
      </div>
    </section>
  );
}