import { useEffect } from 'react';

// Lightweight SEO hook for this SPA.
// Updates document.title, meta description, canonical URL and Open Graph tags
// imperatively on route changes. No extra dependencies needed.

type UseSeoOptions = {
  title: string;
  description: string;
  canonicalPath?: string; // e.g. "/usluge/rezanje-betona-rijeka"
};

const SITE_ORIGIN = 'https://pdc.hr';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(href: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo({ title, description, canonicalPath }: UseSeoOptions) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    setMeta('name', 'title', title);
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);

    if (canonicalPath) {
      const href = `${SITE_ORIGIN}${canonicalPath}`;
      setCanonical(href);
      setMeta('property', 'og:url', href);
    }

    return () => {
      document.title = previousTitle;
    };
  }, [title, description, canonicalPath]);
}
