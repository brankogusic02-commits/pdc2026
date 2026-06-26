import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Globe, Building2, Phone } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useState, useEffect } from 'react';
import { Header } from './Header';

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
            <div className="min-h-screen bg-concrete-100 pb-16">
                <div className="container-pdc pt-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="group mb-12 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-graphite-500 transition-colors hover:text-graphite-900"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        {t.nav.services}
                    </button>

                    {/* Hero Section */}
                    <div className="relative mb-12 overflow-hidden rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-16">
                        <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"></div>

                        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
                            <div className="mb-8 flex items-center gap-6">
                                <span className="font-display text-3xl font-bold text-graphite-950">PDC</span>
                                <div className="h-10 w-[2px] bg-amber-500"></div>
                                <span className="font-mono text-xl font-semibold uppercase tracking-wider text-graphite-400">HABITAT GLASS</span>
                            </div>

                            <h1 className="mb-6 font-display text-4xl font-bold leading-tight tracking-tightest text-graphite-950 md:text-6xl">
                                {data.hero.title}
                            </h1>
                            <p className="text-xl italic text-graphite-600">
                                {data.hero.subtitle}
                            </p>
                        </div>
                    </div>

                    <div className="grid items-start gap-12 lg:grid-cols-2">
                        {/* Introduction & Services */}
                        <div className="space-y-12">
                            <section className="rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-10">
                                <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-graphite-950">
                                    <Building2 className="h-6 w-6 text-amber-600" />
                                    {t.nav.about}
                                </h2>
                                <div className="space-y-4 text-lg leading-relaxed text-graphite-600">
                                    {data.intro.map((p: string, i: number) => (
                                        <p key={i}>{p}</p>
                                    ))}
                                </div>
                            </section>

                            <section className="rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-10">
                                <h2 className="mb-8 font-display text-2xl font-bold text-graphite-950">{t.nav.services}</h2>
                                <div className="grid gap-4">
                                    {data.services.map((service: string, i: number) => (
                                        <div key={i} className="group flex items-start gap-4">
                                            <div className="mt-1 rounded-full bg-amber-500/15 p-1 transition-colors duration-300 group-hover:bg-amber-500">
                                                <CheckCircle2 className="h-5 w-5 text-amber-600 group-hover:text-graphite-950" />
                                            </div>
                                            <span className="text-lg font-medium leading-snug text-graphite-700">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Portfolio & Gallery */}
                        <div className="space-y-12">
                            {/* International Portfolio */}
                            <section className="overflow-hidden rounded-2xl bg-blueprint p-8 text-white shadow-card-hover md:p-10">
                                <h2 className="mb-8 flex items-center gap-2 font-display text-2xl font-bold">
                                    <Globe className="h-6 w-6 text-amber-400" />
                                    {data.portfolioTitle}
                                </h2>
                                <div className="space-y-2">
                                    {data.portfolio.map((item: { project: string; location: string }, i: number) => (
                                        <div key={i} className="flex items-center justify-between rounded-lg border-b border-white/10 px-2 py-4 transition-colors last:border-0 hover:bg-white/5">
                                            <span className="text-lg font-semibold">{item.project}</span>
                                            <span className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-graphite-400">{item.location}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Image Gallery Carousel */}
                            <section className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-graphite-200 shadow-card-hover">
                                {galleryImages.map((img, i) => (
                                    <div
                                        key={i}
                                        className={`absolute inset-0 transition-opacity duration-1000 ${i === currentImage ? 'opacity-100' : 'opacity-0'}`}
                                    >
                                        <img src={img.url} alt={img.caption} className="h-full w-full object-cover" />
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite-950/85 to-transparent p-8">
                                            <p className="text-lg font-medium text-white">{img.caption}</p>
                                        </div>
                                    </div>
                                ))}
                                <div className="absolute right-6 top-6 rounded-full bg-white/20 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-md">
                                    Primjeri izvedenih radova / Featured Work Samples
                                </div>
                                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                                    {galleryImages.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentImage(i)}
                                            aria-label={`Slide ${i + 1}`}
                                            className={`h-2 rounded-full transition-all ${i === currentImage ? 'w-6 bg-amber-500' : 'w-2 bg-white/50 hover:bg-white'}`}
                                        />
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>

                    {/* CTA section */}
                    <div className="relative mt-20 overflow-hidden rounded-2xl bg-amber-500 p-10 text-center text-graphite-950 md:p-16">
                        <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15 blur-3xl"></div>
                        <div className="relative z-10">
                            <h2 className="mx-auto mb-8 max-w-2xl font-display text-2xl font-bold leading-tight md:text-3xl">
                                {data.cta}
                            </h2>
                            <a
                                href="mailto:info@pdc.hr"
                                className="inline-flex items-center gap-3 rounded-lg bg-graphite-950 px-10 py-5 font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-graphite-800 active:translate-y-0"
                            >
                                <Phone className="h-5 w-5" />
                                {t.nav.contact}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
