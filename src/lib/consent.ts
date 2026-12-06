// Cookie consent for Google (Analytics + Ads) and the optional Meta Pixel.
// index.html sets Google consent mode to "denied" before gtag loads and
// re-applies a stored "granted" choice; this module stores the choice.

export type Consent = 'granted' | 'denied';
const KEY = 'pdc-consent';
const listeners = new Set<(c: Consent) => void>();

export function getConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(c: Consent) {
  try {
    window.localStorage.setItem(KEY, c);
  } catch {
    /* storage blocked: choice lasts for this page view only */
  }
  window.gtag?.('consent', 'update', {
    ad_storage: c,
    ad_user_data: c,
    ad_personalization: c,
    analytics_storage: c,
  });
  listeners.forEach((fn) => fn(c));
  if (c === 'denied') {
    // Remove Google Analytics cookies set after an earlier "accept".
    for (const name of document.cookie.split(';').map((x) => x.split('=')[0].trim())) {
      if (/^_ga|^_gcl|^_gid/.test(name)) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`;
        document.cookie = `${name}=; Max-Age=0; path=/`;
      }
    }
    if (window.fbq) window.location.reload();
  }
}

/** Runs fn once consent is granted (immediately if it already is). */
export function onConsentGranted(fn: () => void) {
  if (getConsent() === 'granted') {
    fn();
    return;
  }
  const l = (c: Consent) => {
    if (c === 'granted') {
      listeners.delete(l);
      fn();
    }
  };
  listeners.add(l);
}

/** Lets the footer link reopen the banner. */
export const OPEN_CONSENT_EVENT = 'pdc:open-consent';
