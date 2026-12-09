import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/** Same query as the `.scene[data-pin]` rule in index.css. */
const PIN_QUERY = '(min-width: 1024px) and (min-height: 700px)';

type Mode = 'pin' | 'pass' | 'enter';

/**
 * Writes the element's scroll progress (0..1) to its `--p` custom property;
 * the drawings inside read it through the `.k` helper classes in index.css.
 * Without JavaScript, or with reduced motion, `--p` stays at 1: everything drawn.
 *
 *  pin   – the element is taller than the screen and its stage sticks (large screens);
 *          on small screens it falls back to `pass`
 *  pass  – progress runs while the element crosses the screen, at a limited speed
 *  enter – progress runs while the element scrolls into view (page footer)
 */
// Outside a pinned stage the drawing never plays faster than this, however hard the
// visitor flicks: a full scene takes at least this many seconds.
const MIN_SECONDS = 4.2;

export function useScrollProgress<T extends HTMLElement>(mode: Mode) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pinQuery = window.matchMedia(PIN_QUERY);
    el.classList.add('is-live');
    let raf = 0;
    let near = true;
    let shown = -1; // progress currently written to --p; -1 until the first measurement
    let last = 0;

    // Where the scroll position says the drawing should be, and whether it may jump straight there.
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      let direct = false;
      if (mode === 'enter') {
        p = (vh - r.top) / Math.max(1, r.height);
        direct = true;
      } else if (mode === 'pin' && pinQuery.matches && r.height > vh) {
        p = -r.top / (r.height - vh);
        direct = true;
      } else {
        // Runs from the moment the top is well inside the screen until most of the element has passed.
        p = (vh * 0.6 - r.top) / Math.max(vh * 0.62, r.height - vh * 0.5);
      }
      return { target: Math.min(1, Math.max(0, p)), direct };
    };
    const write = (p: number) => {
      shown = p;
      el.style.setProperty('--p', p.toFixed(4));
    };
    const frame = (now: number) => {
      raf = 0;
      const { target, direct } = measure();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (direct || shown < 0 || !near) return write(target);
      const step = dt / MIN_SECONDS;
      const next = Math.abs(target - shown) <= step ? target : shown + Math.sign(target - shown) * step;
      write(next);
      if (next !== target) raf = requestAnimationFrame(frame);
    };
    const queue = () => {
      if (!near || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        // Off screen there is nobody to watch: settle at once.
        if (!near) write(measure().target);
        else queue();
      },
      { rootMargin: '10% 0px' },
    );
    io.observe(el);
    write(measure().target);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      if (raf) cancelAnimationFrame(raf);
      el.classList.remove('is-live');
      el.style.removeProperty('--p');
    };
  }, [mode]);
  return ref;
}

/** A section whose stage stays on screen while the visitor scrolls through `length` screen heights. */
export function Scene({ length = 230, className = '', children }: { length?: number; className?: string; children: ReactNode }) {
  const ref = useScrollProgress<HTMLDivElement>('pin');
  return (
    <div ref={ref} data-pin className={`scene ${className}`} style={{ '--scene-len': length } as CSSProperties}>
      <div className="scene-stage">{children}</div>
    </div>
  );
}

/** Style for an element animated between progress `a` and `b` (optionally a second range `c`..`d` as --u). */
export const k = (a: number, b: number, c?: number, d?: number): CSSProperties =>
  ({ '--a': a, '--b': b, ...(c === undefined ? {} : { '--c': c, '--d': d }) }) as CSSProperties;
