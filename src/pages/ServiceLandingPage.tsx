import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Gauge,
  Wrench,
  HardHat,
} from 'lucide-react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/navigation/BottomNav';
import { FAQItem } from '../components/faq/FAQItem';
import { Contact } from '../components/Contact';
import { useLanguage } from '../i18n';
import { images } from '../assets/images';
import { useSeo } from '../hooks/useSeo';
import { useState } from 'react';
import { landingPages, landingPageOrder, LandingPageSlug } from './landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';

const PHONE_NUMBER = '+385919451637';
const PHONE_DISPLAY = '+385 91 945 1637';

function isKnownSlug(slug: string | undefined): slug is LandingPageSlug {
  return typeof slug === 'string' && (landingPageOrder as readonly string[]).includes(slug);
}

export function ServiceLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, language } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const validSlug = isKnownSlug(slug) ? slug : null;
  const content = landingPages[language][validSlug ?? landingPageOrder[0]];

  useSeo({
    title: content.meta.title,
    description: content.meta.description,
    canonicalPath: `/usluge/${content.slug}`,
  });

  if (!validSlug) {
    return <Navigate to="/" replace />;
  }

  const heroImage = images.services[content.hero.imageKey];
  const heroFit = content.hero.imageFit ?? 'cover';

  const currentGroup = content.serviceGroup;
  const allOthers = landingPageOrder
    .filter((s) => s !== content.slug)
    .map((s) => landingPages[language][s]);
  const sameGroup = allOthers.filter((p) => currentGroup && p.serviceGroup === currentGroup);
  const otherServices = allOthers.filter((p) => {
    if (currentGroup && p.serviceGroup === currentGroup) return false;
    if (p.serviceGroup && !p.isGroupPrimary) return false;
    return true;
  });
  const related = [...sameGroup, ...otherServices];

  const relatedB2B = b2bLandingPageOrder
    .map((s) => b2bLandingPages[language][s])
    .filter((p) => p.relatedConsumerSlug === content.slug);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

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
                <span className="kerf-bar !w-6" />
                {content.hero.badge}
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tightest text-graphite-950 sm:text-5xl md:text-6xl">
                {content.hero.h1}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite-600 md:text-xl">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollTo('landing-contact')} className="btn-amber group">
                  {content.hero.ctaPrimary}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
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
                    className={`w-full ${
                      heroFit === 'contain'
                        ? 'aspect-square bg-white object-contain p-6'
                        : 'aspect-[4/3] object-cover'
                    }`}
                  />
                </div>
                <div className="absolute -bottom-5 left-4 rounded-xl border border-graphite-200 bg-white px-5 py-4 shadow-card md:left-auto md:-right-5">
                  <p className="font-display text-sm font-semibold text-graphite-950">Rijeka · Kvarner</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-graphite-500">
                    {language === 'hr' ? 'Brz izlazak na teren' : 'Fast on-site response'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment showcase */}
        {content.equipment && (
          <section className="border-t border-graphite-200 bg-concrete-50 py-20 md:py-24">
            <div className="container-pdc">
              <div className="mb-12 max-w-2xl">
                <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                  {content.equipment.title}
                </h2>
                <p className="mt-5 text-lg text-graphite-600">{content.equipment.intro}</p>
              </div>
              <div className="grid max-w-4xl gap-6 sm:grid-cols-2 md:gap-8">
                {content.equipment.items.map((item) => (
                  <figure
                    key={item.imageKey}
                    className="overflow-hidden rounded-2xl border border-graphite-200 bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                  >
                    <div className="flex aspect-square items-center justify-center bg-white p-6">
                      <img
                        src={images.services[item.imageKey]}
                        alt={item.alt}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="border-t border-graphite-100 px-6 py-4 text-sm leading-relaxed text-graphite-600">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Use cases */}
        <section className="border-y border-graphite-200 bg-concrete-50 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.useCases.title}
              </h2>
              <p className="mt-5 text-lg text-graphite-600">{content.useCases.intro}</p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-graphite-200 bg-graphite-200 md:grid-cols-2 lg:grid-cols-3">
              {content.useCases.items.map((item) => (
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

        {/* Why precise execution matters */}
        <section className="bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.whyPrecise.title}
              </h2>
              <p className="mt-5 text-lg text-graphite-600">{content.whyPrecise.intro}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {content.whyPrecise.items.map((item) => (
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

        {/* Benefits */}
        <section className="bg-blueprint py-20 text-white md:py-24">
          <div className="container-pdc">
            <div className="mb-12 max-w-2xl">
              <span className="eyebrow mb-4 text-amber-400">
                <span className="kerf-bar !w-6" />
                PDC
              </span>
              <h2 className="text-3xl font-bold text-white md:text-4xl">{content.benefits.title}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {content.benefits.items.map((item) => (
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

        {/* Service area */}
        <section className="border-b border-graphite-200 bg-concrete-100 py-20 md:py-24">
          <div className="container-pdc">
            <div className="max-w-3xl">
              <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">
                {content.serviceArea.title}
              </h2>
              <p className="mt-5 mb-8 text-lg text-graphite-600">{content.serviceArea.intro}</p>
              <ul className="flex flex-wrap gap-2.5">
                {content.serviceArea.cities.map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-2 rounded-lg border border-graphite-200 bg-white px-4 py-2 text-graphite-700 shadow-sm"
                  >
                    <MapPin className="h-4 w-4 text-amber-600" />
                    <span className="text-sm font-medium">{city}</span>
                  </li>
                ))}
              </ul>
            </div>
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
        <section id="landing-contact" className="bg-concrete-100 py-20 md:py-24">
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
                  href="mailto:info@pdc.hr"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition-all duration-200 hover:bg-white/10"
                >
                  info@pdc.hr
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* B2B / contractor cross-link */}
        {relatedB2B.length > 0 && (
          <section className="bg-blueprint py-20 text-white">
            <div className="container-pdc">
              <div className="mb-10 max-w-3xl">
                <span className="eyebrow mb-4 text-amber-400">
                  <HardHat className="h-4 w-4" />
                  {language === 'hr'
                    ? 'Za izvođače, investitore i voditelje projekata'
                    : 'For contractors, investors and project managers'}
                </span>
                <h2 className="text-3xl font-bold text-white md:text-4xl">
                  {language === 'hr'
                    ? 'Tražite specijalističkog kooperanta za zahtjevnije projekte?'
                    : 'Looking for a specialist subcontractor for demanding projects?'}
                </h2>
                <p className="mt-4 text-lg text-graphite-300">
                  {language === 'hr'
                    ? 'PDC radi i kao podizvođač za tehnički osjetljive faze i industrijske zahvate. Pogledajte specijalističke stranice za kooperaciju.'
                    : 'PDC also works as a subcontractor for technically sensitive phases and industrial interventions. Explore the specialist B2B pages below.'}
                </p>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedB2B.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/${p.slug}`}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-amber-500/40 hover:bg-white/10"
                  >
                    <div className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-400">
                      {language === 'hr' ? 'Specijalistička stranica' : 'Specialist page'}
                    </div>
                    <h3 className="mb-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-amber-400">
                      {p.breadcrumb}
                    </h3>
                    <p className="line-clamp-3 text-sm text-graphite-300">{p.hero.subtitle}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">
                      {language === 'hr' ? 'Otvori stranicu' : 'Open page'}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Homepage contact block */}
        <Contact />

        {/* Related services */}
        <section className="border-t border-graphite-200 bg-concrete-50 py-20">
          <div className="container-pdc">
            <h2 className="mb-8 font-display text-2xl font-bold text-graphite-950 md:text-3xl">
              {language === 'hr' ? 'Ostale specijalizirane usluge' : 'Other specialized services'}
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/usluge/${r.slug}`}
                  className="group rounded-2xl border border-graphite-200 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-graphite-500">
                      {language === 'hr' ? 'Usluga' : 'Service'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-graphite-950 transition-colors group-hover:text-graphite-700">
                    {r.breadcrumb}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-graphite-600">{r.hero.subtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-graphite-900">
                    {language === 'hr' ? 'Saznajte više' : 'Learn more'}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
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
