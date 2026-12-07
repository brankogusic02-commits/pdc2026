import { useEffect, useState } from 'react';

// Responsive WebP image from /public/img (generated at 800 and 1400 px).
const DIMS: Record<string, [number, number, number[]]> = {
  'hero-wall': [700, 875, [700, 1100, 1600]],
  blade: [800, 528, [800, 1400]],
  cutting: [800, 533, [800]],
  'drill-setup': [800, 534, [800, 1400]],
  drilling: [800, 886, [800]],
  dm400: [649, 812, [800]],
  grinder: [682, 1024, [800]],
  'grinder-heads': [640, 427, [800]],
  hilti: [800, 534, [800]],
  lineup: [800, 534, [800, 1400]],
  opening: [800, 1024, [800]],
  qes40: [800, 638, [800]],
  'saw-cart': [800, 521, [800, 1400]],
  ws482: [800, 533, [800]],
  'sf-before': [700, 389, [700, 1200]],
  'sf-after': [700, 389, [700, 1200]],
  'sf-hall': [700, 657, [700, 1200]],
};

export type PicName = keyof typeof DIMS;

type Props = {
  name: PicName;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Load straight away, without the high fetch priority of the hero image. */
  eager?: boolean;
};

export function Pic({ name, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority, eager }: Props) {
  const [w, h, widths] = DIMS[name];
  // Photos below the fold start as lazy, so they never compete with the first screen.
  // Once the page has loaded and the browser is idle they are fetched in the background,
  // so a fast scroll never shows an empty frame. Skipped when the visitor saves data.
  const [soon, setSoon] = useState(false);
  useEffect(() => {
    if (priority || eager) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let t = 0;
    const go = () => {
      t = window.setTimeout(() => setSoon(true), 150);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      window.clearTimeout(t);
    };
  }, [priority, eager]);
  const now = priority || eager || soon;
  const srcSet = widths.map((x) => `/img/${name}-${x}.webp ${x === 800 && w < 800 ? w : x}w`).join(', ');
  return (
    <img
      src={`/img/${name}-${widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={now ? 'eager' : 'lazy'}
      decoding={now ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );
}
