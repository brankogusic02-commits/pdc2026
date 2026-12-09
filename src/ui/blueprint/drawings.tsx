import { useEffect, useState, type CSSProperties } from 'react';
import type { Language } from '../../i18n';
import { k } from './scroll';

/** Drawing colours: light steel lines on the dark hall, red only for the cut, lamp for measurements. */
export const C = {
  line: '#C9D3DA',
  thin: '#7C8E9D',
  faint: '#3A4A59',
  red: '#E03C18',
  lamp: '#FFE7B3',
  yellow: '#F6C11F',
  deep: '#0C141B',
  hall: '#141D26',
  rise: '#1B2631',
};

const LABELS = {
  hr: {
    opening: 'novi otvor', floor: 'brušeni pod', level0: '±0,00', level1: '+2,80',
    rail: 'tračnica pile', blocks: 'izvađeni blokovi', section: 'presjek zida', edge: 'ravan rub', depth: 'rez do 430 mm',
    water: 'vodeno hlađenje', core: 'jezgra', through: 'do 60 cm', view: 'pogled',
    before: 'stari premazi, ljepilo, neravnine', after: 'ravna, brušena površina', vacuum: 'industrijski usisavač', looks: '4 izgleda, od mat do visokog sjaja',
  },
  en: {
    opening: 'new opening', floor: 'polished floor', level0: '±0.00', level1: '+2.80',
    rail: 'saw rail', blocks: 'removed blocks', section: 'wall section', edge: 'clean edge', depth: 'cut up to 430 mm',
    water: 'water cooling', core: 'core', through: 'up to 60 cm', view: 'front view',
    before: 'old coatings, glue, unevenness', after: 'flat, ground surface', vacuum: 'industrial vacuum', looks: '4 finishes, matt to high gloss',
  },
  de: {
    opening: 'neue Öffnung', floor: 'geschliffener Boden', level0: '±0,00', level1: '+2,80',
    rail: 'Sägeschiene', blocks: 'entnommene Blöcke', section: 'Wandschnitt', edge: 'saubere Kante', depth: 'Schnitt bis 430 mm',
    water: 'Wasserkühlung', core: 'Bohrkern', through: 'bis 60 cm', view: 'Ansicht',
    before: 'alte Beschichtungen, Kleber, Unebenheiten', after: 'ebene, geschliffene Fläche', vacuum: 'Industriesauger', looks: '4 Optiken, matt bis Hochglanz',
  },
} as const;

/** Hatch patterns shared by every drawing on the page. Render once. */
export function BlueprintDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <pattern id="bp-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke={C.faint} strokeWidth="1.6" />
        </pattern>
        <pattern id="bp-hatch-lt" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#5A6C7C" strokeWidth="1.6" />
        </pattern>
      </defs>
    </svg>
  );
}

type Anim = { className?: string; style?: CSSProperties };

/** Dimension line with slashed ends; horizontal when y1 === y2, otherwise vertical. */
function Dim({ x1, y1, x2, y2, label, size = 15, color = C.thin, className, style }: { x1: number; y1: number; x2: number; y2: number; label: string; size?: number; color?: string } & Anim) {
  const horizontal = y1 === y2;
  const tick = (x: number, y: number) => <path d={`M${x - 5} ${y + 5}L${x + 5} ${y - 5}`} />;
  return (
    <g className={className} style={style} stroke={color} strokeWidth="1.2">
      <path d={`M${x1} ${y1}L${x2} ${y2}`} />
      {tick(x1, y1)}
      {tick(x2, y2)}
      {horizontal ? (
        <text className="bp-key" x={(x1 + x2) / 2} y={y1 - size * 0.5} textAnchor="middle" fontSize={size} fontWeight="600" fill={C.lamp} stroke="none">{label}</text>
      ) : (
        <text className="bp-key" transform={`translate(${x1 - size * 0.5} ${(y1 + y2) / 2}) rotate(-90)`} textAnchor="middle" fontSize={size} fontWeight="600" fill={C.lamp} stroke="none">{label}</text>
      )}
    </g>
  );
}

