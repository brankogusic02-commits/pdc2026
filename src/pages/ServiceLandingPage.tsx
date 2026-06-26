import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Sparkles,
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
  // Fall back to the first page's content for hook calls so the hook order
  // stays stable. We still redirect below if the slug is unknown.
  const content =
    landingPages[language][validSlug ?? landingPageOrder[0]];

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

  // Related services grid. For grouped services (e.g. concrete polishing across
  // several cities) we surface the sibling city pages first, then one entry per
  // other service (the group's primary page), so the grid never fills up with
  // near-identical city variants.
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

  // Related B2B pages whose relatedConsumerSlug matches this page.
  // Surfaces the project / contractor / investor oriented versions.
  const relatedB2B = b2bLandingPageOrder
    .map((s) => b2bLandingPages[language][s])
    .filter((p) => p.relatedConsumerSlug === content.slug);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20 bg-white">
      <Header />

      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <li>
              <Link to="/" className="hover:text-slate-900 transition-colors">
                {language === 'hr' ? 'Početna' : 'Home'}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/#services" className="hover:text-slate-900 transition-colors">
                {t.nav.services}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-900 font-medium">{content.breadcrumb}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="container mx-auto px-4 py-12 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
                <Sparkles className="h-4 w-4 text-[#E9B308]" />
                <span className="text-sm font-medium text-slate-700">{content.hero.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                {content.hero.h1}
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-xl text-slate-600 leading-relaxed">
                {content.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  onClick={() => scrollTo('landing-contact')}
                  className="neo-button text-center group"
                >
                  {content.hero.ctaPrimary}
                  <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="px-8 py-4 bg-slate-100 text-slate-900 font-semibold rounded-xl hover:bg-slate-200 transition-all duration-300 shadow-md hover:shadow-lg text-center flex items-center justify-center gap-2"
                >
                  <Phone className="h-5 w-5 text-[#E9B308]" />
                  {content.hero.ctaSecondary}
                </a>
              </div>

              <ul className="grid sm:grid-cols-3 gap-3">
                {content.hero.trustPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#E9B308] flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="relative animate-fade-in-up max-w-[320px] mx-auto md:max-w-none md:mx-0"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-slate-700/20 rounded-3xl blur-3xl"></div>
              <img
                src={heroImage}
                alt={content.hero.h1}
                className={`relative w-full aspect-square rounded-3xl shadow-2xl shadow-slate-900/20 ${
                  heroFit === 'contain'
                    ? 'object-contain bg-white p-6 border border-slate-200'
                    : 'object-cover'
                }`}
              />
              <div className="absolute -bottom-4 right-0 md:-bottom-6 md:-right-6 bg-[#E9B308] text-slate-900 p-4 md:p-6 rounded-2xl shadow-xl">
                <p className="text-xs md:text-sm font-semibold">
                  {language === 'hr' ? 'Rijeka · Kvarner' : 'Rijeka · Kvarner'}
                </p>
                <p className="text-[10px] md:text-xs text-slate-700 mt-1">
                  {language === 'hr' ? 'Brz izlazak na teren' : 'Fast on-site response'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment showcase — only rendered when the page provides it */}
        {content.equipment && (
          <section className="py-20 md:py-24 border-t border-slate-200 bg-slate-50/50">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mb-12">
                <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                  {content.equipment.title}
                </h2>
                <p className="text-lg text-slate-600">{content.equipment.intro}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6 md:gap-8 max-w-4xl">
                {content.equipment.items.map((item) => (
                  <figure
                    key={item.imageKey}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
                  >
                    <div className="aspect-square bg-white flex items-center justify-center p-6">
                      <img
                        src={images.services[item.imageKey]}
                        alt={item.alt}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="px-6 py-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Use cases */}
        <section className="py-20 md:py-24 border-y border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.useCases.title}
              </h2>
              <p className="text-lg text-slate-600">{content.useCases.intro}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.useCases.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-[#E9B308]/10 rounded-xl flex items-center justify-center mb-4">
                    <Wrench className="h-5 w-5 text-[#E9B308]" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why precise execution matters */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.whyPrecise.title}
              </h2>
              <p className="text-lg text-slate-600">{content.whyPrecise.intro}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {content.whyPrecise.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="h-6 w-6 text-[#E9B308]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 md:py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 font-bold text-white">
                {content.benefits.title}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {content.benefits.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#E9B308] rounded-xl flex items-center justify-center">
                      <Gauge className="h-5 w-5 text-slate-900" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service area */}
        <section className="py-20 md:py-24 border-b border-slate-200">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.serviceArea.title}
              </h2>
              <p className="text-lg text-slate-600 mb-8">{content.serviceArea.intro}</p>
              <ul className="flex flex-wrap gap-3">
                {content.serviceArea.cities.map((city) => (
                  <li
                    key={city}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm"
                  >
                    <MapPin className="h-4 w-4 text-[#E9B308]" />
                    <span className="text-sm font-medium">{city}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-24 border-b border-slate-200">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.faq.title}
              </h2>
            </div>
            <div className="space-y-4 max-w-3xl">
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
        <section id="landing-contact" className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 md:p-14 text-center shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                {content.finalCta.title}
              </h2>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                {content.finalCta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="px-8 py-4 bg-[#E9B308] text-slate-900 font-semibold rounded-xl hover:bg-yellow-400 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                >
                  <Phone className="h-5 w-5" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href="mailto:info@pdc.hr"
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  info@pdc.hr
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* B2B / contractor cross-link — appears only when there are related B2B pages */}
        {relatedB2B.length > 0 && (
          <section className="py-20 border-t border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/20 border border-[#E9B308]/40 mb-4">
                  <HardHat className="h-4 w-4 text-[#E9B308]" />
                  <span className="text-sm font-medium text-[#E9B308]">
                    {language === 'hr'
                      ? 'Za izvođače, investitore i voditelje projekata'
                      : 'For contractors, investors and project managers'}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                  {language === 'hr'
                    ? 'Tražite specijalističkog kooperanta za zahtjevnije projekte?'
                    : 'Looking for a specialist subcontractor for demanding projects?'}
                </h2>
                <p className="text-slate-300 text-lg">
                  {language === 'hr'
                    ? 'PDC radi i kao podizvođač za tehnički osjetljive faze i industrijske zahvate. Pogledajte specijalističke stranice za kooperaciju.'
                    : 'PDC also works as a subcontractor for technically sensitive phases and industrial interventions. Explore the specialist B2B pages below.'}
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedB2B.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/${p.slug}`}
                    className="group bg-slate-800/60 rounded-2xl p-6 border border-slate-700 hover:bg-slate-800 hover:border-[#E9B308]/40 transition-all duration-300"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#E9B308] mb-2">
                      {language === 'hr' ? 'Specijalistička stranica' : 'Specialist page'}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#E9B308] transition-colors">
                      {p.breadcrumb}
                    </h3>
                    <p className="text-sm text-slate-300 line-clamp-3">{p.hero.subtitle}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-white mt-4">
                      {language === 'hr' ? 'Otvori stranicu' : 'Open page'}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Homepage contact block (reused component, preserves design) */}
        <Contact />

        {/* Related services */}
        <section className="py-20 border-t border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
              {language === 'hr' ? 'Ostale specijalizirane usluge' : 'Other specialized services'}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/usluge/${r.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-4 w-4 text-[#E9B308]" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {language === 'hr' ? 'Usluga' : 'Service'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
                    {r.breadcrumb}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">{r.hero.subtitle}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 mt-4">
                    {language === 'hr' ? 'Saznajte više' : 'Learn more'}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <BottomNav />

      <footer className="py-12 border-t border-slate-200 bg-slate-50" role="contentinfo">
        <div className="container mx-auto px-4 text-center text-slate-600">
          © 2026 <span className="font-semibold text-slate-900">PDC</span>.{' '}
          {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}
