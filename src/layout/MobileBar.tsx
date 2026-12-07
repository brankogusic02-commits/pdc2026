import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { PhoneIcon, WaIcon } from '../ui/bits';

const CHAT_LABEL = { hr: 'Chat', en: 'Chat', de: 'Chat' } as const;

/** Always-visible call / WhatsApp bar on phones. */
export function MobileBar() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.25fr_1fr_auto] border-t border-hall-edge bg-hall-deep md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={`tel:${SITE.phone}`} data-track="mobile-bar" className="flex h-14 items-center justify-center gap-2 bg-signal font-bold text-hall">
        <PhoneIcon className="h-5 w-5" /> {c.nav.call}
      </a>
      <a href={SITE.whatsapp} data-track="mobile-bar" target="_blank" rel="noopener" className="flex h-14 items-center justify-center gap-2 font-semibold text-slab-light">
        <WaIcon className="h-5 w-5" /> WhatsApp
      </a>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event('pdc:open-chat'))}
        className="flex h-14 items-center justify-center gap-2 border-l border-hall-edge px-4 font-semibold text-slab-light"
        aria-label={language === 'hr' ? 'Otvorite chat' : language === 'de' ? 'Chat öffnen' : 'Open chat'}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
        {CHAT_LABEL[language]}
      </button>
    </div>
  );
}
