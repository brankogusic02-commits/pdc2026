import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { grindingCopy } from '../content/grinding';
import { proofCopy, ECO_DATA, CITY_NOTES } from '../content/grindingProof';
import { landingPages, type LandingPageContent } from './landingPagesData';
import { TOWNS, cuttingSlug } from './townPagesData';
import { CUT_TEASER } from '../content/crossSell';
import { IMAGE_FOR, ItemList, PLINTH_PICS } from './LandingParts';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { Arrow, PhoneIcon, SectionHead } from '../ui/bits';
import { FloorFigure } from '../ui/FloorSection';

const POLISH_URL = '/usluge/brusenje-i-poliranje-betona-rijeka';

const SCHEMATIC = {
  hr: 'Shematski prikaz, ne fotografija. Uzorak dogovaramo na vašem podu.',
  en: 'Schematic drawing, not a photo. We agree the look on your own floor.',
  de: 'Schematische Darstellung, kein Foto. Das Aussehen stimmen wir an Ihrem Boden ab.',
};

/** Before/after with a draggable divider. Works without JS (shows 50/50). */
export function BeforeAfter() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative -mx-5 aspect-[1241/690] select-none overflow-hidden bg-hall-deep sm:mx-0">
        <Pic name="sf-before" sizes="(min-width: 1024px) 66vw, 100vw" alt={`${p.before}: ${p.beforeAfterCaption}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Pic name="sf-after" sizes="(min-width: 1024px) 66vw, 100vw" alt={`${p.after}: ${p.beforeAfterCaption}`} className="h-full w-full object-cover" />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${p.before} / ${p.after}`}
          className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-signal peer-focus-visible:w-1" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-signal text-hall shadow-[0_4px_18px_rgb(0_0_0/0.5)]">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </span>
        </div>
        <span className="small pointer-events-none absolute left-3 top-3 bg-hall-deep/90 px-3 py-1 font-semibold text-slab-light">{p.before}</span>
        <span className="small pointer-events-none absolute right-3 top-3 bg-signal px-3 py-1 font-bold text-hall">{p.after}</span>
      </div>
      <figcaption className="small mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-fg-3">
        <span>{p.beforeAfterCaption}</span>
        <span>{p.credit}</span>
      </figcaption>
    </figure>
  );
}

