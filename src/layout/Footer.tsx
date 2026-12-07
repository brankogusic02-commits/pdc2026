import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { landingPages, landingPageOrder } from '../pages/landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from '../pages/b2bLandingPagesData';
import { SITE } from '../site';

export function Footer() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const lp = landingPages[language];
  const b2b = b2bLandingPages[language];
  const year = new Date().getFullYear();
  // The barrier board closes the homepage only; repeated on every page it turns into decoration.
  const home = useLocation().pathname === '/';
  const link = 'inline-block py-1 hover:underline hover:decoration-2 hover:underline-offset-4';

  return (
    <footer className="on-blue bg-plava-deep pb-28 text-plava-pale md:pb-12">
      {home && <div className="barrier" aria-hidden="true" />}
      <div className="wrap pt-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="inline-block rounded-tag bg-white px-3 py-2">
              <picture>
                <source srcSet="/logo-240.webp" type="image/webp" />
                <img src="/logo-240.png" width={240} height={120} alt="PDC" className="h-9 w-auto" loading="lazy" />
              </picture>
            </span>
            <p className="mt-5 max-w-xs leading-relaxed">
              {SITE.legalName}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}, Hrvatska
            </p>
            <p className="mt-4 font-cond text-[22px] font-bold leading-snug text-white">
              <a href={`tel:${SITE.phone}`} data-track="footer" className="block py-1 hover:underline">
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} data-track="footer" className="block py-1 hover:underline">
                {SITE.email}
              </a>
            </p>
          </div>

          <nav className="md:col-span-4" aria-label={c.footer.services}>
            <p className="font-cond text-[22px] font-bold text-white">{c.footer.services}</p>
            <ul className="mt-3">
              {landingPageOrder.map((s) => (
                <li key={s}>
                  <Link to={`/usluge/${s}`} className={link}>
                    {lp[s].breadcrumb}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-4" aria-label={c.footer.contractors}>
            <p className="font-cond text-[22px] font-bold text-white">{c.footer.contractors}</p>
            <ul className="mt-3">
              {b2bLandingPageOrder.map((s) => (
                <li key={s}>
                  <Link to={`/${s}`} className={link}>
                    {b2b[s].breadcrumb}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link to="/galerija" className={link}>{c.nav.gallery}</Link>
              </li>
              <li>
                <Link to="/partners/habitat-glass" className={link}>PDC & Habitat Glass</Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t-2 border-white/25 pt-5 text-base">
          <span>© {year} {SITE.legalName} {c.footer.rights}</span>
          <Link to="/privatnost" className="underline underline-offset-4 hover:text-white">{c.form.privacyLink}</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event('pdc:open-consent'))} className="underline underline-offset-4 hover:text-white">
            {language === 'hr' ? 'Kolačići' : 'Cookies'}
          </button>
        </p>
      </div>
    </footer>
  );
}
