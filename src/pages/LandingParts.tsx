import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { SITE } from '../site';
import { Pic, type PicName } from '../ui/Pic';
import { PhoneIcon, WaIcon } from '../ui/bits';

export const IMAGE_FOR: Record<string, PicName> = {
  diamondCutting: 'cutting',
  concreteDrilling: 'drilling',
  openingCreation: 'opening',
  concreteGrinder: 'grinder',
  concreteGrinderHeads: 'grinder-heads',
};

/** Describes what each photo actually shows (manufacturer photos). */
export const PIC_ALT: Partial<Record<PicName, Record<'hr' | 'en' | 'de', string>>> = {
  blade: { hr: 'Radnik postavlja dijamantni list na zidnu pilu (foto: Husqvarna)', en: 'Fitting a diamond blade to a wall saw (photo: Husqvarna)', de: 'Montage eines Diamantblatts an der Wandsäge (Foto: Husqvarna)' },
  cutting: { hr: 'Dijamantni list zidne pile izbliza (foto: Husqvarna)', en: 'Wall saw diamond blade close-up (photo: Husqvarna)', de: 'Diamantblatt der Wandsäge in Nahaufnahme (Foto: Husqvarna)' },
  'saw-cart': { hr: 'Zidna pila na kolicima na gradilištu (foto: Husqvarna)', en: 'Wall saw on its cart on site (photo: Husqvarna)', de: 'Wandsäge auf dem Transportwagen (Foto: Husqvarna)' },
  drilling: { hr: 'Dijamantno bušenje betona bušilicom na stalku (foto: Husqvarna)', en: 'Core drilling concrete with a stand-mounted drill (photo: Husqvarna)', de: 'Kernbohrung in Beton mit Bohrständer (Foto: Husqvarna)' },
  opening: { hr: 'Zidna pila na tračnici reže otvor u betonskom zidu (foto: Husqvarna)', en: 'Track-mounted wall saw cutting an opening (photo: Husqvarna)', de: 'Wandsäge auf Schiene schneidet eine Öffnung (Foto: Husqvarna)' },
  lineup: { hr: 'Zidna pila, bušilica i ručne rezačice na gradilištu (foto: Husqvarna)', en: 'Wall saw, core drill and hand saws on site (photo: Husqvarna)', de: 'Wandsäge, Kernbohrgerät und Handtrennschleifer (Foto: Husqvarna)' },
  ws482: { hr: 'Husqvarna WS 482 HF zidna pila s velikim listom (foto: Husqvarna)', en: 'Husqvarna WS 482 HF wall saw with a large blade (photo: Husqvarna)', de: 'Husqvarna WS 482 HF Wandsäge mit großem Blatt (Foto: Husqvarna)' },
  'sf-hall': { hr: 'Brušeni i polirani betonski pod u hali (foto: Husqvarna Superfloor™)', en: 'Ground and polished concrete floor in a hall (photo: Husqvarna Superfloor™)', de: 'Geschliffener und polierter Betonboden in einer Halle (Foto: Husqvarna Superfloor™)' },
  grinder: { hr: 'Husqvarna PG 5 planetarna brusilica (foto: Husqvarna)', en: 'Husqvarna PG 5 planetary grinder (photo: Husqvarna)', de: 'Husqvarna PG 5 Planetenschleifer (Foto: Husqvarna)' },
};

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="wrap pt-6">
      <ol className="label flex flex-wrap items-center gap-2 text-ink-mute">
        <li>
          <Link to="/" className="hover:text-ink">PDC</Link>
        </li>
        <li aria-hidden>/</li>
        <li className="text-ink">{current}</li>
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
  return (
    <section className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:gap-14 lg:pb-24">
      <div className="lg:col-span-7">
        <p className="label inline-block bg-signal px-2 py-1 text-ink">{badge}</p>
        <h1 className="display mt-6 text-[2.6rem] sm:text-6xl xl:text-[4.6rem]">{h1}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-3">{subtitle}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${SITE.phone}`} data-track="landing-hero" className="btn-signal">
            <PhoneIcon /> {ctaSecondary} <span className="font-mono">{SITE.phoneDisplay}</span>
          </a>
          <a href="#kontakt" className="btn-line">
            {ctaPrimary}
          </a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener" data-track="landing-hero" className="btn inline-flex px-2 underline decoration-signal decoration-2 underline-offset-4">
            <WaIcon className="h-5 w-5" /> WhatsApp
          </a>
        </div>
        <ul className="mt-10 grid gap-px border-y border-ink bg-line sm:grid-cols-3">
          {trustPoints.map((p) => (
            <li key={p} className="flex gap-2 bg-paper py-4 pr-3 text-sm font-semibold sm:px-3 sm:first:pl-0">
              <span className="mt-1.5 h-2 w-2 shrink-0 bg-signal" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-5">
        <Pic
          name={image}
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          alt={alt}
          className={`aspect-[4/5] w-full ${fit === 'contain' ? 'bg-paper-light object-contain p-6' : 'object-cover'}`}
        />
      </div>
    </section>
  );
}

/** Numbered two-column list of title + description items. */
export function ItemList({ items, dark }: { items: { title: string; description: string }[]; dark?: boolean }) {
  return (
    <ol className={`mt-12 grid md:ml-[16.666%] md:grid-cols-2 md:gap-x-10 ${dark ? 'border-line-dark' : 'border-ink'} border-b`}>
      {items.map((it, i) => (
        <li key={it.title} className={`grid grid-cols-[2.5rem_1fr] border-t py-6 ${dark ? 'border-line-dark' : 'border-ink'}`}>
          <span className={`label pt-1.5 ${dark ? 'text-signal' : 'text-ink-mute'}`}>{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="text-xl font-bold">{it.title}</h3>
            <p className={`mt-2 leading-relaxed ${dark ? 'text-paper-3' : 'text-ink-3'}`}>{it.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Section({ children, tone = 'paper', id }: { children: ReactNode; tone?: 'paper' | 'paper-2' | 'ink'; id?: string }) {
  const bg = tone === 'ink' ? 'bg-ink text-paper-light' : tone === 'paper-2' ? 'bg-paper-2' : '';
  return (
    <section id={id} className={`${bg} py-20 md:py-24`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-10 flex flex-wrap gap-2 md:ml-[16.666%]">
      {items.map((c) => (
        <li key={c} className="border border-ink px-3 py-1.5 font-semibold">
          {c}
        </li>
      ))}
    </ul>
  );
}
