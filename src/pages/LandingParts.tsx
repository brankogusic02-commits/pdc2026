import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { SITE } from '../site';
import { Pic, type PicName } from '../ui/Pic';
import { Arrow, PhoneIcon, WaIcon } from '../ui/bits';
import { Sign, type SignKind } from '../ui/Signs';

export const IMAGE_FOR: Record<string, PicName> = {
  diamondCutting: 'cutting',
  concreteDrilling: 'drilling',
  openingCreation: 'opening',
  concreteGrinder: 'grinder',
  concreteGrinderHeads: 'grinder-heads',
};

/** Describes what each photo actually shows (manufacturer photos). */
export const PIC_ALT: Partial<Record<PicName, Record<'hr' | 'en' | 'de', string>>> = {
  blade: { hr: 'Zidna pila i hidraulički agregat na gradilištu (foto: Husqvarna)', en: 'Wall saw and power pack on site (photo: Husqvarna)', de: 'Wandsäge und Hydraulikaggregat auf der Baustelle (Foto: Husqvarna)' },
  cutting: { hr: 'Radnik drži dijamantni list zidne pile (foto: Husqvarna)', en: 'Worker holding a wall saw diamond blade (photo: Husqvarna)', de: 'Arbeiter mit Diamantblatt der Wandsäge (Foto: Husqvarna)' },
  'saw-cart': { hr: 'Zidna pila na kolicima na gradilištu (foto: Husqvarna)', en: 'Wall saw on its cart on site (photo: Husqvarna)', de: 'Wandsäge auf dem Transportwagen (Foto: Husqvarna)' },
  drilling: { hr: 'Dijamantno bušenje betona bušilicom na stalku (foto: Husqvarna)', en: 'Core drilling concrete with a stand-mounted drill (photo: Husqvarna)', de: 'Kernbohrung in Beton mit Bohrständer (Foto: Husqvarna)' },
  opening: { hr: 'Radnik postavlja veliki list zidne pile na tračnicu na zidu (foto: Husqvarna)', en: 'Fitting a large blade to a track-mounted wall saw (photo: Husqvarna)', de: 'Großes Blatt wird an der Wandsäge auf der Schiene montiert (Foto: Husqvarna)' },
  lineup: { hr: 'Zidna pila, bušilica i ručne rezačice na gradilištu (foto: Husqvarna)', en: 'Wall saw, core drill and hand saws on site (photo: Husqvarna)', de: 'Wandsäge, Kernbohrgerät und Handtrennschleifer (Foto: Husqvarna)' },
  'drill-setup': { hr: 'Zidna pila i ručna rezačica pripremljene na gradilištu (foto: Husqvarna)', en: 'Wall saw and hand saw set up on site (photo: Husqvarna)', de: 'Wandsäge und Trennschleifer auf der Baustelle (Foto: Husqvarna)' },
  dm400: { hr: 'Husqvarna DM 400 bušilica na stalku s dijamantnom krunom (foto: Husqvarna)', en: 'Husqvarna DM 400 core drill on its stand with a diamond core bit (photo: Husqvarna)', de: 'Husqvarna DM 400 Kernbohrgerät im Bohrständer mit Diamantbohrkrone (Foto: Husqvarna)' },
  ws482: { hr: 'Zidna pila s velikim listom uz betonski zid (foto: Husqvarna)', en: 'Husqvarna WS 482 HF wall saw with a large blade (photo: Husqvarna)', de: 'Husqvarna WS 482 HF Wandsäge mit großem Blatt (Foto: Husqvarna)' },
  'sf-hall': { hr: 'Brušeni i polirani betonski pod u hali (foto: Husqvarna Superfloor™)', en: 'Ground and polished concrete floor in a hall (photo: Husqvarna Superfloor™)', de: 'Geschliffener und polierter Betonboden in einer Halle (Foto: Husqvarna Superfloor™)' },
  grinder: { hr: 'Husqvarna PG 5 planetarna brusilica (foto: Husqvarna)', en: 'Husqvarna PG 5 planetary grinder (photo: Husqvarna)', de: 'Husqvarna PG 5 Planetenschleifer (Foto: Husqvarna)' },
};

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="wrap pt-4">
      <ol className="flex flex-wrap items-center gap-2 font-cond text-[17px] font-semibold text-ink-mute">
        <li>
          <Link to="/" className="link-u text-ink">PDC</Link>
        </li>
        <li aria-hidden>/</li>
        <li>{current}</li>
      </ol>
    </nav>
  );
}

