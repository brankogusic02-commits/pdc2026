import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { homeFaq } from '../content/faq';
import { Arrow, FaqList, PhoneIcon, SectionHead, WaIcon } from '../ui/bits';
import { QuoteForm, serviceIndexFor } from '../ui/QuoteForm';
import { GrindingFeature } from './GrindingParts';

const POLISH_CITIES = [
  ['brusenje-i-poliranje-betona-opatija', 'Opatija'],
  ['brusenje-i-poliranje-betona-krk', 'Krk'],
  ['brusenje-i-poliranje-betona-crikvenica', 'Crikvenica'],
] as const;

const AREA = {
  hr: 'Rijeka · Opatija · Krk · cijeli Kvarner',
  en: 'Rijeka · Opatija · Krk · all of Kvarner',
  de: 'Rijeka · Opatija · Krk · ganze Kvarner-Bucht',
};

/** The PDC mark: a yellow band with the blade notch from the logo. */
export function Kerf({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 24" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M0 8h262c6 0 9-4 11-8 2 4 5 8 11 8h116v16H0Z" fill="#F6C11F" />
    </svg>
  );
}

export function HomePage() {
  const { language, t } = useLanguage();
  const c = homeCopy[language];
  const b2b = b2bLandingPages[language];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="wrap grid gap-10 pb-12 pt-8 md:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-20">
          <div className="flex flex-col lg:col-span-7">
            <p className="label text-ink-mute">{AREA[language]}</p>
            <h1 className="display mt-6 text-[2.75rem] sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[6rem]">
              {c.hero.titleA}{' '}
              <span className="relative inline-block">
                {c.hero.titleB}
                <Kerf className="absolute -bottom-3 left-0 h-4 w-full sm:-bottom-4 sm:h-5" />
              </span>
            </h1>
            <p className="mt-12 max-w-xl text-lg leading-relaxed text-ink-3 sm:text-xl">{c.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${SITE.phone}`} data-track="hero" className="btn-signal text-base">
                <PhoneIcon />
                {c.hero.call} <span className="font-mono">{SITE.phoneDisplay}</span>
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="hero" className="btn-line text-base">
                <WaIcon className="h-5 w-5" />
                {c.hero.whatsapp}
              </a>
            </div>
            <p className="label mt-4 text-ink-mute">{c.hero.note}</p>
          </div>

          <figure className="relative lg:col-span-5">
            <Pic
              name="hero-wall"
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="Operater uz zid od armiranog betona s izrezanim otvorom i zidnom pilom"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="label absolute bottom-0 left-0 bg-ink px-3 py-2 text-paper-light">
              {language === 'hr' ? 'Otvor u armiranobetonskom zidu · zidna pila' : language === 'de' ? 'Öffnung in Stahlbetonwand · Wandsäge' : 'Opening in a reinforced concrete wall · wall saw'}
            </figcaption>
          </figure>
        </div>

        {/* Facts strip */}
        <div className="border-y border-ink bg-paper-light">
          <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-6 pr-4 ${i % 2 ? 'border-l border-line pl-4 sm:pl-6' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="display text-4xl sm:text-5xl">{f.value}</span>
                  <span className="ml-1 font-mono text-sm text-ink-mute">{f.unit}</span>
                  <span className="mt-2 block max-w-[16rem] text-sm leading-snug text-ink-3">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICES */}
      <section id="usluge" className="scroll-mt-20 py-20 md:py-28">
        <div className="wrap">
          <SectionHead num={c.services.num} title={c.services.title} lead={c.services.lead} />
          <ul className="mt-12 border-b border-ink md:ml-[16.666%]">
            {c.services.items.map((s, i) => (
              <li key={s.slug} className="border-t border-ink">
                <Link
                  to={`/usluge/${s.slug}`}
                  className="group grid items-baseline gap-x-6 gap-y-2 py-6 transition-colors hover:bg-signal md:grid-cols-12 md:px-3"
                >
                  <span className="label text-ink-mute md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="display-md text-3xl sm:text-4xl md:col-span-5">{s.name}</span>
                  <span className="text-ink-3 md:col-span-4">{s.use}</span>
                  <span className="flex items-center justify-between font-mono text-sm md:col-span-2">
                    {s.spec}
                    <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-3 md:ml-[16.666%]">
            <span>{c.services.cities}</span>
            {POLISH_CITIES.map(([slug, city]) => (
              <Link key={slug} to={`/usluge/${slug}`} className="font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:text-ink">
                {city}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* GRINDING & POLISHING */}
      <GrindingFeature />

      {/* PHOTO BAND */}
      <section aria-label="Oprema na gradilištu" className="relative">
        <Pic name="saw-cart" sizes="100vw" alt="Zidna pila na kolicima na gradilištu (foto: Husqvarna)" className="h-[46vh] min-h-[280px] w-full object-cover md:h-[70vh]" />
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead num={c.process.num} title={c.process.title} />
          <ol className="mt-12 grid gap-px bg-ink sm:grid-cols-2 md:ml-[16.666%] lg:grid-cols-4">
            {c.process.steps.map((s, i) => (
              <li key={s.t} className="bg-paper p-6 pt-5">
                <span className="display block text-6xl text-ink/15">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-ink-3">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EQUIPMENT */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead num={c.equipment.num} title={c.equipment.title} lead={c.equipment.lead} />
          <div className="mt-12 grid gap-10 md:ml-[16.666%] lg:grid-cols-2">
            <table className="w-full self-start text-left">
              <tbody>
                {c.equipment.items.map((e) => (
                  <tr key={e.name} className="border-t border-ink last:border-b">
                    <th scope="row" className="py-5 pr-4 align-top">
                      <Link to={e.href} className="text-lg font-bold underline-offset-4 hover:underline">
                        {e.name}
                      </Link>
                      <span className="mt-1 block font-normal text-ink-mute">{e.role}</span>
                    </th>
                    <td className="py-5 text-right align-top font-mono text-sm">{e.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pic name="blade" sizes="(min-width: 1024px) 35vw, 100vw" alt="Zidna pila s dijamantnim listom na betonskom zidu" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* CONTRACTORS */}
      <section className="bg-ink py-20 text-paper-light md:py-28">
        <div className="wrap">
          <SectionHead dark num={c.contractors.num} title={c.contractors.title} lead={c.contractors.lead} />
          <ul className="mt-12 grid border-b border-line-dark md:ml-[16.666%] md:grid-cols-2 md:gap-x-10">
            {b2bLandingPageOrder.map((s) => (
              <li key={s} className="border-t border-line-dark">
                <Link to={`/${s}`} className="group flex items-start justify-between gap-6 py-5">
                  <span>
                    <span className="block text-xl font-bold group-hover:text-signal">{b2b[s].breadcrumb}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{b2b[s].hero.trustPoints.slice(0, 2).join(' · ')}</span>
                  </span>
                  <Arrow className="mt-1.5 h-5 w-5 shrink-0 text-signal transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AREA */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead num={c.area.num} title={c.area.title} lead={c.area.lead} />
          <p className="display-md mt-12 text-3xl leading-snug text-ink sm:text-5xl md:ml-[16.666%]">
            {c.area.places.map((p, i) => (
              <span key={p}>
                <span className="whitespace-nowrap">{p}</span>
                {i < c.area.places.length - 1 && <span className="mx-2 text-ink-soft sm:mx-3" aria-hidden>/</span>}{' '}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <SectionHead num={c.faq.num} title={c.faq.title} />
          <div className="mt-10 md:ml-[16.666%]">
            <FaqList items={homeFaq[language]} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection source="naslovnica" />
    </>
  );
}

export function ContactSection({ source, title, num }: { source: string; title?: string; num?: string }) {
  const service = serviceIndexFor(source);
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  return (
    <section id="kontakt" className="scroll-mt-20 bg-paper-2 py-20 md:py-28">
      <div className="wrap">
        <SectionHead num={num ?? c.num} title={title ?? c.title} lead={c.lead} />
        <div className="mt-12 grid gap-12 md:ml-[16.666%] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm source={source} service={service} />
          </div>
          <dl className="space-y-6 lg:col-span-5 lg:border-l lg:border-ink lg:pl-10">
            <div>
              <dt className="label text-ink-mute">{c.phone} · {SITE.contactPerson}</dt>
              <dd>
                <a href={`tel:${SITE.phone}`} data-track="contact" className="display text-4xl hover:underline sm:text-5xl">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-mute">{c.whatsapp}</dt>
              <dd>
                <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="contact" className="inline-flex items-center gap-2 text-lg font-semibold hover:underline">
                  <WaIcon className="h-5 w-5" /> {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-mute">{c.email}</dt>
              <dd>
                <a href={`mailto:${SITE.email}`} data-track="contact" className="text-lg font-semibold hover:underline">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-mute">{c.address}</dt>
              <dd className="text-lg">
                {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
              </dd>
            </div>
            <div>
              <dt className="label text-ink-mute">{c.hours}</dt>
              <dd className="text-lg">{c.hoursValue}</dd>
            </div>
            <div>
              <dt className="label text-ink-mute">{c.reviews}</dt>
              <dd>
                <a href={SITE.googleReviews} target="_blank" rel="noopener" className="text-lg font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:decoration-ink">
                  {c.reviewsLink} ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="mt-16 md:ml-[16.666%]">
          <p className="label text-ink-mute">{c.reviewsTitle}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {SITE.reviews.map((r) => (
              <figure key={r.name} className="border-l-4 border-signal bg-paper-light p-5">
                <p className="text-signal-ink" aria-label={`${r.stars}/5`}>{'★'.repeat(r.stars)}</p>
                <blockquote lang="hr" className="mt-2 text-lg leading-relaxed text-ink">„{r.text}“</blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-ink-3">{r.name} · {c.reviewSource}</figcaption>
              </figure>
            ))}
          </div>
          <a href={SITE.googleReviews} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold underline decoration-signal decoration-2 underline-offset-4">
            {c.reviewsLink} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
