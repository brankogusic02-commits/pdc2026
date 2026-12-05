import { ADS_CONVERSIONS } from '../site';

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

const ADS_ID = 'AW-11553437567';
const LEGACY_ADS_EVENT = 'ads_conversion_busenje_betona_rijeka_1';

type LeadKind = 'call' | 'whatsapp' | 'email' | 'lead';

const GA_EVENT: Record<LeadKind, string> = {
  call: 'click_to_call',
  whatsapp: 'click_whatsapp',
  email: 'click_email',
  lead: 'generate_lead',
};

/** Report a real lead action (call, WhatsApp, e-mail, form) to Google and Meta. */
export function trackLead(kind: LeadKind, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const page = window.location.pathname;
  window.gtag?.('event', GA_EVENT[kind], { page_path: page, ...params });
  // The existing Google Ads conversion action listens for this event name.
  // It used to fire on page load; now it fires only on a real call or enquiry.
  if (kind === 'call' || kind === 'lead') window.gtag?.('event', LEGACY_ADS_EVENT, { page_path: page });
  const sendTo = ADS_CONVERSIONS[kind];
  if (sendTo) window.gtag?.('event', 'conversion', { send_to: sendTo });
  window.fbq?.('track', kind === 'lead' ? 'Lead' : 'Contact', { content_name: kind, page });
}

/** One delegated listener: every tel:, wa.me and mailto: link on the site is tracked. */
export function installLinkTracking() {
  if (typeof document === 'undefined') return;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      const where = a?.getAttribute('data-track') ?? undefined;
      if (href.startsWith('tel:')) trackLead('call', { link_location: where });
      else if (href.includes('wa.me/')) trackLead('whatsapp', { link_location: where });
      else if (href.startsWith('mailto:')) trackLead('email', { link_location: where });
    },
    { capture: true },
  );
}

/**
 * SPA navigation. GA4 records history changes itself (enhanced measurement),
 * but the Google Ads tag and Meta Pixel only see the first page load.
 */
export function trackPageView(path: string) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'page_view', {
    send_to: ADS_ID,
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
  window.fbq?.('track', 'PageView');
}

/** Load the Meta Pixel only when an ID is configured (VITE_META_PIXEL_ID). */
export function installMetaPixel(id: string | undefined) {
  if (!id || typeof window === 'undefined' || window.fbq) return;
  /* eslint-disable */
  const n: any = function (...args: unknown[]) {
    n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
  };
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];
  window.fbq = n as Fbq;
  (window as any)._fbq = n;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  /* eslint-enable */
  n('init', id);
  n('track', 'PageView');
}
