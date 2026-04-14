import { ServiceAccordion } from './services/ServiceAccordion';
import { useLanguage } from '../i18n';

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">{t.services.title}</h2>
          <p className="text-xl text-slate-600">{t.services.subtitle}</p>
        </div>
        <ServiceAccordion />
      </div>
    </section>
  );
}