/** Small boxed note pinned to the drawing, with a square marker at its corner. */
function Tag({ x, y, text, size = 13, red, anchor = 'start', keep, className = '', style }: { x: number; y: number; text: string; size?: number; red?: boolean; anchor?: 'start' | 'end'; keep?: boolean } & Anim) {
  const w = Math.round(text.length * size * 0.56 + size * 1.5);
  const h = Math.round(size * 1.9);
  const left = anchor === 'start' ? x : x - w;
  return (
    <g className={`${keep ? '' : 'bp-note '}${className}`} style={style}>
      <rect x={left} y={y - h / 2} width={w} height={h} fill={red ? C.red : C.deep} stroke={red ? 'none' : C.thin} strokeWidth="1" />
      <text x={left + w / 2} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight="600" fill={red ? '#fff' : C.line}>{text}</text>
      <rect x={(anchor === 'start' ? left : left + w) - 4} y={y - h / 2 - 4} width="8" height="8" fill={red ? '#fff' : C.red} />
    </g>
  );
}

const ink = (delay: number, duration = 0.9): CSSProperties => ({ '--dl': `${delay}s`, '--du': `${duration}s` }) as CSSProperties;

// After the first page load the hero is reached by in-site navigation: draw from the start again.
let navigated = false;
function elapsedSinceFirstPaint() {
  if (typeof performance === 'undefined' || typeof document === 'undefined' || navigated) return 0;
  const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime;
  return fcp === undefined ? 0 : Math.max(0, (performance.now() - fcp) / 1000);
}

/**
 * The opening sheet: one wall elevation that holds all three jobs. A planned opening
 * (cutting), holes for services (drilling) and the floor line (grinding).
 * It is sized by height and centred, so the middle stays readable on a phone
 * and the building simply continues to both sides on a wide screen.
 */
