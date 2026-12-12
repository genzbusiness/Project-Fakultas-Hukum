import { useState, useEffect, useRef } from 'react';

function AnimatedNumber({ target, duration = 2000 }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => observer.disconnect();
    }, [hasAnimated]);

    useEffect(() => {
        if (!hasAnimated) return;
        const numericTarget = typeof target === 'string' ? parseInt(target.replace(/\D/g, ''), 10) : target;
        if (isNaN(numericTarget) || numericTarget === 0) {
            setCount(numericTarget || 0);
            return;
        }
        const stepTime = Math.max(Math.floor(duration / numericTarget), 10);
        const increment = Math.ceil(numericTarget / (duration / stepTime));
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

    const suffix = typeof target === 'string' ? target.replace(/[0-9]/g, '') : '';

    return (
        <span ref={ref}>
            {count.toLocaleString('id-ID')}
            {suffix}
        </span>
    );
}

const defaultIcons = {
    mahasiswa: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422A12.083 12.083 0 0124 12.083V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-4.917c0-1.067.14-2.11.405-3.11L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v7" />
        </svg>
    ),
    dosen: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    ),
    prodi: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
    ),
    alumni: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
    ),
};

export default function StatsCounter({ stats = [] }) {
    const defaultStats = [
        { number: 3500, label: 'Mahasiswa Aktif', icon: 'mahasiswa' },
        { number: 85, label: 'Dosen Tetap', icon: 'dosen' },
        { number: 5, label: 'Program Studi', icon: 'prodi' },
        { number: '12000+', label: 'Alumni', icon: 'alumni' },
    ];

    const displayStats = stats.length > 0 ? stats : defaultStats;

    return (
        <section className="bg-gradient-to-r from-[#450a0a] via-[#7f1d1d] to-[#991b1b] py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayStats.map((stat, index) => {
                        const iconSvg =
                            typeof stat.icon === 'string' && defaultIcons[stat.icon]
                                ? defaultIcons[stat.icon]
                                : stat.icon || defaultIcons.mahasiswa;

                        return (
                            <div key={index} className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 text-[#d4a843] mb-4">
                                    {iconSvg}
                                </div>
                                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                                    <AnimatedNumber target={stat.number} />
                                </div>
                                <div className="text-sm text-gray-300">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
