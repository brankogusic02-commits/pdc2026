import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Globe, Building2, Phone } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useState, useEffect } from 'react';
import { Header } from './Header';
import { AnimatedSection } from '../lib/AnimatedSection';

const galleryImages = [
    {
        url: '/images/habitat/habitat_1.jpg',
        caption: 'Luxury Glass Facade'
    },
    {
        url: '/images/habitat/habitat_2.jpg',
        caption: 'Modern Commercial Building'
    },
    {
        url: '/images/habitat/habitat_3.jpg',
        caption: 'Architectural Glass Solutions'
    },
    {
        url: '/images/habitat/habitat_4.jpg',
        caption: 'Global Projects'
    },
    {
        url: '/images/habitat/habitat_5.jpg',
        caption: 'Luxury High-Rise Glazing'
    },
    {
        url: '/images/habitat/habitat_6.png',
        caption: 'Premium Residential Complexes'
    },
    {
        url: '/images/habitat/habitat_7.jpg',
        caption: 'Sustainable Architecture'
    },
    {
        url: '/images/habitat/habitat_8.jpg',
        caption: 'Urban Development Projects'
    },
    {
        url: '/images/habitat/habitat_spyder.jpg',
        caption: 'Spyder Glass System'
    }
];

export function HabitatGlass() {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [currentImage, setCurrentImage] = useState(0);

    const data = t.partners.items.habitatGlass;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % galleryImages.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [galleryImages.length]);

    if (!data) return null;

    return (
        <>
            <Header />
            <div className="min-h-screen bg-slate-50 pb-20">
                <div className="container mx-auto px-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-12 group"
                    >
                        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        {t.nav.services}
                    </button>

                    {/* Hero Section */}
                    <AnimatedSection direction="scale" className="bg-white rounded-[2rem] p-8 md:p-16 shadow-xl shadow-slate-200/50 border border-slate-100 mb-12 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#E9B308]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

                        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
                            <div className="flex items-center gap-6 mb-8">
                                <span className="text-3xl font-bold text-slate-900">PDC</span>
                                <div className="h-10 w-[2px] bg-slate-200"></div>
                                <span className="text-2xl font-semibold text-slate-400">HABITAT GLASS</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                                {data.hero.title}
                            </h1>
                            <p className="text-xl text-slate-600 italic">
                                {data.hero.subtitle}
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Introduction & Services */}
                        <AnimatedSection delay={0.1} className="space-y-12">
                            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-lg shadow-slate-200/40 border border-slate-100">
                                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <Building2 className="text-[#E9B308] h-6 w-6" />
                                    {t.nav.about}
                                </h2>
                                <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                                    {data.intro.map((p: string, i: number) => (
                                        <p key={i}>{p}</p>
                                    ))}
                                </div>
                            </section>

                            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-lg shadow-slate-200/40 border border-slate-100">
                                <h2 className="text-2xl font-bold text-slate-900 mb-8">{t.nav.services}</h2>
                                <div className="grid gap-4">
                                    {data.services.map((service: string, i: number) => (
                                        <div key={i} className="flex items-start gap-4 group">
                                            <div className="mt-1 bg-[#E9B308]/10 p-1 rounded-full group-hover:bg-[#E9B308] transition-colors duration-300">
                                                <CheckCircle2 className="h-5 w-5 text-[#E9B308] group-hover:text-white" />
                                            </div>
                                            <span className="text-slate-700 font-medium text-lg leading-snug">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </AnimatedSection>

                        {/* Portfolio & Gallery */}
                        <AnimatedSection direction="right" delay={0.2} className="space-y-12">
                            {/* International Portfolio */}
                            <section className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-2xl">
                                <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                                    <Globe className="text-[#E9B308] h-6 w-6" />
                                    {data.portfolioTitle}
                                </h2>
                                <div className="space-y-6">
                                    {data.portfolio.map((item: { project: string; location: string }, i: number) => (
                                        <div key={i} className="flex justify-between items-center py-4 border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors rounded-lg px-2">
                                            <span className="font-semibold text-lg">{item.project}</span>
                                            <span className="text-slate-400 text-sm whitespace-nowrap">{item.location}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Image Gallery Carousel */}
                            <section className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl group">
                                {galleryImages.map((img, i) => (
                                    <div
                                        key={i}
                                        className={`absolute inset-0 transition-opacity duration-1000 ${i === currentImage ? 'opacity-100' : 'opacity-0'}`}
                                    >
                                        <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                                            <p className="text-white text-lg font-medium">{img.caption}</p>
                                        </div>
                                    </div>
                                ))}
                                <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium">
                                    Primjeri izvedenih radova / Featured Work Samples
                                </div>
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                                    {galleryImages.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentImage(i)}
                                            className={`w-2 h-2 rounded-full transition-all ${i === currentImage ? 'bg-[#E9B308] w-6' : 'bg-white/50 hover:bg-white'}`}
                                        />
                                    ))}
                                </div>
                            </section>
                        </AnimatedSection>
                    </div>

                    {/* CTA section */}
                    <AnimatedSection direction="scale" delay={0.1} className="mt-20 bg-[#E9B308] rounded-[2.5rem] p-10 md:p-16 text-slate-900 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
                        <div className="relative z-10">
                            <h2 className="text-2xl md:text-3xl font-bold mb-8 max-w-2xl mx-auto leading-tight">
                                {data.cta}
                            </h2>
                            <a
                                href="mailto:info@pdc.hr"
                                className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl hover:-translate-y-1 active:translate-y-0"
                            >
                                <Phone className="h-5 w-5" />
                                {t.nav.contact}
                            </a>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </>
    );
}
