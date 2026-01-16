import { Link } from 'react-router-dom';
import { images } from '../assets/images';
import { useLanguage } from '../i18n';

export function Partners() {
    const { t } = useLanguage();

    const partners = [
        { name: 'Husqvarna', id: 'husqvarna', logo: images.partners.husqvarna, height: 'h-12 md:h-16' },
        { name: 'Atlas Copco', id: 'atlasCopco', logo: images.partners.atlasCopco, height: 'h-10 md:h-14' },
        { name: 'Hilti', id: 'hilti', logo: images.partners.hilti, height: 'h-10 md:h-14' },
        { name: 'Habitat Glass', id: 'habitat-glass', logo: images.partners.habitatGlass, height: 'h-10 md:h-14' },
    ];

    return (
        <section id="partners" className="py-16 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">{t.partners.title}</h2>
                    <p className="text-slate-600">{t.partners.subtitle}</p>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                    {partners.map((partner) => (
                        <Link
                            key={partner.name}
                            to={`/partners/${partner.id}`}
                            className="group relative transition-all duration-300 hover:scale-105"
                        >
                            {partner.id === 'habitat-glass' ? (
                                <div className="flex flex-col items-center">
                                    <span className="text-xl font-bold text-slate-400 group-hover:text-slate-900 transition-colors">HABITAT GLASS</span>
                                    <span className="text-[10px] text-slate-400 font-bold tracking-widest mt-1">PARTNER</span>
                                </div>
                            ) : (
                                <img
                                    src={partner.logo}
                                    alt={`${partner.name} logo`}
                                    className={`${partner.height} w-auto object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`}
                                />
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
