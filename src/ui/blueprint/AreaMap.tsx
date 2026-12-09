import type { CSSProperties } from 'react';
import { CROATIA, KVARNER } from '../../content/croatiaMap';
import { C } from './drawings';
import { k, useScrollProgress } from './scroll';

type Place = keyof typeof KVARNER.towns;

// Where each label sits (map units); `key` places are the only ones named on a phone.
const LABEL: Record<Place, { x: number; y: number; end?: boolean; key?: { x: number; y: number; end?: boolean }; region?: boolean }> = {
  Viškovo: { x: 326, y: 106 },
  Kastav: { x: 262, y: 116, end: true },
  Matulji: { x: 238, y: 146, end: true },
  Opatija: { x: 250, y: 190, end: true, key: { x: 250, y: 172, end: true } },
  Rijeka: { x: 332, y: 222, end: true, key: { x: 338, y: 232, end: true } },
  Kostrena: { x: 384, y: 240 },
  Bakar: { x: 410, y: 186 },
  Crikvenica: { x: 496, y: 308, key: { x: 498, y: 312 } },
  'Novi Vinodolski': { x: 524, y: 372, end: true },
  Krk: { x: 431, y: 426, key: { x: 433, y: 430 } },
  'Gorski kotar': { x: 541, y: 122, region: true, key: { x: 520, y: 112 } },
  Istra: { x: 112, y: 250, region: true, key: { x: 112, y: 250 } },
};

// Order the places light up: outwards from the base in Viškovo.
const ORDER: Place[] = ['Viškovo', 'Kastav', 'Matulji', 'Rijeka', 'Opatija', 'Kostrena', 'Bakar', 'Crikvenica', 'Novi Vinodolski', 'Krk', 'Gorski kotar', 'Istra'];

/**
 * Croatia is drawn first, the Kvarner frame is marked on it, then it steps aside
 * into the corner as a locator while the detail map and the towns come in.
 */
export function AreaMap({ name, base }: { name: (place: string) => string; base: string }) {
  const ref = useScrollProgress<HTMLDivElement>('pass');
  const f = CROATIA.frame;
  return (
    <div ref={ref} className="scene sheet">
      <svg viewBox={`0 0 ${KVARNER.w} ${KVARNER.h}`} className="bp block h-auto w-full" fill="none" aria-hidden>
        {/* Kvarner in detail */}
        <path className="k fd" style={k(0.4, 0.58)} d={KVARNER.d} fill="#26343F" />
        <path className="k dr" pathLength={1} style={k(0.36, 0.7)} d={KVARNER.d} stroke={C.line} strokeWidth="1.2" />
        <text className="k fd" style={k(0.55, 0.7)} x="318" y="292" textAnchor="middle" fontSize="15" letterSpacing="0.5em" fill="#4F6274">KVARNER</text>

        {ORDER.map((place, i) => {
          const [x, y] = KVARNER.towns[place];
          const l = LABEL[place];
          const a = 0.6 + i * 0.03;
          const hq = place === 'Viškovo';
          const text = hq ? `${name(place)} · ${base}` : name(place);
          return (
            <g key={place} className="k fd" style={k(a, a + 0.06)}>
              {!l.region && (
                <>
                  <path className="hidden md:block" d={`M${x} ${y}L${l.x + (l.end ? 4 : -4)} ${l.y - 5}`} stroke={C.thin} strokeWidth="1" />
                  {hq && <circle cx={x} cy={y} r="11" stroke={C.yellow} strokeWidth="1.5" />}
                  <circle cx={x} cy={y} r={hq || place === 'Rijeka' ? 5 : 4} fill={C.yellow} />
                </>
              )}
              <text className="hidden md:block" x={l.x} y={l.y} textAnchor={l.region ? 'middle' : l.end ? 'end' : 'start'} fontSize={l.region ? 15 : 15} fontWeight={hq || place === 'Rijeka' ? 700 : 500} fontStyle={l.region ? 'italic' : undefined} fill={l.region ? C.thin : C.line}>
                {text}
              </text>
              {l.key && (
                <text className="md:hidden" x={l.key.x} y={l.key.y} textAnchor={l.region ? 'middle' : l.key.end ? 'end' : 'start'} fontSize="25" fontWeight="600" fontStyle={l.region ? 'italic' : undefined} fill={l.region ? C.thin : C.line}>
                  {name(place)}
                </text>
              )}
            </g>
          );
        })}

        {/* Croatia: large at first, then the locator in the corner */}
        <rect className="k fd" style={k(0.34, 0.5)} x="8" y="366" width="156" height="146" fill={C.deep} stroke={C.thin} strokeWidth="1" />
        <g
          className="k"
          style={{ ...k(0.32, 0.5), transform: 'translate(calc(57px - var(--t) * 41px), calc(10px + var(--t) * 361px)) scale(calc(1.25 - var(--t) * 0.91))' } as CSSProperties}
        >
          <path className="k fd" style={k(0.18, 0.3)} d={CROATIA.d} fill="#26343F" />
          <path className="k dr" pathLength={1} style={k(0, 0.26)} d={CROATIA.d} stroke={C.line} strokeWidth="1.8" />
          <rect className="k fd" style={k(0.24, 0.32)} x={f.x} y={f.y} width={f.w} height={f.h} fill={C.red} fillOpacity="0.18" stroke={C.red} strokeWidth="3.5" />
        </g>
      </svg>
    </div>
  );
}

/** The name, as large as the page, outlined first and filled in as the footer scrolls into view. */
export function Wordmark() {
  const ref = useScrollProgress<HTMLDivElement>('enter');
  const letters = { x: 600, y: 300, textAnchor: 'middle' as const, fontSize: 400, fontWeight: 800, style: { fontStretch: '125%', letterSpacing: '-0.01em' } };
  return (
    <div ref={ref} className="scene" aria-hidden>
      <svg viewBox="0 0 1200 330" className="block h-auto w-full" fill="none" style={{ fontFamily: "'Encode Sans', system-ui, sans-serif" }}>
        <defs>
          <clipPath id="bp-word">
            <text {...letters}>PDC</text>
          </clipPath>
        </defs>
        <g clipPath="url(#bp-word)">
          <rect className="k" style={{ ...k(0.3, 1), translate: '0 calc((1 - var(--t)) * 330px)' }} width="1200" height="330" fill={C.yellow} />
        </g>
        <text {...letters} stroke={C.thin} strokeWidth="1.5">PDC</text>
      </svg>
    </div>
  );
}
