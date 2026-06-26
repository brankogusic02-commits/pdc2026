import { Menu, X, Phone } from 'lucide-react';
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
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const navLinks = [
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'partners', label: t.nav.partners },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-graphite-200/70 bg-concrete-100/85 backdrop-blur-md">
      <div className="container-pdc">
        <div className="flex items-center justify-between py-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (isOnLandingPage) window.scrollTo({ top: 0, behavior: 'smooth' });
              else navigate('/');
            }}
            className="cursor-pointer"
            aria-label="PDC"
          >
            <Logo />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <nav className="flex items-center gap-9 font-mono text-xs font-medium uppercase tracking-[0.14em]">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="group relative text-graphite-600 transition-colors hover:text-graphite-950"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <Link
                to="/galerija"
                className="group relative text-graphite-600 transition-colors hover:text-graphite-950"
              >
                {t.nav.gallery}
                <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <LanguageToggle />
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="btn-amber !px-5 !py-2.5 text-sm">
                {t.hero.cta}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageToggle />
            <button
              className="rounded-lg p-1.5 text-graphite-900 hover:bg-graphite-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Zatvori izbornik' : 'Otvori izbornik'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full z-50 w-full border-b border-graphite-200 bg-concrete-100 shadow-xl md:hidden">
          <nav className="container-pdc flex flex-col gap-1 py-5 font-display text-lg font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="rounded-lg px-2 py-2.5 text-graphite-900 hover:bg-graphite-100"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/galerija"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-lg px-2 py-2.5 text-graphite-900 hover:bg-graphite-100"
            >
              {t.nav.gallery}
            </Link>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn-amber mt-3"
            >
              <Phone className="h-5 w-5" />
              {t.hero.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
