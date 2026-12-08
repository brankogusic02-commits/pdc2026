import { Link, useLanguage } from '../i18n';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';

const T = {
  hr: { title: 'Ovdje nema ničega.', text: 'Stranica ne postoji ili je premještena. Krenite od naslovnice ili nas nazovite.', home: 'Na naslovnicu' },
  en: { title: 'Nothing here.', text: 'This page does not exist or has moved. Start from the homepage or give us a call.', home: 'Homepage' },
  de: { title: 'Hier ist nichts.', text: 'Diese Seite existiert nicht oder wurde verschoben. Beginnen Sie auf der Startseite oder rufen Sie uns an.', home: 'Zur Startseite' },
};

export function NotFoundPage() {
  const { language } = useLanguage();
  const t = T[language];
  return (
    <section className="tone-hall relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Pic name="drill-setup" alt="" sizes="100vw" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-hall via-hall/80 to-transparent" />
      </div>
      <div className="wrap py-24 md:py-40">
        <p className="fig text-xl font-bold text-mark">404</p>
        <h1 className="display mt-3 text-4xl sm:text-6xl">{t.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-fg-2">{t.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-solid">{t.home}</Link>
          <a href={`tel:${SITE.phone}`} data-track="404" className="btn-ghost fig font-bold">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
