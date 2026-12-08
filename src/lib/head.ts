import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../site';
import { getSeo, type PageSeo } from './seo';

function meta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function applySeo(seo: PageSeo) {
  const url = `${SITE.origin}${seo.path}`;
  document.title = seo.title;
  meta('name', 'description', seo.description);
  meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  meta('property', 'og:title', seo.title);
  meta('property', 'og:description', seo.description);
  meta('property', 'og:url', url);
  meta('property', 'og:image', seo.image);
  meta('property', 'og:locale', seo.locale);
  meta('name', 'twitter:title', seo.title);
  meta('name', 'twitter:description', seo.description);
  meta('name', 'twitter:image', seo.image);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  for (const alt of seo.alternates) {
    const el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = alt.hreflang;
    el.href = alt.href;
    document.head.appendChild(el);
  }
  let ld = document.getElementById('ld-page');
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'ld-page';
    ld.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify(seo.jsonLd);
}

/** Keeps <head> in sync with the current route; the language is part of the URL. */
export function useRouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    applySeo(getSeo(pathname));
  }, [pathname]);
}
