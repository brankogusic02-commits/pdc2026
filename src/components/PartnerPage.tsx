import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n';
import { images } from '../assets/images';

export function PartnerPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useLanguage();

    // Helper to get partner data based on ID
    // We perform a safe cast or check since t.partners.items is now defined
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const partnerData = (t.partners as any).items?.[id as string];

    if (!partnerData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Partner not found</h1>
                    <button onClick={() => navigate('/')} className="text-pdc-yellow hover:text-yellow-600 font-medium">
                        Go back home
                    </button>
                </div>
            </div>
        );
    }

    // Map IDs to specific images
    const partnerImages: Record<string, string> = {
        'husqvarna': images.partners.husqvarna,
        'atlas-copco': images.partners.atlasCopco,
        'hilti': images.partners.hilti
    };

    const logoSrc = partnerImages[id === 'atlasCopco' ? 'atlas-copco' : id || ''] || '';

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation Bar Placeholder or Simple Back Button */}
            <div className="container mx-auto px-4 py-8">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-12 group"
                >
                    <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    {t.nav.services} {/* Using "Services" or generic "Back" if available, functionally acts as Back */}
                </button>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Content */}
                    <div className="animate-fade-in-up">
                        <div className="h-24 flex items-center mb-8">
                            <img
                                src={logoSrc}
                                alt={`${partnerData.title} logo`}
                                className="h-full object-contain max-w-[200px]"
                            />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                            {partnerData.title}
                        </h1>

                        <p className="text-xl text-slate-600 leading-relaxed mb-10">
                            {partnerData.description}
                        </p>

                        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                            <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-[#E9B308] rounded-full"></span>
                                Key Features & Technologies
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
                    </div>

                    {/* Right Column: Visual/Context Image placeholder or styled box */}
                    <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="aspect-square bg-slate-900 rounded-3xl overflow-hidden relative">
                            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 to-slate-800/90"></div>

                            <div className="relative h-full flex flex-col items-center justify-center text-center p-12">
                                <span className="inline-block p-4 rounded-full bg-[#E9B308]/20 mb-6">
                                    <img src={logoSrc} alt="logo icon" className="h-12 w-auto brightness-0 invert opacity-100" />
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-4">Official Partner</h3>
                                <p className="text-slate-300">
                                    We are proud certified operators of {partnerData.title} equipment.
                                </p>
                            </div>
                        </div>

                        {/* Decorative element */}
                        <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-[#E9B308]/30 rounded-3xl"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
