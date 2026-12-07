import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { homeFaq } from '../content/faq';
import { FaqBlock, PhoneIcon, Review, SectionHead, WaIcon } from '../ui/bits';
import { Sign, signForSlug } from '../ui/Signs';
import { QuoteForm, serviceIndexFor } from '../ui/QuoteForm';
import { GrindingFeature } from './GrindingParts';
import { DirectLine, SignLinks, Steps } from './LandingParts';

const POLISH_CITIES = [
  ['brusenje-i-poliranje-betona-opatija', 'Opatija'],
  ['brusenje-i-poliranje-betona-krk', 'Krk'],
  ['brusenje-i-poliranje-betona-crikvenica', 'Crikvenica'],
] as const;

// Field names on the site board. Short UI labels only, no new claims.
const BOARD = {
  hr: { works: 'Radovi', area: 'Područje', contractor: 'Izvođač', areaValue: 'Rijeka, Opatija, Krk, cijeli Kvarner', photo: 'Otvor u armiranobetonskom zidu, zidna pila', before: 'Prije nego nazovete' },
  en: { works: 'Works', area: 'Area', contractor: 'Contractor', areaValue: 'Rijeka, Opatija, Krk, all of Kvarner', photo: 'Opening in a reinforced concrete wall, wall saw', before: 'Before you call' },
  de: { works: 'Arbeiten', area: 'Gebiet', contractor: 'Ausführung', areaValue: 'Rijeka, Opatija, Krk, ganze Kvarner-Bucht', photo: 'Öffnung in Stahlbetonwand, Wandsäge', before: 'Bevor Sie anrufen' },
};

// "Before you call": four existing questions from the FAQ (dust, load-bearing wall, how soon, what to send).
// They are shown high on the page and left out of the FAQ list at the bottom, so nothing is repeated.
const BEFORE_CALL = [3, 7, 4, 8];
const FAST = ['Rijeka', 'Viškovo'];
const GRIND_SLUG = 'brusenje-i-poliranje-betona-rijeka';

