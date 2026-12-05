import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { PhoneIcon, WaIcon } from '../ui/bits';

/** Always-visible call / WhatsApp bar on phones. */
export function MobileBar() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink bg-ink md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={`tel:${SITE.phone}`} data-track="mobile-bar" className="flex h-14 items-center justify-center gap-2 bg-signal font-semibold text-ink">
        <PhoneIcon /> {c.nav.call}
      </a>
      <a href={SITE.whatsapp} data-track="mobile-bar" target="_blank" rel="noopener" className="flex h-14 items-center justify-center gap-2 font-semibold text-paper-light">
        <WaIcon className="h-5 w-5" /> WhatsApp
      </a>
    </div>
  );
}