export function HeroSheet({ language }: { language: Language }) {
  const L = LABELS[language];
  const [t0] = useState(elapsedSinceFirstPaint);
  useEffect(() => () => { navigated = true; }, []);
  const far = { stroke: C.faint, strokeWidth: 1.5 };
  return (
    <svg
      viewBox="0 0 1600 520"
      className="bp absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 overflow-visible"
      style={{ aspectRatio: '1600 / 520', '--t0': `${t0}s` } as CSSProperties}
      fill="none"
      aria-hidden
    >
      {/* slabs run past both edges of the sheet */}
      <rect className="rise" style={ink(0.7)} x="-900" y="40" width="3400" height="26" fill="url(#bp-hatch)" />
      <rect className="rise" style={ink(0.8)} x="-900" y="420" width="3400" height="26" fill="url(#bp-hatch)" />
      <g stroke={C.line} strokeWidth="1.6">
        <path className="ink" pathLength={1} style={ink(0, 1.2)} d="M-900 40H2500" />
        <path className="ink" pathLength={1} style={ink(0.1, 1.2)} d="M2500 66H-900" />
        <path className="ink" pathLength={1} style={ink(0.2, 1.2)} d="M-900 420H2500" />
        <path className="ink" pathLength={1} style={ink(0.3, 1.2)} d="M2500 446H-900" />
      </g>

      {/* the rest of the building, drawn lightly */}
      <g className="rise" style={ink(0.9)} {...far}>
        {[-560, 196, 1380, 2140].map((x) => (
          <g key={x}>
            <rect x={x} y="66" width="34" height="354" fill="url(#bp-hatch)" stroke="none" />
            <path d={`M${x} 66V420M${x + 34} 66V420`} />
          </g>
        ))}
        <path d="M-380 205H-190V330H-380ZM-285 205V330M-140 420V165H-28V420M1500 420V165H1612V420M1700 205H1890V330H1700ZM1795 205V330M1950 205H2080V330H1950Z" />
      </g>

      {/* existing door and window */}
      <g stroke={C.line} strokeWidth="1.5">
        <path className="ink" pathLength={1} style={ink(0.6)} d="M372 420V165H484V420" />
        <path className="ink" pathLength={1} style={ink(0.9)} d="M1010 205H1200V330H1010Z" />
      </g>
      <g className="rise" style={ink(1.3)} stroke={C.thin} strokeWidth="1">
        <path d="M380 420V173H476V420M1105 205V330M1010 268H1200M1018 213H1192V322H1018Z" />
      </g>

      {/* planned opening: the cut */}
      <g className="rise" style={ink(1.5)}>
        <rect x="700" y="165" width="200" height="255" fill={C.red} fillOpacity="0.07" stroke={C.red} strokeWidth="2.5" strokeDasharray="12 7" />
      </g>
      <g stroke={C.thin} strokeWidth="1">
        <path className="ink" pathLength={1} style={ink(1.7, 0.7)} d="M700 165L900 420" />
        <path className="ink" pathLength={1} style={ink(1.9, 0.7)} d="M900 165L700 420" />
      </g>
      <Dim className="rise" style={ink(2.2)} x1={700} y1={132} x2={900} y2={132} label="1600" size={26} />
      <Dim className="rise" style={ink(2.3)} x1={940} y1={165} x2={940} y2={420} label="2100" size={26} />
      <Tag className="rise" style={ink(2)} x={712} y={196} text={L.opening} size={24} red keep />

      {/* levels */}
      <g className="rise" style={ink(2.4)} stroke={C.thin} strokeWidth="1.2">
        <path d="M560 420l9 -14h-18zM560 66l9 14h-18z" fill={C.thin} />
        <text x="576" y="408" fontSize="24" fill={C.thin} stroke="none">{L.level0}</text>
        <text x="576" y="98" fontSize="24" fill={C.thin} stroke="none">{L.level1}</text>
      </g>

      {/* core holes above the window: drilling */}
      <g stroke={C.line} strokeWidth="1.5">
        <circle className="ink" pathLength={1} style={ink(2.5, 0.6)} cx="1030" cy="120" r="20" />
        <circle className="ink" pathLength={1} style={ink(2.7, 0.6)} cx="1084" cy="120" r="13" />
        <circle className="ink" pathLength={1} style={ink(2.9, 0.6)} cx="1122" cy="120" r="6" />
      </g>
      <g className="rise" style={ink(3)} stroke={C.thin} strokeWidth="1" strokeDasharray="8 3 2 3">
        <path d="M1002 120H1140M1030 92V148M1084 100V140M1122 106V134" />
      </g>
      <text className="rise" style={ink(3.1)} x="1154" y="129" fontSize="26" fontWeight="600" fill={C.lamp}>Ø 32–160</text>

      {/* the floor line: grinding */}
      <path className="ink" pathLength={1} style={ink(3.1, 1)} d="M960 419H1262" stroke={C.yellow} strokeWidth="5" />
      <text className="rise" style={ink(3.7)} x="1111" y="398" textAnchor="middle" fontSize="24" fontWeight="600" fill={C.lamp}>{L.floor}</text>
    </svg>
  );
}

