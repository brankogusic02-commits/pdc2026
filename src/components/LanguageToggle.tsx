
import { useLanguage } from '../i18n';
import type { Language } from '../i18n/translations';

const languageOrder: Language[] = ['hr', 'en', 'de'];

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    const nextLanguage = () => {
        const currentIndex = languageOrder.indexOf(language);
        const nextIndex = (currentIndex + 1) % languageOrder.length;
        setLanguage(languageOrder[nextIndex]);
    };

    return (
        <button
            onClick={nextLanguage}
            className="flex items-center gap-1.5 rounded-lg border border-graphite-200 bg-white/60 px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-graphite-500 transition-colors hover:bg-white"
            aria-label="Promijeni jezik / Change language"
        >
            {languageOrder.map((lang, i) => (
                <span key={lang}>
                    <span className={language === lang ? 'font-semibold text-graphite-950' : ''}>
                        {lang.toUpperCase()}
                    </span>
                    {i < languageOrder.length - 1 && <span className="ml-1.5 text-graphite-300">/</span>}
                </span>
            ))}
        </button>
    );
}