/** Environmental comparison: own redraw of the LCA chart, epoxy = 100 %. */
export function EcoChart() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  return (
    <div>
      <div className="small flex flex-wrap gap-x-6 gap-y-2 text-fg-2">
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-6 bg-fg-3/60" />{p.ecoEpoxy}</span>
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-6 bg-signal" />{p.ecoGround}</span>
      </div>
      <dl className="mt-6 space-y-6">
        {ECO_DATA.map((d) => {
          const pct = (d.superfloor / d.epoxy) * 100;
          const less = Math.round(100 - pct);
          return (
            <div key={d.key}>
              <dt className="flex items-baseline justify-between gap-4">
                <span className="font-semibold">{p.ecoMetrics[d.key]}</span>
                <span className="fig text-2xl font-bold text-lamp">−{less} %</span>
              </dt>
              <dd className="mt-2 space-y-1.5">
                <div className="h-3.5 w-full bg-fg-3/60" title={`${p.ecoEpoxy}: ${d.epoxy.toLocaleString('hr')} ${d.unit}/m²`} />
                <div className="flex items-center gap-3">
                  <div className="h-3.5 bg-signal" style={{ width: `${pct}%` }} title={`${p.ecoGround}: ${d.superfloor.toLocaleString('hr')} ${d.unit}/m²`} />
                  <span className="fig text-base text-fg-2">{Math.round(pct)} %</span>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="small mt-6 text-fg-3">{p.ecoSource}</p>
    </div>
  );
}

function Meter({ n, label }: { n: number; label: string }) {
  return (
    <span className="small flex items-center justify-between gap-3 text-fg-2">
      {label}
      <span className="flex gap-1" role="img" aria-label={`${n}/3`}>
        {[1, 2, 3].map((i) => (
          <i key={i} className={`inline-block h-2 w-5 ${i <= n ? 'bg-signal' : 'bg-fg/15'}`} />
        ))}
      </span>
    </span>
  );
}

// Small deterministic generator so the server and the browser draw the same stones.
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STONE = ['#b4bcbf', '#56616a', '#d0d5d6', '#8d8377', '#3d4850', '#9ba5aa', '#6f6a63'];

/**
 * Drawn floor sample: how deep the grind goes sets how much stone shows,
 * how far the polish goes sets how sharp the window reflection is.
 */
export function FinishSample({ aggregate, gloss }: { aggregate: number; gloss: number }) {
  const r = rng(aggregate * 131 + gloss * 17);
  const count = [46, 105, 170][aggregate - 1];
  const [rMin, rMax] = [[0.5, 1.5], [0.9, 3.1], [1.3, 5.2]][aggregate - 1];
  const stones = Array.from({ length: count }, () => ({
    x: Math.round(r() * 2000) / 10,
    y: Math.round(r() * 1300) / 10,
    rx: Math.round((rMin + r() * (rMax - rMin)) * 10) / 10,
    k: Math.round((0.6 + r() * 0.4) * 100) / 100,
    rot: Math.round(r() * 180),
    c: STONE[Math.floor(r() * STONE.length)],
  }));
  const id = `fs-${aggregate}${gloss}`;
  const shine = [0.14, 0.3, 0.5][gloss - 1];
  const blur = [11, 4.5, 0.8][gloss - 1];
  const depth = [0, 0.1, 0.24][gloss - 1];
  return (
    <svg viewBox="0 0 200 130" className="block aspect-[20/13] w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a949a" />
          <stop offset="1" stopColor="#6b757c" />
        </linearGradient>
        <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="200" height="130" fill={`url(#${id}-g)`} />
      {stones.map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={Math.round(s.rx * s.k * 10) / 10} fill={s.c} transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
      ))}
      <rect width="200" height="130" fill="#0c141b" opacity={depth} />
      <g filter={`url(#${id})`} fill={`url(#${id}-w)`} opacity={shine}>
        <path d="M70 -8h42l-7.1 66H56.6Z" />
        <path d="M55.2 64h48.9L96 138H40Z" />
        <path d="M120 -8h42l-.9 66h-48.2Z" />
        <path d="M112.1 64H161l-1 74h-56Z" />
      </g>
    </svg>
  );
}

export function TrainedBadge() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  return (
    <div className="border-l-2 border-signal bg-fg/5 px-5 py-4">
      <div className="display-md text-lg">{p.trainedTitle}</div>
      <div className="small mt-1.5 text-fg-2">{p.trainedText}</div>
    </div>
  );
}

function Stats({ items }: { items: { v: string; l: string }[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((s) => (
        <li key={s.v} className="border-t border-rule py-4">
          <div className="fig whitespace-nowrap text-3xl font-bold leading-tight text-lamp">{s.v}</div>
          <div className="small mt-1 text-fg-2">{s.l}</div>
        </li>
      ))}
    </ul>
  );
}

