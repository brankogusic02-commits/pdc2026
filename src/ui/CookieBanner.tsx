import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { getConsent, setConsent, OPEN_CONSENT_EVENT } from '../lib/consent';

const T = {
  hr: {
    text: 'Koristimo kolačiće Googlea (Analytics i Ads) da vidimo koliko ljudi dolazi na stranicu i preko kojih oglasa. Uključujemo ih samo ako pristanete.',
    accept: 'Prihvaćam',
    decline: 'Samo nužni',
    more: 'Više o privatnosti',
  },
  en: {
    text: 'We use Google cookies (Analytics and Ads) to see how many people visit the site and through which ads. We only turn them on if you agree.',
    accept: 'Accept',
    decline: 'Necessary only',
    more: 'Privacy details',
  },
  de: {
    text: 'Wir nutzen Google-Cookies (Analytics und Ads), um zu sehen, wie viele Besucher kommen und über welche Anzeigen. Wir aktivieren sie nur mit Ihrer Zustimmung.',
    accept: 'Akzeptieren',
    decline: 'Nur notwendige',
    more: 'Datenschutz',
  },
};

/** Consent banner; Google cookies stay off until "Accept". */
export function CookieBanner() {
  const { language } = useLanguage();
  const t = T[language];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;
  const choose = (c: 'granted' | 'denied') => {
    setConsent(c);
    setOpen(false);
  };
  return (
    <div
      role="region"
      aria-label={t.more}
      className="tone-slab fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-50 border-t-2 border-signal px-4 py-3 shadow-[0_-12px_40px_rgb(0_0_0/0.5)] md:bottom-5 md:left-5 md:right-auto md:max-w-md md:border-t-2 md:p-5"
    >
      <p className="text-[0.9375rem] leading-snug text-fg-2 md:leading-relaxed">
        {t.text}{' '}
        <Link to="/privatnost" className="font-semibold underline underline-offset-2">{t.more}</Link>
      </p>
      <div className="mt-2.5 flex gap-2 md:mt-3">
        <button type="button" onClick={() => choose('granted')} className="btn-solid !min-h-[44px] flex-1 !px-4 text-[0.9375rem]">
          {t.accept}
        </button>
        <button type="button" onClick={() => choose('denied')} className="btn-ghost !min-h-[44px] flex-1 !px-4 text-[0.9375rem]">
          {t.decline}
        </button>
      </div>
    </div>
  );
}