/** The two Google reviews, as one row. */
export function Reviews() {
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const [first, second] = SITE.reviews;
  return (
    <div className="on-light">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="font-cond text-[24px] font-bold leading-tight text-ink">{c.reviewsTitle}</h2>
        <a href={SITE.googleReviews} target="_blank" rel="noopener" className="link-u text-base font-semibold text-ink">
          {c.reviewsLink}
        </a>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-12">
        <div className="md:col-span-7">
          <Review review={first} big />
        </div>
        <div className="md:col-span-5">
          <Review review={second} big />
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const b2b = b2bLandingPages[language];
  const board = BOARD[language];
  const faq = homeFaq[language];
  const works = [
    { to: '/usluge/brusenje-i-poliranje-betona-rijeka', label: c.nav.grind, sign: 'grind' as const },
    { to: '/usluge/rezanje-betona-rijeka', label: c.nav.cut, sign: 'cut' as const },
    { to: '/usluge/busenje-betona-rijeka', label: c.nav.drill, sign: 'drill' as const },
  ];
  const col = 'px-4 sm:px-8 lg:col-span-7 lg:col-start-1 lg:px-11';
  const row = 'grid grid-cols-[5.5rem_1fr] items-baseline gap-x-3 border-t-2 border-white/40 py-3 sm:grid-cols-[7.5rem_1fr]';
  const field = 'font-cond text-[17px] font-semibold leading-tight text-plava-pale sm:text-[19px]';
  const grind = c.services.items.find((s) => s.slug === GRIND_SLUG)!;
  const rest = c.services.items.filter((s) => s.slug !== GRIND_SLUG);

  return (
    <>
      {/* HERO: the site board. On phones the works row moves up under the title and the photo follows the buttons. */}
      <section className="on-blue wrap pt-3 sm:pt-5">
        <div className="board">
          <div className="board-in grid lg:grid-cols-12 lg:grid-rows-[auto_auto_auto_auto_1fr]">
            <h1 className={`${col} display order-1 pt-5 text-[2.75rem] sm:pt-9 sm:text-[4.5rem] lg:row-start-1 lg:pt-11 xl:text-[5.4rem]`}>
              {c.hero.titleA} {c.hero.titleB}
            </h1>

            <p className={`${col} order-3 mt-4 max-w-[40rem] text-[17px] leading-relaxed text-white sm:text-xl lg:order-2 lg:row-start-2 lg:mt-5`}>{c.hero.lead}</p>

            <div className={`${col} order-4 mt-5 lg:order-3 lg:row-start-3 lg:mt-7`}>
              <DirectLine language={language} className="mb-2" />
              <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <a href={`tel:${SITE.phone}`} data-track="hero" className="btn-signal min-h-[56px] whitespace-nowrap text-[21px]">
                  <PhoneIcon />
                  {c.hero.call} <span>{SITE.phoneDisplay}</span>
                </a>
                <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="hero" className="btn-line-light min-h-[52px] px-3 sm:min-h-[56px] sm:px-5">
                  <WaIcon className="h-5 w-5 shrink-0" />
                  {c.hero.whatsapp}
                </a>
              </div>
              <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5">
                {c.hero.note.split(' · ').map((n) => (
                  <li key={n} className="flex items-center gap-2 text-[17px] font-semibold leading-tight">
                    <Sign kind="check" invert className="h-5 w-5" />
                    {n.charAt(0).toUpperCase() + n.slice(1)}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label={board.works} className={`${col} order-2 mt-4 lg:order-4 lg:row-start-4 lg:mt-8`}>
              <div className="items-center gap-x-3 lg:grid lg:grid-cols-[7.5rem_1fr] lg:border-t-2 lg:border-white/40 lg:py-3">
                <span aria-hidden="true" className={`${field} hidden lg:block`}>{board.works}</span>
                <ul className="flex flex-wrap gap-x-3.5 gap-y-2 sm:gap-x-6">
                  {works.map((w) => (
                    <li key={w.to}>
                      <Link to={w.to} className="flex items-center gap-1.5 font-cond text-[20px] font-bold leading-none underline-offset-4 hover:underline sm:gap-2.5 sm:text-[24px]">
                        <Sign kind={w.sign} invert className="h-7 w-7 sm:h-10 sm:w-10" />
                        {w.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <dl className={`${col} order-6 pb-2 pt-1 lg:order-5 lg:row-start-5 lg:pt-0`}>
              <div className={`${row} border-t-0 lg:border-t-2`}>
                <dt className={field}>{board.area}</dt>
                <dd className="font-cond text-[21px] font-bold leading-tight sm:text-[24px]">{board.areaValue}</dd>
              </div>
              <div className={row}>
                <dt className={field}>{board.contractor}</dt>
                <dd className="font-cond text-[21px] font-bold leading-tight sm:text-[24px]">
                  {SITE.legalName}, {SITE.address.city}
                </dd>
              </div>
            </dl>

            <figure className="relative order-5 mt-6 border-y-[3px] border-white bg-plava-deep lg:order-6 lg:col-span-5 lg:col-start-8 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:border-y-0 lg:border-l-[3px]">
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
        <dl className="on-light mt-3 grid grid-cols-2 overflow-hidden rounded-plate border-2 border-ink bg-white text-ink lg:grid-cols-4">
          {c.facts.map((f, i) => (
            <div key={f.label} className={`flex flex-col-reverse justify-end px-4 py-3.5 sm:px-6 sm:py-5 ${i % 2 ? 'border-l-2 border-ink' : ''} ${i > 1 ? 'border-t-2 border-ink lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l-2' : ''}`}>
              <dt className="mt-1.5 max-w-[16rem] text-base leading-snug text-ink-3">{f.label}</dt>
              <dd className="whitespace-nowrap">
                <span className="display text-[2.6rem] sm:text-6xl">{f.value}</span>
                <span className="ml-1.5 font-cond text-xl font-semibold text-ink-3">{f.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 md:mt-10">
          <Reviews />
        </div>
      </section>

      {/* GRINDING & POLISHING */}
      <div className="mt-12 md:mt-16">
        <GrindingFeature />
      </div>

      {/* BEFORE YOU CALL */}
      <section className="sec">
        <div className="wrap">
          <SectionHead title={board.before} />
          <ul className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {BEFORE_CALL.map((i) => (
              <li key={faq[i].question} className="grid grid-cols-[2.25rem_1fr] gap-x-3 rounded-plate bg-white px-4 py-4 sm:px-5 sm:py-5 xl:block">
                <Sign kind="info" className="h-9 w-9" />
                <div>
                  <h3 className="pt-0.5 font-cond text-[24px] font-bold leading-tight xl:mt-3 xl:pt-0">{faq[i].question}</h3>
                  <p className="mt-2 leading-relaxed text-ink-3">{faq[i].answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES: grinding first and largest, the rest as a plain list */}
      <section id="usluge" className="sec scroll-mt-20 bg-white">
        <div className="wrap">
          <SectionHead title={c.services.title} lead={c.services.lead} />
          <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Link to={`/usluge/${grind.slug}`} className="on-blue group block rounded-plate bg-plava px-5 py-6 text-white hover:bg-plava-hover sm:px-7 sm:py-7">
                <Sign kind="grind" invert className="h-16 w-16 sm:h-20 sm:w-20" />
                <span className="display mt-5 block text-[2.2rem] underline-offset-4 group-hover:underline sm:text-[2.75rem]">{grind.name}</span>
                <span className="mt-3 block text-lg leading-relaxed">{grind.use}</span>
                <span className="mt-4 flex flex-wrap gap-2">
                  <span className="tag bg-white text-ink">{grind.spec}</span>
                </span>
              </Link>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink-3">
                <span>{c.services.cities}</span>
                {POLISH_CITIES.map(([slug, city]) => (
                  <Link key={slug} to={`/usluge/${slug}`} className="link-u font-semibold text-ink">
                    {city}
                  </Link>
                ))}
              </p>
            </div>
            <ul className="border-b-[3px] border-ink lg:col-span-7">
              {rest.map((s) => (
                <li key={s.slug} className="border-t-[3px] border-ink">
                  <Link to={`/usluge/${s.slug}`} className="group grid grid-cols-[3rem_1fr] items-start gap-x-4 py-4 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center">
                    <Sign kind={signForSlug(s.slug)} className="h-12 w-12 sm:h-14 sm:w-14" />
                    <span>
                      <span className="block font-cond text-[25px] font-bold leading-[1.05] underline-offset-4 group-hover:underline group-hover:decoration-2 sm:text-[27px]">{s.name}</span>
                      <span className="mt-1 block leading-snug text-ink-3">{s.use}</span>
                    </span>
                    <span className="col-start-2 mt-2 sm:col-start-3 sm:mt-0">
                      <span className="tag bg-paper text-ink">{s.spec}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sec">
        <div className="wrap">
          <SectionHead title={c.process.title} />
          <Steps steps={c.process.steps} />
        </div>
      </section>

      {/* EQUIPMENT */}
      <section className="sec bg-white">
        <div className="wrap">
          <SectionHead title={c.equipment.title} lead={c.equipment.lead} />
          <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <table className="w-full self-start border-b-[3px] border-ink text-left">
              <tbody>
                {c.equipment.items.map((e) => (
                  <tr key={e.name} className="border-t-[3px] border-ink">
                    <th scope="row" className="block pb-2 pt-4 align-top font-normal sm:table-cell sm:pb-4 sm:pr-4">
                      <span className="block text-base leading-tight text-ink-mute">{e.role}</span>
                      <Link to={e.href} className="mt-1 inline-block font-cond text-[24px] font-bold leading-tight underline-offset-4 hover:underline">
                        {e.name}
                      </Link>
                    </th>
                    <td className="block pb-4 align-bottom sm:table-cell sm:pt-4 sm:text-right">
                      <span className="tag bg-paper text-left leading-tight text-ink">{e.spec}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <figure>
              <Pic name="blade" sizes="(min-width: 1024px) 45vw, 100vw" alt="Zidna pila s dijamantnim listom na betonskom zidu" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="small mt-2 text-ink-mute">{language === 'en' ? 'Photo: Husqvarna' : 'Foto: Husqvarna'}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* CONTRACTORS */}
      <section className="on-blue sec bg-plava-deep text-white">
        <div className="wrap">
          <SectionHead dark title={c.contractors.title} lead={c.contractors.lead} />
          <SignLinks links={b2bLandingPageOrder.map((s) => ({ to: `/${s}`, label: b2b[s].breadcrumb, notes: b2b[s].hero.trustPoints.slice(0, 2) }))} />
        </div>
      </section>

      {/* AREA */}
      <section className="sec bg-white">
        <div className="wrap">
          <SectionHead sign="pin" title={c.area.title} lead={c.area.lead} />
          <ul className="mt-7 flex flex-wrap gap-2">
            {c.area.places.map((p) => (
              <li
                key={p}
                className={`rounded-tag px-3 py-1.5 font-cond text-[20px] font-semibold leading-tight ${FAST.includes(p) ? 'border-2 border-plava bg-plava text-white' : 'border-2 border-line bg-white text-ink'}`}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap">
          <FaqBlock title={c.faq.title} items={faq.filter((_, i) => !BEFORE_CALL.includes(i))} />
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
  const dt = 'text-base leading-tight text-ink-mute';
  return (
    <section id="kontakt" className="sec scroll-mt-20 bg-paper-2">
      <div className="wrap">
        <SectionHead title={title ?? c.title} lead={c.lead} />
        <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:order-2 lg:col-span-5">
            <a href={`tel:${SITE.phone}`} data-track="contact" className="group block rounded-plate bg-signal p-1 text-ink hover:bg-signal-hover">
              <span className="block rounded-[7px] border-2 border-ink px-4 py-4 sm:px-5">
                <span className="flex items-center gap-2 text-[17px] font-semibold leading-tight">
                  <PhoneIcon /> {c.phone}, {SITE.contactPerson}
                </span>
                <span className="display mt-1.5 block whitespace-nowrap text-[2.7rem] sm:text-[3.4rem]">{SITE.phoneDisplay}</span>
              </span>
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="contact" className="btn-line mt-3 w-full">
              <WaIcon className="h-5 w-5" /> {c.whatsapp} {SITE.phoneDisplay}
            </a>
            <dl className="mt-6 grid gap-y-4 border-t-2 border-ink pt-5 text-lg">
              <div>
                <dt className={dt}>{c.email}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} data-track="contact" className="link-u font-semibold">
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
          <div className="rounded-plate bg-white p-4 text-ink sm:p-7 lg:order-1 lg:col-span-7">
            <QuoteForm source={source} service={service} />
          </div>
        </div>
      </div>
    </section>
  );
}
