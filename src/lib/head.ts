import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../site';
import { getSeo, type PageSeo } from './seo';
import { useLanguage } from '../i18n';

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
  const url = `${SITE.origin}${seo.path === '/' ? '/' : seo.path}`;
  document.title = seo.title;
  meta('name', 'description', seo.description);
  meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  meta('property', 'og:title', seo.title);
  meta('property', 'og:description', seo.description);
  meta('property', 'og:url', url);
  meta('property', 'og:image', seo.image);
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
  let ld = document.getElementById('ld-page');
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'ld-page';
    ld.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify(seo.jsonLd);
}

/** Keeps <head> in sync with the current route and language. */
export function useRouteSeo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  useEffect(() => {
    applySeo(getSeo(pathname, language));
  }, [pathname, language]);
}
