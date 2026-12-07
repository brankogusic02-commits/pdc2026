import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { grindingCopy } from '../content/grinding';
import { proofCopy, ECO_DATA, CITY_NOTES } from '../content/grindingProof';
import type { LandingPageContent } from './landingPagesData';
import { IMAGE_FOR, ItemList, Steps } from './LandingParts';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { PhoneIcon, SectionHead } from '../ui/bits';
import { Sign } from '../ui/Signs';
import { FloorSample } from '../ui/FloorSample';

const POLISH_URL = '/usluge/brusenje-i-poliranje-betona-rijeka';

/** Before/after with a draggable divider. Works without JS (shows 50/50). `fill` is the hero version: it fills its cell and loads first. */
export function BeforeAfter({ fill }: { fill?: boolean }) {
  const { language } = useLanguage();
  const p = proofCopy[language];
  const [pos, setPos] = useState(50);
  const sizes = fill ? '(min-width: 1024px) 40vw, 100vw' : '(min-width: 1024px) 66vw, 100vw';
  const frame = (
    <div className={`relative w-full select-none overflow-hidden bg-ink focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 ${fill ? 'aspect-[4/3] h-full focus-within:outline-signal lg:absolute lg:inset-0 lg:aspect-auto' : 'aspect-[1241/690] focus-within:outline-ink'}`}>
      <Pic name="sf-before" priority={fill} sizes={sizes} alt={`${p.before}: ${p.beforeAfterCaption}`} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Pic name="sf-after" priority={fill} sizes={sizes} alt={`${p.after}: ${p.beforeAfterCaption}`} className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <svg viewBox="0 0 48 48" className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <circle cx="24" cy="24" r="22.5" fill="#114B9B" stroke="#fff" strokeWidth="3" />
          <path d="M20 15l-9 9 9 9ZM28 15l9 9-9 9Z" fill="#fff" />
        </svg>
      </div>
      <span className="tag absolute left-2.5 top-2.5 bg-crvena px-2.5 py-1.5 text-white">{p.before}</span>
      <span className="tag absolute right-2.5 top-2.5 bg-zelena px-2.5 py-1.5 text-white">{p.after}</span>
      {fill && <span className="tag absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] bg-white py-1.5 leading-tight text-ink">{p.credit}</span>}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${p.before} / ${p.after}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
  if (fill) return frame;
  return (
    <figure>
      {frame}
      <figcaption className="small mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-ink-mute">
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
      <div className="small flex flex-wrap gap-x-6 gap-y-2 text-ink-3">
        <span className="flex items-center gap-2"><i className="inline-block h-3.5 w-7 bg-paper-3" />{p.ecoEpoxy}</span>
        <span className="flex items-center gap-2"><i className="inline-block h-3.5 w-7 bg-plava" />{p.ecoGround}</span>
      </div>
      <dl className="mt-5 space-y-5">
        {ECO_DATA.map((d) => {
          const pct = (d.superfloor / d.epoxy) * 100;
          const less = Math.round(100 - pct);
          return (
            <div key={d.key}>
              <dt className="flex items-baseline justify-between gap-4">
                <span className="font-semibold leading-snug">{p.ecoMetrics[d.key]}</span>
                <span className="display whitespace-nowrap text-[28px] text-plava">−{less} %</span>
              </dt>
              <dd className="mt-1.5 space-y-1">
                <div className="h-4 w-full bg-paper-3" title={`${p.ecoEpoxy}: ${d.epoxy.toLocaleString('hr')} ${d.unit}/m²`} />
                <div className="flex items-center gap-3">
                  <div className="h-4 bg-plava" style={{ width: `${pct}%` }} title={`${p.ecoGround}: ${d.superfloor.toLocaleString('hr')} ${d.unit}/m²`} />
                  <span className="font-cond text-[17px] font-semibold text-ink-3">{Math.round(pct)} %</span>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="small mt-6 text-ink-mute">{p.ecoSource}</p>
    </div>
  );
}

function Meter({ n, label }: { n: number; label: string }) {
  return (
    <span className="flex items-center gap-2 font-cond text-[17px] font-semibold text-ink-3">
      {label}
      <span className="flex gap-0.5" aria-label={`${n}/3`}>
        {[1, 2, 3].map((i) => (
          <i key={i} className={`inline-block h-3 w-5 ${i <= n ? 'bg-ink' : 'bg-paper-3'}`} />
        ))}
      </span>
    </span>
  );
}

const SAMPLE_NOTE = {
  hr: 'Uzorci su ilustracija, ne fotografija.',
  en: 'The samples are an illustration, not a photo.',
  de: 'Die Muster sind eine Illustration, kein Foto.',
};

/** The four Superfloor looks as drawn sample plates. */
export function FinishSamples({ withText }: { withText?: boolean }) {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4">
        {g.finishes.map((f, i) => (
          <li key={f.name}>
            <FloorSample aggregate={f.aggregate} gloss={f.gloss} seed={i + 1} className="aspect-[4/3] w-full rounded-tag" />
            <h3 className="mt-3 font-cond text-[23px] font-bold leading-tight sm:text-[26px]">{f.name.replace('Superfloor™ ', '')}</h3>
            <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
              <Meter n={f.aggregate} label={g.aggregateLabel} />
              <Meter n={f.gloss} label={g.glossLabel} />
            </div>
            {withText && <p className="mt-2 leading-relaxed text-ink-3">{f.d}</p>}
          </li>
        ))}
      </ul>
      <p className="small mt-6 text-ink-mute">{SAMPLE_NOTE[language]}</p>
    </div>
  );
}

export function TrainedBadge() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  return (
    <div className="flex items-start gap-4 rounded-plate bg-plava-wash px-4 py-4">
      <Sign kind="check" className="mt-0.5 h-10 w-10" />
      <div>
        <div className="font-cond text-[23px] font-bold leading-tight">{p.trainedTitle}</div>
        <div className="mt-1 text-base leading-snug text-ink-3">{p.trainedText}</div>
      </div>
    </div>
  );
}

/** Key figures as rows of a nameplate: ruled, no boxes. */
function StatPlates({ stats }: { stats: readonly { v: string; l: string }[] }) {
  return (
    <ul className="border-b-[3px] border-ink">
      {stats.map((s) => (
        <li key={s.v} className="border-t-[3px] border-ink py-3">
          <div className="display whitespace-nowrap text-[2.4rem]">{s.v}</div>
          <div className="mt-0.5 leading-snug text-ink-3">{s.l}</div>
        </li>
      ))}
    </ul>
  );
}

/** Homepage feature: before/after, the four looks, benefits, key numbers, eco chart. */
export function GrindingFeature() {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  return (
    <section id="brusenje" className="sec scroll-mt-20 bg-white">
      <div className="wrap">
        <p className="mb-4 flex items-center gap-3 font-cond text-[22px] font-bold leading-tight sm:text-[26px]">
          <Sign kind="grind" className="h-10 w-10 sm:h-12 sm:w-12" />
          {g.kicker}
        </p>
        <SectionHead title={g.title} lead={g.lead} />

        <div className="mt-9 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <BeforeAfter />
          </div>
          <div className="grid content-start gap-5 lg:col-span-4">
            <StatPlates stats={p.stats} />
            <TrainedBadge />
          </div>
        </div>

        <div className="mt-12">
          <h3 className="display-md text-[2rem] sm:text-[2.5rem]">{g.finishTitle}</h3>
          <p className="mt-3 max-w-[42rem] text-lg leading-relaxed text-ink-3">{g.finishLead}</p>
          <div className="mt-7">
            <FinishSamples />
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <h3 className="display-md text-[2rem] sm:text-[2.5rem]">{g.benefitsTitle}</h3>
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {g.benefits.map((b) => (
                <li key={b.t} className="border-t-[3px] border-ink pt-3">
                  <h4 className="font-cond text-[24px] font-bold leading-tight">{b.t}</h4>
                  <p className="mt-1.5 leading-relaxed text-ink-3">{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="display-md text-[2rem] sm:text-[2.5rem]">{g.usesTitle}</h3>
            <ul className="mt-6 border-b-[3px] border-ink">
              {g.uses.map((u) => (
                <li key={u} className="border-t-2 border-line py-2.5 text-lg font-semibold leading-tight first:border-t-[3px] first:border-ink">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to={POLISH_URL} className="btn-ink">
            {g.cta}
          </Link>
          <a href={`tel:${SITE.phone}`} className="btn-line">
            <PhoneIcon /> {g.ctaCall}
          </a>
        </div>

        <div className="mt-12 rounded-plate bg-paper p-4 sm:p-8 lg:p-10">
          <h3 className="display text-[2rem] sm:text-5xl">{p.ecoTitle}</h3>
          <p className="mt-4 max-w-[42rem] text-lg leading-relaxed text-ink-3">{p.ecoLead}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <EcoChart />
            <figure>
              <Pic name="sf-hall" sizes="(min-width: 1024px) 40vw, 100vw" alt={p.hallAlt} className="aspect-[4/3] w-full object-cover object-top" />
              <figcaption className="small mt-2 text-ink-mute">{p.credit}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Body of the grinding & polishing service pages (between hero and FAQ). */
export function GrindingPageBody({ page }: { page: LandingPageContent }) {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  const city = page.slug.replace('brusenje-i-poliranje-betona-', '');
  const note = CITY_NOTES[city]?.[language];
  return (
    <>
      <section className="sec bg-white">
        <div className="wrap">
          <SectionHead title={g.finishTitle} lead={g.finishLead} />
          <div className="mt-9">
            <FinishSamples withText />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title={note?.title ?? page.useCases.title} lead={note?.text ?? page.useCases.intro} />
          <ItemList items={page.useCases.items} />
        </div>
      </section>

      <section className="sec bg-white">
        <div className="wrap">
          <SectionHead title={g.stepsTitle} />
          <Steps steps={g.steps} />
          {page.equipment && (
            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="display-md text-[2rem] sm:text-[2.5rem]">{page.equipment.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-3">{page.equipment.intro}</p>
                <h3 className="display-md mt-9 text-[2rem] sm:text-[2.5rem]">{p.maintenanceTitle}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-3">{p.maintenance}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {page.equipment.items.map((it) => (
                  <figure key={it.caption}>
                    <Pic name={IMAGE_FOR[it.imageKey]} alt={it.alt} sizes="(min-width: 1024px) 20vw, 50vw" className="aspect-square w-full bg-paper object-contain p-3" />
                    <figcaption className="small mt-2 text-ink-3">{it.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title={p.standardsTitle} lead={p.standardsNote} />
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <ul className="border-b-[3px] border-ink">
                {p.standards.map((st) => (
                  <li key={st.t} className="grid gap-1 border-t-[3px] border-ink py-3.5 sm:grid-cols-3 sm:gap-4">
                    <span className="font-cond text-[21px] font-bold leading-tight">{st.t}</span>
                    <span className="text-ink-3 sm:col-span-2">{st.d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <StatPlates stats={p.stats.slice(0, 2)} />
              </div>
            </div>
            <div className="rounded-plate bg-white p-4 sm:p-7">
              <h3 className="display-md text-[2rem] sm:text-[2.5rem]">{p.ecoTitle}</h3>
              <p className="mt-3 text-ink-3">{p.ecoLead}</p>
              <div className="mt-6">
                <EcoChart />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
