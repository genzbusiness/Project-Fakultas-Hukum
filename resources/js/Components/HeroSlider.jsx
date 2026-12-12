import { useState, useEffect, useCallback } from 'react';
import { Link } from '@inertiajs/react';

const slides = [
    {
        headline: 'Fakultas Hukum Universitas Syiah Kuala',
        subheadline: 'Membangun generasi ahli hukum yang berintegritas, kompeten, dan berdaya saing global untuk kemajuan bangsa dan negara.',
    },
    {
        headline: 'Terakreditasi Unggul',
        subheadline: 'Dengan komitmen terhadap mutu pendidikan tinggi, Fakultas Hukum USK telah meraih akreditasi unggul dari BAN-PT sebagai bentuk pengakuan kualitas akademik.',
    },
    {
        headline: 'Pusat Kajian Hukum Terdepan di Aceh',
        subheadline: 'Menjadi pusat riset dan pengembangan ilmu hukum yang berkontribusi pada penguatan sistem hukum nasional dan perlindungan hak asasi manusia.',
    },
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const goToSlide = useCallback(
        (index) => {
            if (index === current) return;
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrent(index);
                setIsTransitioning(false);
            }, 300);
        },
        [current]
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrent((prev) => (prev + 1) % slides.length);
                setIsTransitioning(false);
            }, 300);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const slide = slides[current];

    return (
        <section className="relative w-full min-h-[520px] md:min-h-[600px] flex items-center overflow-hidden">
            {/* Background gradient pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#450a0a] via-[#7f1d1d] to-[#991b1b]" />
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 25% 25%, rgba(212,168,67,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                }}
            />
            {/* Decorative shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a843]/5 rounded-full -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
            {/* Gradient overlay from left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#450a0a]/80 via-[#450a0a]/40 to-transparent" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 w-full py-16">
                <div className="max-w-2xl">
                    {/* Accent line */}
                    <div className="w-16 h-1 bg-[#d4a843] mb-6 rounded-full" />

                    <div
                        className={`transition-all duration-300 ease-in-out ${
                            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                        }`}
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            {slide.headline}
                        </h1>
                        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
                            {slide.subheadline}
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/tentang/sejarah"
                            className="inline-flex items-center justify-center px-6 py-3 bg-[#d4a843] text-[#450a0a] font-semibold text-sm rounded-lg hover:bg-[#c49a3a] transition-colors duration-200 shadow-lg shadow-[#d4a843]/20"
                        >
                            Pelajari Lebih Lanjut
                            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                        <Link
                            href="/berita"
                            className="inline-flex items-center justify-center px-6 py-3 border-2 border-white/30 text-white font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-200"
                        >
                            Lihat Berita
                        </Link>
                    </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex items-center gap-3 mt-12">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            aria-label={`Slide ${index + 1}`}
                            className={`transition-all duration-300 rounded-full ${
                                index === current
                                    ? 'w-8 h-2.5 bg-[#d4a843]'
                                    : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/60'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
