
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { FAQ } from './components/faq/FAQ';
import { Partners } from './components/Partners';
import { BottomNav } from './components/navigation/BottomNav';
import { LanguageProvider, useLanguage } from './i18n';

function AppContent() {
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
        <Services />
        <Contact />
        <FAQ />
        <Partners />
      </main>
      <BottomNav />

      <footer className="py-12 border-t border-slate-200 bg-slate-50" role="contentinfo">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600">
              © 2026 <span className="font-semibold text-slate-900">PDC</span>. {t.footer.rights}
            </p>
            <nav className="flex gap-8 text-sm" aria-label="Footer navigation">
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
              <a href="mailto:info@pdc.com" className="text-slate-600 hover:text-slate-900 transition-colors">Email</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;