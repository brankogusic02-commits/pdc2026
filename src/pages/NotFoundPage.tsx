import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { SITE } from '../site';

export function NotFoundPage() {
  const { language } = useLanguage();
  const hr = language === 'hr';
  return (
    <section className="wrap py-24 md:py-36">
      <p className="label text-ink-mute">404</p>
      <h1 className="display mt-4 text-6xl sm:text-8xl">{hr ? 'Ovdje nema ničega.' : 'Nothing here.'}</h1>
      <p className="mt-6 max-w-xl text-lg text-ink-3">
        {hr ? 'Stranica ne postoji ili je premještena. Krenite od naslovnice ili nas nazovite.' : 'This page does not exist or has moved. Start from the homepage or give us a call.'}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-ink">{hr ? 'Na naslovnicu' : 'Homepage'}</Link>
        <a href={`tel:${SITE.phone}`} data-track="404" className="btn-line">{SITE.phoneDisplay}</a>
      </div>
    </section>
  );
}
