import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { translations, Language } from './translations';
import { langFromPath } from './paths';

interface LanguageContextType {
    language: Language;
    t: typeof translations.hr;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
    children: ReactNode;
}

/**
 * The language comes from the URL: /en/... is English, /de/... German and
 * everything else Croatian. Must be rendered inside the router.
 */
export function LanguageProvider({ children }: LanguageProviderProps) {
    const { pathname } = useLocation();
    const language = langFromPath(pathname);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const value: LanguageContextType = {
        language,
        t: translations[language],
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
