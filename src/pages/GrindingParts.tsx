import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { grindingCopy } from '../content/grinding';
import { proofCopy, ECO_DATA, CITY_NOTES } from '../content/grindingProof';
import type { LandingPageContent } from './landingPagesData';
import { IMAGE_FOR, ItemList } from './LandingParts';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';
import { Arrow, PhoneIcon, SectionHead } from '../ui/bits';

const POLISH_URL = '/usluge/brusenje-i-poliranje-betona-rijeka';

/** Before/after with a draggable divider. Works without JS (shows 50/50). */
export function BeforeAfter() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[1241/690] w-full select-none overflow-hidden bg-ink">
        <Pic name="sf-before" sizes="(min-width: 1024px) 66vw, 100vw" alt={`${p.before}: ${p.beforeAfterCaption}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Pic name="sf-after" sizes="(min-width: 1024px) 66vw, 100vw" alt={`${p.after}: ${p.beforeAfterCaption}`} className="h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-signal" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal font-mono text-sm font-bold text-ink shadow">
            ‹›
          </span>
        </div>
        <span className="label absolute left-3 top-3 bg-ink px-2 py-1 text-paper-light">{p.before}</span>
        <span className="label absolute right-3 top-3 bg-signal px-2 py-1 text-ink">{p.after}</span>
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
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-ink-mute">
        <span>{p.beforeAfterCaption}</span>
        <span>{p.credit}</span>
      </figcaption>
    </figure>
  );
}

/** Environmental comparison: own redraw of the LCA chart, epoxy = 100 %. */
export function EcoChart({ dark }: { dark?: boolean }) {
  const { language } = useLanguage();
  const p = proofCopy[language];
  const mute = dark ? 'text-paper-3' : 'text-ink-mute';
  return (
    <div>
      <div className={`flex flex-wrap gap-x-6 gap-y-2 text-sm ${mute}`}>
        <span className="flex items-center gap-2"><i className={`inline-block h-3 w-6 ${dark ? 'bg-ink-soft' : 'bg-ink-3'}`} />{p.ecoEpoxy}</span>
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
                <span className="display-md text-2xl text-signal">−{less} %</span>
              </dt>
              <dd className="mt-2 space-y-1.5">
                <div className={`h-4 w-full ${dark ? 'bg-ink-soft' : 'bg-ink-3'}`} title={`${p.ecoEpoxy}: ${d.epoxy.toLocaleString('hr')} ${d.unit}/m²`} />
                <div className="flex items-center gap-3">
                  <div className="h-4 bg-signal" style={{ width: `${pct}%` }} title={`${p.ecoGround}: ${d.superfloor.toLocaleString('hr')} ${d.unit}/m²`} />
                  <span className={`font-mono text-xs ${mute}`}>{Math.round(pct)} %</span>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
      <p className={`mt-6 text-xs leading-relaxed ${mute}`}>{p.ecoSource}</p>
    </div>
  );
}

function Meter({ n, label }: { n: number; label: string }) {
  return (
    <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-ink-mute">
      {label}
      <span className="flex gap-0.5" aria-label={`${n}/3`}>
        {[1, 2, 3].map((i) => (
          <i key={i} className={`inline-block h-2 w-4 ${i <= n ? 'bg-ink' : 'bg-line'}`} />
        ))}
      </span>
    </span>
  );
}

function TrainedBadge() {
  const { language } = useLanguage();
  const p = proofCopy[language];
  return (
    <div className="flex items-start gap-4 border-l-4 border-signal bg-ink px-5 py-4 text-paper-light">
      <span className="label mt-1 shrink-0 text-signal">✓</span>
      <div>
        <div className="font-bold">{p.trainedTitle}</div>
        <div className="mt-1 text-sm text-paper-3">{p.trainedText}</div>
      </div>
    </div>
  );
}

/** Homepage feature: before/after, benefits, key numbers, eco chart. */
export function GrindingFeature() {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  return (
    <>
      <section id="brusenje" className="scroll-mt-20 bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead num={g.num} title={g.title} lead={g.lead} />
          <p className="label mt-6 text-ink-mute md:ml-[16.666%]">{g.kicker}</p>
          <div className="mt-6 md:ml-[16.666%] lg:max-w-3xl">
            <TrainedBadge />
          </div>
          <div className="mt-10 md:ml-[16.666%]">
            <BeforeAfter />
          </div>
          <ul className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-3 md:ml-[16.666%]">
            {p.stats.map((s) => (
              <li key={s.v} className="bg-signal p-6">
                <div className="display whitespace-nowrap text-5xl">{s.v}</div>
                <div className="mt-2 text-ink-2">{s.l}</div>
              </li>
            ))}
          </ul>
          <div className="mt-16 md:ml-[16.666%]">
            <h3 className="display-md text-3xl sm:text-4xl">{g.benefitsTitle}</h3>
            <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {g.benefits.map((b) => (
                <li key={b.t} className="border-t border-ink pt-4">
                  <h4 className="text-lg font-bold">{b.t}</h4>
                  <p className="mt-2 text-ink-3">{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 flex flex-wrap gap-3 md:ml-[16.666%]">
            <Link to={POLISH_URL} className="btn-ink">
              {g.cta} <Arrow className="h-4 w-4" />
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn-line">
              <PhoneIcon className="h-4 w-4" /> {g.ctaCall}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper-light md:py-28">
        <div className="wrap">
          <SectionHead dark title={p.ecoTitle} lead={p.ecoLead} />
          <div className="mt-12 grid gap-12 md:ml-[16.666%] lg:grid-cols-2">
            <EcoChart dark />
            <figure>
              <Pic name="sf-hall" sizes="(min-width: 1024px) 40vw, 100vw" alt={p.hallAlt} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-3 text-sm text-paper-3">{p.credit}</figcaption>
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
  return (
    <>
      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead num="01" title={note?.title ?? page.useCases.title} lead={note?.text ?? page.useCases.intro} />
          <ItemList items={page.useCases.items} />
        </div>
      </section>

      <section className="bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionHead num="02" title={g.finishTitle} lead={g.finishLead} />
          <div className="mt-8 md:ml-[16.666%] lg:max-w-3xl">
            <TrainedBadge />
          </div>
          <div className="mt-12 grid gap-10 md:ml-[16.666%] lg:grid-cols-2">
            <ul className="border-b border-ink">
              {g.finishes.map((f) => (
                <li key={f.name} className="border-t border-ink py-5">
                  <h3 className="text-lg font-bold">{f.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                    <Meter n={f.aggregate} label={g.aggregateLabel} />
                    <Meter n={f.gloss} label={g.glossLabel} />
                  </div>
                  <p className="mt-2 text-ink-3">{f.d}</p>
                </li>
              ))}
            </ul>
            <BeforeAfter />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead num="03" title={g.stepsTitle} />
          <ol className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-5 md:ml-[16.666%]">
            {g.steps.map((st, i) => (
              <li key={st.t} className="bg-paper p-6">
                <span className="label text-ink-mute">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{st.t}</h3>
                <p className="mt-2 text-ink-3">{st.d}</p>
              </li>
            ))}
          </ol>
          {page.equipment && (
            <div className="mt-16 grid gap-10 md:ml-[16.666%] lg:grid-cols-2">
              <div>
                <h3 className="display-md text-3xl">{page.equipment.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink-3">{page.equipment.intro}</p>
                <h3 className="display-md mt-10 text-3xl">{p.maintenanceTitle}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink-3">{p.maintenance}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {page.equipment.items.map((it) => (
                  <figure key={it.caption}>
                    <Pic name={IMAGE_FOR[it.imageKey]} alt={it.alt} sizes="(min-width: 1024px) 20vw, 50vw" className="aspect-square w-full bg-paper-light object-contain p-3" />
                    <figcaption className="mt-2 text-sm text-ink-3">{it.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-ink py-20 text-paper-light md:py-28">
        <div className="wrap">
          <SectionHead dark num="04" title={p.standardsTitle} lead={p.standardsNote} />
          <div className="mt-12 grid gap-12 md:ml-[16.666%] lg:grid-cols-2">
            <div>
              <ul className="border-b border-line-dark">
                {p.standards.map((st) => (
                  <li key={st.t} className="grid gap-1 border-t border-line-dark py-4 sm:grid-cols-3 sm:gap-4">
                    <span className="font-bold">{st.t}</span>
                    <span className="text-paper-3 sm:col-span-2">{st.d}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 grid gap-px border border-signal bg-signal">
                {p.stats.slice(0, 2).map((st) => (
                  <li key={st.v} className="flex items-baseline gap-4 bg-ink px-5 py-4">
                    <span className="display shrink-0 whitespace-nowrap text-3xl text-signal">{st.v}</span>
                    <span className="text-paper-3">{st.l}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="display-md text-3xl">{p.ecoTitle}</h3>
              <p className="mt-4 text-paper-3">{p.ecoLead}</p>
              <div className="mt-8">
                <EcoChart dark />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
