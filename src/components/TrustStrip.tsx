import { ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench, Users, Ruler, ThumbsUp } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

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
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { rootMargin: '-80px', threshold: 0 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const trust = (t as unknown as {
    trust?: { title: string; subtitle: string; items: TrustItem[] };
  }).trust;

  if (!trust) return null;

  return (
    <section
      ref={ref}
      aria-label={trust.title}
      className="border-y border-graphite-200 bg-concrete-50 py-20 md:py-28"
    >
      <div className="container-pdc">
        {/* Animated counters — datasheet band */}
        <div className="mb-16 grid grid-cols-3 gap-4 rounded-2xl border border-graphite-200 bg-white px-4 py-8 shadow-card md:gap-8 md:px-10 md:py-10">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label.hr} className="text-center">
                <Icon className="mx-auto mb-2 h-6 w-6 text-amber-600 md:h-7 md:w-7" />
                <span className="block font-display text-3xl font-bold tracking-tightest text-graphite-950 md:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
                </span>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-graphite-500 md:text-xs">
                  {stat.label[language]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mb-12 max-w-2xl">
          <span className="eyebrow eyebrow-amber mb-4">
            <span className="kerf-bar !w-6" />
            PDC
          </span>
          <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">{trust.title}</h2>
          <p className="mt-5 text-lg text-graphite-600">{trust.subtitle}</p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-graphite-200 bg-graphite-200 md:grid-cols-2 lg:grid-cols-3">
          {trust.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={item.title}
                className="group bg-white p-7 transition-colors duration-300 hover:bg-concrete-50"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-graphite-950 transition-colors group-hover:bg-amber-500">
                  <Icon className="h-5 w-5 text-amber-400 transition-colors group-hover:text-graphite-950" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-graphite-950">{item.title}</h3>
                <p className="leading-relaxed text-graphite-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
