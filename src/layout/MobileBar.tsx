import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { PhoneIcon, WaIcon } from '../ui/bits';

const CHAT_LABEL = { hr: 'Chat', en: 'Chat', de: 'Chat' } as const;

/** Always-visible call / WhatsApp bar on phones. */
export function MobileBar() {
  const { language } = useLanguage();
  const c = homeCopy[language];
  const item = 'flex h-[58px] items-center justify-center gap-2 font-cond text-[20px] font-bold leading-none';
  return (
    <div className="on-blue fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.25fr_1fr_auto] border-t-[3px] border-white bg-plava-deep md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={`tel:${SITE.phone}`} data-track="mobile-bar" className={`${item} bg-signal text-ink`}>
        <PhoneIcon /> {c.nav.call}
      </a>
      <a href={SITE.whatsapp} data-track="mobile-bar" target="_blank" rel="noopener" className={`${item} text-white`}>
        <WaIcon className="h-5 w-5" /> WhatsApp
      </a>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event('pdc:open-chat'))}
        className={`${item} border-l-2 border-white/30 px-4 text-white`}
        aria-label={language === 'hr' ? 'Otvorite chat' : language === 'de' ? 'Chat öffnen' : 'Open chat'}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
        {CHAT_LABEL[language]}
      </button>
    </div>
  );
}
