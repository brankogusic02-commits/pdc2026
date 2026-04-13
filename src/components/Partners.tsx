import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '../i18n';
import { fadeInUp } from '../lib/motion';

export function Partners() {
    const { t } = useLanguage();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    const partners = [
        { name: 'HUSQVARNA', id: 'husqvarna', subtitle: 'GRAĐEVINARSTVO' },
        { name: 'ATLAS COPCO', id: 'atlasCopco', subtitle: 'ENERGETSKA TEHNIKA' },
        { name: 'HILTI', id: 'hilti', subtitle: 'PROFESIONALNI ALATI' },
        { name: 'HABITAT GLASS', id: 'habitat-glass', subtitle: 'PARTNER' },
    ];

    return (
        <section id="partners" className="py-16 bg-slate-50 border-t border-slate-200" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.div
                    className="text-center mb-12 max-w-2xl mx-auto"
                    variants={fadeInUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">{t.partners.title}</h2>
                    <p className="text-slate-600">{t.partners.subtitle}</p>
                </motion.div>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                    {partners.map((partner, i) => (
                        <motion.div
                            key={partner.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                        >
                            <Link
                                to={`/partners/${partner.id}`}
                                className="group relative transition-all duration-300"
                            >
                                <motion.div
                                    className="flex flex-col items-center"
                                    whileHover={{ scale: 1.08 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <span className="text-xl md:text-2xl font-bold text-slate-400 group-hover:text-slate-900 transition-colors duration-300">
                                        {partner.name}
                                    </span>
                                    <span className="text-[10px] text-slate-400 group-hover:text-[#E9B308] font-bold tracking-widest mt-1 transition-colors duration-300">
                                        {partner.subtitle}
                                    </span>
                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
