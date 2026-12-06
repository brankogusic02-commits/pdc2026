import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { Arrow, PhoneIcon } from '../ui/bits';

const LANGS: Language[] = ['hr', 'en', 'de'];

export function LangSwitch({ dark }: { dark?: boolean }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="flex items-center gap-1" role="group" aria-label="Jezik / Language">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLanguage(l)}
          aria-pressed={language === l}
          className={`tag min-h-[32px] min-w-[36px] justify-center text-base ${
            language === l
              ? dark ? 'bg-white text-plava' : 'bg-plava text-white'
              : dark ? 'text-white hover:bg-white/15' : 'text-ink-3 hover:bg-paper'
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
    <header className="sticky top-0 z-40 border-b-[3px] border-plava bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link to="/" className="shrink-0" aria-label="PDC – naslovnica">
          <picture>
            <source srcSet="/logo-240.webp" type="image/webp" />
            <img src="/logo-240.png" width={240} height={120} alt="PDC" className="h-9 w-auto md:h-10" />
          </picture>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Glavna navigacija">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `rounded-tag px-3 py-2 font-cond text-[20px] font-semibold leading-none ${
                  isActive && !l.to.includes('#') ? 'bg-plava text-white' : 'text-ink hover:bg-plava-wash'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <a href={`tel:${SITE.phone}`} data-track="header" className="btn-signal hidden min-h-[46px] px-4 md:inline-flex">
            <PhoneIcon />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-tag lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Izbornik"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-[18px] w-7">
              <span className={`absolute left-0 top-0 h-[3px] w-7 bg-ink transition-transform ${open ? 'translate-y-[7.5px] rotate-45' : ''}`} />
              <span className={`absolute left-0 top-[7.5px] h-[3px] w-7 bg-ink ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-[3px] w-7 bg-ink transition-transform ${open ? '-translate-y-[7.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="on-blue max-h-[calc(100vh-4rem)] overflow-y-auto bg-plava text-white lg:hidden">
          <nav className="wrap flex flex-col pb-3 pt-1" aria-label="Mobilna navigacija">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="flex items-center justify-between border-b-2 border-white/30 py-4 font-cond text-[26px] font-bold leading-none" onClick={() => setOpen(false)}>
                {l.label}
                <Arrow className="h-4 w-5" />
              </Link>
            ))}
            <div className="py-4">
              <LangSwitch dark />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
