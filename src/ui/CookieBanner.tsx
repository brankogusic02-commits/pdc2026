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
      className="fixed inset-x-2 bottom-[calc(4.1rem+env(safe-area-inset-bottom))] z-50 rounded-plate border-2 border-ink bg-white px-3.5 py-3 text-ink md:inset-x-auto md:bottom-4 md:left-4 md:max-w-md md:p-4"
    >
      <p className="text-[15px] leading-snug text-ink-3 md:text-base">
        {t.text}{' '}
        <Link to="/privatnost" className="link-u font-semibold">{t.more}</Link>
      </p>
      <div className="mt-2.5 flex gap-2">
        <button type="button" onClick={() => choose('granted')} className="btn-ink min-h-[44px] flex-1">
          {t.accept}
        </button>
        <button type="button" onClick={() => choose('denied')} className="btn-line min-h-[44px] flex-1">
          {t.decline}
        </button>
      </div>
    </div>
  );
}
