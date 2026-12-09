import { Link, useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { landingPages, landingPageOrder } from '../pages/landingPagesData';
import { b2bLandingPages, b2bLandingPageOrder } from '../pages/b2bLandingPagesData';
import { SITE } from '../site';
import { TOWNS, cuttingSlug } from '../pages/townPagesData';
import { Wordmark } from '../ui/blueprint/AreaMap';

const COUNTRY = { hr: 'Hrvatska', en: 'Croatia', de: 'Kroatien' };
const TOWN_LABELS = {
  hr: { title: 'Po mjestima', cut: 'Rezanje i bušenje', all: 'Rezanje, bušenje i brušenje', grind: 'Brušenje' },
  en: { title: 'By town', cut: 'Cutting & drilling', all: 'Cutting, drilling & grinding', grind: 'Grinding' },
  de: { title: 'Nach Ort', cut: 'Schneiden & Bohren', all: 'Schneiden, Bohren & Schleifen', grind: 'Schleifen' },
};

export function Footer() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const lp = landingPages[language];
  const b2b = b2bLandingPages[language];
  const year = new Date().getFullYear();

  return (
    <footer className="tone-deep border-t border-hall-edge pb-28 pt-14 md:pb-12">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <picture>
              <source srcSet="/logo-light-240.webp" type="image/webp" />
              <img src="/logo-light-240.png" width={240} height={120} alt="PDC" className="h-11 w-auto" loading="lazy" />
            </picture>
            <p className="small mt-6 max-w-xs text-fg-2">
              PDC – Professional Diamond Cutting
              <br />
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}, {COUNTRY[language]}
            </p>
            <p className="mt-5">
              <a href={`tel:${SITE.phone}`} data-track="footer" className="fig block py-1 text-xl font-bold hover:text-signal">
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} data-track="footer" className="block py-1 font-semibold hover:text-signal">
                {SITE.email}
              </a>
            </p>
          </div>

          <nav className="md:col-span-4" aria-label={c.footer.services}>
            <p className="display-md mb-4 text-lg">{c.footer.services}</p>
            <ul className="small text-fg-2">
              {landingPageOrder.filter((s) => !lp[s].town).map((s) => (
                <li key={s}>
                  <Link to={`/usluge/${s}`} className="block py-1.5 hover:text-fg hover:underline">
                    {lp[s].breadcrumb}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-4" aria-label={c.footer.contractors}>
            <p className="display-md mb-4 text-lg">{c.footer.contractors}</p>
            <ul className="small text-fg-2">
              {b2bLandingPageOrder.map((s) => (
                <li key={s}>
                  <Link to={`/${s}`} className="block py-1.5 hover:text-fg hover:underline">
                    {b2b[s].breadcrumb}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link to="/galerija" className="block py-1.5 hover:text-fg hover:underline">{c.nav.gallery}</Link>
              </li>
              <li>
                <Link to="/partners/habitat-glass" className="block py-1.5 hover:text-fg hover:underline">PDC & Habitat Glass</Link>
              </li>
            </ul>
          </nav>
        </div>
        <nav className="mt-12 border-t border-hall-edge pt-8" aria-label={TOWN_LABELS[language].title}>
          <p className="display-md mb-4 text-lg">{TOWN_LABELS[language].title}</p>
          <ul className="small grid gap-x-8 gap-y-4 text-fg-2 sm:grid-cols-2 lg:grid-cols-3">
            {TOWNS.map((t) => (
              <li key={t.slug}>
                <span className="block font-semibold text-fg">{t.copy[language].name}</span>
                <Link to={`/usluge/${cuttingSlug(t.slug)}`} className="inline-block py-1.5 pr-4 hover:text-fg hover:underline">
                  {t.noGrinding ? TOWN_LABELS[language].all : TOWN_LABELS[language].cut}
                </Link>
                {!t.noGrinding && (
                  <Link to={`/usluge/brusenje-i-poliranje-betona-${t.slug}`} className="inline-block py-1.5 hover:text-fg hover:underline">
                    {TOWN_LABELS[language].grind}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-12 border-t border-hall-edge pt-10">
          <Wordmark />
        </div>
        <p className="small mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-hall-edge pt-6 text-fg-3">
          <span>© {year} PDC. {c.footer.rights}</span>
          <span>{SITE.legalName}, {SITE.legalAddress}, OIB {SITE.oib}</span>
          <Link to="/privatnost" className="underline underline-offset-4 hover:text-fg">{c.form.privacyLink}</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event('pdc:open-consent'))} className="underline underline-offset-4 hover:text-fg">
            {language === 'hr' ? 'Kolačići' : language === 'de' ? 'Cookies' : 'Cookies'}
          </button>
        </p>
      </div>
    </footer>
  );
}
