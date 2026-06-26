import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Wrench, Cog } from 'lucide-react';
import { useLanguage } from '../i18n';
import { Header } from './Header';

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
            <div className="flex min-h-screen items-center justify-center bg-concrete-100">
                <div className="text-center">
                    <h1 className="mb-4 font-display text-2xl font-bold text-graphite-950">Partner not found</h1>
                    <button onClick={() => navigate('/')} className="font-medium text-amber-700 hover:text-amber-600">
                        Go back home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <div className="min-h-screen bg-concrete-100 pb-16">
                <div className="container-pdc py-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="group mb-12 inline-flex items-center font-mono text-xs uppercase tracking-wider text-graphite-500 transition-colors hover:text-graphite-900"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        {t.nav.services}
                    </button>

                    {/* Header Section */}
                    <div className="mb-16 max-w-4xl">
                        <h1 className="heading-kerf font-display text-4xl font-bold text-graphite-950 md:text-5xl">
                            {partnerData.title}
                        </h1>
                        <p className="mt-6 text-xl leading-relaxed text-graphite-600">
                            {partnerData.description}
                        </p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid items-start gap-12 lg:grid-cols-3">
                        {/* Left Column: Equipment Details */}
                        <div className="space-y-8 lg:col-span-2">
                            {/* Equipment Section */}
                            {partnerData.equipment && (
                                <div className="rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-10">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-graphite-950">
                                            <Wrench className="h-6 w-6 text-amber-400" />
                                        </div>
                                        <h2 className="font-display text-2xl font-bold text-graphite-950">{partnerData.equipment.title}</h2>
                                    </div>

                                    <h3 className="mb-4 font-display text-xl font-semibold text-graphite-950">
                                        {partnerData.equipment.main}
                                    </h3>
                                    <p className="mb-8 leading-relaxed text-graphite-600">
                                        {partnerData.equipment.mainDescription}
                                    </p>

                                    {/* Accessories */}
                                    <div className="rounded-xl border border-graphite-200 bg-concrete-50 p-6">
                                        <h4 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-graphite-950">
                                            <Cog className="h-5 w-5 text-amber-600" />
                                            {t.nav.services}
                                        </h4>
                                        <ul className="grid gap-3 md:grid-cols-2">
                                            {partnerData.equipment.accessories.map((accessory: string, index: number) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
                                                    <span className="text-sm text-graphite-700">{accessory}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {/* Features Section */}
                            <div className="rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-10">
                                <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-graphite-950">
                                    <span className="h-6 w-1.5 rounded-full bg-amber-500"></span>
                                    Key Features &amp; Technologies
                                </h3>
                                <ul className="space-y-4">
                                    {partnerData.features.map((feature: string, index: number) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" />
                                            <span className="text-graphite-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right Column: Image */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-8">
                                {/* Equipment Image */}
                                <div className="mb-6 aspect-[4/3] overflow-hidden rounded-2xl border border-graphite-200 bg-graphite-100">
                                    {partnerData.image ? (
                                        <img
                                            src={partnerData.image}
                                            alt={`${partnerData.title} equipment`}
                                            className="h-full w-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                                (e.target as HTMLImageElement).parentElement!.classList.add('flex', 'items-center', 'justify-center');
                                                (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="text-center p-4"><div class="text-graphite-400 text-sm">Slika opreme</div><div class="text-graphite-300 text-xs mt-1">${partnerData.title}</div></div>`;
                                            }}
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center">
                                            <div className="p-4 text-center">
                                                <div className="text-sm text-graphite-400">Slika opreme</div>
                                                <div className="mt-1 text-xs text-graphite-300">{partnerData.title}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Partner Badge */}
                                <div className="overflow-hidden rounded-2xl bg-blueprint p-6 text-center">
                                    <h3 className="mb-2 font-display text-lg font-bold text-white">Official Partner</h3>
                                    <p className="text-sm text-graphite-300">
                                        We are proud certified operators of {partnerData.title} equipment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
