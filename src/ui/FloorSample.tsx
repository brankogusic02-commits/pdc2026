// Drawn samples of the four Superfloor looks. An illustration, not a photo:
// `aggregate` sets how much stone shows, `gloss` how strong the reflection is.

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const STONE = ['#6F7478', '#8D9296', '#565B60', '#A39B8E', '#7C766C', '#C9CCCD', '#4A4F54'];

/** Irregular pebble outline around (cx, cy). */
function pebble(r: () => number, cx: number, cy: number, rad: number) {
  const n = 6 + Math.floor(r() * 3);
  const rot = r() * Math.PI;
  const squash = 0.62 + r() * 0.38;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = rad * (0.78 + r() * 0.36);
    const x = Math.cos(a) * k;
    const y = Math.sin(a) * k * squash;
    pts.push(`${(cx + x * Math.cos(rot) - y * Math.sin(rot)).toFixed(1)},${(cy + x * Math.sin(rot) + y * Math.cos(rot)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function FloorSample({ aggregate, gloss, seed, className = '' }: { aggregate: number; gloss: number; seed: number; className?: string }) {
  const r = rng(seed * 7919 + 17);
  const id = `fs${seed}`;
  // Fine sand is always there; larger stone appears the deeper the grind.
  const sand = Array.from({ length: 150 }, () => ({ x: r() * 200, y: r() * 150, s: 0.5 + r() * 0.9, c: STONE[Math.floor(r() * STONE.length)] }));
  const small = Array.from({ length: aggregate === 1 ? 14 : aggregate === 2 ? 60 : 70 }, () => ({ p: pebble(r, r() * 200, r() * 150, 1.6 + r() * 2.2), c: STONE[Math.floor(r() * STONE.length)] }));
  const big = Array.from({ length: aggregate === 3 ? 46 : aggregate === 2 ? 9 : 0 }, () => ({ p: pebble(r, r() * 200, r() * 150, 4.5 + r() * (aggregate === 3 ? 5.5 : 3)), c: STONE[Math.floor(r() * STONE.length)] }));
  const base = gloss === 1 ? '#B4B8B8' : gloss === 2 ? '#A9AEAF' : '#9EA4A6';
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={gloss === 3 ? 0.78 : 0.42} />
          <stop offset="0.75" stopColor="#fff" stopOpacity={gloss === 3 ? 0.3 : 0.12} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}b`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={gloss === 3 ? 1.1 : 7} />
        </filter>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15191D" stopOpacity={gloss === 3 ? 0.22 : gloss === 2 ? 0.1 : 0} />
          <stop offset="1" stopColor="#15191D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill={base} />
      {sand.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.s.toFixed(2)} fill={d.c} opacity="0.55" />
      ))}
      {small.map((d, i) => (
        <polygon key={i} points={d.p} fill={d.c} />
      ))}
      {big.map((d, i) => (
        <polygon key={i} points={d.p} fill={d.c} />
      ))}
      {gloss > 1 && <rect width="200" height="150" fill={`url(#${id}v)`} />}
      {/* Reflection of a window with two panes: sharp for high gloss, a soft glow for medium gloss, none for matt. */}
      {gloss > 1 && (
        <g transform="skewX(-9)" filter={`url(#${id}b)`}>
          <rect x="84" y="-6" width="34" height="128" fill={`url(#${id}g)`} />
          <rect x="124" y="-6" width="34" height="128" fill={`url(#${id}g)`} />
        </g>
      )}
    </svg>
  );
}
