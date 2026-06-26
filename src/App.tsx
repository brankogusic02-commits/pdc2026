import {
  createBrowserRouter,
  RouterProvider,
  ScrollRestoration,
  Outlet,
  Navigate,
  Link
} from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { FAQ } from './components/faq/FAQ';
import { Partners } from './components/Partners';
import { AboutUs } from './components/AboutUs';
import { ContractorsCTA } from './components/ContractorsCTA';
import { PartnerPage } from './components/PartnerPage';
import { HabitatGlass } from './components/HabitatGlass';
import { BottomNav } from './components/navigation/BottomNav';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { B2BLandingPage } from './pages/B2BLandingPage';
import { b2bLandingPageOrder } from './pages/b2bLandingPagesData';
import { GalleryPage } from './pages/GalleryPage';
import { ChatWidget } from './components/chat/ChatWidget';
import { LanguageProvider, useLanguage } from './i18n';

function Root() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
      <ChatWidget />
    </>
  );
}

function HomePage() {
  const { t } = useLanguage();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen pb-16">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Partners />
        <AboutUs />
        <ContractorsCTA />
        <FAQ />
        <Contact />
      </main>
      <BottomNav />

      <footer className="bg-graphite-950 py-14 text-graphite-300" role="contentinfo">
        <div className="container-pdc">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <span className="font-display text-2xl font-bold tracking-tightest text-white">PDC</span>
              <p className="mt-3 text-sm leading-relaxed text-graphite-400">
                Professional Diamond Cutting — Lučinići 19, Marinići, Viškovo 51216, Hrvatska.
              </p>
              <a
                href="tel:+385919451637"
                className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-white transition-colors hover:text-amber-400"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                +385 91 945 1637
              </a>
            </div>

            <nav className="grid grid-cols-2 gap-x-10 gap-y-3 font-mono text-xs uppercase tracking-wider sm:grid-cols-3" aria-label="Footer navigation">
              <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="text-graphite-400 transition-colors hover:text-white">
                {t.nav.services}
              </a>
              <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-graphite-400 transition-colors hover:text-white">
                {t.nav.about}
              </a>
              <a href="#partners" onClick={(e) => scrollToSection(e, 'partners')} className="text-graphite-400 transition-colors hover:text-white">
                {t.nav.partners}
              </a>
              <Link to="/galerija" className="text-graphite-400 transition-colors hover:text-white">
                {t.nav.gallery}
              </Link>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-graphite-400 transition-colors hover:text-white">
                {t.nav.contact}
              </a>
              <a href="mailto:info@pdc.hr" className="text-graphite-400 transition-colors hover:text-white">
                info@pdc.hr
              </a>
            </nav>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-graphite-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 PDC. {t.footer.rights}</p>
            <p className="font-mono uppercase tracking-wider">Dijamantno rezanje · bušenje · brušenje betona</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/partners/habitat-glass",
        element: <HabitatGlass />,
      },
      {
        path: "/partners/:id",
        element: <PartnerPage />,
      },
      {
        path: "/usluge/:slug",
        element: <ServiceLandingPage />,
      },
      {
        path: "/galerija",
        element: <GalleryPage />,
      },
// Root-level B2B landing pages. Each slug is explicit so the router
      // cleanly distinguishes them from the catch-all redirect below.
      ...b2bLandingPageOrder.map((slug) => ({
        path: `/${slug}`,
        element: <B2BLandingPage />,
      })),
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}

export default App;