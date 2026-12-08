import { Link, useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { b2bLandingPages, b2bLandingPageOrder } from './b2bLandingPagesData';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { homeFaq } from '../content/faq';
import { Arrow, FaqList, PhoneIcon, SectionHead, WaIcon } from '../ui/bits';
import { proofCopy } from '../content/grindingProof';
import { QuoteForm, serviceIndexFor } from '../ui/QuoteForm';
import { Reviews } from '../ui/Reviews';
import { GrindingFeature } from './GrindingParts';
import { PIC_ALT } from './LandingParts';
import type { PicName } from '../ui/Pic';

const POLISH_CITIES = [
  ['brusenje-i-poliranje-betona-opatija', 'Opatija'],
  ['brusenje-i-poliranje-betona-krk', 'Krk'],
  ['brusenje-i-poliranje-betona-crikvenica', 'Crikvenica'],
  ['brusenje-i-poliranje-betona-viskovo', 'Viškovo'],
  ['brusenje-i-poliranje-betona-kastav', 'Kastav'],
  ['brusenje-i-poliranje-betona-novi-vinodolski', 'Novi Vinodolski'],
] as const;

// Places in the "where we work" list that have their own page.
const PLACE_PAGE: Record<string, string> = {
  Rijeka: '/usluge/rezanje-betona-rijeka',
  Viškovo: '/usluge/rezanje-i-busenje-betona-viskovo',
  Kastav: '/usluge/rezanje-i-busenje-betona-kastav',
  Opatija: '/usluge/rezanje-i-busenje-betona-opatija',
  Crikvenica: '/usluge/rezanje-i-busenje-betona-crikvenica',
  'Novi Vinodolski': '/usluge/rezanje-i-busenje-betona-novi-vinodolski',
  Krk: '/usluge/rezanje-i-busenje-betona-krk',
  Matulji: '/usluge/rezanje-i-busenje-betona-matulji',
  Kostrena: '/usluge/rezanje-i-busenje-betona-kostrena',
  Bakar: '/usluge/rezanje-i-busenje-betona-bakar',
  'Gorski kotar': '/usluge/rezanje-i-busenje-betona-gorski-kotar',
  Istra: '/usluge/rezanje-i-busenje-betona-istra',
};
// Names that differ from Croatian in the other languages.
const PLACE_NAME: Record<string, Record<string, string>> = { hr: {}, en: { Istra: 'Istria' }, de: { Istra: 'Istrien' } };

const GRIND_TOPICS = {
  hr: [['husqvarna-superfloor-polirani-beton', 'Husqvarna Superfloor™'], ['brusenje-terasa-i-stepenica', 'Terase i stepenice'], ['brusenje-podova-hala-i-garaza', 'Hale i garaže']],
  en: [['husqvarna-superfloor-polirani-beton', 'Husqvarna Superfloor™'], ['brusenje-terasa-i-stepenica', 'Terraces and stairs'], ['brusenje-podova-hala-i-garaza', 'Halls and garages']],
  de: [['husqvarna-superfloor-polirani-beton', 'Husqvarna Superfloor™'], ['brusenje-terasa-i-stepenica', 'Terrassen und Treppen'], ['brusenje-podova-hala-i-garaza', 'Hallen und Garagen']],
} as const;
const GRIND_TOPICS_LABEL = { hr: 'Brušenje u detalje:', en: 'Grinding in detail:', de: 'Schleifen im Detail:' };

const AREA = {
  hr: 'Rijeka, Opatija, Krk i cijeli Kvarner',
  en: 'Rijeka, Opatija, Krk and all of Kvarner',
  de: 'Rijeka, Opatija, Krk und die ganze Kvarner-Bucht',
};

const GRIND_SLUG = 'brusenje-i-poliranje-betona-rijeka';

// Photo for each row of the equipment table, in the order of c.equipment.items.
const EQUIP_PIC: { pic: PicName; plinth?: boolean }[] = [
  { pic: 'ws482' },
  { pic: 'dm400', plinth: true },
  { pic: 'grinder', plinth: true },
  { pic: 'qes40' },
];

function Tick() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-mark" fill="none" aria-hidden>
      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-mark" fill="none" aria-hidden>
      <path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 0 0-9 0c0 3.8 4.5 8 4.5 8Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="6.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function HomePage() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const b2b = b2bLandingPages[language];
  const p = proofCopy[language];
  const grind = c.services.items.find((s) => s.slug === GRIND_SLUG)!;
  const otherServices = c.services.items.filter((s) => s.slug !== GRIND_SLUG);

  return (
    <>
      {/* HERO: the machines under the site lamp */}
      <section className="tone-hall relative isolate overflow-hidden">
        <div className="relative h-[212px] sm:h-[420px] lg:h-[min(56vh,540px)]">
          <Pic
            name="lineup"
            priority
            sizes="100vw"
            alt={PIC_ALT.lineup![language]}
            className="lamp-on h-full w-full object-cover object-[70%_55%] lg:object-[50%_78%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-hall via-hall/10 to-transparent" aria-hidden />
          <p className="absolute right-0 top-0 bg-hall-deep/70 px-3 py-1 text-[0.9375rem] text-white/90">{language === 'de' ? 'Foto: Husqvarna' : language === 'en' ? 'Photo: Husqvarna' : 'Foto: Husqvarna'}</p>
        </div>

        <div className="wrap relative -mt-14 grid gap-10 pb-14 lg:-mt-24 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pb-20">
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="display text-[1.95rem] sm:text-5xl xl:text-[3.6rem]">
              {c.hero.titleA} {c.hero.titleB}
            </h1>
            <p className="mt-5 max-w-xl text-fg-2 sm:text-lg">{c.hero.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:[&>a]:px-4">
              <a href={`tel:${SITE.phone}`} data-track="hero" className="btn-signal">
                <PhoneIcon className="h-5 w-5" />
                {c.hero.call} <span className="fig font-bold">{SITE.phoneDisplay}</span>
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="hero" className="btn-ghost">
                <WaIcon className="h-5 w-5" />
                {c.hero.whatsapp}
              </a>
              <a href="#kontakt" className="btn-ghost">
                <FormIcon />
                {c.contact.title}
              </a>
            </div>
            <ul className="small mt-6 flex flex-col gap-x-6 gap-y-1.5 text-fg-2 sm:flex-row sm:flex-wrap">
              {c.hero.note.split(' · ').map((n) => (
                <li key={n} className="flex items-center gap-2">
                  <Tick />
                  <span className="first-letter:uppercase">{n}</span>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <Pin />
                {AREA[language]}
              </li>
            </ul>
          </div>

          {/* Facts, set like the rating plate riveted to a machine */}
          <div className="plate lg:col-span-5 lg:col-start-8 lg:-mt-16 xl:col-span-4 xl:col-start-9">
            <p className="display-md border-b border-white/15 pb-3 text-[0.9375rem] text-white/80">{SITE.name}</p>
            <dl>
              {c.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[6.4rem_1fr] items-baseline gap-4 border-b border-white/10 py-3 last:border-b-0 last:pb-1">
                  <dd className="fig order-1 whitespace-nowrap text-[1.7rem] font-bold leading-none text-white">
                    {f.value}
                    <span className="ml-1 text-base font-semibold text-signal">{f.unit}</span>
                  </dd>
                  <dt className="small order-2 leading-snug text-[#c6cfd5]">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* REVIEWS: straight after the hero, where a homeowner looks for proof */}
      <section className="tone-rise border-y border-rule py-12 md:py-16">
        <Reviews />
      </section>

      {/* SERVICES */}
      <section id="usluge" className="tone-hall scroll-mt-20 py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={c.services.title} lead={c.services.lead} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Link to={`/usluge/${grind.slug}`} className="lit group flex min-h-[340px] items-end lg:col-span-5 lg:min-h-[440px]">
              <Pic name="sf-after" sizes="(min-width: 1024px) 40vw, 100vw" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
              <span className="absolute inset-0 bg-gradient-to-t from-hall-deep via-hall-deep/60 to-transparent" aria-hidden />
              <span className="relative z-10 block p-6 sm:p-8">
                <span className="display block text-2xl sm:text-3xl">{grind.name}</span>
                <span className="mt-3 block max-w-md text-fg-2">{grind.use}</span>
                <span className="mt-5 flex items-center gap-2 font-semibold text-signal">
                  {c.services.more} <Arrow />
                </span>
                <span className="mt-4 block text-[0.9375rem] text-white/75">{p.credit}</span>
              </span>
            </Link>
            <ul className="self-start border-b border-rule lg:col-span-7">
              {otherServices.map((s) => (
                <li key={s.slug} className="border-t border-rule">
                  <Link to={`/usluge/${s.slug}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1.5 py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_7rem]">
                    <span className="display-md text-xl group-hover:text-signal">{s.name}</span>
                    <span className="fig whitespace-nowrap text-right font-semibold text-lamp md:order-3">{s.spec}</span>
                    <span className="small col-span-2 text-fg-2 md:order-2 md:col-span-1">{s.use}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-fg-2">
            <span>{c.services.cities}</span>
            {POLISH_CITIES.map(([slug, city]) => (
              <Link key={slug} to={`/usluge/${slug}`} className="link inline-flex min-h-[44px] items-center text-fg">
                {city}
              </Link>
            ))}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-fg-2">
            <span>{GRIND_TOPICS_LABEL[language]}</span>
            {GRIND_TOPICS[language].map(([slug, label]) => (
              <Link key={slug} to={`/usluge/${slug}`} className="link inline-flex min-h-[44px] items-center text-fg">
                {label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* GRINDING & POLISHING */}
      <GrindingFeature />

      {/* PROCESS */}
      <section className="tone-rise py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={c.process.title} />
          <ol className="mt-10 grid gap-y-0 lg:mt-14 lg:grid-cols-4 lg:gap-x-10">
            {c.process.steps.map((s, i) => (
              <li key={s.t} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-9 last:pb-0 lg:block lg:pb-0">
                <span className="absolute bottom-0 left-[1.45rem] top-12 w-px bg-rule lg:left-14 lg:right-0 lg:top-6 lg:h-px lg:w-auto" aria-hidden />
                <span className="fig relative flex h-12 w-12 items-center justify-center border border-signal text-xl font-bold text-signal">{i + 1}</span>
                <div className="lg:mt-6">
                  <h3 className="display-md text-xl">{s.t}</h3>
                  <p className="mt-2 text-fg-2">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EQUIPMENT: the catalogue spread */}
      <section className="tone-deep">
        <div className="relative h-[42vh] min-h-[260px] md:h-[62vh]">
          <Pic name="saw-cart" sizes="100vw" alt={PIC_ALT['saw-cart']![language]} className="h-full w-full object-cover object-[50%_35%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-hall-deep via-hall-deep/40 to-transparent" aria-hidden />
        </div>
        <div className="wrap relative -mt-16 pb-16 md:-mt-28 md:pb-24">
          <SectionHead title={c.equipment.title} lead={c.equipment.lead} />
          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {c.equipment.items.map((e, i) => {
              const ph = EQUIP_PIC[i];
              return (
                <li key={e.name}>
                  <Link to={e.href} className="group grid grid-cols-[7.5rem_1fr] gap-5 sm:block">
                    <span className={`block overflow-hidden ${ph.plinth ? 'plinth' : 'lit'}`}>
                      <Pic
                        name={ph.pic}
                        alt={PIC_ALT[ph.pic]?.[language] ?? `${e.name}, ${e.role}`}
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 120px"
                        className={`aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none ${ph.plinth ? 'object-contain p-3 sm:p-7' : 'object-cover'}`}
                      />
                    </span>
                    <span className="block sm:mt-5">
                      <span className="small block text-fg-3">{e.role}</span>
                      <span className="display-md mt-1 block text-lg group-hover:text-signal">{e.name}</span>
                      <span className="fig mt-2 block font-semibold text-lamp">{e.spec}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CONTRACTORS */}
      <section className="tone-hall py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[1.75rem] sm:text-4xl lg:text-[2.75rem]">{c.contractors.title}</h2>
            <p className="mt-5 text-fg-2">{c.contractors.lead}</p>
          </div>
          <ul className="self-start border-b border-rule lg:col-span-7">
            {b2bLandingPageOrder.map((s) => (
              <li key={s} className="border-t border-rule">
                <Link to={`/${s}`} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="display-md block text-xl group-hover:text-signal">{b2b[s].breadcrumb}</span>
                    <span className="small mt-1.5 block text-fg-3">{b2b[s].hero.trustPoints.slice(0, 2).join(', ')}</span>
                  </span>
                  <Arrow className="h-5 w-5 shrink-0 text-mark transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AREA */}
      <section className="tone-rise py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={c.area.title} lead={c.area.lead} />
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 sm:gap-x-10 sm:gap-y-3">
            {c.area.places.map((pl, i) => (
              <li key={pl} className={`display-md whitespace-nowrap text-xl sm:text-3xl ${i < 2 ? 'text-fg' : 'text-fg-2'}`}>
                {PLACE_PAGE[pl] ? (
                  <Link to={PLACE_PAGE[pl]} className="underline decoration-rule decoration-2 underline-offset-[6px] hover:text-signal hover:decoration-signal">
                    {PLACE_NAME[language][pl] ?? pl}
                  </Link>
                ) : (
                  PLACE_NAME[language][pl] ?? pl
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="tone-hall py-16 md:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="display text-[1.75rem] sm:text-4xl lg:col-span-4 lg:text-[2.75rem]">{c.faq.title}</h2>
          <div className="lg:col-span-8">
            <FaqList items={homeFaq[language]} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection source="naslovnica" reviews={false} />
    </>
  );
}

/** Enquiry form and contact details on the pale "polished floor" surface. */
export function ContactSection({ source, title, lead, note, reviews = true, reviewsWithoutPhoto }: { source: string; title?: string; lead?: string; note?: { title: string; text: string }; num?: string; reviews?: boolean; reviewsWithoutPhoto?: boolean }) {
  const service = serviceIndexFor(source);
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const rows: { k: string; v: JSX.Element }[] = [
    {
      k: c.whatsapp,
      v: (
        <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="contact" className="inline-flex min-h-[44px] items-center gap-2 font-semibold hover:underline">
          <WaIcon className="h-5 w-5" /> <span className="fig">{SITE.phoneDisplay}</span>
        </a>
      ),
    },
    {
      k: c.email,
      v: (
        <a href={`mailto:${SITE.email}`} data-track="contact" className="inline-flex min-h-[44px] items-center font-semibold hover:underline">
          {SITE.email}
        </a>
      ),
    },
    { k: c.address, v: <>{SITE.address.street}, {SITE.address.zip} {SITE.address.city}</> },
    { k: c.hours, v: <>{c.hoursValue}</> },
  ];
  return (
    <section id="kontakt" className="tone-slab scroll-mt-16 py-16 md:py-24">
      <div className="wrap">
        <SectionHead title={title ?? c.title} lead={lead ?? c.lead} />
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5 lg:col-start-8">
            <div className="bg-hall p-6 text-slab-light sm:p-8">
              <p className="small text-[#c6cfd5]">{c.phone}, {SITE.contactPerson}</p>
              <a href={`tel:${SITE.phone}`} data-track="contact" className="fig mt-1 block whitespace-nowrap text-[2rem] font-bold leading-tight text-white hover:text-signal sm:text-4xl">
                {SITE.phoneDisplay}
              </a>
              <a href={`tel:${SITE.phone}`} data-track="contact" className="btn-signal mt-5 w-full">
                <PhoneIcon className="h-5 w-5" /> {homeCopy[language].nav.call}
              </a>
            </div>
            <dl className="mt-2">
              {rows.map((r) => (
                <div key={r.k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b border-rule py-3">
                  <dt className="small text-fg-3">{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
            {!reviews && (
              <a href={SITE.googleReviews} target="_blank" rel="noopener" className="link mt-4 inline-flex min-h-[44px] items-center">
                {c.reviewsLink}
              </a>
            )}
          </div>
          <div className="lg:order-1 lg:col-span-6">
            {note && (
              <div className="mb-8 border-l-2 border-signal bg-hall/5 px-5 py-4">
                <p className="font-bold">{note.title}</p>
                <p className="small mt-1.5">{note.text}</p>
              </div>
            )}
            <QuoteForm source={source} service={service} />
          </div>
        </div>
      </div>
      {reviews && (
        <div className="mt-16">
          <div className="wrap">
            <div className="border-t border-rule pt-12" />
          </div>
          <Reviews withoutPhoto={reviewsWithoutPhoto} />
        </div>
      )}
    </section>
  );
}

function FormIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16v16H4z" />
      <path d="M8 9h8M8 13h8M8 17h5" />
    </svg>
  );
}
