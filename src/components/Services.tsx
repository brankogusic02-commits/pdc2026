import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { ServiceAccordion } from './services/ServiceAccordion';
import { useLanguage } from '../i18n';
import { fadeInUp } from '../lib/motion';

export function Services() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="py-24 border-y border-slate-200" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-2xl mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">{t.services.title}</h2>
          <p className="text-xl text-slate-600">{t.services.subtitle}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ServiceAccordion />
        </motion.div>
      </div>
    </section>
  );
}
