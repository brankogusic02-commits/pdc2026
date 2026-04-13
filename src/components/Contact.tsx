import { Phone, Mail, MapPin } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '../i18n';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/motion';

export function Contact() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const cards = [
    {
      icon: Phone,
      title: t.contact.phone,
      value: '+385 91 945 1637',
      extra: <a href="tel:+385919451637" className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">{t.contact.callUs}</a>,
    },
    {
      icon: Mail,
      title: t.contact.email,
      value: 'info@pdc.hr',
      extra: <a href="mailto:info@pdc.hr" className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">{t.contact.sendMessage}</a>,
    },
    {
      icon: MapPin,
      title: t.contact.location,
      value: 'Lučinići 19, Marinići',
      extra: <p className="text-sm text-slate-600">Viškovo 51216, Hrvatska</p>,
    },
  ];

  return (
    <section id="contact" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent">{t.contact.title}</h2>
            <p className="text-xl text-slate-600 mb-12">{t.contact.subtitle}</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={staggerItem}
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
                  className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 transition-all duration-300"
                >
                  <motion.div
                    className="w-12 h-12 bg-[#E9B308]/10 rounded-xl flex items-center justify-center mb-4"
                    whileHover={{ scale: 1.15, rotate: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Icon className="h-6 w-6 text-[#E9B308]" />
                  </motion.div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-2">{card.title}</h3>
                  <p className="text-xl font-semibold text-slate-900 mb-4">{card.value}</p>
                  {card.extra}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
