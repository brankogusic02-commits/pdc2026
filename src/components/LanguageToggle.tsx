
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors text-sm font-medium text-slate-700"
            aria-label="Promijeni jezik"
        >
            {languageOrder.map((lang, i) => (
                <span key={lang}>
                    <span className={language === lang ? 'font-bold text-slate-900' : ''}>
                        {lang.toUpperCase()}
                    </span>
                    {i < languageOrder.length - 1 && <span className="text-slate-400 ml-1.5">/</span>}
                </span>
            ))}
        </button>
    );
}
