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
 *  pass  – progress runs while the element's top crosses the screen
 *  enter – progress runs while the element scrolls into view (page footer)
 */
export function useScrollProgress<T extends HTMLElement>(mode: Mode) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pinQuery = window.matchMedia(PIN_QUERY);
    el.classList.add('is-live');
    let raf = 0;
    let near = true;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === 'enter') p = (vh - r.top) / Math.max(1, r.height);
      else if (mode === 'pin' && pinQuery.matches && r.height > vh) p = -r.top / (r.height - vh);
      else p = (vh * 0.82 - r.top) / (vh * 0.62);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const queue = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: '25% 0px' },
    );
    io.observe(el);
    update();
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
