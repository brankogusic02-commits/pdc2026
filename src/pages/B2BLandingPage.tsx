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
import { AnimatedSection, StaggerGrid, StaggerItem } from '../lib/AnimatedSection';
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
  // Routes are registered with explicit paths (one per slug) so that React
  // Router cleanly distinguishes them from other root-level routes. The slug
  // is the first path segment.
  const slug = location.pathname.replace(/^\/+/, '').split('/')[0];
  const { t, language } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const validSlug = isKnownSlug(slug) ? slug : null;
  const content =
    b2bLandingPages[language][validSlug ?? b2bLandingPageOrder[0]];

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

  // Related B2B pages (the other 4).
  const relatedB2B = b2bLandingPageOrder
    .filter((s) => s !== content.slug)
    .map((s) => b2bLandingPages[language][s]);

  return (
    <div className="min-h-screen pb-20 bg-white">
      <Header />

      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <li>
              <Link to="/" className="hover:text-slate-900 transition-colors">
                {({ hr: 'Početna', en: 'Home', de: 'Startseite' } as Record<string, string>)[language]}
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
            <AnimatedSection direction="left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
                <HardHat className="h-4 w-4 text-[#E9B308]" />
                <span className="text-sm font-medium text-slate-700">{content.hero.badge}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                {content.hero.h1}
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-xl text-slate-600 leading-relaxed">
                {content.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a
                  href="#b2b-contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('b2b-contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="neo-button text-center group"
                >
                  {content.hero.ctaPrimary}
                  <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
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
            </AnimatedSection>

            <AnimatedSection
              direction="right"
              delay={0.2}
              className="relative max-w-[320px] mx-auto md:max-w-none md:mx-0"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-slate-700/20 rounded-3xl blur-3xl"></div>
              <img
                src={heroImage}
                alt={content.hero.h1}
                className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl shadow-slate-900/20"
              />
              <div className="absolute -bottom-4 right-0 md:-bottom-6 md:-right-6 bg-[#E9B308] text-slate-900 p-4 md:p-6 rounded-2xl shadow-xl">
                <p className="text-xs md:text-sm font-semibold">
                  {({ hr: 'Za izvođače i investitore', en: 'For contractors & investors', de: 'Für Auftragnehmer & Investoren' } as Record<string, string>)[language]}
                </p>
                <p className="text-[10px] md:text-xs text-slate-700 mt-1">
                  {({ hr: 'Rijeka · Kvarner · HR', en: 'Rijeka · Kvarner · HR', de: 'Rijeka · Kvarner · HR' } as Record<string, string>)[language]}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Typical project scenarios */}
        <section className="py-20 md:py-24 border-y border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <AnimatedSection className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.scenarios.title}
              </h2>
              <p className="text-lg text-slate-600">{content.scenarios.intro}</p>
            </AnimatedSection>

            <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" delay={0.1}>
              {content.scenarios.items.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 bg-[#E9B308]/10 rounded-xl flex items-center justify-center mb-4">
                      <Wrench className="h-5 w-5 text-[#E9B308]" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Why specialist execution matters */}
        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <AnimatedSection className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.whySpecialist.title}
              </h2>
              <p className="text-lg text-slate-600">{content.whySpecialist.intro}</p>
            </AnimatedSection>

            <StaggerGrid className="grid md:grid-cols-2 gap-6" delay={0.1}>
              {content.whySpecialist.items.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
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
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Why contractors choose PDC */}
        <section className="py-20 md:py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <AnimatedSection className="max-w-2xl mb-12">
              <h2 className="text-4xl md:text-5xl mb-4 font-bold text-white">
                {content.whyChoose.title}
              </h2>
            </AnimatedSection>
            <StaggerGrid className="grid md:grid-cols-2 gap-6" delay={0.1}>
              {content.whyChoose.items.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#E9B308] rounded-xl flex items-center justify-center">
                      <Gauge className="h-5 w-5 text-slate-900" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Cooperation / subcontractor block */}
        <section className="py-20 md:py-24 border-b border-slate-200">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white mb-4">
                  <ClipboardList className="h-4 w-4 text-[#E9B308]" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    {({ hr: 'Kooperacija', en: 'Cooperation', de: 'Kooperation' } as Record<string, string>)[language]}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                  {content.cooperation.title}
                </h2>
                <p className="text-lg text-slate-600">{content.cooperation.intro}</p>
              </div>
              <div className="lg:col-span-2">
                <ul className="grid sm:grid-cols-2 gap-4">
                  {content.cooperation.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#E9B308] flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Relevant site / project types */}
        <section className="py-20 md:py-24 border-b border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mb-10">
              <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
                {content.siteTypes.title}
              </h2>
              <p className="text-lg text-slate-600">{content.siteTypes.intro}</p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.siteTypes.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm"
                >
                  <Building2 className="h-5 w-5 text-[#E9B308] flex-shrink-0 mt-0.5" />
                  <span className="text-slate-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>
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
        <section id="b2b-contact" className="py-20 md:py-24">
          <div className="container mx-auto px-4">
            <AnimatedSection direction="scale" className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 md:p-14 text-center shadow-2xl">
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
                  href="mailto:info@pdc.hr?subject=Upit%20za%20kooperaciju%20%E2%80%93%20PDC"
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2"
                >
                  <Mail className="h-5 w-5" />
                  info@pdc.hr
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Related B2B + consumer cross-link */}
        <section className="py-20 border-t border-slate-200 bg-slate-50/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
              {({ hr: 'Povezane specijalističke stranice', en: 'Related specialist pages', de: 'Verwandte Fachseiten' } as Record<string, string>)[language]}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedB2B.map((r) => (
                <Link
                  key={r.slug}
                  to={`/${r.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <HardHat className="h-4 w-4 text-[#E9B308]" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {({ hr: 'B2B usluga', en: 'B2B service', de: 'B2B-Dienstleistung' } as Record<string, string>)[language]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
                    {r.breadcrumb}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">{r.hero.subtitle}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 mt-4">
                    {({ hr: 'Otvori', en: 'Open', de: 'Öffnen' } as Record<string, string>)[language]}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>

            {relatedConsumer && (
              <div className="mt-10 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                    {({ hr: 'Vezana osnovna usluga', en: 'Related core service', de: 'Verwandte Kernleistung' } as Record<string, string>)[language]}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {relatedConsumer.breadcrumb}
                  </h3>
                  <p className="text-slate-600 text-sm mt-1 max-w-xl">
                    {relatedConsumer.hero.subtitle}
                  </p>
                </div>
                <Link
                  to={`/usluge/${relatedConsumer.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  {({ hr: 'Otvori stranicu', en: 'Open page', de: 'Seite öffnen' } as Record<string, string>)[language]}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <BottomNav />

      <footer className="py-12 border-t border-slate-200 bg-slate-50" role="contentinfo">
        <div className="container mx-auto px-4 text-center text-slate-600">
          © 2026 <span className="font-semibold text-slate-900">PDC</span>. {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}
