import { lazy, Suspense, useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation, type RouteObject } from 'react-router-dom';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { MobileBar } from './layout/MobileBar';
import { HomePage } from './pages/HomePage';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { B2BLandingPage } from './pages/B2BLandingPage';
import { GalleryPage } from './pages/GalleryPage';
import { PartnerPage } from './pages/PartnerPage';
import { HabitatGlassPage } from './pages/HabitatGlassPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CookieBanner } from './ui/CookieBanner';
import { b2bLandingPageOrder } from './pages/b2bLandingPagesData';
import { PARTNER_SLUGS, type PartnerSlug } from './lib/seo';
import { useRouteSeo } from './lib/head';
import { LANGUAGES, LanguageProvider, useLanguage } from './i18n';
import { trackPageView } from './lib/track';

const ChatWidget = lazy(() => import('./components/chat/ChatWidget').then((m) => ({ default: m.ChatWidget })));

const skipLabel = { hr: 'Preskoči na sadržaj', en: 'Skip to content', de: 'Zum Inhalt springen' };

function Layout() {
  const location = useLocation();
  const { language } = useLanguage();
  useRouteSeo();

  // Page views for Ads/Meta on client-side navigation (not the first load).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = window.setTimeout(() => trackPageView(location.pathname), 50);
    return () => window.clearTimeout(id);
  }, [location.pathname]);

  // In-page anchors like /#usluge
  useEffect(() => {
    if (!location.hash) return;
    const id = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 0);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.hash]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-4 focus:py-2">
        {skipLabel[language]}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      {typeof window !== 'undefined' && <CookieBanner />}
      {typeof window !== 'undefined' && (
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      )}
      <ScrollRestoration getKey={(loc) => (loc.hash ? loc.key : loc.pathname)} />
    </>
  );
}

const pages = (): RouteObject[] => [
  { index: true, element: <HomePage /> },
  { path: 'usluge/:slug', element: <ServiceLandingPage /> },
  ...b2bLandingPageOrder.map((slug) => ({ path: slug, element: <B2BLandingPage slug={slug} /> })),
  { path: 'galerija', element: <GalleryPage /> },
  { path: 'privatnost', element: <PrivacyPage /> },
  { path: 'partners/habitat-glass', element: <HabitatGlassPage /> },
  ...(Object.keys(PARTNER_SLUGS) as PartnerSlug[]).map((slug) => ({ path: `partners/${slug}`, element: <PartnerPage slug={slug} /> })),
  { path: '*', element: <NotFoundPage /> },
];

// The same pages three times: Croatian at /, English under /en, German under /de.
// The language itself is read from the URL in LanguageProvider.
export const routes: RouteObject[] = LANGUAGES.map((lang) => ({
  path: lang === 'hr' ? '/' : `/${lang}`,
  element: (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  ),
  children: pages(),
}));
