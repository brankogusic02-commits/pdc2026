import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Wrench, Cog } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';
import { Header } from './Header';
import { AnimatedSection } from '../lib/AnimatedSection';

const i18n: Record<string, Record<Language, string>> = {
    notFound: { hr: 'Partner nije pronađen', en: 'Partner not found', de: 'Partner nicht gefunden' },
    goBack: { hr: 'Povratak na početnu', en: 'Go back home', de: 'Zurück zur Startseite' },
    features: { hr: 'Ključne značajke i tehnologije', en: 'Key Features & Technologies', de: 'Hauptmerkmale und Technologien' },
    officialPartner: { hr: 'Službeni partner', en: 'Official Partner', de: 'Offizieller Partner' },
    proudOperators: {
        hr: 'Ponosni smo certificirani operateri {title} opreme.',
        en: 'We are proud certified operators of {title} equipment.',
        de: 'Wir sind stolze zertifizierte Bediener von {title}-Ausrüstung.',
    },
    equipmentAlt: { hr: '{title} oprema', en: '{title} equipment', de: '{title} Ausrüstung' },
    imageLabel: { hr: 'Slika opreme', en: 'Equipment image', de: 'Ausrüstungsbild' },
};

export function PartnerPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t, language } = useLanguage();

    // Helper to get partner data based on ID
    // We perform a safe cast or check since t.partners.items is now defined
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const partnerData = (t.partners as any).items?.[id as string];

    if (!partnerData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">{i18n.notFound[language]}</h1>
                    <button onClick={() => navigate('/')} className="text-pdc-yellow hover:text-yellow-600 font-medium">
                        {i18n.goBack[language]}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-white pb-16">
                <div className="container mx-auto px-4 py-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-12 group"
                    >
                        <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        {t.nav.services}
                    </button>

                    {/* Header Section */}
                    <AnimatedSection className="max-w-4xl mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                            {partnerData.title}
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed">
                            {partnerData.description}
                        </p>
                    </AnimatedSection>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-3 gap-12 items-start">
                        {/* Left Column: Equipment Details */}
                        <AnimatedSection delay={0.15} className="lg:col-span-2 space-y-10">
                            {/* Equipment Section */}
                            {partnerData.equipment && (
                                <div className="bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="p-3 bg-[#E9B308]/10 rounded-xl">
                                            <Wrench className="h-6 w-6 text-[#E9B308]" />
                                        </div>
                                        <h2 className="text-2xl font-bold text-slate-900">{partnerData.equipment.title}</h2>
                                    </div>

                                    <h3 className="text-xl font-semibold text-slate-900 mb-4">
                                        {partnerData.equipment.main}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed mb-8">
                                        {partnerData.equipment.mainDescription}
                                    </p>

                                    {/* Accessories */}
                                    <div className="bg-white rounded-2xl p-6 border border-slate-200">
                                        <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                            <Cog className="h-5 w-5 text-[#E9B308]" />
                                            {t.nav.services}
                                        </h4>
                                        <ul className="grid md:grid-cols-2 gap-3">
                                            {partnerData.equipment.accessories.map((accessory: string, index: number) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <CheckCircle2 className="h-5 w-5 text-[#E9B308] flex-shrink-0 mt-0.5" />
                                                    <span className="text-slate-700 text-sm">{accessory}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {/* Features Section */}
                            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200">
                                <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                                    <span className="w-1.5 h-6 bg-[#E9B308] rounded-full"></span>
                                    {i18n.features[language]}
                                </h3>
                                <ul className="space-y-4">
                                    {partnerData.features.map((feature: string, index: number) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-[#E9B308] flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </AnimatedSection>

                        {/* Right Column: Image */}
                        <AnimatedSection direction="right" delay={0.3} className="lg:col-span-1">
                            <div className="sticky top-8">
                                {/* Equipment Image Placeholder */}
                                <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 mb-6">
                                    {partnerData.image ? (
                                        <img
                                            src={partnerData.image}
                                            alt={i18n.equipmentAlt[language].replace('{title}', partnerData.title)}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                // Fallback to placeholder if image fails to load
                                                (e.target as HTMLImageElement).style.display = 'none';
                                                (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
                                                (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="text-center p-4"><div class="text-slate-400 text-sm">Slika opreme</div><div class="text-slate-300 text-xs mt-1">${partnerData.title}</div></div>`;
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <div className="text-center p-4">
                                                <div className="text-slate-400 text-sm">Slika opreme</div>
                                                <div className="text-slate-300 text-xs mt-1">{partnerData.title}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Partner Badge */}
                                <div className="bg-slate-900 rounded-2xl p-6 text-center">
                                    <h3 className="text-lg font-bold text-white mb-2">{i18n.officialPartner[language]}</h3>
                                    <p className="text-slate-400 text-sm">
                                        {i18n.proudOperators[language].replace('{title}', partnerData.title)}
                                    </p>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </>
    );
}

