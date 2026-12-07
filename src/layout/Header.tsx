import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { PhoneIcon } from '../ui/bits';

const LANGS: Language[] = ['hr', 'en', 'de'];

export function LangSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex items-center" role="group" aria-label="Jezik / Language">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLanguage(l)}
          aria-pressed={language === l}
          className={`fig min-h-[44px] min-w-[40px] px-2 text-[0.9375rem] font-semibold ${
            language === l ? 'text-fg underline decoration-signal decoration-2 underline-offset-[6px]' : 'text-fg-3 hover:text-fg'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { language } = useLanguage();
  const c = homeCopy[language].nav;
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { to: '/usluge/brusenje-i-poliranje-betona-rijeka', label: c.grind },
    { to: '/usluge/rezanje-betona-rijeka', label: c.cut },
    { to: '/usluge/busenje-betona-rijeka', label: c.drill },
    { to: '/kooperanti-za-rezanje-betona', label: c.contractors },
    { to: '/galerija', label: c.gallery },
    { to: '/#kontakt', label: c.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hall-edge bg-hall-deep/95 backdrop-blur supports-[backdrop-filter]:bg-hall-deep/80">
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link to="/" className="shrink-0" aria-label="PDC – naslovnica">
          <picture>
            <source srcSet="/logo-light-240.webp" type="image/webp" />
            <img src="/logo-light-240.png" width={240} height={120} alt="PDC" className="h-9 w-auto md:h-10" />
          </picture>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Glavna navigacija">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `border-b-2 py-2 text-[0.9375rem] font-medium ${isActive && !l.to.includes('#') ? 'border-signal text-fg' : 'border-transparent text-fg-2 hover:text-fg'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <a href={`tel:${SITE.phone}`} data-track="header" className="btn-signal ml-2 hidden !min-h-[44px] !px-4 md:inline-flex">
            <PhoneIcon />
            <span className="fig text-[0.9375rem] font-bold">{SITE.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Izbornik"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-6 bg-fg transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-fg transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hall-edge bg-hall-deep lg:hidden">
          <nav className="wrap flex flex-col pb-2" aria-label="Mobilna navigacija">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="display-md border-b border-hall-edge py-4 text-xl" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="py-3">
              <LangSwitch />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
