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
import { ScrollGallery } from './components/ScrollGallery';
import { PartnerPage } from './components/PartnerPage';
import { HabitatGlass } from './components/HabitatGlass';
import { BottomNav } from './components/navigation/BottomNav';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { B2BLandingPage } from './pages/B2BLandingPage';
import { b2bLandingPageOrder } from './pages/b2bLandingPagesData';
import { GalleryPage } from './pages/GalleryPage';
import { ThemeShowcase } from './pages/ThemeShowcase';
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
    <div className="min-h-screen pb-20">
      <Header />
      <main>
        <Hero />
        <ScrollGallery />
        <TrustStrip />
        <Services />
        <Contact />
        <FAQ />
        <Partners />
        <AboutUs />
        <ContractorsCTA />
      </main>
      <BottomNav />

      <footer className="py-12 border-t border-slate-200 bg-slate-50" role="contentinfo">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-600">
              © 2026 <span className="font-semibold text-slate-900">PDC</span>. {t.footer.rights}
            </p>

            <a
              href="tel:+385919451637"
              className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-all duration-300 shadow-sm hover:shadow-md active:translate-y-0 text-center flex items-center justify-center gap-2 border border-slate-200"
            >
              <Phone className="h-4 w-4 text-[#E9B308]" />
              {t.contact.callUs.replace(' →', '')}
            </a>

            <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm" aria-label="Footer navigation">
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="text-slate-600 hover:text-slate-900 transition-colors"
              >
                {t.nav.services}
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="text-slate-600 hover:text-slate-900 transition-colors"
              >
                {t.nav.contact}
              </a>
              <a
                href="#partners"
                onClick={(e) => scrollToSection(e, 'partners')}
                className="text-slate-600 hover:text-slate-900 transition-colors"
              >
                {t.nav.partners}
              </a>
              <Link to="/galerija" className="text-slate-600 hover:text-slate-900 transition-colors">
                {t.nav.gallery}
              </Link>
              <a href="mailto:info@pdc.hr" className="text-slate-600 hover:text-slate-900 transition-colors">E-pošta</a>
            </nav>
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
      {
        path: "/teme",
        element: <ThemeShowcase />,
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