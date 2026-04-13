import { ArrowRight, Sparkles, Phone } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { images } from '../assets/images';
import { useLanguage } from '../i18n';
import { slideInLeft, slideInRight } from '../lib/motion';

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-32" ref={ref}>
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9B308]/10 border border-[#E9B308]/30 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Sparkles className="h-4 w-4 text-[#E9B308]" />
            <span className="text-sm font-medium text-slate-700">{t.hero.badge}</span>
          </motion.div>
          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-[0.95] bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.hero.title}
          </motion.h2>
          <motion.p
            className="text-lg md:text-2xl mb-8 md:mb-12 max-w-lg text-slate-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {t.hero.description}
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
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
          </motion.div>
        </motion.div>
        <motion.div
          className="relative max-w-[320px] mx-auto md:max-w-none md:mx-0"
          variants={slideInRight}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-slate-700/20 rounded-3xl blur-3xl"></div>
          <img
            src={images.hero}
            alt="Dijamantno rezanje betona"
            className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl shadow-slate-900/20"
          />
          <motion.div
            className="absolute -bottom-4 right-0 md:-bottom-6 md:-right-6 bg-[#E9B308] text-slate-900 p-4 md:p-6 rounded-2xl shadow-xl"
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6, type: 'spring', stiffness: 200 }}
          >
            <p className="text-xs md:text-sm font-semibold">{t.hero.certified}</p>
            <p className="text-[10px] md:text-xs text-slate-700 mt-1">{t.hero.standards}</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
