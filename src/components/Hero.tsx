import { ArrowRight, Sparkles, Phone } from 'lucide-react';
import { images } from '../assets/images';
import { useLanguage } from '../i18n';

export function Hero() {
  const { t } = useLanguage();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-32">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6">
            <Sparkles className="h-4 w-4 text-[#E9B308]" />
            <span className="text-sm font-medium text-slate-700">{t.hero.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
            {t.hero.title}
          </h2>
          <p className="text-lg md:text-2xl mb-8 md:mb-12 max-w-lg text-slate-600 leading-relaxed">
            {t.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="neo-button text-center group"
            >
              {t.hero.cta}
              <ArrowRight className="inline-block ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+385919451637"
              className="px-8 py-4 bg-slate-100 text-slate-900 font-semibold rounded-xl hover:bg-slate-200 transition-all duration-300 shadow-md hover:shadow-lg active:translate-y-0 text-center flex items-center justify-center gap-2"
            >
              <Phone className="h-5 w-5 text-[#E9B308]" />
              {t.contact.callUs.replace(' →', '')}
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToSection(e, 'services')}
              className="px-8 py-4 text-slate-700 font-medium rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 text-center"
            >
              {t.hero.secondary}
            </a>
          </div>
        </div>
        <div className="relative animate-fade-in-up max-w-[320px] mx-auto md:max-w-none md:mx-0 flex justify-center items-center" style={{ animationDelay: '0.2s' }}>
          {/* Decorative Background Frame */}
          <div className="absolute inset-4 border-2 border-[#E9B308]/20 rounded-3xl -rotate-3 md:-rotate-6"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/10 to-transparent rounded-3xl blur-2xl"></div>

          <div className="relative w-full aspect-square overflow-visible flex items-center justify-center">
            <img
              src={images.hero}
              alt="Professional concrete cutter"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl shadow-slate-900/30 scale-110 md:scale-125 hover:scale-[1.12] md:hover:scale-[1.28] transition-transform duration-500 origin-center"
            />
            {/* Overlay badge positioned relative to the spill-out image */}
            <div className="absolute -bottom-8 -right-4 md:-bottom-12 md:-right-8 bg-[#E9B308] text-slate-900 p-4 md:p-6 rounded-2xl shadow-xl z-10 rotate-3">
              <p className="text-xs md:text-sm font-semibold">{t.hero.certified}</p>
              <p className="text-[10px] md:text-xs text-slate-700 mt-1">{t.hero.standards}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}