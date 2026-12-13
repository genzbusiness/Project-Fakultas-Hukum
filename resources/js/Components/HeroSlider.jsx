import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { heroSlides } from '../data/fhUsk';
import { useLanguage } from '../i18n/LanguageContext';

function ArrowLeftIcon({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
    );
}

function ArrowRightIcon({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
    );
}

function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
        </svg>
    );
}

export default function HeroSlider() {
    const { lang } = useLanguage();
    const [current, setCurrent] = useState(0);
    const [manualPaused, setManualPaused] = useState(
        () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    );
    const touchStartX = useRef(null);
    const total = heroSlides.length;
    const paused = manualPaused;

    const goTo = useCallback((index) => {
        setCurrent(((index % total) + total) % total);
    }, [total]);

    const next = useCallback(() => goTo(current + 1), [current, goTo]);
    const prev = useCallback(() => goTo(current - 1), [current, goTo]);

    useEffect(() => {
        if (paused) return undefined;
        const timer = setInterval(() => {
            setCurrent((value) => (value + 1) % total);
        }, 7000);
        return () => clearInterval(timer);
    }, [paused, total]);

    useEffect(() => {
        function handleKey(event) {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName) || event.target.isContentEditable) return;
            if (event.key === 'ArrowRight') next();
            if (event.key === 'ArrowLeft') prev();
        }
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [next, prev]);

    const slide = heroSlides[current];
    const english = lang === 'en' ? slide.en : null;
    const content = {
        eyebrow: english?.eyebrow ?? slide.eyebrow,
        title: english?.title ?? slide.title,
        subtitle: english?.subtitle ?? slide.subtitle,
        primaryLabel: english?.primary ?? slide.primary.label,
        secondaryLabel: english?.secondary ?? slide.secondary.label,
        latestLabel: english?.latestLabel ?? slide.latest.label,
        latestTitle: english?.latestTitle ?? slide.latest.title,
    };

    return (
        <section
            className="relative isolate min-h-[620px] overflow-hidden bg-primary-900 md:min-h-[700px] lg:min-h-[760px]"
            onTouchStart={(event) => {
                touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const delta = event.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(delta) > 50) {
                    if (delta < 0) next();
                    else prev();
                }
                touchStartX.current = null;
            }}
            aria-roledescription="carousel"
            aria-label={lang === 'en' ? 'FH USK Highlights' : 'Sorotan Fakultas Hukum Universitas Syiah Kuala'}
            role="region"
        >
            {/* Background slides */}
            {heroSlides.map((item, index) => (
                <div
                    key={item.image}
                    className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
                        index === current ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden={index !== current}
                >
                    <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        className={`h-full w-full object-cover ${index === current ? 'animate-kenburns' : ''}`}
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                </div>
            ))}

            {/* Overlays */}
            <div className="absolute inset-0 bg-hero-scrim" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary-900 via-primary-900/35 to-transparent" />

            {/* Decorative gold frame */}
            <div className="pointer-events-none absolute inset-x-4 top-4 bottom-24 hidden rounded-[2rem] border border-gold-400/20 md:block" />

            {/* Side arrows */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/60 bg-primary-900/50 text-gold-100 backdrop-blur-sm transition-all hover:border-gold-300 hover:bg-gold-500 hover:text-primary-900 md:flex"
                aria-label={lang === 'en' ? 'Previous slide' : 'Slide sebelumnya'}
            >
                <ArrowLeftIcon />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/60 bg-primary-900/50 text-gold-100 backdrop-blur-sm transition-all hover:border-gold-300 hover:bg-gold-500 hover:text-primary-900 md:flex"
                aria-label={lang === 'en' ? 'Next slide' : 'Slide berikutnya'}
            >
                <ArrowRightIcon />
            </button>

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col items-center justify-center px-4 pb-28 pt-16 text-center max-md:-translate-y-[10px] md:min-h-[700px] lg:min-h-[760px]">
                <div key={current} className="animate-fade-up">
                    <div className="mb-5 flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-gold-400/70" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-gold-300 md:text-xs">
                            {content.eyebrow}
                        </span>
                        <span className="h-px w-10 bg-gold-400/70" />
                    </div>

                    <h1 className="font-display mx-auto max-w-5xl text-3xl font-bold leading-[1.14] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.8)] sm:text-4xl md:text-6xl lg:text-7xl">
                        {content.title}
                    </h1>

                    <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-rose-50/90 sm:mt-5 sm:text-sm md:mt-6 md:text-lg">
                        {content.subtitle}
                    </p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link
                            href={slide.primary.href}
                            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-7 py-3.5 text-sm font-extrabold text-primary-900 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_-12px_rgba(212,175,55,0.7)]"
                        >
                            {content.primaryLabel}
                            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                        <Link
                            href={slide.secondary.href}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/65 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-gold-300 hover:bg-white/15 hover:text-gold-200"
                        >
                            {content.secondaryLabel}
                        </Link>
                    </div>
                </div>

                {/* FMIPA-style latest news pill */}
                <Link
                    href={slide.latest.href}
                    className="group absolute bottom-8 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 items-center gap-3 rounded-full border border-gold-400/40 bg-primary-900/80 px-4 py-2.5 text-left backdrop-blur-md transition-all hover:border-gold-300 hover:bg-primary-800/90 md:px-5"
                >
                    <span className="shrink-0 rounded-full bg-gold-gradient px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.18em] text-primary-900 md:text-[10px]">
                        {content.latestLabel}
                    </span>
                    <span className="line-clamp-2 min-w-0 flex-1 text-[11px] font-medium leading-snug text-rose-50/90 sm:line-clamp-1 md:text-xs">
                        {content.latestTitle}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-gold-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
            </div>

            {/* Slide counter + dots */}
            <div className="absolute bottom-24 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 md:bottom-28">
                <span className="font-display text-sm font-bold text-gold-300">
                    {String(current + 1).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2">
                    {heroSlides.map((item, index) => (
                        <button
                            key={item.image}
                            onClick={() => goTo(index)}
                            aria-label={`Slide ${index + 1}: ${lang === 'en' ? item.en?.title ?? item.title : item.title}`}
                            aria-current={index === current}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                index === current ? 'w-10 bg-gold-400' : 'w-5 bg-white/50 hover:bg-white/75'
                            }`}
                        />
                    ))}
                </div>
                <span className="font-display text-sm font-bold text-white/40">
                    {String(total).padStart(2, '0')}
                </span>
            </div>

            {/* Pause / play control */}
            <button
                onClick={() => setManualPaused((value) => !value)}
                className="absolute bottom-24 right-4 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-gold-400/60 bg-primary-900/60 text-gold-100 backdrop-blur-sm transition-colors hover:bg-gold-500 hover:text-primary-900 md:bottom-28 md:flex"
                aria-label={manualPaused ? (lang === 'en' ? 'Resume slideshow' : 'Lanjutkan slideshow') : (lang === 'en' ? 'Pause slideshow' : 'Jeda slideshow')}
                aria-pressed={manualPaused}
            >
                {manualPaused ? (
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                ) : (
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                    </svg>
                )}
            </button>

            <span className="sr-only" aria-live="polite">
                {lang === 'en' ? `Slide ${current + 1} of ${total}: ${content.title}` : `Slide ${current + 1} dari ${total}: ${content.title}`}
            </span>
        </section>
    );
}
