import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { PhoneIcon } from '../ui/bits';

const LANGS: Language[] = ['hr', 'en', 'de'];

export function LangSwitch({ dark }: { dark?: boolean }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="label flex items-center gap-1" role="group" aria-label="Jezik / Language">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLanguage(l)}
          aria-pressed={language === l}
          className={`px-1.5 py-1 ${
            language === l
              ? dark ? 'text-paper-light underline decoration-signal decoration-2 underline-offset-4' : 'text-ink underline decoration-signal decoration-2 underline-offset-4'
              : dark ? 'text-ink-soft hover:text-paper-light' : 'text-ink-mute hover:text-ink'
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
    { to: '/usluge/rezanje-betona-rijeka', label: c.cut },
    { to: '/usluge/busenje-betona-rijeka', label: c.drill },
    { to: '/usluge/brusenje-i-poliranje-betona-rijeka', label: c.grind },
    { to: '/kooperanti-za-rezanje-betona', label: c.contractors },
    { to: '/galerija', label: c.gallery },
    { to: '/#kontakt', label: c.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link to="/" className="shrink-0" aria-label="PDC – naslovnica">
          <picture>
            <source srcSet="/logo-240.webp" type="image/webp" />
            <img src="/logo-240.png" width={240} height={120} alt="PDC" className="h-9 w-auto md:h-10" />
          </picture>
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Glavna navigacija">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="text-[15px] font-medium text-ink-3 hover:text-ink">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <a href={`tel:${SITE.phone}`} data-track="header" className="btn-signal hidden min-h-[44px] md:inline-flex">
            <PhoneIcon />
            <span className="font-mono text-sm tracking-tight">{SITE.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Izbornik"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 top-0 h-0.5 w-6 bg-ink transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-ink transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/15 bg-paper lg:hidden">
          <nav className="wrap flex flex-col py-2" aria-label="Mobilna navigacija">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="border-b border-line py-4 text-xl font-semibold" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="py-4">
              <LangSwitch />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