/** Homepage feature: before/after, finishes, benefits, key numbers, eco chart. */
export function GrindingFeature() {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  return (
    <>
      <section id="brusenje" className="tone-petrol scroll-mt-16 py-16 md:py-24">
        <div className="wrap">
          <p className="mb-3 font-semibold text-mark">{g.kicker}</p>
          <SectionHead title={g.title} lead={g.lead} />
          <FloorFigure className="mt-10 lg:mt-14" />
          <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <BeforeAfter />
            </div>
            <div className="grid content-start gap-6 lg:col-span-4">
              <TrainedBadge />
              <Stats items={p.stats} />
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h3 className="display-md text-2xl sm:text-3xl">{g.finishTitle}</h3>
              <p className="mt-4 text-fg-2">{g.finishLead}</p>
            </div>
            <div className="lg:col-span-8">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
                {g.finishes.map((f) => (
                  <li key={f.name}>
                    <FinishSample aggregate={f.aggregate} gloss={f.gloss} />
                    <h4 className="mt-3 font-bold leading-snug">{f.name}</h4>
                    <div className="mt-2 grid gap-1">
                      <Meter n={f.aggregate} label={g.aggregateLabel} />
                      <Meter n={f.gloss} label={g.glossLabel} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="small mt-5 text-fg-3">{SCHEMATIC[language]}</p>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="display-md text-2xl sm:text-3xl">{g.benefitsTitle}</h3>
            <ul className="mt-6 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
              {g.benefits.map((b) => (
                <li key={b.t} className="border-t border-rule py-5">
                  <h4 className="text-lg font-bold">{b.t}</h4>
                  <p className="mt-1.5 text-fg-2">{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={POLISH_URL} className="btn-solid">
              {g.cta} <Arrow className="h-4 w-4" />
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn-ghost">
              <PhoneIcon className="h-5 w-5" /> {g.ctaCall}
            </a>
          </div>
        </div>
      </section>

      <section className="tone-deep py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={p.ecoTitle} lead={p.ecoLead} />
          <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2">
            <EcoChart />
            <figure>
              <div className="lit">
                <Pic name="sf-hall" sizes="(min-width: 1024px) 45vw, 100vw" alt={p.hallAlt} className="aspect-[4/3] w-full object-cover" />
              </div>
              <figcaption className="small mt-3 text-fg-3">{p.credit}</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

/** Body of the grinding & polishing service pages (between hero and FAQ). */
export function GrindingPageBody({ page }: { page: LandingPageContent }) {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  const city = page.slug.replace('brusenje-i-poliranje-betona-', '');
  const note = CITY_NOTES[city]?.[language];
  const cut = cuttingFor(city, language);
  return (
    <>
      <section className="tone-hall py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={note?.title ?? page.useCases.title} lead={note?.text ?? page.useCases.intro} />
          <ItemList items={page.useCases.items} />
        </div>
      </section>

      <section className="tone-petrol py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={g.title} lead={g.lead} />
          <FloorFigure className="mb-16 mt-10 md:mb-24 lg:mt-14" />
          <SectionHead title={g.finishTitle} lead={g.finishLead} />
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {g.finishes.map((f) => (
              <li key={f.name}>
                <FinishSample aggregate={f.aggregate} gloss={f.gloss} />
                <h3 className="display-md mt-4 text-lg">{f.name}</h3>
                <div className="mt-3 grid max-w-[14rem] gap-1.5">
                  <Meter n={f.aggregate} label={g.aggregateLabel} />
                  <Meter n={f.gloss} label={g.glossLabel} />
                </div>
                <p className="mt-3 text-fg-2">{f.d}</p>
              </li>
            ))}
          </ul>
          <p className="small mt-6 text-fg-3">{SCHEMATIC[language]}</p>
          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <BeforeAfter />
            </div>
            <div className="grid content-start gap-6 lg:col-span-4">
              <TrainedBadge />
              <a href={`tel:${SITE.phone}`} className="btn-signal">
                <PhoneIcon className="h-5 w-5" /> {g.ctaCall}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="tone-rise py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={g.stepsTitle} />
          <ol className="mt-10 grid lg:mt-14 lg:grid-cols-5 lg:gap-x-8">
            {g.steps.map((st, i) => (
              <li key={st.t} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-8 last:pb-0 lg:block lg:pb-0">
                <span className="absolute bottom-0 left-[1.45rem] top-12 w-px bg-rule lg:left-14 lg:right-0 lg:top-6 lg:h-px lg:w-auto" aria-hidden />
                <span className="fig relative flex h-12 w-12 items-center justify-center border border-signal text-xl font-bold text-signal">{i + 1}</span>
                <div className="lg:mt-5">
                  <h3 className="display-md text-lg">{st.t}</h3>
                  <p className="mt-2 text-fg-2">{st.d}</p>
                </div>
              </li>
            ))}
          </ol>
          {page.equipment && (
            <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <h3 className="display-md text-2xl sm:text-3xl">{page.equipment.title}</h3>
                <p className="mt-4 text-fg-2">{page.equipment.intro}</p>
                <h3 className="display-md mt-10 text-2xl sm:text-3xl">{p.maintenanceTitle}</h3>
                <p className="mt-4 text-fg-2">{p.maintenance}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {page.equipment.items.map((it) => {
                  const pic = IMAGE_FOR[it.imageKey];
                  const plinth = PLINTH_PICS.includes(pic);
                  return (
                    <figure key={it.caption}>
                      <div className={pic === 'grinder-heads' ? 'plinth-flat' : plinth ? 'plinth' : 'lit'}>
                        <Pic name={pic} alt={it.alt} sizes="(min-width: 1024px) 22vw, 50vw" className={`aspect-square w-full ${plinth ? 'object-contain p-4' : 'object-cover'}`} />
                      </div>
                      <figcaption className="small mt-2 text-fg-2">{it.caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="tone-deep py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={p.standardsTitle} lead={p.standardsNote} />
          <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-14">
            <div>
              <ul className="border-b border-rule">
                {p.standards.map((st) => (
                  <li key={st.t} className="grid gap-1 border-t border-rule py-4 sm:grid-cols-3 sm:gap-4">
                    <span className="font-bold">{st.t}</span>
                    <span className="text-fg-2 sm:col-span-2">{st.d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Stats items={p.stats.slice(0, 2)} />
              </div>
            </div>
            <div>
              <h3 className="display-md text-2xl sm:text-3xl">{p.ecoTitle}</h3>
              <p className="mt-4 text-fg-2">{p.ecoLead}</p>
              <div className="mt-8">
                <EcoChart />
              </div>
            </div>
          </div>
        </div>
      </section>
      <CuttingTeaser title={cut.title} text={cut.text} links={cut.links} />
    </>
  );
}

const CUT_PREFIX = { hr: 'Rezanje i bušenje betona', en: 'Concrete cutting and drilling', de: 'Betonschneiden und -bohren' };
const RIJEKA_LOC = { hr: 'u Rijeci', en: 'in Rijeka', de: 'in Rijeka' };

/** Title, text and links of the cutting & drilling section for a grinding page. */
function cuttingFor(city: string, language: 'hr' | 'en' | 'de') {
  const lp = landingPages[language];
  const town = TOWNS.find((t) => t.slug === city);
  const loc = city === 'rijeka' ? RIJEKA_LOC[language] : town?.copy[language].loc;
  const rijekaLinks = ['rezanje-betona-rijeka', 'busenje-betona-rijeka'].map((s) => ({ to: `/usluge/${s}`, label: lp[s].breadcrumb }));
  return {
    title: loc ? `${CUT_PREFIX[language]} ${loc}` : CUT_PREFIX[language],
    text: (CUT_TEASER[city] ?? CUT_TEASER.default)[language],
    links: town ? [{ to: `/usluge/${cuttingSlug(city)}`, label: lp[cuttingSlug(city)].breadcrumb }] : rijekaLinks,
  };
}

const TEASER = {
  hr: { more: 'Sve o brušenju betona', superfloor: 'Husqvarna Superfloor™', cutMore: 'Rezanje i bušenje', cut: 'najveća debljina reza', hole: 'najveći promjer rupe', depth: 'najveća dubina bušenja' },
  en: { more: 'All about concrete grinding', superfloor: 'Husqvarna Superfloor™', cutMore: 'Cutting & drilling', cut: 'maximum cutting depth', hole: 'maximum hole diameter', depth: 'maximum drilling depth' },
  de: { more: 'Alles zum Betonschleifen', superfloor: 'Husqvarna Superfloor™', cutMore: 'Schneiden & Bohren', cut: 'maximale Schnitttiefe', hole: 'maximaler Bohrdurchmesser', depth: 'maximale Bohrtiefe' },
};

/** Grinding section on cutting & drilling pages, written for that place. */
export function GrindingTeaser({ title, text, moreTo }: { title: string; text: string; moreTo: string }) {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const t = TEASER[language];
  return (
    <section className="tone-deep border-t border-rule py-16 md:py-24">
      <div className="wrap">
        <p className="mb-3 font-semibold text-mark">{g.kicker}</p>
        <SectionHead title={title} lead={text} />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
              {g.finishes.map((f) => (
                <li key={f.name}>
                  <FinishSample aggregate={f.aggregate} gloss={f.gloss} />
                  <h3 className="mt-3 font-bold leading-snug">{f.name}</h3>
                  <div className="mt-2 grid gap-1">
                    <Meter n={f.aggregate} label={g.aggregateLabel} />
                    <Meter n={f.gloss} label={g.glossLabel} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="small mt-5 text-fg-3">{SCHEMATIC[language]}</p>
          </div>
          <div className="grid content-start gap-4 lg:col-span-4">
            <TrainedBadge />
            <Link to={moreTo} className="btn-solid mt-2">
              {t.more} <Arrow className="h-4 w-4" />
            </Link>
            <Link to="/usluge/husqvarna-superfloor-polirani-beton" className="btn-ghost">
              {t.superfloor}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cutting & drilling section on grinding pages, written for that place. */
export function CuttingTeaser({ title, text, links }: { title: string; text: string; links: { to: string; label: string }[] }) {
  const { language } = useLanguage();
  const t = TEASER[language];
  const figs = [
    { l: t.cut, v: '430', u: 'mm' },
    { l: t.hole, v: 'Ø 160', u: 'mm' },
    { l: t.depth, v: '60', u: 'cm' },
  ];
  return (
    <section className="tone-hall py-16 md:py-24">
      <div className="wrap">
        <p className="mb-3 font-semibold text-mark">{t.cutMore}</p>
        <SectionHead title={title} lead={text} />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <dl className="grid grid-cols-3 gap-4 border-y border-rule py-6 lg:col-span-8">
            {figs.map((f) => (
              <div key={f.l} className="flex flex-col">
                <dt className="small order-2 mt-1 text-fg-2">{f.l}</dt>
                <dd className="fig order-1 whitespace-nowrap text-2xl font-bold text-lamp sm:text-4xl">
                  {f.v}
                  <span className="ml-1 text-base font-semibold text-signal">{f.u}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="grid content-start gap-4 lg:col-span-4">
            {links.map((l, i) => (
              <Link key={l.to} to={l.to} className={i === 0 ? 'btn-solid' : 'btn-ghost'}>
                {l.label} {i === 0 && <Arrow className="h-4 w-4" />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const USES = {
  hr: {
    title: 'Što brusimo',
    items: [
      { t: 'Podovi u kućama i stanovima', d: 'Polirani beton kao gotov pod, od mat do visokog sjaja, po Husqvarna Superfloor™ postupku.', to: '/usluge/husqvarna-superfloor-polirani-beton' },
      { t: 'Terase, balkoni i stepenice', d: 'Skidanje starih premaza i ljepila, izravnavanje i mat završna obrada koja nije skliska.', to: '/usluge/brusenje-terasa-i-stepenica' },
      { t: 'Garaže, hale i skladišta', d: 'Pod koji se ne praši, lako se čisti i podnosi promet, bez premaza koji se ljušti.', to: '/usluge/brusenje-podova-hala-i-garaza' },
      { t: 'Priprema za epoksid i mikrocement', d: 'Brušenjem skidamo slab površinski sloj, pa novi premaz ili obloga dobro prianja.', to: '' },
    ],
  },
  en: {
    title: 'What we grind',
    items: [
      { t: 'Floors in houses and flats', d: 'Polished concrete as the finished floor, matte to high gloss, to the Husqvarna Superfloor™ method.', to: '/usluge/husqvarna-superfloor-polirani-beton' },
      { t: 'Terraces, balconies and stairs', d: 'Removing old coatings and adhesive, levelling, and a matte finish that is not slippery.', to: '/usluge/brusenje-terasa-i-stepenica' },
      { t: 'Garages, halls and warehouses', d: 'A floor that does not dust, cleans easily and takes traffic, with no coating to peel.', to: '/usluge/brusenje-podova-hala-i-garaza' },
      { t: 'Preparation for epoxy and microcement', d: 'Grinding removes the weak surface layer, so a new coating or covering bonds well.', to: '' },
    ],
  },
  de: {
    title: 'Was wir schleifen',
    items: [
      { t: 'Böden in Häusern und Wohnungen', d: 'Polierter Beton als fertiger Boden, matt bis Hochglanz, nach dem Husqvarna Superfloor™-Verfahren.', to: '/usluge/husqvarna-superfloor-polirani-beton' },
      { t: 'Terrassen, Balkone und Treppen', d: 'Alte Beschichtungen und Kleber entfernen, ebnen und ein mattes, rutschhemmendes Finish.', to: '/usluge/brusenje-terasa-i-stepenica' },
      { t: 'Garagen, Hallen und Lager', d: 'Ein Boden, der nicht staubt, leicht zu reinigen und belastbar ist, ohne abblätternde Beschichtung.', to: '/usluge/brusenje-podova-hala-i-garaza' },
      { t: 'Vorbereitung für Epoxid und Mikrozement', d: 'Schleifen entfernt die schwache Oberschicht, damit neue Beschichtung oder Belag gut haftet.', to: '' },
    ],
  },
};

/** Second grinding section on cutting & drilling pages: what we grind, each linking to its page. */
export function GrindingUses({ loc, townGrindTo }: { loc?: string; townGrindTo: string }) {
  const { language } = useLanguage();
  const u = USES[language];
  return (
    <section className="tone-hall py-16 md:py-24">
      <div className="wrap">
        <SectionHead title={loc ? `${u.title} ${loc}` : u.title} />
        <ul className="mt-10 grid gap-x-12 border-b border-rule md:grid-cols-2 lg:mt-12">
          {u.items.map((it) => (
            <li key={it.t} className="border-t border-rule">
              <Link to={it.to || townGrindTo} className="group block py-6">
                <span className="display-md flex items-center justify-between gap-4 text-xl group-hover:text-signal">
                  {it.t}
                  <Arrow className="h-4 w-4 shrink-0 text-mark transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
                <span className="mt-2 block text-fg-2">{it.d}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
