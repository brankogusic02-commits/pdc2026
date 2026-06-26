import { useLanguage } from '../i18n';
import { Building2, Shield, Award, Users, Zap, Target } from 'lucide-react';

export function AboutUs() {
    const { t } = useLanguage();
    const data = t.aboutUs;

    const reasonIcons = [Zap, Shield, Users];

    return (
        <section id="about" className="border-t border-graphite-200 bg-concrete-100 py-20 md:py-28">
            <div className="container-pdc">
                {/* Header */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="eyebrow eyebrow-amber mb-4 justify-center">
                        <span className="kerf-bar !w-6" />
                        PDC
                    </span>
                    <h2 className="text-3xl font-bold text-graphite-950 md:text-4xl">
                        {data.title}
                    </h2>
                    <div className="mt-6 space-y-4 text-lg leading-relaxed text-graphite-600">
                        {data.intro.map((paragraph: string, i: number) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                </div>

                {/* Expertise Section */}
                <div className="mx-auto mb-16 max-w-4xl rounded-2xl border border-graphite-200 bg-white p-8 shadow-card md:p-12">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-lg bg-amber-500/15 p-3">
                            <Award className="h-6 w-6 text-amber-700" />
                        </div>
                        <h3 className="font-display text-2xl font-bold text-graphite-950">{data.expertiseTitle}</h3>
                    </div>
                    <p className="text-lg leading-relaxed text-graphite-600">{data.expertiseText}</p>
                </div>

                {/* Why Choose PDC */}
                <div className="mx-auto mb-16 max-w-6xl">
                    <h3 className="mb-12 text-center font-display text-2xl font-bold text-graphite-950 md:text-3xl">
                        {data.whyChooseTitle}
                    </h3>
                    <div className="grid gap-6 md:grid-cols-3">
                        {data.reasons.map((reason: { title: string; description: string }, index: number) => {
                            const IconComponent = reasonIcons[index] || Building2;
                            return (
                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-2xl border border-graphite-200 bg-white p-8 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
                                >
                                    <span className="absolute right-6 top-6 font-mono text-sm font-medium text-graphite-300">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div className="mb-6 inline-flex rounded-xl bg-graphite-950 p-4 transition-colors group-hover:bg-amber-500">
                                        <IconComponent className="h-7 w-7 text-amber-400 transition-colors group-hover:text-graphite-950" />
                                    </div>
                                    <h4 className="mb-3 font-display text-xl font-bold text-graphite-950">
                                        {reason.title}
                                    </h4>
                                    <p className="leading-relaxed text-graphite-600">
                                        {reason.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mission */}
                <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-blueprint p-8 text-center md:p-14">
                    <div className="mb-6 inline-flex rounded-xl bg-amber-500 p-4">
                        <Target className="h-8 w-8 text-graphite-950" />
                    </div>
                    <h3 className="mb-4 font-display text-2xl font-bold text-white">{data.missionTitle}</h3>
                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-graphite-200">{data.missionText}</p>
                </div>
            </div>
        </section>
    );
}

