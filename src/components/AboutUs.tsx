import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useLanguage } from '../i18n';
import { Building2, Shield, Award, Users, Zap, Target } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from '../lib/motion';

export function AboutUs() {
    const { t } = useLanguage();
    const data = t.aboutUs;
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    const reasonIcons = [Zap, Shield, Users];

    return (
        <section id="about" className="py-20 bg-white border-t border-slate-200" ref={ref}>
            <div className="container mx-auto px-4">
                {/* Header */}
                <motion.div
                    className="max-w-4xl mx-auto text-center mb-16"
                    variants={fadeInUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
                        {data.title}
                    </h2>
                    <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                        {data.intro.map((paragraph: string, i: number) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                </motion.div>

                {/* Expertise Section */}
                <motion.div
                    className="max-w-4xl mx-auto mb-16 bg-slate-50 rounded-3xl p-8 md:p-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <motion.div
                            className="p-3 bg-[#E9B308]/10 rounded-xl"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <Award className="h-6 w-6 text-[#E9B308]" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-slate-900">{data.expertiseTitle}</h3>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-lg">{data.expertiseText}</p>
                </motion.div>

                {/* Why Choose PDC */}
                <div className="max-w-5xl mx-auto mb-16">
                    <motion.h3
                        className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        {data.whyChooseTitle}
                    </motion.h3>
                    <motion.div
                        className="grid md:grid-cols-3 gap-8"
                        variants={staggerContainer}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        {data.reasons.map((reason: { title: string; description: string }, index: number) => {
                            const IconComponent = reasonIcons[index] || Building2;
                            return (
                                <motion.div
                                    key={index}
                                    variants={staggerItem}
                                    whileHover={{ y: -6, borderColor: 'rgba(233, 179, 8, 0.3)' }}
                                    className="group p-8 rounded-2xl bg-slate-50 hover:bg-[#E9B308]/10 transition-all duration-300 border border-slate-100"
                                >
                                    <motion.div
                                        className="inline-flex p-4 bg-white rounded-xl shadow-sm mb-6 group-hover:shadow-md transition-shadow"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <IconComponent className="h-8 w-8 text-[#E9B308]" />
                                    </motion.div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                                        {reason.title}
                                    </h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        {reason.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Mission */}
                <motion.div
                    className="max-w-4xl mx-auto bg-slate-900 rounded-3xl p-8 md:p-12 text-center"
                    variants={scaleIn}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    custom={5}
                >
                    <motion.div
                        className="inline-flex p-4 bg-[#E9B308] rounded-xl mb-6"
                        whileHover={{ scale: 1.15, rotate: 10 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        <Target className="h-8 w-8 text-slate-900" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-4">{data.missionTitle}</h3>
                    <p className="text-slate-300 leading-relaxed text-lg">{data.missionText}</p>
                </motion.div>
            </div>
        </section>
    );
}