/** Cutting: the saw runs up its rail, the red cut goes round the opening, the blocks come out. */
export function CutDrawing({ language }: { language: Language }) {
  const L = LABELS[language];
  return (
    <svg viewBox="0 0 720 540" className="bp block h-auto w-full" fill="none" aria-hidden>
      <rect x="0" y="50" width="720" height="24" fill="url(#bp-hatch)" />
      <rect x="0" y="440" width="720" height="24" fill="url(#bp-hatch)" />
      <path d="M0 50H720M0 74H720M0 440H720M0 464H720" stroke={C.line} strokeWidth="1.5" />

      {/* planned opening */}
      <rect x="230" y="160" width="220" height="280" stroke={C.thin} strokeWidth="1.2" strokeDasharray="9 6" />
      <path d="M230 160L450 440M450 160L230 440" stroke={C.faint} strokeWidth="1" />

      {/* the wall behind shows once the blocks are out */}
      <rect className="k fd" style={k(0.76, 0.9)} x="230" y="160" width="220" height="280" fill={C.deep} />

      {/* rail and saw head: only for the first cut, then they move on */}
      <g className="k k2" style={{ ...k(0.02, 0.14, 0.4, 0.48), opacity: 'calc(var(--t) - var(--u))' }}>
        <path d="M204 118V440M216 118V440M198 150H222M198 290H222M198 426H222" stroke={C.line} strokeWidth="1.4" />
        <text className="bp-note" x="190" y="112" textAnchor="end" fontSize="14" fill={C.thin}>{L.rail}</text>
        <path d="M190 108L204 122" stroke={C.thin} strokeWidth="1" />
        <g className="k" style={{ ...k(0.16, 0.38), translate: '0 calc(var(--t) * -264px)' }}>
          <rect x="186" y="398" width="48" height="40" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
          <circle cx="230" cy="418" r="27" stroke={C.line} strokeWidth="1.3" />
          <circle cx="230" cy="418" r="5" fill={C.line} />
        </g>
      </g>

      {/* the cut */}
      <g stroke={C.red} strokeWidth="3.5">
        <path className="k dr" pathLength={1} style={k(0.16, 0.38)} d="M230 440V160" />
        <path className="k dr" pathLength={1} style={k(0.38, 0.5)} d="M230 160H450" />
        <path className="k dr" pathLength={1} style={k(0.5, 0.66)} d="M450 160V440" />
      </g>
      <g className="k2" style={{ ...k(0, 1, 0.76, 0.82), opacity: 'calc(1 - var(--u))' }}>
        <path className="k dr" pathLength={1} style={k(0.66, 0.74)} d="M230 300H450" stroke={C.red} strokeWidth="3.5" />
      </g>

      {/* blocks slide out and are set down beside the opening */}
      <g className="k on" style={k(0.74, 0.92)}>
        <g className="k" style={{ ...k(0.76, 0.92), translate: 'calc(var(--t) * 250px) 0' }}>
          <rect x="230" y="160" width="220" height="140" fill="url(#bp-hatch-lt)" stroke={C.line} strokeWidth="1.5" />
          <rect x="230" y="300" width="220" height="140" fill="url(#bp-hatch-lt)" stroke={C.line} strokeWidth="1.5" />
        </g>
      </g>
      <text className="k fd bp-note" style={k(0.92, 1)} x="590" y="150" textAnchor="middle" fontSize="14" fill={C.thin}>{L.blocks}</text>

      {/* finished edge and notes */}
      <path className="k dr" pathLength={1} style={k(0.88, 0.98)} d="M230 440V160H450V440" stroke={C.yellow} strokeWidth="2" />
      <Tag className="k fd" style={k(0.3, 0.4)} x={242} y={186} text={L.depth} red />
      <Tag className="k fd" style={k(0.93, 1)} x={242} y={412} text={L.edge} />
      <Dim className="k fd" style={k(0.93, 1)} x1={230} y1={128} x2={450} y2={128} label="1600" />
      <Dim className="k fd" style={k(0.93, 1)} x1={204} y1={160} x2={204} y2={440} label="2100" />

      {/* wall section with the cutting depth */}
      <g>
        <rect x="64" y="252" width="52" height="150" fill="url(#bp-hatch)" stroke={C.line} strokeWidth="1.3" />
        <path d="M40 327H140" stroke={C.red} strokeWidth="2.5" />
        <Dim x1={64} y1={452} x2={116} y2={452} label="430" size={14} />
        <text className="bp-note" x="90" y="240" textAnchor="middle" fontSize="13" fill={C.thin}>{L.section}</text>
      </g>
    </svg>
  );
}

