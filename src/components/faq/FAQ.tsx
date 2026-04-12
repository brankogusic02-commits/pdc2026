import { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { FAQItem } from './FAQItem';
import { useLanguage } from '../../i18n';
import { fadeInUp } from '../../lib/motion';

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 border-t border-slate-200" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-2xl mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">{t.faq.title}</h2>
          <p className="text-xl text-slate-600">{t.faq.subtitle}</p>
        </motion.div>
        <div className="space-y-4 max-w-3xl">
          {t.faq.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: 0.15 + index * 0.06 }}
            >
              <FAQItem
                item={item}
                isActive={activeIndex === index}
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
