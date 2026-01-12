import React, { useState } from 'react';
import { FAQItem } from './FAQItem';
import { faqItems } from './faqData';

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 border-t border-slate-200">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">Frequently Asked Questions</h2>
          <p className="text-xl text-slate-600">Everything you need to know about our services</p>
        </div>
        <div className="space-y-4 max-w-3xl">
          {faqItems.map((item, index) => (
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