/** Drilling: the core bit goes through the wall and comes back with the core. */
export function DrillDrawing({ language }: { language: Language }) {
  const L = LABELS[language];
  const travel = 'calc((var(--t) - var(--u)) * 86px) 0';
  return (
    <svg viewBox="0 0 720 540" className="bp block h-auto w-full" fill="none" aria-hidden>
      {/* floor and wall, in section */}
      <rect x="0" y="470" width="300" height="26" fill="url(#bp-hatch)" />
      <path d="M0 470H300M0 496H300" stroke={C.line} strokeWidth="1.5" />
      <rect x="300" y="30" width="80" height="466" fill="url(#bp-hatch)" />
      <path d="M300 30V496M380 30V496" stroke={C.line} strokeWidth="1.5" />

      {/* the hole opens as the bit advances */}
      <rect className="k" style={{ ...k(0.14, 0.52), transformBox: 'fill-box', transformOrigin: 'left', transform: 'scaleX(var(--t))' }} x="300" y="246" width="80" height="52" fill={C.deep} />
      <g stroke={C.line} strokeWidth="1.5">
        <path className="k dr" pathLength={1} style={k(0.14, 0.52)} d="M300 246H380" />
        <path className="k dr" pathLength={1} style={k(0.14, 0.52)} d="M300 298H380" />
      </g>

      {/* stand fixed to the wall */}
      <g stroke={C.line} strokeWidth="1.5">
        <rect x="286" y="186" width="14" height="36" fill={C.hall} />
        <rect x="286" y="322" width="14" height="36" fill={C.hall} />
        <rect x="96" y="198" width="190" height="12" fill={C.hall} />
        <path d="M290 204h6M290 340h6" stroke={C.red} strokeWidth="3" />
      </g>

      {/* carriage, motor and bit travel along the stand */}
      <g className="k k2" style={{ ...k(0.14, 0.52, 0.6, 0.84), translate: travel }}>
        <rect x="126" y="190" width="58" height="28" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
        <rect x="112" y="218" width="88" height="96" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
        <path d="M112 244H200M112 288H200" stroke={C.thin} strokeWidth="1" />
        <rect x="200" y="258" width="14" height="28" fill={C.hall} stroke={C.line} strokeWidth="1.3" />
        {/* the core rides back inside the bit */}
        <rect className="k on" style={k(0.52, 0.6)} x="218" y="250" width="78" height="44" fill="url(#bp-hatch-lt)" />
        <rect x="214" y="246" width="86" height="52" stroke={C.line} strokeWidth="1.8" />
        <path d="M300 246v52" stroke={C.yellow} strokeWidth="3" />
      </g>

      {/* water line */}
      <g className="k fd" style={k(0.04, 0.14)}>
        <path d="M150 190C150 130 96 150 84 96" stroke={C.thin} strokeWidth="1.2" strokeDasharray="5 4" />
        <text className="bp-note" x="84" y="84" textAnchor="middle" fontSize="14" fill={C.thin}>{L.water}</text>
      </g>
      <text className="k fd bp-note" style={k(0.84, 0.92)} x="160" y="372" textAnchor="middle" fontSize="14" fill={C.thin}>{L.core}</text>
      <Dim x1={300} y1={522} x2={380} y2={522} label={L.through} size={14} />

      {/* the finished holes, seen from the front */}
      <g>
        <text className="bp-note" x="570" y="92" textAnchor="middle" fontSize="13" fill={C.thin}>{L.view}</text>
        <rect x="430" y="108" width="280" height="330" stroke={C.faint} strokeWidth="1.2" />
        {[
          { cx: 462, r: 10, label: 'Ø 32', a: 0.8 },
          { cx: 542, r: 30, label: 'Ø 100', a: 0.86 },
          { cx: 640, r: 48, label: 'Ø 160', a: 0.92 },
        ].map((h) => (
          <g key={h.label}>
            <path d={`M${h.cx - h.r - 12} 250H${h.cx + h.r + 12}M${h.cx} ${250 - h.r - 12}V${250 + h.r + 12}`} stroke={C.faint} strokeWidth="1" strokeDasharray="8 3 2 3" />
            <circle className="k dr" pathLength={1} style={k(h.a, h.a + 0.08)} cx={h.cx} cy="250" r={h.r} stroke={C.line} strokeWidth="1.8" />
            <circle className="k fd" style={k(h.a + 0.04, h.a + 0.08)} cx={h.cx} cy="250" r={h.r - 1} fill={C.deep} />
            <text className="k fd bp-key" style={k(h.a, h.a + 0.08)} x={h.cx} y="336" textAnchor="middle" fontSize="15" fontWeight="600" fill={C.lamp}>{h.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// Aggregate in the floor section: fixed pseudo-random stones so the drawing is the same on every render.
const STONES = (() => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const tones = ['#33424F', '#46586A', '#5B6E80', '#2B3947', '#6B7D8C'];
  return Array.from({ length: 64 }, (_, i) => ({
    cx: 12 + (i % 16) * 46 + rnd() * 30,
    cy: 212 + Math.floor(i / 16) * 38 + rnd() * 24 - 14,
    rx: 7 + rnd() * 13,
    ry: 5 + rnd() * 9,
    rot: rnd() * 180,
    fill: tones[Math.floor(rnd() * tones.length)],
  }));
})();

const CRUST = (() => {
  let seed = 23;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  let d = 'M0 200V186';
  for (let x = 14; x <= 720; x += 14) d += `L${x} ${(176 + rnd() * 18).toFixed(1)}`;
  return `${d}V200Z`;
})();

/** Grinding: the machine crosses the floor; behind it the crust is gone and the stone is cut flat. */
export function GrindDrawing({ language }: { language: Language }) {
  const L = LABELS[language];
  const range = k(0.08, 0.8);
  return (
    <svg viewBox="0 0 720 420" className="bp block h-auto w-full" fill="none" aria-hidden>
      <defs>
        <clipPath id="bp-floor">
          <rect x="0" y="200" width="720" height="170" />
        </clipPath>
      </defs>
      {/* slab with aggregate, cut flat at the ground surface */}
      <rect x="0" y="200" width="720" height="170" fill={C.rise} />
      <g clipPath="url(#bp-floor)">
        {STONES.map((s, i) => (
          <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot.toFixed(0)} ${s.cx.toFixed(1)} ${s.cy.toFixed(1)})`} fill={s.fill} stroke={C.deep} strokeWidth="1" />
        ))}
      </g>
      <path d="M0 370H720" stroke={C.line} strokeWidth="1.5" />
      <rect x="0" y="370" width="720" height="18" fill="url(#bp-hatch)" />

      {/* old top layer, removed from the left as the machine passes */}
      <g className="k" style={{ ...range, clipPath: 'inset(-20px 0 0 calc(var(--t) * 100%))' }}>
        <path d={CRUST} fill="#3A4856" stroke={C.line} strokeWidth="1.4" />
      </g>
      <path className="k dr" pathLength={1} style={range} d="M0 200H720" stroke={C.red} strokeWidth="3" />

      {/* planetary grinder with its vacuum hose */}
      <g className="k" style={{ ...range, translate: 'calc(var(--t) * 640px) 0' }}>
        <path d="M-6 150C-60 120 -90 150 -130 96" stroke={C.thin} strokeWidth="1.4" strokeDasharray="6 4" />
        <path d="M0 132L-64 40M-78 34L-50 46" stroke={C.line} strokeWidth="2" />
        <rect x="-14" y="112" width="44" height="46" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
        <path d="M-40 186L-26 158H42L56 186Z" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
        <rect x="-44" y="186" width="104" height="13" fill={C.hall} stroke={C.line} strokeWidth="1.5" />
        <path d="M-30 199H46" stroke={C.yellow} strokeWidth="3" />
      </g>

      {/* notes */}
      <g className="k" style={{ ...k(0.3, 0.6), opacity: 'calc(1 - var(--t))' }}>
        <path d="M560 170L590 116" stroke={C.thin} strokeWidth="1" />
        <text className="bp-note" x="706" y="108" textAnchor="end" fontSize="14" fill={C.thin}>{L.before}</text>
      </g>
      <g className="k fd" style={k(0.55, 0.7)}>
        <path d="M150 200L176 250" stroke={C.red} strokeWidth="1" />
        <Tag x={170} y={262} text={L.after} />
      </g>
      <text className="k fd bp-note" style={k(0.1, 0.2)} x="20" y="30" fontSize="14" fill={C.thin}>{L.vacuum}</text>

      {/* four finishes */}
      <g className="k fd" style={k(0.84, 1)}>
        {['Satin', 'Silver', 'Gold', 'Platinum'].map((name, i) => (
          <g key={name}>
            <rect x={236 + i * 84} y="52" width="72" height="34" fill={['#4A5763', '#3A4856', '#7C8E9D', '#C9D3DA'][i]} stroke={C.line} strokeWidth="1" />
            {i !== 1 && <path d={`M${246 + i * 84} 80l${14 + i * 6} -22`} stroke="#fff" strokeOpacity={0.25 + i * 0.2} strokeWidth={2 + i} />}
            <text className="bp-note" x={272 + i * 84} y="106" textAnchor="middle" fontSize="13" fill={C.line}>{name}</text>
          </g>
        ))}
        <text className="bp-note" x="236" y="38" fontSize="14" fontWeight="600" fill={C.lamp}>{L.looks}</text>
      </g>
    </svg>
  );
}
