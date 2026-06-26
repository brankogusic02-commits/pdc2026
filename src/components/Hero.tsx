import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { images } from '../assets/images';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

const specs: { value: string; unit: string; label: Record<Language, string> }[] = [
  { value: 'Ø 32–202', unit: 'mm', label: { hr: 'bušenje', en: 'drilling', de: 'Bohren' } },
  { value: '700', unit: 'mm', label: { hr: 'dubina reza', en: 'cut depth', de: 'Schnitttiefe' } },
  { value: '24–48', unit: 'h', label: { hr: 'izlazak na teren', en: 'on-site response', de: 'Vor-Ort-Einsatz' } },
];

export function Hero() {
  const { t, language } = useLanguage();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-blueprint text-white">
      {/* Amber glow accent */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="container-pdc relative py-16 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="animate-fade-in-up">
            <span className="eyebrow eyebrow-amber">
              <span className="kerf-bar !w-6" />
              {t.hero.badge}
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tightest text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]">
              {t.hero.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite-200 md:text-xl">
              {t.hero.description}
            </p>

            {/* Technical spec tags — pulled from real capabilities */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {specs.map((s) => (
                <span key={s.label.en} className="spec-tag spec-tag-dark">
                  <span className="text-amber-400">{s.value}</span>
                  <span className="text-graphite-300">{s.unit}</span>
                  <span className="ml-1 text-graphite-400">· {s.label[language]}</span>
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="btn-amber group">
                {t.hero.cta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+385919451637"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition-all duration-200 hover:bg-white/10"
              >
                <Phone className="h-5 w-5 text-amber-400" />
                {t.contact.callUs.replace(' →', '')}
              </a>
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="inline-flex items-center justify-center gap-2 px-2 py-3.5 font-medium text-graphite-200 transition-colors hover:text-white"
              >
                {t.hero.secondary}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="animate-fade-in-up [animation-delay:0.15s]">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={images.hero}
                  alt="Dijamantno rezanje betona na gradilištu"
                  className="aspect-[4/5] w-full object-cover sm:aspect-square"
                  loading="eager"
                />
              </div>

              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-graphite-200 bg-white px-5 py-4 text-graphite-900 shadow-card md:left-auto md:-right-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15">
                  <ShieldCheck className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight">{t.hero.certified}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-graphite-500">
                    {t.hero.standards}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
