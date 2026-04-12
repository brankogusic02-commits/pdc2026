import { ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '../i18n';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/motion';

const ICONS = [ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench];

type TrustItem = { title: string; description: string };

export function TrustStrip() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const trust = (t as unknown as {
    trust?: { title: string; subtitle: string; items: TrustItem[] };
  }).trust;

  if (!trust) return null;

  return (
    <section
      ref={ref}
      aria-label={trust.title}
      className="py-20 md:py-24 border-t border-slate-200 bg-slate-50/50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-2xl mb-12"
          variants={fadeInUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
            {trust.title}
          </h2>
          <p className="text-lg text-slate-600">{trust.subtitle}</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {trust.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm transition-all duration-300"
              >
                <motion.div
                  className="w-12 h-12 bg-[#E9B308]/10 rounded-xl flex items-center justify-center mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon className="h-6 w-6 text-[#E9B308]" />
                </motion.div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
