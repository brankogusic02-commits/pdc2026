import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-blueprint py-20 text-white md:py-28">
      <div className="container-pdc">
        <div className="mb-12 max-w-3xl">
          <span className="eyebrow mb-4 text-amber-400">
            <span className="kerf-bar !w-6" />
            {t.nav.contact}
          </span>
          <h2 className="text-4xl font-bold text-white md:text-5xl">{t.contact.title}</h2>
          <p className="mt-5 text-lg text-graphite-200 md:text-xl">{t.contact.subtitle}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="tel:+385919451637"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-amber-500/40 hover:bg-white/10"
            >
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/15">
                <Phone className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite-400">{t.contact.phone}</h3>
                <p className="mt-2 font-display text-lg font-semibold text-white">+385 91 945 1637</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-amber-400">
                  {t.contact.callUs.replace(' →', '')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>

            <a
              href="mailto:info@pdc.hr"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-amber-500/40 hover:bg-white/10"
            >
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/15">
                <Mail className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite-400">{t.contact.email}</h3>
                <p className="mt-2 font-display text-lg font-semibold text-white">info@pdc.hr</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-amber-400">
                  {t.contact.sendMessage.replace(' →', '')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-7 sm:col-span-2">
              <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500/15">
                <MapPin className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite-400">{t.contact.location}</h3>
              <p className="mt-2 font-display text-lg font-semibold text-white">Lučinići 19, Marinići</p>
              <p className="mt-1 text-sm text-graphite-300">Viškovo 51216, Hrvatska</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="PDC lokacija — Lučinići 19, Marinići, Viškovo"
              src="https://maps.google.com/maps?q=Lu%C4%8Dini%C4%87i%2019%2C%20Marini%C4%87i%2C%20Vi%C5%A1kovo%2051216&z=14&hl=hr&output=embed"
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
