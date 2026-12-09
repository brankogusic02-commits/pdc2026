import type { ReactNode } from 'react';
import { Link, useLanguage } from '../../i18n';
import { homeCopy } from '../../content/home';
import { Arrow, SectionHead } from '../bits';
import { CutDrawing, DrillDrawing, GrindDrawing } from './drawings';
import { Scene, k } from './scroll';

const COPY = {
  hr: {
    cut: ['Označimo otvor prema mjerama ili projektu', 'Režemo zidnom pilom po tračnici, uz vodeno hlađenje', 'Vadimo blokove; ostaje ravan rub, bez udaraca u konstrukciju'],
    drill: ['Stalak bušilice učvrstimo na mjestu rupe', 'Bušimo dijamantnom krunom, uz vodeno hlađenje', 'Vadimo jezgru; ostaje čista rupa točnog promjera'],
    grind: ['Skidamo stare premaze, ljepilo i neravnine', 'Brusimo suho, s industrijskim usisavačem', 'Poliramo do izgleda koji odaberete, od mat do visokog sjaja'],
  },
  en: {
    cut: ['We mark the opening to your dimensions or the design', 'We cut with a wall saw on a rail, water-cooled', 'We lift out the blocks; a clean edge remains, with no impact on the structure'],
    drill: ['We fix the drill stand at the position of the hole', 'We drill with a diamond core bit, water-cooled', 'We pull out the core; a clean hole of the exact diameter remains'],
    grind: ['We remove old coatings, glue and unevenness', 'We grind dry, with an industrial vacuum', 'We polish to the finish you choose, from matt to high gloss'],
  },
  de: {
    cut: ['Wir zeichnen die Öffnung nach Maß oder Plan an', 'Wir schneiden mit der Wandsäge auf der Schiene, wassergekühlt', 'Wir heben die Blöcke heraus; es bleibt eine saubere Kante, ohne Schläge ins Bauwerk'],
    drill: ['Wir befestigen den Bohrständer an der Bohrstelle', 'Wir bohren mit der Diamantbohrkrone, wassergekühlt', 'Wir ziehen den Kern; es bleibt ein sauberes Loch im exakten Durchmesser'],
    grind: ['Wir entfernen alte Beschichtungen, Kleber und Unebenheiten', 'Wir schleifen trocken, mit Industriesauger', 'Wir polieren bis zur gewählten Optik, von matt bis Hochglanz'],
  },
} as const;

// When each of the three steps lights up, as a share of the scene's scroll.
const STEP_AT = [0.02, 0.2, 0.74];

type Item = { slug: string; name: string; use: string; spec: string };

function ServiceScene({ main, related, steps, more, drawing, flip, extra }: { main: Item; related: Item[]; steps: readonly string[]; more: string; drawing: ReactNode; flip?: boolean; extra?: ReactNode }) {
  return (
    <Scene className="border-t border-rule">
      <div className="wrap grid gap-x-12 gap-y-6 py-12 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-center lg:py-0">
        <div className={`lg:col-span-5 lg:self-end ${flip ? 'lg:col-start-8' : 'lg:col-start-1'} lg:row-start-1`}>
          <h3 className="display text-[1.6rem] sm:text-4xl">
            <Link to={`/usluge/${main.slug}`} className="hover:text-signal">{main.name}</Link>
          </h3>
          <p className="fig mt-3 text-xl font-semibold text-lamp">{main.spec}</p>
        </div>
        <div className={`sheet scene-fig lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-center ${flip ? 'lg:col-start-1' : 'lg:col-start-6'}`}>{drawing}</div>
        <div className={`lg:col-span-5 lg:self-start ${flip ? 'lg:col-start-8' : 'lg:col-start-1'} lg:row-start-2`}>
          <p className="text-fg-2">{main.use}</p>
          <ol className="mt-5 grid gap-2.5">
            {steps.map((s, i) => (
              <li key={s} className="k step flex items-baseline gap-3" style={k(STEP_AT[i], STEP_AT[i] + 0.06)}>
                <span className="k step-mark fig mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-signal text-sm font-bold" style={k(STEP_AT[i], STEP_AT[i] + 0.06)}>{i + 1}</span>
                <span className="small">{s}</span>
              </li>
            ))}
          </ol>
          <Link to={`/usluge/${main.slug}`} className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-signal hover:underline">
            {more} <Arrow />
          </Link>
          {related.length > 0 && (
            <ul className="mt-3 border-b border-rule">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-rule">
                  <Link to={`/usluge/${r.slug}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-3">
                    <span className="font-semibold group-hover:text-signal">{r.name}</span>
                    <span className="fig whitespace-nowrap text-right font-semibold text-lamp">{r.spec}</span>
                    <span className="small col-span-2 text-fg-2">{r.use}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {extra}
        </div>
      </div>
    </Scene>
  );
}

/** "What we do": each of the three jobs is drawn as the visitor scrolls through it. */
export function ServiceScenes({ grindExtra }: { grindExtra?: ReactNode }) {
  const { language } = useLanguage();
  const c = homeCopy[language].services;
  const t = COPY[language];
  const item = (slug: string) => c.items.find((s) => s.slug === slug)!;
  return (
    <section id="usluge" className="tone-hall scroll-mt-20 pt-16 md:pt-24">
      <div className="wrap pb-10 md:pb-14">
        <SectionHead title={c.title} lead={c.lead} />
      </div>
      <ServiceScene
        main={item('rezanje-betona-rijeka')}
        related={[item('izrada-otvora-rijeka'), item('selektivno-rusenje-rijeka')]}
        steps={t.cut}
        more={c.more}
        drawing={<CutDrawing language={language} />}
      />
      <ServiceScene
        main={item('busenje-betona-rijeka')}
        related={[item('dijamantno-busenje-rijeka')]}
        steps={t.drill}
        more={c.more}
        drawing={<DrillDrawing language={language} />}
        flip
      />
      <ServiceScene
        main={item('brusenje-i-poliranje-betona-rijeka')}
        related={[]}
        steps={t.grind}
        more={c.more}
        drawing={<GrindDrawing language={language} />}
        extra={grindExtra}
      />
    </section>
  );
}
