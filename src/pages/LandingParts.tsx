import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { SITE } from '../site';
import { Pic, type PicName } from '../ui/Pic';
import { Arrow, FaqList, PhoneIcon, WaIcon } from '../ui/bits';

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
  'hero-wall': { hr: 'Otvor izrezan u armiranobetonskom zidu, uz zidnu pilu (foto: Husqvarna)', en: 'Opening cut in a reinforced concrete wall, next to the wall saw (photo: Husqvarna)', de: 'In die Stahlbetonwand geschnittene Öffnung, daneben die Wandsäge (Foto: Husqvarna)' },
  grinder: { hr: 'Husqvarna PG 5 planetarna brusilica (foto: Husqvarna)', en: 'Husqvarna PG 5 planetary grinder (photo: Husqvarna)', de: 'Husqvarna PG 5 Planetenschleifer (Foto: Husqvarna)' },
};

/** Catalogue product shots (white background) that sit on the pale plinth instead of being cropped. */
export const PLINTH_PICS: PicName[] = ['dm400', 'grinder', 'grinder-heads'];

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="tone-hall">
      <ol className="wrap small flex flex-wrap items-center gap-2 py-3 text-fg-3">
        <li>
          <Link to="/" className="inline-flex min-h-[32px] items-center underline underline-offset-4 hover:text-fg">PDC</Link>
        </li>
        <li aria-hidden>/</li>
        <li className="text-fg-2">{current}</li>
      </ol>
    </nav>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-mark" fill="none" aria-hidden>
      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Page hero: the photo fills the right half under site lighting, product shots stand on a plinth. */
export function PageHero({
  badge,
  title,
  sub,
  image,
  alt,
  fit = 'cover',
  children,
}: {
  badge?: string;
  title: ReactNode;
  sub?: ReactNode;
  image: PicName;
  alt: string;
  fit?: 'cover' | 'contain';
  children?: ReactNode;
}) {
  const plinth = fit === 'contain' || PLINTH_PICS.includes(image);
  return (
    <section className="tone-hall relative isolate overflow-hidden">
      <div className={`relative h-[250px] sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[47%] ${plinth ? 'plinth' : ''}`}>
        <Pic
          name={image}
          priority
          sizes="(min-width: 1024px) 47vw, 100vw"
          alt={alt}
          className={`h-full w-full ${plinth ? 'object-contain p-5 sm:p-10 lg:p-16' : 'lamp-on object-cover'}`}
        />
        {!plinth && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-hall via-transparent to-transparent lg:from-hall/50" aria-hidden />
            <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-hall to-transparent lg:block" aria-hidden />
          </>
        )}
        {badge && (
          <p className={`small absolute left-5 top-4 px-3 py-1.5 font-semibold sm:left-8 lg:bottom-6 lg:left-auto lg:right-12 lg:top-auto ${plinth ? 'bg-hall text-slab-light' : 'bg-hall-deep/85 text-slab-light'}`}>
            {badge}
          </p>
        )}
      </div>
      <div className={`wrap relative pb-14 lg:pb-24 lg:pt-16 ${plinth ? 'pt-8' : '-mt-8 lg:mt-0'}`}>
        <div className="lg:w-[52%] lg:pr-12">
          {title}
          {sub}
          {children}
        </div>
      </div>
    </section>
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
}) {
  const [main, ...rest] = h1.split(' – ');
  const tail = rest.join(' – ');
  return (
    <PageHero
      badge={badge}
      image={image}
      fit={fit}
      alt={alt}
      title={
        <h1 className="display text-[1.9rem] sm:text-5xl xl:text-[3.25rem]">
          {main}
          {tail && (
            <span className="display-md mt-3 block text-lg text-fg-2 sm:text-2xl">{tail.charAt(0).toUpperCase() + tail.slice(1)}</span>
          )}
        </h1>
      }
      sub={<p className="mt-5 max-w-2xl text-fg-2">{subtitle}</p>}
    >
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={`tel:${SITE.phone}`} data-track="landing-hero" className="btn-signal">
          <PhoneIcon className="h-5 w-5" /> {ctaSecondary} <span className="fig font-bold">{SITE.phoneDisplay}</span>
        </a>
        <a href="#kontakt" className="btn-ghost">
          {ctaPrimary}
        </a>
        <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="landing-hero" className="btn link !px-2">
          <WaIcon className="h-5 w-5" /> WhatsApp
        </a>
      </div>
      <ul className="mt-8 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-3">
        {trustPoints.map((p) => (
          <li key={p} className="small flex gap-2 font-semibold">
            <Tick />
            {p}
          </li>
        ))}
      </ul>
    </PageHero>
  );
}

