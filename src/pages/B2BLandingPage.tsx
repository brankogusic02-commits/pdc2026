import { useLocation, Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowRight,
  Phone,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Gauge,
  Wrench,
  HardHat,
  Building2,
  ClipboardList,
} from 'lucide-react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/navigation/BottomNav';
import { FAQItem } from '../components/faq/FAQItem';
import { useLanguage } from '../i18n';
import { images } from '../assets/images';
import { useSeo } from '../hooks/useSeo';
import {
  b2bLandingPages,
  b2bLandingPageOrder,
  B2BLandingPageSlug,
} from './b2bLandingPagesData';
import { landingPages } from './landingPagesData';

const PHONE_NUMBER = '+385919451637';
const PHONE_DISPLAY = '+385 91 945 1637';

function isKnownSlug(slug: string | undefined): slug is B2BLandingPageSlug {
  return typeof slug === 'string' && (b2bLandingPageOrder as readonly string[]).includes(slug);
}

export function B2BLandingPage() {
  const location = useLocation();
  const slug = location.pathname.replace(/^\/+/, '').split('/')[0];
  const { t, language } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const validSlug = isKnownSlug(slug) ? slug : null;
  const content = b2bLandingPages[language][validSlug ?? b2bLandingPageOrder[0]];

  useSeo({
    title: content.meta.title,
    description: content.meta.description,
    canonicalPath: `/${content.slug}`,
  });

  if (!validSlug) {
    return <Navigate to="/" replace />;
  }

  const heroImage = images.services[content.hero.imageKey];
  const relatedConsumer = content.relatedConsumerSlug
    ? landingPages[language][content.relatedConsumerSlug]
    : undefined;

  const relatedB2B = b2bLandingPageOrder
    .filter((s) => s !== content.slug)
    .map((s) => b2bLandingPages[language][s]);

  return (
    <div className="min-h-screen bg-concrete-100 pb-16">
      <Header />

      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="container-pdc pt-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-graphite-500">
            <li>
              <Link to="/" className="transition-colors hover:text-graphite-900">
                {language === 'hr' ? 'Početna' : 'Home'}
              </Link>
            </li>
            <li aria-hidden="true" className="text-graphite-300">/</li>
            <li>
              <Link to="/#services" className="transition-colors hover:text-graphite-900">
                {t.nav.services}
              </Link>
            </li>
            <li aria-hidden="true" className="text-graphite-300">/</li>
            <li className="font-medium text-graphite-900">{content.breadcrumb}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="container-pdc py-12 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="animate-fade-in-up">
              <span className="eyebrow eyebrow-amber mb-5">
                <HardHat className="h-4 w-4" />
                {content.hero.badge}
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tightest text-graphite-950 sm:text-5xl md:text-6xl">
                {content.hero.h1}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite-600 md:text-xl">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#b2b-contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('b2b-contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-amber group"
                >
                  {content.hero.ctaPrimary}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="btn-ghost">
                  <Phone className="h-5 w-5 text-amber-700" />
                  {content.hero.ctaSecondary}
                </a>
              </div>

              <ul className="mt-9 grid gap-3 sm:grid-cols-3">
                {content.hero.trustPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 rounded-lg border border-graphite-200 bg-white px-3 py-2.5 text-sm text-graphite-700"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-fade-in-up [animation-delay:0.15s]">
              <div className="relative mx-auto max-w-md md:max-w-none">
                <div className="relative overflow-hidden rounded-2xl border border-graphite-200 shadow-card-hover">
                  <img
                    src={heroImage}
                    alt={content.hero.h1}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-4 rounded-xl border border-graphite-200 bg-white px-5 py-4 shadow-card md:left-auto md:-right-5">
                  <p className="font-display text-sm font-semibold text-graphite-950">
                    {language === 'hr' ? 'Za izvođače i investitore' : 'For contractors & investors'}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-graphite-500">
                    Rijeka · Kvarner · HR
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typical project scenarios */}
        <section className="border-y border-graphite-200 bg-concrete-50 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.scenarios.title}
              </h2>
              <p className="mt-5 text-lg text-graphite-600">{content.scenarios.intro}</p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-graphite-200 bg-graphite-200 md:grid-cols-2 lg:grid-cols-3">
              {content.scenarios.items.map((item) => (
                <div key={item.title} className="group bg-white p-7 transition-colors hover:bg-concrete-50">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-graphite-950 transition-colors group-hover:bg-amber-500">
                    <Wrench className="h-5 w-5 text-amber-400 transition-colors group-hover:text-graphite-950" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-graphite-950">{item.title}</h3>
                  <p className="leading-relaxed text-graphite-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why specialist execution matters */}
        <section className="bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.whySpecialist.title}
              </h2>
              <p className="mt-5 text-lg text-graphite-600">{content.whySpecialist.intro}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {content.whySpecialist.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-graphite-200 bg-white p-8 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-graphite-950">
                      <ShieldCheck className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="mb-2 font-display text-xl font-semibold text-graphite-950">{item.title}</h3>
                      <p className="leading-relaxed text-graphite-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why contractors choose PDC */}
        <section className="bg-blueprint py-20 text-white md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <span className="eyebrow mb-4 text-amber-400">
                <span className="kerf-bar !w-6" />
                PDC
              </span>
              <h2 className="text-3xl font-bold text-white md:text-4xl">{content.whyChoose.title}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {content.whyChoose.items.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500">
                      <Gauge className="h-5 w-5 text-graphite-950" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="leading-relaxed text-graphite-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cooperation / subcontractor block */}
        <section className="border-b border-graphite-200 bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="grid items-start gap-12 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <span className="eyebrow mb-4 text-graphite-700">
                  <ClipboardList className="h-4 w-4 text-amber-600" />
                  {language === 'hr' ? 'Kooperacija' : 'Cooperation'}
                </span>
                <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                  {content.cooperation.title}
                </h2>
                <p className="mt-5 text-lg text-graphite-600">{content.cooperation.intro}</p>
              </div>
              <div className="lg:col-span-2">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {content.cooperation.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-xl border border-graphite-200 bg-white p-5 shadow-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
                      <span className="leading-relaxed text-graphite-700">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Relevant site / project types */}
        <section className="border-b border-graphite-200 bg-concrete-50 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-10 max-w-3xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.siteTypes.title}
              </h2>
              <p className="mt-5 text-lg text-graphite-600">{content.siteTypes.intro}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.siteTypes.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-graphite-200 bg-white p-5 shadow-sm"
                >
                  <Building2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
                  <span className="font-medium text-graphite-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-graphite-200 bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.faq.title}
              </h2>
            </div>
            <div className="max-w-3xl space-y-3">
              {content.faq.items.map((item, index) => (
                <FAQItem
                  key={item.question}
                  item={item}
                  isActive={activeFaq === index}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="b2b-contact" className="bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-blueprint p-10 text-center shadow-card-hover md:p-14">
              <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
                {content.finalCta.title}
              </h2>
              <p className="mx-auto mt-4 mb-8 max-w-2xl text-lg text-graphite-200 md:text-xl">
                {content.finalCta.description}
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a href={`tel:${PHONE_NUMBER}`} className="btn-amber">
                  <Phone className="h-5 w-5" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href="mailto:info@pdc.hr?subject=Upit%20za%20kooperaciju%20%E2%80%93%20PDC"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition-all duration-200 hover:bg-white/10"
                >
                  <Mail className="h-5 w-5" />
                  info@pdc.hr
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Related B2B + consumer cross-link */}
        <section className="border-t border-graphite-200 bg-concrete-50 py-20">
          <div className="container-pdc">
            <h2 className="mb-8 font-display text-2xl font-bold text-graphite-950 md:text-3xl">
              {language === 'hr' ? 'Povezane specijalističke stranice' : 'Related specialist pages'}
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {relatedB2B.map((r) => (
                <Link
                  key={r.slug}
                  to={`/${r.slug}`}
                  className="group rounded-2xl border border-graphite-200 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <HardHat className="h-4 w-4 text-amber-600" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-graphite-500">
                      {language === 'hr' ? 'B2B usluga' : 'B2B service'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-graphite-950 transition-colors group-hover:text-graphite-700">
                    {r.breadcrumb}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-graphite-600">{r.hero.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-graphite-900">
                    {language === 'hr' ? 'Otvori' : 'Open'}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>

            {relatedConsumer && (
              <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-graphite-200 bg-white p-6 shadow-card md:flex-row md:items-center">
                <div>
                  <div className="mb-1 font-mono text-[11px] font-medium uppercase tracking-wider text-graphite-500">
                    {language === 'hr' ? 'Vezana osnovna usluga' : 'Related core service'}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-graphite-950">
                    {relatedConsumer.breadcrumb}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-graphite-600">{relatedConsumer.hero.subtitle}</p>
                </div>
                <Link to={`/usluge/${relatedConsumer.slug}`} className="btn-dark text-sm">
                  {language === 'hr' ? 'Otvori stranicu' : 'Open page'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <BottomNav />

      <footer className="bg-graphite-950 py-12 text-center text-sm text-graphite-400" role="contentinfo">
        <div className="container-pdc">
          © 2026 <span className="font-semibold text-white">PDC</span>. {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}
