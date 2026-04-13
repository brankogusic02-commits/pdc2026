import { ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench, Users, Ruler, ThumbsUp } from 'lucide-react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/motion';

const ICONS = [ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench];

interface CounterStat {
  value: number;
  suffix: string;
  icon: typeof Users;
  label: Record<Language, string>;
}

const STATS: CounterStat[] = [
  {
    value: 880,
    suffix: '+',
    icon: Users,
    label: { hr: 'Zadovoljnih klijenata', en: 'Satisfied clients', de: 'Zufriedene Kunden' },
  },
  {
    value: 4800,
    suffix: '+',
    icon: Ruler,
    label: { hr: 'Metara izrezanih', en: 'Meters cut', de: 'Meter geschnitten' },
  },
  {
    value: 200,
    suffix: '+',
    icon: ThumbsUp,
    label: { hr: 'Uspješnih projekata', en: 'Successful projects', de: 'Erfolgreiche Projekte' },
  },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return <>{display.toLocaleString()}{suffix}</>;
}

type TrustItem = { title: string; description: string };

export function TrustStrip() {
  const { t, language } = useLanguage();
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

        {/* Animated counters */}
        <motion.div
          className="grid grid-cols-3 gap-4 md:gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label.hr} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Icon className="h-6 w-6 md:h-7 md:w-7 text-[#E9B308]" />
                  <span className="text-3xl md:text-5xl font-bold text-slate-900">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
                  </span>
                </div>
                <p className="text-sm md:text-base text-slate-600 font-medium">{stat.label[language]}</p>
              </div>
            );
          })}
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