/** Two-column list of title + description items. Not a sequence, so no numbers. */
export function ItemList({ items }: { items: { title: string; description: string }[]; dark?: boolean }) {
  return (
    <ul className="mt-10 grid gap-x-12 md:grid-cols-2 lg:mt-12">
      {items.map((it) => (
        <li key={it.title} className="border-t border-rule py-6">
          <h3 className="display-md text-xl">{it.title}</h3>
          <p className="mt-2 text-fg-2">{it.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Title and items beside a tall photo, to break up long runs of text. */
export function SplitSection({
  title,
  lead,
  items,
  pic,
  alt,
  tone = 'petrol',
}: {
  title: string;
  lead?: string;
  items: { title: string; description: string }[];
  pic: PicName;
  alt: string;
  tone?: Tone;
}) {
  return (
    <section className={`${TONE[tone]} py-16 md:py-24`}>
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="lit -mx-5 sm:mx-0 lg:col-span-5">
          <Pic name={pic} alt={alt} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[3/2] h-full w-full object-cover lg:aspect-auto lg:min-h-[420px]" />
        </figure>
        <div className="lg:col-span-7 lg:py-4">
          <h2 className="display text-[1.75rem] sm:text-4xl lg:text-[2.5rem]">{title}</h2>
          {lead && <p className="mt-5 max-w-2xl text-fg-2">{lead}</p>}
          <ul className="mt-8">
            {items.map((it) => (
              <li key={it.title} className="border-t border-rule py-5">
                <h3 className="display-md text-xl">{it.title}</h3>
                <p className="mt-2 text-fg-2">{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

type Tone = 'paper' | 'paper-2' | 'ink' | 'petrol' | 'slab';
const TONE: Record<Tone, string> = { paper: 'tone-hall', 'paper-2': 'tone-rise', ink: 'tone-deep', petrol: 'tone-petrol', slab: 'tone-slab' };

export function Section({ children, tone = 'paper', id }: { children: ReactNode; tone?: Tone; id?: string }) {
  return (
    <section id={id} className={`${TONE[tone]} py-16 md:py-24`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-10 flex flex-wrap gap-2.5">
      {items.map((c) => (
        <li key={c} className="border border-rule bg-fg/5 px-4 py-2 font-semibold">
          {c}
        </li>
      ))}
    </ul>
  );
}

/** Simple marked list for short statements. */
export function TickList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`border-b border-rule ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex gap-3 border-t border-rule py-4">
          <Tick />
          {b}
        </li>
      ))}
    </ul>
  );
}

/** FAQ with the title beside the list on wide screens. */
export function FaqSection({ title, items, tone = 'paper' }: { title: string; items: { question: string; answer: string }[]; tone?: Tone }) {
  return (
    <section className={`${TONE[tone]} py-16 md:py-24`}>
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <h2 className="display text-[1.75rem] sm:text-4xl lg:col-span-4 lg:text-[2.5rem]">{title}</h2>
        <div className="lg:col-span-8">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

/** Index of related pages. */
export function LinkIndex({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <section className="tone-hall py-16 md:py-20">
      <div className="wrap">
        <h2 className="display-md text-2xl sm:text-3xl">{title}</h2>
        <ul className="mt-8 grid border-b border-rule md:grid-cols-2 md:gap-x-12">
          {links.map((l) => (
            <li key={l.to} className="border-t border-rule">
              <Link to={l.to} className="group flex min-h-[60px] items-center justify-between gap-4 py-3 font-semibold hover:text-signal">
                {l.label}
                <Arrow className="h-4 w-4 shrink-0 text-mark transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
