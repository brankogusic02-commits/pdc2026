import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { homeFaq } from '../content/faq';
import { Arrow, FaqList, PhoneIcon, SectionHead, WaIcon } from '../ui/bits';
import { Sign, signForSlug } from '../ui/Signs';
import { QuoteForm, serviceIndexFor } from '../ui/QuoteForm';
import { GrindingFeature } from './GrindingParts';
import { SignLinks, Steps } from './LandingParts';

const POLISH_CITIES = [
  ['brusenje-i-poliranje-betona-opatija', 'Opatija'],
  ['brusenje-i-poliranje-betona-krk', 'Krk'],
  ['brusenje-i-poliranje-betona-crikvenica', 'Crikvenica'],
] as const;

// Field names on the site board. Short UI labels only, no new claims.
const BOARD = {
  hr: { works: 'Radovi', area: 'Područje', contractor: 'Izvođač', areaValue: 'Rijeka, Opatija, Krk, cijeli Kvarner', photo: 'Otvor u armiranobetonskom zidu, zidna pila' },
  en: { works: 'Works', area: 'Area', contractor: 'Contractor', areaValue: 'Rijeka, Opatija, Krk, all of Kvarner', photo: 'Opening in a reinforced concrete wall, wall saw' },
  de: { works: 'Arbeiten', area: 'Gebiet', contractor: 'Ausführung', areaValue: 'Rijeka, Opatija, Krk, ganze Kvarner-Bucht', photo: 'Öffnung in Stahlbetonwand, Wandsäge' },
};

