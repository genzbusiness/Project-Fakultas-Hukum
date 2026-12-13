import { useLanguage } from '../i18n/LanguageContext';

function GlobeIcon({ className = 'h-4 w-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 0c2.5 2.5 4 6 4 10s-1.5 7.5-4 10m0-20C9.5 4.5 8 8 8 12s1.5 7.5 4 10M2 12h20"
            />
        </svg>
    );
}

export default function LanguageToggle({ compact = false, className = '' }) {
    const { lang, setLang, toggle } = useLanguage();

    if (compact) {
        return (
            <button
                type="button"
                onClick={toggle}
                aria-label={lang === 'id' ? 'Ganti bahasa ke Inggris' : 'Switch language to Indonesian'}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-gold-400/50 bg-white/5 px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-200 transition-colors hover:bg-gold-500 hover:text-primary-900 ${className}`}
            >
                <GlobeIcon className="h-3.5 w-3.5" />
                {lang === 'id' ? 'EN' : 'ID'}
            </button>
        );
    }

    return (
        <div
            className={`inline-flex items-center gap-0.5 rounded-lg border border-gold-400/40 bg-white/5 p-0.5 ${className}`}
            role="group"
            aria-label={lang === 'id' ? 'Pilih bahasa' : 'Choose language'}
        >
            <GlobeIcon className="mx-1 h-3.5 w-3.5 text-gold-300" />
            {['id', 'en'].map((code) => (
                <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    aria-label={code === 'id' ? 'Bahasa Indonesia' : 'English'}
                    className={`rounded-md px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
                        lang === code
                            ? 'bg-gold-gradient text-primary-900 shadow-sm'
                            : 'text-rose-100/80 hover:text-gold-200'
                    }`}
                >
                    {code}
                </button>
            ))}
        </div>
    );
}
