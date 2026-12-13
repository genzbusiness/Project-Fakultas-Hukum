import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'fh-usk-language';
const GOOGLE_TRANSLATE_COOKIE = 'googtrans';

function setGoogleTranslateCookie(lang) {
    if (typeof document === 'undefined') return;

    if (lang === 'en') {
        document.cookie = `${GOOGLE_TRANSLATE_COOKIE}=/id/en;path=/;max-age=31536000;SameSite=Lax`;
        return;
    }

    document.cookie = `${GOOGLE_TRANSLATE_COOKIE}=;path=/;max-age=0;SameSite=Lax`;
    document.cookie = `${GOOGLE_TRANSLATE_COOKIE}=/id/id;path=/;max-age=31536000;SameSite=Lax`;
}

function loadGoogleTranslate() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('google-translate-script')) return;

    let container = document.getElementById('google_translate_element');
    if (!container) {
        container = document.createElement('div');
        container.id = 'google_translate_element';
        container.style.display = 'none';
        document.body.appendChild(container);
    }

    window.googleTranslateElementInit = () => {
        if (!window.google?.translate?.TranslateElement) return;

        new window.google.translate.TranslateElement(
            {
                pageLanguage: 'id',
                includedLanguages: 'en',
                autoDisplay: false,
            },
            'google_translate_element',
        );
    };

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(() => {
        if (typeof window === 'undefined') return 'id';
        try {
            return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'id';
        } catch {
            return 'id';
        }
    });

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.lang = lang;
        }
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage failures (private mode, etc.)
        }

        if (lang === 'en') {
            setGoogleTranslateCookie('en');
            loadGoogleTranslate();
        }
    }, [lang]);

    const setLang = useCallback((next) => {
        const normalized = next === 'en' ? 'en' : 'id';
        if (normalized === lang) return;

        setLangState(normalized);
        try {
            window.localStorage.setItem(STORAGE_KEY, normalized);
        } catch {
            // Ignore storage failures (private mode, etc.)
        }

        setGoogleTranslateCookie(normalized);
        if (typeof document !== 'undefined') {
            document.documentElement.lang = normalized;
        }

        // A full reload lets Google Translate process every page and every
        // Inertia route consistently, instead of only translating the first
        // rendered screen.
        window.setTimeout(() => window.location.reload(), 80);
    }, [lang]);

    const value = useMemo(() => {
        const toggle = () => setLang(lang === 'id' ? 'en' : 'id');
        const t = (id, en) => (lang === 'en' ? en : id);

        return { lang, setLang, toggle, t, isEnglish: lang === 'en' };
    }, [lang, setLang]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}

export default LanguageContext;
