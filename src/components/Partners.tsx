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
        <section id="partners" className="border-t border-graphite-200 bg-concrete-50 py-20 md:py-28">
            <div className="container-pdc">
                <div className="mb-12 max-w-2xl">
                    <span className="eyebrow eyebrow-amber mb-4">
                        <span className="kerf-bar !w-6" />
                        {t.nav.partners}
                    </span>
                    <h2 className="heading-kerf text-3xl font-bold text-graphite-950 md:text-4xl">{t.partners.title}</h2>
                    <p className="mt-5 text-lg text-graphite-600">{t.partners.subtitle}</p>
                </div>

                <div className="grid gap-px overflow-hidden rounded-2xl border border-graphite-200 bg-graphite-200 sm:grid-cols-2 lg:grid-cols-4">
                    {partners.map((partner) => (
                        <Link
                            key={partner.name}
                            to={`/partners/${partner.id}`}
                            className="group flex flex-col justify-between bg-white p-7 transition-colors duration-300 hover:bg-graphite-950"
                        >
                            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-graphite-400 transition-colors group-hover:text-amber-400">
                                {partner.subtitle}
                            </span>
                            <span className="mt-8 font-display text-xl font-bold tracking-tight text-graphite-950 transition-colors group-hover:text-white md:text-2xl">
                                {partner.name}
                            </span>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-graphite-400 transition-colors group-hover:text-amber-400">
                                →
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
