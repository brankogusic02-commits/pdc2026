import { Logo } from '../Logo';
import { useLanguage } from '../../i18n';

export function BottomNav() {
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-graphite-200 bg-concrete-100/95 shadow-[0_-4px_24px_-12px_rgba(12,13,16,0.25)] backdrop-blur-md">
      <div className="container-pdc">
        <div className="flex items-center justify-between gap-3 py-3">
          <Logo small />

          <nav className="flex items-center gap-5 sm:gap-7">
            <button
              onClick={() => scrollToSection('services')}
              className="hidden font-mono text-xs font-medium uppercase tracking-wider text-graphite-600 transition-colors hover:text-graphite-950 sm:block"
            >
              {t.nav.services}
            </button>
            <button
              onClick={() => scrollToSection('partners')}
              className="hidden font-mono text-xs font-medium uppercase tracking-wider text-graphite-600 transition-colors hover:text-graphite-950 sm:block"
            >
              {t.nav.partners}
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn-amber !px-5 !py-2.5 text-sm">
              {t.hero.cta}
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}