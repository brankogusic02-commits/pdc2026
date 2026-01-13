
import { useLanguage } from '../i18n';

export function LanguageToggle() {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'hr' ? 'en' : 'hr')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors text-sm font-medium text-slate-700"
            aria-label="Toggle language"
        >
            <span className={language === 'hr' ? 'font-bold text-slate-900' : ''}>HR</span>
            <span className="text-slate-400">/</span>
            <span className={language === 'en' ? 'font-bold text-slate-900' : ''}>EN</span>
        </button>
    );
}
