import { useState } from 'react';
import { FAQItem } from './FAQItem';
import { useLanguage } from '../../i18n';

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <section className="border-t border-graphite-200 bg-concrete-100 py-20 md:py-28">
      <div className="container-pdc">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow eyebrow-amber mb-4">
            <span className="kerf-bar !w-6" />
            FAQ
          </span>
          <h2 className="heading-kerf text-4xl font-bold text-graphite-950 md:text-5xl">{t.faq.title}</h2>
          <p className="mt-5 text-lg text-graphite-600 md:text-xl">{t.faq.subtitle}</p>
        </div>
        <div className="max-w-3xl space-y-3">
          {t.faq.items.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isActive={activeIndex === index}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}