// PDC's own pictograms, drawn like mandatory signs: a blue disc with a white figure.
// `invert` gives a white disc with a blue figure, for use on blue blocks.

export type SignKind = 'cut' | 'drill' | 'opening' | 'demolition' | 'grind' | 'phone' | 'check' | 'info' | 'pin' | 'mail';

const BLUE = '#114B9B';

function glyph(kind: SignKind, fg: string, bg: string) {
  switch (kind) {
    // Wall-saw blade sunk into a slab
    case 'cut':
      return (
        <>
          <rect x="6" y="28" width="36" height="9" fill={fg} />
          <circle cx="24" cy="21" r="13.6" fill={bg} />
          <circle cx="24" cy="21" r="11.4" fill={fg} />
          <g stroke={bg} strokeWidth="1.5">
            {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => (
              <path key={a} d="M24 9.2v3.6" transform={`rotate(${a} 24 21)`} />
            ))}
          </g>
          <circle cx="24" cy="21" r="2.6" fill={bg} />
        </>
      );
    // Core drill on its stand, bit going through a slab
    case 'drill':
      return (
        <>
          <rect x="6" y="29" width="36" height="8.5" fill={fg} />
          <rect x="17.5" y="29" width="15" height="8.5" fill={bg} />
          <rect x="19" y="19" width="12" height="16.5" fill={fg} />
          <path d="M23 33v2.5M27 33v2.5" stroke={bg} strokeWidth="1.3" />
          <rect x="21.5" y="8" width="7" height="12" fill={fg} />
          <rect x="9.5" y="7" width="3.5" height="23" fill={fg} />
          <rect x="12" y="11.5" width="10" height="3.5" fill={fg} />
        </>
      );
    // Wall with a door-sized opening
    case 'opening':
      return (
        <>
          <rect x="8" y="10" width="32" height="25" fill={fg} />
          <rect x="19" y="17" width="10" height="18" fill={bg} />
          <rect x="5" y="35" width="38" height="3" fill={fg} />
        </>
      );
    // One block lifted out of a wall, the rest untouched
    case 'demolition':
      return (
        <>
          <path d="M7 37V17h18v9.5h16V37Z" fill={fg} />
          <rect x="28.5" y="8.5" width="12" height="9" fill={fg} transform="rotate(14 34.5 13)" />
        </>
      );
    // Planetary grinder head seen from below: three discs in a ring
    case 'grind':
      return (
        <>
          <circle cx="24" cy="24" r="14" fill="none" stroke={fg} strokeWidth="3" />
          <circle cx="24" cy="16.6" r="4.7" fill={fg} />
          <circle cx="30.4" cy="27.7" r="4.7" fill={fg} />
          <circle cx="17.6" cy="27.7" r="4.7" fill={fg} />
        </>
      );
    case 'phone':
      return (
        <path
          d="M16.5 10h5l2.4 6.2-3 1.9a13.5 13.5 0 0 0 7.2 7.2l1.9-3 6.2 2.4v5a2.5 2.5 0 0 1-2.5 2.5A19.7 19.7 0 0 1 14 12.5a2.5 2.5 0 0 1 2.5-2.5Z"
          fill={fg}
        />
      );
    case 'check':
      return <path d="M13 24.5l7.5 7.5L35.5 16.5" fill="none" stroke={fg} strokeWidth="4.5" />;
    case 'info':
      return (
        <>
          <rect x="21.5" y="20.5" width="5" height="15" fill={fg} />
          <circle cx="24" cy="14.2" r="3.2" fill={fg} />
        </>
      );
    case 'pin':
      return (
        <>
          <path d="M24 38s10-10.2 10-17.5a10 10 0 0 0-20 0C14 27.8 24 38 24 38Z" fill={fg} />
          <circle cx="24" cy="20.5" r="3.8" fill={bg} />
        </>
      );
    case 'mail':
      return (
        <>
          <rect x="11" y="15" width="26" height="18" fill={fg} />
          <path d="M11 15.5l13 10 13-10" fill="none" stroke={bg} strokeWidth="2" />
        </>
      );
  }
}

export function Sign({ kind, className = 'h-12 w-12', invert, bare }: { kind: SignKind; className?: string; invert?: boolean; bare?: boolean }) {
  const bg = invert ? '#fff' : BLUE;
  const fg = invert ? BLUE : '#fff';
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true">
      {!bare && <circle cx="24" cy="24" r="24" fill={bg} />}
      {glyph(kind, fg, bg)}
    </svg>
  );
}

/** Which pictogram belongs to a service or contractor page. */
export function signForSlug(slug: string): SignKind {
  if (/brusenje|poliranje/.test(slug)) return 'grind';
  if (/otvor|okna/.test(slug)) return 'opening';
  if (/busenje/.test(slug)) return 'drill';
  if (/rusenje/.test(slug)) return 'demolition';
  return 'cut';
}

/** Dead-end road sign, for the 404 page. */
export function DeadEnd({ className = 'h-40 w-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" rx="12" fill={BLUE} />
      <rect x="5" y="5" width="110" height="110" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
      <rect x="50" y="46" width="20" height="56" fill="#fff" />
      <rect x="30" y="24" width="60" height="22" fill="#C3161C" stroke="#fff" strokeWidth="4" />
    </svg>
  );
}
