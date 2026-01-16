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
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Logo small />

          <nav className="flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {t.nav.services}
            </button>
            <button
              onClick={() => scrollToSection('partners')}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {t.nav.partners}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2 bg-[#E9B308] text-slate-900 text-sm font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 shadow-sm"
            >
              {t.nav.contact}
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}