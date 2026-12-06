import { Link } from 'react-router-dom';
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

  return (
    <footer className="bg-ink pb-28 pt-16 text-paper-3 md:pb-12">
      <div className="wrap">
        <div className="grid gap-12 border-t border-line-dark pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <picture>
              <source srcSet="/logo-light-240.webp" type="image/webp" />
              <img src="/logo-light-240.png" width={240} height={120} alt="PDC" className="h-10 w-auto" loading="lazy" />
            </picture>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              {SITE.legalName}
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}, Hrvatska
            </p>
            <p className="mt-5 space-y-1 font-mono text-sm">
              <a href={`tel:${SITE.phone}`} data-track="footer" className="block text-paper-light hover:text-signal">
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} data-track="footer" className="block text-paper-light hover:text-signal">
                {SITE.email}
              </a>
            </p>
          </div>

          <nav className="md:col-span-4" aria-label={c.footer.services}>
            <p className="label mb-4 text-ink-soft">{c.footer.services}</p>
            <ul className="space-y-2 text-sm">
              {landingPageOrder.map((s) => (
                <li key={s}>
                  <Link to={`/usluge/${s}`} className="hover:text-paper-light">
                    {lp[s].breadcrumb}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-4" aria-label={c.footer.contractors}>
            <p className="label mb-4 text-ink-soft">{c.footer.contractors}</p>
            <ul className="space-y-2 text-sm">
              {b2bLandingPageOrder.map((s) => (
                <li key={s}>
                  <Link to={`/${s}`} className="hover:text-paper-light">
                    {b2b[s].breadcrumb}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link to="/galerija" className="hover:text-paper-light">{c.nav.gallery}</Link>
              </li>
              <li>
                <Link to="/partners/habitat-glass" className="hover:text-paper-light">PDC & Habitat Glass</Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="label mt-14 flex flex-wrap gap-x-4 gap-y-2 text-ink-soft">
          <span>© {year} {SITE.legalName} · {c.footer.rights}</span>
          <Link to="/privatnost" className="hover:text-paper-light">{c.form.privacyLink}</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event('pdc:open-consent'))} className="uppercase hover:text-paper-light">
            {language === 'hr' ? 'Kolačići' : language === 'de' ? 'Cookies' : 'Cookies'}
          </button>
        </p>
      </div>
    </footer>
  );
}
