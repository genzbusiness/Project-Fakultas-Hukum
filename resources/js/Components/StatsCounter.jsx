import { useEffect, useRef, useState } from 'react';
import { stats as defaultStats } from '../data/fhUsk';
import { useLanguage } from '../i18n/LanguageContext';

function AnimatedNumber({ target, suffix = '', duration = 1800 }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!hasAnimated) return undefined;
        const numericTarget = typeof target === 'number' ? target : parseInt(String(target).replace(/\D/g, ''), 10);
        if (Number.isNaN(numericTarget) || numericTarget === 0) {
            setCount(numericTarget || 0);
            return undefined;
        }
        const stepTime = Math.max(Math.floor(duration / numericTarget), 12);
        const increment = Math.max(Math.ceil(numericTarget / (duration / stepTime)), 1);
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericTarget) {
                setCount(numericTarget);
                clearInterval(timer);
            } else {
                setCount(current);
            }
        }, stepTime);
        return () => clearInterval(timer);
    }, [hasAnimated, target, duration]);

    return (
        <span ref={ref} translate="no" className="notranslate">
            {count.toLocaleString('id-ID')}
            {suffix}
        </span>
    );
}

const icons = {
    mahasiswa: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422A12.083 12.083 0 0124 12.083V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-4.917c0-1.067.14-2.11.405-3.11L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v7" />
        </svg>
    ),
    dosen: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    ),
    prodi: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
    ),
    alumni: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
    ),
};

export default function StatsCounter({ stats = defaultStats }) {
    const { t } = useLanguage();
    const displayStats = stats.length > 0 ? stats : defaultStats;
    const statLabels = {
        'Mahasiswa Total': 'Total Students',
        'Dosen & Tenaga Pendidik': 'Lecturers & Teaching Staff',
        'Program Studi': 'Study Programs',
        'Tahun Pengabdian': 'Years of Service',
    };

    return (
        <section className="relative overflow-hidden bg-maroon-gradient py-14">
            <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-gold-500/10" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-gold-500/10" />

            <div className="relative mx-auto max-w-7xl px-4">
                <div className="mb-10 flex flex-col items-center justify-between gap-3 border-b border-white/10 pb-6 text-center sm:flex-row sm:text-left">
                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-300">{t('FH USK dalam Angka', 'FH USK in Numbers')}</span>
                        <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">{t('Fakta & Data Fakultas', 'Faculty Facts & Data')}</h2>
                    </div>
                    <p className="max-w-sm text-xs leading-relaxed text-rose-100/75">
                        {t(
                            'Data semester ganjil 2026/2027 — sumber: Portal Data USK dan Fakultas Hukum USK.',
                            'Odd semester 2026/2027 data — source: USK Data Portal and FH USK.',
                        )}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                    {displayStats.map((stat, index) => (
                        <div key={index} className="group text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-500/30 bg-white/5 text-gold-300 transition-all duration-300 group-hover:border-gold-400/60 group-hover:bg-gold-500 group-hover:text-primary-900">
                                {icons[stat.icon] || icons.mahasiswa}
                            </div>
                            <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                                <AnimatedNumber target={stat.number} suffix={stat.suffix || ''} />
                            </div>
                            <div className="mt-2 text-xs font-medium tracking-wide text-rose-100/70 sm:text-sm">{t(stat.label, statLabels[stat.label] || stat.label)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
