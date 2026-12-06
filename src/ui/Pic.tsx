// Responsive WebP image from /public/img (generated at 800 and 1400 px).
const DIMS: Record<string, [number, number, number[]]> = {
  'hero-wall': [700, 875, [700, 1100]],
  blade: [800, 528, [800, 1400]],
  cutting: [800, 533, [800]],
  'drill-setup': [800, 534, [800, 1400]],
  drilling: [800, 886, [800]],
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
  'sf-finishes': [700, 533, [700, 1200]],
  'sf-warehouse': [700, 545, [700, 1117]],
  'sf-hall': [700, 657, [700, 1200]],
  'sf-home': [700, 766, [700]],
  'sf-shop': [700, 520, [700]],
};

export type PicName = keyof typeof DIMS;

type Props = {
  name: PicName;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function Pic({ name, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority }: Props) {
  const [w, h, widths] = DIMS[name];
  const srcSet = widths.map((x) => `/img/${name}-${x}.webp ${x === 800 && w < 800 ? w : x}w`).join(', ');
  return (
    <img
      src={`/img/${name}-${widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );
}