export function LandingHero({
  badge,
  h1,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  trustPoints,
  image,
  fit = 'cover',
  alt,
  sign = 'cut',
}: {
  badge: string;
  h1: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustPoints: string[];
  image: PicName;
  fit?: 'cover' | 'contain';
  alt: string;
  sign?: SignKind;
}) {
  const [main, ...rest] = h1.split(' – ');
  const sub = rest.join(' – ');
  return (
    <section className="on-blue wrap pt-3">
      <div className="board">
        <div className="board-in grid lg:grid-cols-12">
          <div className="px-4 pb-7 pt-5 sm:p-8 lg:col-span-7 lg:p-11">
            <p className="flex items-center gap-3 font-cond text-[19px] font-semibold leading-tight sm:text-[22px]">
              <Sign kind={sign} invert className="h-11 w-11 sm:h-12 sm:w-12" />
              {badge}
            </p>
            <h1 className="display mt-5 text-[2.6rem] sm:text-6xl xl:text-[4.5rem]">
              {main}
              {sub && (
                <span className="mt-3 block font-cond text-[22px] font-semibold leading-snug tracking-normal text-plava-pale sm:text-[26px]">
                  {sub.charAt(0).toUpperCase() + sub.slice(1)}
                </span>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white">{subtitle}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`tel:${SITE.phone}`} data-track="landing-hero" className="btn-signal whitespace-nowrap px-3 text-[18px] sm:px-5 sm:text-[19px]">
                <PhoneIcon /> {ctaSecondary} <span>{SITE.phoneDisplay}</span>
              </a>
              <a href="#kontakt" className="btn-line-light">
                {ctaPrimary}
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="landing-hero" className="btn px-2 underline decoration-2 underline-offset-4">
                <WaIcon className="h-5 w-5" /> WhatsApp
              </a>
            </div>
            <ul className="mt-8 grid gap-x-6 gap-y-3 border-t-2 border-white/40 pt-5 sm:grid-cols-3">
              {trustPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 font-cond text-[19px] font-semibold leading-tight">
                  <Sign kind="check" invert className="h-6 w-6" />
                  <span className="pt-0.5">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`border-t-[3px] border-white lg:col-span-5 lg:border-l-[3px] lg:border-t-0 ${fit === 'contain' ? 'bg-white' : 'bg-plava-deep'}`}>
            <Pic
              name={image}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt={alt}
              className={`aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[30rem] ${fit === 'contain' ? 'object-contain p-6' : 'object-cover'}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two-column list of title + description items. */
export function ItemList({ items, dark }: { items: { title: string; description: string }[]; dark?: boolean }) {
  return (
    <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
      {items.map((it) => (
        <li key={it.title} className={`border-t-[3px] pt-4 ${dark ? 'border-white' : 'border-ink'}`}>
          <h3 className="font-cond text-[26px] font-bold leading-tight">{it.title}</h3>
          <p className={`mt-2 max-w-[38rem] leading-relaxed ${dark ? 'text-plava-pale' : 'text-ink-3'}`}>{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function Section({ children, tone = 'paper', id }: { children: ReactNode; tone?: 'paper' | 'paper-2' | 'ink'; id?: string }) {
  const bg = tone === 'ink' ? 'on-blue bg-plava-deep text-white' : tone === 'paper-2' ? 'bg-white' : '';
  return (
    <section id={id} className={`${bg} py-14 md:py-20`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Place names and site types, set as small plates. */
export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c} className="rounded-tag border-2 border-ink bg-white px-3 py-1.5 font-cond text-[19px] font-semibold leading-tight">
          {c}
        </li>
      ))}
    </ul>
  );
}

/** Direction signs: links to other pages. */
export function SignLinks({ links, light }: { links: { to: string; label: string; notes?: string[] }[]; light?: boolean }) {
  return (
    <ul className="mt-8 grid gap-3 md:grid-cols-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className={`${light ? 'plate-w hover:bg-plava-wash' : 'plate-b hover:bg-plava-hover'} group flex h-full items-center justify-between gap-5 px-4 py-3.5`}>
            <span>
              <span className="block font-cond text-[23px] font-bold leading-tight">{l.label}</span>
              {l.notes && (
                <span className={`mt-1 flex flex-wrap gap-x-4 text-[15px] leading-snug ${light ? 'text-ink-mute' : 'text-plava-pale'}`}>
                  {l.notes.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </span>
              )}
            </span>
            <Arrow className={`h-5 w-6 shrink-0 ${light ? 'text-plava' : ''}`} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A real sequence of steps: numbered discs joined by a line. */
export function Steps({ steps }: { steps: { t: string; d: string }[] }) {
  const cols = steps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4';
  return (
    <ol className={`mt-10 grid gap-y-0 lg:gap-x-6 ${cols}`}>
      {steps.map((s, i) => (
        <li key={s.t} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-8 last:pb-0 lg:block lg:pb-0">
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute bottom-0 left-[1.4rem] top-12 w-[3px] bg-plava lg:bottom-auto lg:left-12 lg:right-[-1.5rem] lg:top-[1.4rem] lg:h-[3px] lg:w-auto" />
          )}
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-plava font-cond text-[26px] font-extrabold leading-none text-white">{i + 1}</span>
          <div className="lg:mt-4 lg:pr-2">
            <h3 className="pt-2 font-cond text-[24px] font-bold leading-tight lg:pt-0">{s.t}</h3>
            <p className="mt-1.5 leading-relaxed text-ink-3">{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
