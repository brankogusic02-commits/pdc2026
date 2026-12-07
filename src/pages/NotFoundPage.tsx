import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { SITE } from '../site';
import { Pic } from '../ui/Pic';

export function NotFoundPage() {
  const { language } = useLanguage();
  const hr = language === 'hr';
  return (
    <section className="tone-hall relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Pic name="drill-setup" alt="" sizes="100vw" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-hall via-hall/80 to-transparent" />
      </div>
      <div className="wrap py-24 md:py-40">
        <p className="fig text-xl font-bold text-mark">404</p>
        <h1 className="display mt-3 text-4xl sm:text-6xl">{hr ? 'Ovdje nema ničega.' : 'Nothing here.'}</h1>
        <p className="mt-6 max-w-xl text-lg text-fg-2">
          {hr ? 'Stranica ne postoji ili je premještena. Krenite od naslovnice ili nas nazovite.' : 'This page does not exist or has moved. Start from the homepage or give us a call.'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-solid">{hr ? 'Na naslovnicu' : 'Homepage'}</Link>
          <a href={`tel:${SITE.phone}`} data-track="404" className="btn-ghost fig font-bold">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
