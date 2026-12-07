import { useState } from 'react';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { SITE } from '../site';

type Review = (typeof SITE.reviews)[number];

/** Photo the client attached to his Google review (716 px wide, never shown larger). */
const CLIENT_PHOTO = {
  by: 'Sebastian Lleshdedaj',
  src: '/img/recenzija-zidna-pila',
  w: 716,
  h: 305,
  alt: {
    hr: 'Rezanje betona zidnom pilom',
    en: 'Cutting concrete with a wall saw',
    de: 'Betonschneiden mit der Wandsäge',
  },
  caption: {
    hr: 'Fotografija klijenta iz Google recenzije',
    en: 'Customer photo from a Google review',
    de: 'Kundenfoto aus einer Google-Bewertung',
  },
} as const;

const UI = {
  hr: { region: 'Recenzije klijenata s Googlea', pause: 'Zaustavi traku', play: 'Pokreni traku' },
  en: { region: 'Client reviews from Google', pause: 'Pause the strip', play: 'Resume the strip' },
  de: { region: 'Kundenbewertungen von Google', pause: 'Band anhalten', play: 'Band starten' },
} as const;

export function ClientPhoto({ className = '', sizes = '(min-width: 640px) 416px, 328px' }: { className?: string; sizes?: string }) {
  const { language } = useLanguage();
  return (
    <picture>
      <source srcSet={`${CLIENT_PHOTO.src}.webp`} type="image/webp" />
      <img
        src={`${CLIENT_PHOTO.src}.jpg`}
        width={CLIENT_PHOTO.w}
        height={CLIENT_PHOTO.h}
        sizes={sizes}
        alt={CLIENT_PHOTO.alt[language]}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <p className="text-lg leading-none tracking-[0.18em] text-mark" role="img" aria-label={`${n}/5`}>
      {'★'.repeat(n)}
    </p>
  );
}

function Card({ r }: { r: Review }) {
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const photo = r.name === CLIENT_PHOTO.by;
  // Type size follows the length of the quote, so short and long reviews fill cards of one height.
  const n = r.text.length;
  const size =
    n < 60
      ? 'display-md text-[1.625rem] leading-[1.25] sm:text-[1.75rem]'
      : n < 120
        ? 'display-md text-[1.3125rem] leading-[1.4] sm:text-[1.375rem]'
        : n < 200
          ? 'text-xl leading-[1.55]'
          : 'text-[1.0625rem] leading-[1.55] sm:text-lg sm:leading-[1.6]';
  return (
    <li className={`flex shrink-0 flex-col border border-rule bg-fg/[0.045] ${photo ? 'w-[20.5rem] sm:w-[26rem]' : 'w-[19rem] sm:w-[22rem]'}`}>
      {photo && (
        <figure>
          <ClientPhoto className="block aspect-[716/305] w-full object-cover" />
          <figcaption className="border-b border-rule px-4 py-2 text-[0.9375rem] leading-snug text-fg-2 sm:px-6">{CLIENT_PHOTO.caption[language]}</figcaption>
        </figure>
      )}
      <figure className="flex grow flex-col p-6">
        <Stars n={r.stars} />
        <blockquote lang="hr" className={`mt-4 ${size}`}>„{r.text}“</blockquote>
        <figcaption className="small mt-auto pt-5 text-fg-2">
          <span className="font-bold text-fg">{r.name}</span>, {c.reviewSource}
        </figcaption>
      </figure>
    </li>
  );
}

/** Star-only reviews share one compact card: name and stars, nothing invented. */
function RatingsCard({ items }: { items: Review[] }) {
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  return (
    <li className="flex w-[16.5rem] shrink-0 flex-col justify-center border border-rule bg-fg/[0.045] px-6">
      {items.map((r) => (
        <div key={r.name} className="border-b border-rule py-6 last:border-b-0">
          <Stars n={r.stars} />
          <p className="small mt-3 text-fg-2">
            <span className="block text-[1.0625rem] font-bold text-fg">{r.name}</span>
            {c.reviewSource}
          </p>
        </div>
      ))}
    </li>
  );
}

function Set({ withoutPhoto }: { withoutPhoto?: boolean }) {
  const all = SITE.reviews.filter((r) => !(withoutPhoto && r.name === CLIENT_PHOTO.by));
  const quoted = all.filter((r) => r.text);
  const rated = all.filter((r) => !r.text);
  return (
    <>
      {quoted.map((r) => (
        <Card key={r.name} r={r} />
      ))}
      {rated.length > 0 && <RatingsCard items={rated} />}
    </>
  );
}

/**
 * Google reviews, quoted word for word, on a strip that drifts slowly right to left.
 * Pauses on hover and focus; with reduced motion (or after "pause") it is a plain list scrolled by hand.
 * Full-bleed: place it outside `.wrap`. `withoutPhoto` drops the review already shown beside its photo on that page.
 */
export function Reviews({ withoutPhoto }: { withoutPhoto?: boolean }) {
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const ui = UI[language];
  const [stopped, setStopped] = useState(false);
  return (
    <div>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="display text-[1.75rem] sm:text-4xl">{c.reviewsTitle}</h2>
        <a href={SITE.googleReviews} target="_blank" rel="noopener" className="link inline-flex min-h-[44px] items-center">
          {c.reviewsLink}
        </a>
      </div>
      <div className={`marquee mt-7 ${stopped ? 'is-static' : ''}`} role="region" aria-label={ui.region} tabIndex={0}>
        <div className="marquee-track">
          <ul className="marquee-set">
            <Set withoutPhoto={withoutPhoto} />
          </ul>
          {[1, 2].map((i) => (
            <ul key={i} className="marquee-set marquee-clone" aria-hidden="true">
              <Set withoutPhoto={withoutPhoto} />
            </ul>
          ))}
        </div>
      </div>
      <div className="wrap mt-3 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          className="small -ml-2 inline-flex min-h-[44px] items-center gap-2.5 px-2 font-semibold text-fg-2 hover:text-fg"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-mark" fill="currentColor" aria-hidden>
            {stopped ? <path d="M3 1.5v13l11-6.5z" /> : <path d="M2.5 1.5h4v13h-4zM9.5 1.5h4v13h-4z" />}
          </svg>
          {stopped ? ui.play : ui.pause}
        </button>
      </div>
    </div>
  );
}

/** The client's own photo of the job beside what he wrote about it. For the cutting page. */
export function ClientProof() {
  const { language } = useLanguage();
  const c = homeCopy[language].contact;
  const r = SITE.reviews.find((x) => x.name === CLIENT_PHOTO.by);
  if (!r) return null;
  return (
    <section className="tone-rise border-y border-rule py-14 md:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <figure className="lg:col-span-7">
          <div className="-mx-5 sm:mx-0 sm:max-w-[716px]">
            <ClientPhoto className="block h-auto w-full" sizes="(min-width: 760px) 716px, 100vw" />
          </div>
          <figcaption className="small mt-3 text-fg-2">
            {CLIENT_PHOTO.alt[language]}. {CLIENT_PHOTO.caption[language]}.
          </figcaption>
        </figure>
        <figure className="border-l-2 border-mark pl-5 sm:pl-7 lg:col-span-5">
          <Stars n={r.stars} />
          <blockquote lang="hr" className="mt-4 text-xl leading-relaxed">„{r.text}“</blockquote>
          <figcaption className="small mt-4 text-fg-2">
            <span className="font-bold text-fg">{r.name}</span>, {c.reviewSource}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
