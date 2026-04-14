import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';

export function Partners() {
    const { t } = useLanguage();

    const partners = [
        { name: 'HUSQVARNA', id: 'husqvarna', subtitle: 'GRAĐEVINARSTVO' },
        { name: 'ATLAS COPCO', id: 'atlasCopco', subtitle: 'ENERGETSKA TEHNIKA' },
        { name: 'HILTI', id: 'hilti', subtitle: 'PROFESIONALNI ALATI' },
        { name: 'HABITAT GLASS', id: 'habitat-glass', subtitle: 'PARTNER' },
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
                            <div className="flex flex-col items-center">
                                <span className="text-xl md:text-2xl font-bold text-slate-400 group-hover:text-slate-900 transition-colors duration-300">
                                    {partner.name}
                                </span>
                                <span className="text-[10px] text-slate-400 group-hover:text-[#E9B308] font-bold tracking-widest mt-1 transition-colors duration-300">
                                    {partner.subtitle}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