export function HomePage() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const b2b = b2bLandingPages[language];
  const board = BOARD[language];
  const works = [
    { to: '/usluge/rezanje-betona-rijeka', label: c.nav.cut, sign: 'cut' as const },
    { to: '/usluge/busenje-betona-rijeka', label: c.nav.drill, sign: 'drill' as const },
    { to: '/usluge/brusenje-i-poliranje-betona-rijeka', label: c.nav.grind, sign: 'grind' as const },
  ];
  const row = 'grid grid-cols-[5.5rem_1fr] items-center gap-x-3 border-t-2 border-white/40 py-3 sm:grid-cols-[7.5rem_1fr]';
  const field = 'font-cond text-[17px] font-semibold leading-tight text-plava-pale sm:text-[19px]';

  return (
    <>
      {/* HERO: the site board */}
      <section className="on-blue wrap pt-3 sm:pt-5">
        <div className="board">
          <div className="board-in grid lg:grid-cols-12">
            <div className="px-4 pb-2 pt-6 sm:px-8 sm:pt-9 lg:col-span-7 lg:px-11 lg:pt-12">
              <h1 className="display text-[2.9rem] sm:text-[4.5rem] xl:text-[5.6rem]">
                {c.hero.titleA} {c.hero.titleB}
              </h1>
              <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-white sm:text-xl">{c.hero.lead}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${SITE.phone}`} data-track="hero" className="btn-signal min-h-[56px] text-[21px]">
                  <PhoneIcon />
                  {c.hero.call} <span>{SITE.phoneDisplay}</span>
                </a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="hero" className="btn-line-light min-h-[56px]">
                  <WaIcon className="h-5 w-5" />
                  {c.hero.whatsapp}
                </a>
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {c.hero.note.split(' · ').map((n) => (
                  <li key={n} className="flex items-center gap-2 font-cond text-[18px] font-semibold leading-tight">
                    <Sign kind="check" invert className="h-5 w-5" />
                    {n.charAt(0).toUpperCase() + n.slice(1)}
                  </li>
                ))}
              </ul>

              <dl className="mt-8">
                <div className="grid items-center gap-x-3 gap-y-2.5 border-t-2 border-white/40 py-3 sm:grid-cols-[7.5rem_1fr]">
                  <dt className={field}>{board.works}</dt>
                  <dd className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-x-5">
                    {works.map((w) => (
                      <Link key={w.to} to={w.to} className="group flex flex-col items-start gap-2 font-cond text-[22px] font-bold leading-none underline-offset-4 hover:underline sm:flex-row sm:items-center sm:text-[24px]">
                        <Sign kind={w.sign} invert className="h-12 w-12 sm:h-10 sm:w-10" />
                        {w.label}
                      </Link>
                    ))}
                  </dd>
                </div>
                <div className={row}>
                  <dt className={field}>{board.area}</dt>
                  <dd className="font-cond text-[21px] font-bold leading-tight sm:text-[24px]">{board.areaValue}</dd>
                </div>
                <div className={row}>
                  <dt className={field}>{board.contractor}</dt>
                  <dd className="font-cond text-[21px] font-bold leading-tight sm:text-[24px]">
                    {SITE.legalName}, {SITE.address.city}
                    <span className="block text-[17px] font-semibold text-plava-pale sm:ml-3 sm:inline sm:text-[19px]">{SITE.contactPerson}</span>
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="relative border-t-[3px] border-white bg-plava-deep lg:col-span-5 lg:border-l-[3px] lg:border-t-0">
              <Pic
                name="hero-wall"
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="Operater uz zid od armiranog betona s izrezanim otvorom i zidnom pilom"
                className="aspect-[5/4] h-full w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto"
              />
              <figcaption className="tag absolute bottom-3 left-3 bg-white py-1.5 text-ink">{board.photo}</figcaption>
            </figure>
          </div>
        </div>

        {/* Rating plate: the key figures, laid out like a machine nameplate */}
        <dl className="on-light mt-3 grid grid-cols-2 overflow-hidden rounded-plate border-[3px] border-ink bg-white text-ink lg:grid-cols-4">
          {c.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col-reverse justify-end px-4 py-4 sm:px-6 sm:py-5 ${i % 2 ? 'border-l-2 border-ink' : ''} ${i > 1 ? 'border-t-2 border-ink lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l-2' : ''}`}>
              <dt className="mt-1.5 max-w-[15rem] text-[15px] leading-snug text-ink-3">{f.label}</dt>
              <dd className="whitespace-nowrap">
                <span className="display text-[2.6rem] sm:text-6xl">{f.value}</span>
                <span className="ml-1.5 font-cond text-xl font-semibold text-ink-3">{f.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* GRINDING & POLISHING */}
      <div className="mt-14 md:mt-20">
        <GrindingFeature />
      </div>

      {/* SERVICES */}
      <section id="usluge" className="scroll-mt-20 py-14 md:py-20">
        <div className="wrap">
          <SectionHead title={c.services.title} lead={c.services.lead} />
          <ul className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {c.services.items.map((s) => (
              <li key={s.slug}>
                <Link to={`/usluge/${s.slug}`} className="group grid h-full grid-cols-[5rem_1fr] overflow-hidden rounded-plate border-[3px] border-plava bg-white hover:bg-plava-wash sm:grid-cols-[6.5rem_1fr]">
                  <span className="flex items-center justify-center bg-plava">
                    <Sign kind={signForSlug(s.slug)} bare className="h-16 w-16 sm:h-20 sm:w-20" />
                  </span>
                  <span className="flex flex-col px-4 py-3.5 sm:px-5 sm:py-4">
                    <span className="font-cond text-[25px] font-bold leading-[1.05] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 sm:text-[27px]">{s.name}</span>
                    <span className="mt-1.5 leading-snug text-ink-3">{s.use}</span>
                    <span className="mt-auto pt-3">
                      <span className="tag border-2 border-ink bg-white text-ink">{s.spec}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-3">
            <span>{c.services.cities}</span>
            {POLISH_CITIES.map(([slug, city]) => (
              <Link key={slug} to={`/usluge/${slug}`} className="link-u font-semibold text-ink">
                {city}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white py-14 md:py-20">
        <div className="wrap">
          <SectionHead title={c.process.title} />
          <Steps steps={c.process.steps} />
        </div>
      </section>

      {/* EQUIPMENT */}
      <section className="py-14 md:py-20">
        <div className="wrap">
          <SectionHead title={c.equipment.title} lead={c.equipment.lead} />
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <table className="w-full self-start border-b-[3px] border-ink text-left">
              <tbody>
                {c.equipment.items.map((e) => (
                  <tr key={e.name} className="border-t-[3px] border-ink">
                    <th scope="row" className="block pb-2 pt-4 align-top font-normal sm:table-cell sm:pb-4 sm:pr-4">
                      <span className="block text-[15px] leading-tight text-ink-mute">{e.role}</span>
                      <Link to={e.href} className="mt-1 inline-block font-cond text-[24px] font-bold leading-tight underline-offset-4 hover:underline">
                        {e.name}
                      </Link>
                    </th>
                    <td className="block pb-4 align-bottom sm:table-cell sm:pt-4 sm:text-right">
                      <span className="tag border-2 border-ink bg-white text-left leading-tight">{e.spec}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figure>
              <Pic name="blade" eager sizes="(min-width: 1024px) 45vw, 100vw" alt="Zidna pila s dijamantnim listom na betonskom zidu" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="mt-2 text-[15px] text-ink-mute">{language === 'hr' ? 'Foto: Husqvarna' : language === 'de' ? 'Foto: Husqvarna' : 'Photo: Husqvarna'}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* CONTRACTORS */}
      <section className="on-blue bg-plava-deep py-14 text-white md:py-20">
        <div className="wrap">
          <SectionHead dark title={c.contractors.title} lead={c.contractors.lead} />
          <SignLinks
            light
            links={b2bLandingPageOrder.map((s) => ({ to: `/${s}`, label: b2b[s].breadcrumb, notes: b2b[s].hero.trustPoints.slice(0, 2) }))}
          />
        </div>
      </section>

      {/* AREA */}
      <section className="bg-white py-14 md:py-20">
        <div className="wrap">
          <SectionHead sign="pin" title={c.area.title} lead={c.area.lead} />
          <ul className="mt-8 flex flex-wrap gap-2">
            {c.area.places.map((p) => (
              <li key={p} className="rounded-tag bg-plava px-3.5 py-2 font-cond text-[22px] font-bold leading-none text-white sm:text-[26px]">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20">
        <div className="wrap">
          <SectionHead title={c.faq.title} />
          <div className="mt-8">
            <FaqList items={homeFaq[language]} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection source="naslovnica" />
    </>
  );
}

export function ContactSection({ source, title }: { source: string; title?: string; num?: string }) {
  const service = serviceIndexFor(source);
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const dt = 'font-cond text-[17px] font-semibold leading-tight text-plava-pale';
  return (
    <section id="kontakt" className="on-blue scroll-mt-20 bg-plava py-14 text-white md:py-20">
      <div className="wrap">
        <SectionHead dark title={title ?? c.title} lead={c.lead} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:order-2 lg:col-span-5">
            <a href={`tel:${SITE.phone}`} data-track="contact" className="group block rounded-plate bg-signal p-1 text-ink hover:bg-signal-hover">
              <span className="block rounded-[7px] border-2 border-ink px-4 py-4 sm:px-5">
                <span className="flex items-center gap-2 font-cond text-[19px] font-semibold leading-tight">
                  <PhoneIcon /> {c.phone}, {SITE.contactPerson}
                </span>
                <span className="display mt-1.5 block whitespace-nowrap text-[2.7rem] sm:text-[3.4rem]">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <dl className="mt-6 grid gap-y-4 border-t-2 border-white/40 pt-5 text-lg">
              <div>
                <dt className={dt}>{c.whatsapp}</dt>
                <dd>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="contact" className="inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4">
                    <WaIcon className="h-5 w-5" /> {SITE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={dt}>{c.email}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} data-track="contact" className="font-semibold underline decoration-2 underline-offset-4">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={dt}>{c.address}</dt>
                <dd>
                  {SITE.address.street}, {SITE.address.zip} {SITE.address.city}
                </dd>
              </div>
              <div>
                <dt className={dt}>{c.hours}</dt>
                <dd>{c.hoursValue}</dd>
              </div>
            </dl>
          </div>
          <div className="on-light rounded-plate bg-white p-4 text-ink sm:p-7 lg:order-1 lg:col-span-7">
            <QuoteForm source={source} service={service} />
          </div>
        </div>

        <div className="mt-12 border-t-2 border-white/40 pt-8">
          <h3 className="font-cond text-[28px] font-bold leading-tight">{c.reviewsTitle}</h3>
          <div className="on-light mt-4 grid gap-3 md:grid-cols-2">
            {SITE.reviews.map((r) => (
              <figure key={r.name} className="rounded-plate bg-white p-5 text-ink">
                <p className="flex gap-0.5 text-plava" aria-label={`${r.stars}/5`}>
                  {Array.from({ length: r.stars }, (_, i) => (
                    <svg key={i} viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L10 14.9l-5.3 2.8 1.1-5.9L1.5 7.7l5.9-.8Z" /></svg>
                  ))}
                </p>
                <blockquote lang="hr" className="mt-2 text-lg leading-relaxed">„{r.text}“</blockquote>
                <figcaption className="mt-3 text-[15px] font-semibold text-ink-3">{r.name}, {c.reviewSource}</figcaption>
              </figure>
            ))}
          </div>
          <a href={SITE.googleReviews} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4">
            {c.reviewsLink} <Arrow className="h-3.5 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
