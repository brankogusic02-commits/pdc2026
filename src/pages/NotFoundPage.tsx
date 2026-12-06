import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { SITE } from '../site';
import { DeadEnd } from '../ui/Signs';
import { PhoneIcon } from '../ui/bits';

export function NotFoundPage() {
  const { language } = useLanguage();
  const hr = language === 'hr';
  return (
    <section className="wrap grid items-center gap-8 py-16 md:grid-cols-[auto_1fr] md:gap-14 md:py-28">
      <DeadEnd className="h-36 w-36 md:h-56 md:w-56" />
      <div>
        <p className="font-cond text-[22px] font-bold text-plava">404</p>
        <h1 className="display mt-2 text-6xl sm:text-8xl">{hr ? 'Ovdje nema ničega.' : 'Nothing here.'}</h1>
        <p className="mt-5 max-w-xl text-lg text-ink-3">
          {hr ? 'Stranica ne postoji ili je premještena. Krenite od naslovnice ili nas nazovite.' : 'This page does not exist or has moved. Start from the homepage or give us a call.'}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-ink">{hr ? 'Na naslovnicu' : 'Homepage'}</Link>
          <a href={`tel:${SITE.phone}`} data-track="404" className="btn-signal"><PhoneIcon /> {SITE.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
