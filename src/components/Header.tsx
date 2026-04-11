import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../i18n';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const isOnLandingPage = location.pathname === '/';

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (isOnLandingPage) {
      // On landing page - just scroll to section
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // On subpage - navigate to landing page with hash
      navigate(`/#${id}`);
    }
  };

  return (
    <header className="py-6 backdrop-blur-md bg-white/80 sticky top-0 z-40 border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (isOnLandingPage) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                navigate('/');
              }
            }}
            className="cursor-pointer"
          >
            <Logo />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <nav className="flex space-x-12 text-sm font-medium">
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="text-slate-600 hover:text-slate-900 transition-colors relative group"
              >
                {t.nav.services}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="text-slate-600 hover:text-slate-900 transition-colors relative group"
              >
                {t.nav.contact}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
              </a>

              <a
                href="#partners"
                onClick={(e) => scrollToSection(e, 'partners')}
                className="text-slate-600 hover:text-slate-900 transition-colors relative group"
              >
                {t.nav.partners}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
              </a>

              <Link
                to="/galerija"
                className="text-slate-600 hover:text-slate-900 transition-colors relative group"
              >
                {t.nav.gallery}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full"></span>
              </Link>
            </nav>
            <LanguageToggle />
          </div>

          <div className="md:hidden flex items-center gap-4">
            <LanguageToggle />
            <button
              className="text-slate-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute w-full bg-white/95 backdrop-blur-lg z-50 border-b border-slate-200 shadow-xl">
          <nav className="container mx-auto px-4 py-6 space-y-4 text-lg font-medium">
            <a
              href="#services"
              onClick={(e) => scrollToSection(e, 'services')}
              className="block text-slate-900 hover:text-slate-600 transition-colors"
            >
              {t.nav.services}
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="block text-slate-900 hover:text-slate-600 transition-colors"
            >
              {t.nav.contact}
            </a>

            <a
              href="#partners"
              onClick={(e) => scrollToSection(e, 'partners')}
              className="block text-slate-900 hover:text-slate-600 transition-colors"
            >
              {t.nav.partners}
            </a>

            <Link
              to="/galerija"
              onClick={() => setIsMenuOpen(false)}
              className="block text-slate-900 hover:text-slate-600 transition-colors"
            >
              {t.nav.gallery}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}