// Section through a concrete floor, before and after grinding.
// Redrawn from the working-drawing version for the dark hall: pale concrete with clear
// stone aggregate, yellow for what is taken off, a warm red line for the ground surface.
import { useLanguage } from '../i18n';
import { grindingCopy } from '../content/grinding';
import { proofCopy } from '../content/grindingProof';

const INK = '#16202A';
const CUT = '#F6C11F';
const NEW = '#E03C18';
const STONE = ['#F5F6F4', '#EDEBE4', '#8F989D', '#F5F6F4', '#5F6A72', '#DAD3C6', '#A99E90', '#F5F6F4'];

const LEGEND = {
  hr: { cut: 'izrezano ili skinuto', new: 'brušena površina' },
  en: { cut: 'cut out or removed', new: 'ground surface' },
  de: { cut: 'herausgeschnitten oder abgetragen', new: 'geschliffene Oberfläche' },
} as const;

/** Deterministic crushed-stone aggregate: irregular polygons, as stone is drawn in a concrete section. */
function stones(w: number, rows: { cy: number; r: [number, number] }[], seed = 7) {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s % 1000) / 1000;
  };
  const out: string[] = [];
  rows.forEach((row, ri) => {
    let x = 4 + rnd() * 10 + (ri % 2) * 8;
    while (x < w - 4) {
      const big = rnd() > 0.35;
      const rx = big ? row.r[0] + rnd() * (row.r[1] - row.r[0]) : 2.5 + rnd() * 2.5;
      const ry = rx * (0.62 + rnd() * 0.3);
      const cx = x + rx;
      const cy = row.cy + (rnd() - 0.5) * (big ? 5 : 14);
      const n = big ? 6 + Math.floor(rnd() * 2) : 4;
      const rot = rnd() * Math.PI;
      const pts = Array.from({ length: n }, (_, i) => {
        const a = rot + (i / n) * Math.PI * 2 + (rnd() - 0.5) * 0.5;
        const k = 0.78 + rnd() * 0.3;
        return `${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`;
      });
      out.push(`M${pts.join('L')}Z`);
      x += rx * 2 + 3 + rnd() * 9;
    }
  });
  return out;
}

/**
 * Left half as found (uneven cement skin on top, stone hidden below), right half after grinding
 * (skin removed, shown yellow; stone cut flush; the new surface drawn as a red line).
 */
export function FloorSection({ className = '', alt, W = 720 }: { className?: string; alt: string; W?: number }) {
  const H = 126;
  const old = 20; // old surface level
  const cut = 40; // ground surface level
  const mid = W / 2;
  const peb = stones(W, [
    { cy: 44, r: [8, 13] },
    { cy: 66, r: [7, 12] },
    { cy: 88, r: [7, 13] },
    { cy: 108, r: [6, 11] },
  ]);
  const wav = Array.from({ length: W / 30 + 1 }, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 30} ${old + [0, 2, -1, 3, 1, -2, 2, 0, 3, -1, 1, 2, -2][i % 13]}`).join(' ');
  const id = `floor-${W}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={alt}>
      <defs>
        <clipPath id={`${id}-l`}><rect x={0} y={0} width={mid} height={H} /></clipPath>
        <clipPath id={`${id}-r`}><rect x={mid} y={cut} width={mid} height={H} /></clipPath>
        <clipPath id={`${id}-s`}><rect x={mid} y={0} width={mid} height={cut} /></clipPath>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFD5D7" />
          <stop offset="1" stopColor="#B4BDC2" />
        </linearGradient>
      </defs>
      {/* slab body */}
      <path d={`${wav} L${W} ${H} L0 ${H} Z`} fill={`url(#${id}-b)`} />
      {/* weak cement skin, still there on the left */}
      <path d={`${wav} L${W} ${old + 9} L0 ${old + 9} Z`} fill="#8E989E" opacity={0.55} clipPath={`url(#${id}-l)`} />
      {/* removed layer on the ground half */}
      <path d={`${wav} L${W} ${cut} L0 ${cut} Z`} fill={CUT} clipPath={`url(#${id}-s)`} />
      {/* aggregate: whole under the skin on the left, cut flush on the right */}
      {([`${id}-l`, `${id}-r`] as const).map((c) => (
        <g key={c} clipPath={`url(#${c})`} stroke={INK} strokeWidth={1} strokeLinejoin="round">
          {peb.map((d, i) => (
            <path key={i} d={d} fill={STONE[i % STONE.length]} />
          ))}
        </g>
      ))}
      <path d={wav} fill="none" stroke={INK} strokeWidth={1} strokeDasharray="5 4" clipPath={`url(#${id}-s)`} />
      <line x1={mid} y1={cut + 2.6} x2={W} y2={cut + 2.6} stroke={INK} strokeWidth={0.8} />
      <line x1={mid} y1={cut} x2={W} y2={cut} stroke={NEW} strokeWidth={4.4} />
      <line x1={mid} y1={0} x2={mid} y2={H} stroke={INK} strokeWidth={2} />
    </svg>
  );
}

/** The drawing with its Before/After labels and legend. */
export function FloorFigure({ className = '' }: { className?: string }) {
  const { language } = useLanguage();
  const g = grindingCopy[language];
  const p = proofCopy[language];
  const lg = LEGEND[language];
  const alt = `${g.kicker}: ${p.before} / ${p.after}`;
  return (
    <figure className={className}>
      <div className="-mx-5 sm:mx-0">
        <div className="grid grid-cols-2 pb-2.5">
          <span className="pl-5 sm:pl-0">
            <span className="small inline-block bg-hall-deep px-3 py-1 font-semibold text-slab-light ring-1 ring-inset ring-white/15">{p.before}</span>
          </span>
          <span className="pl-3">
            <span className="small inline-block bg-signal px-3 py-1 font-bold text-hall">{p.after}</span>
          </span>
        </div>
        <FloorSection W={300} className="block h-auto w-full sm:hidden" alt={alt} />
        <FloorSection className="hidden h-auto w-full sm:block" alt={alt} />
      </div>
      <figcaption className="mt-4">
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-fg-2">
          <li className="flex items-center gap-2.5">
            <span className="inline-block h-4 w-8 bg-signal" aria-hidden />
            {lg.cut}
          </li>
          <li className="flex items-center gap-2.5">
            <span className="inline-block h-[5px] w-8" style={{ background: NEW }} aria-hidden />
            {lg.new}
          </li>
        </ul>
      </figcaption>
    </figure>
  );
}
