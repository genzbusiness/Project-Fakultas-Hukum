import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import LanguageToggle from '../../Components/LanguageToggle';
import { useLanguage } from '../../i18n/LanguageContext';

function EyeIcon({ open }) {
    if (open) {
        return (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.584 10.587a2 2 0 002.828 2.826M9.363 5.365A9.466 9.466 0 0112 5c4.478 0 8.268 2.943 9.543 7a9.97 9.97 0 01-1.563 3.029m-2.14 2.14A9.455 9.455 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 012.64-4.362" />
            </svg>
        );
    }

    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
    );
}

function ShieldIcon() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12l1.75 1.75L15 10" />
        </svg>
    );
}

function ArrowLeftIcon() {
    return (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
    );
}

export default function AdminLogin() {
    const { t } = useLanguage();
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post('/admin/login');
    };

    return (
        <>
            <Head title={`${t('Masuk Admin', 'Admin Login')} — Fakultas Hukum USK`} />

            <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-10 text-gray-800">
                {/* Background Gedung Fakultas Hukum USK */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat scale-105"
                    style={{ backgroundImage: "url('/images/fh-building.webp')" }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 bg-primary-900/75 backdrop-blur-[2px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 bg-hero-scrim opacity-80"
                />

                {/* Floating language toggle */}
                <div className="fixed right-4 top-4 z-20">
                    <LanguageToggle />
                </div>

                {/* Centered Login Card */}
                <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-gold-500/35 bg-white shadow-2xl shadow-black/40">
                    <div className="h-1.5 w-full bg-gold-gradient" />

                    <div className="grid grid-cols-1 md:grid-cols-12">
                        {/* Left branding panel */}
                        <div className="relative flex flex-col justify-between overflow-hidden bg-maroon-gradient p-8 text-white md:col-span-5 md:p-10">
                            <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                            <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border border-gold-500/20" />

                            <div className="relative">
                                <img
                                    src="/images/logo-fh-putih.png"
                                    alt="Logo Fakultas Hukum USK"
                                    className="h-12 w-auto"
                                />

                                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300">
                                    <ShieldIcon />
                                    {t('Portal Administrator', 'Administrator Portal')}
                                </div>

                                <h1 className="font-display mt-5 text-2xl font-bold leading-snug text-white sm:text-3xl">
                                    {t('Panel Pengelola Website FH USK', 'FH USK Website Management Panel')}
                                </h1>
                                <p className="mt-3 text-xs leading-relaxed text-rose-100/80 sm:text-sm">
                                    {t(
                                        'Masuk menggunakan akun administrator resmi untuk mengelola informasi, pengumuman, dokumen, dan data akademik Fakultas Hukum Universitas Syiah Kuala.',
                                        'Sign in with an official administrator account to manage news, announcements, documents, and academic data of the Faculty of Law, Universitas Syiah Kuala.',
                                    )}
                                </p>
                            </div>

                            <div className="relative mt-8 border-t border-white/15 pt-5 text-[11px] text-rose-100/70">
                                <p className="font-semibold text-gold-300">Fakultas Hukum Universitas Syiah Kuala</p>
                                <p className="mt-1">Darussalam, Banda Aceh · law.usk.ac.id</p>
                            </div>
                        </div>

                        {/* Right form panel */}
                        <div className="p-8 md:col-span-7 md:p-10">
                            <div className="mb-7">
                                <div className="mb-2 flex items-center gap-2">
                                    <span className="h-px w-8 bg-gold-500" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary-600">
                                        {t('Autentikasi', 'Authentication')}
                                    </span>
                                </div>
                                <h2 className="font-display text-2xl font-bold text-primary-900">
                                    {t('Masuk ke Dashboard Admin', 'Sign In to Admin Dashboard')}
                                </h2>
                                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                                    {t(
                                        'Masukkan email dan kata sandi Anda untuk melanjutkan.',
                                        'Enter your email and password to continue.',
                                    )}
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500"
                                    >
                                        {t('Alamat Email *', 'Email Address *')}
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        autoFocus
                                        value={data.email}
                                        onChange={(event) => setData('email', event.target.value)}
                                        placeholder="admin@law.usk.ac.id"
                                        className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                    />
                                    {errors.email && (
                                        <p className="mt-1.5 text-xs font-medium text-primary-600">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500"
                                    >
                                        {t('Kata Sandi *', 'Password *')}
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            autoComplete="current-password"
                                            value={data.password}
                                            onChange={(event) => setData('password', event.target.value)}
                                            placeholder="••••••••"
                                            className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            aria-label={showPassword ? t('Sembunyikan kata sandi', 'Hide password') : t('Tampilkan kata sandi', 'Show password')}
                                            className="absolute inset-y-0 right-0 flex items-center px-3.5 text-gray-400 transition-colors hover:text-primary-700"
                                        >
                                            <EyeIcon open={showPassword} />
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="mt-1.5 text-xs font-medium text-primary-600">{errors.password}</p>
                                    )}
                                </div>

                                <div className="flex items-center justify-between pt-1">
                                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-gray-600 select-none">
                                        <input
                                            type="checkbox"
                                            checked={data.remember}
                                            onChange={(event) => setData('remember', event.target.checked)}
                                            className="h-4 w-4 rounded border-gold-500/40 text-primary-700 focus:ring-primary-600/30"
                                        />
                                        {t('Ingat sesi saya', 'Remember me')}
                                    </label>
                                    <span className="text-[11px] text-gray-400">
                                        {t('Akses khusus administrator', 'Administrator access only')}
                                    </span>
                                </div>

                                <div className="space-y-3 pt-1">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full rounded-xl bg-primary-700 py-3.5 text-sm font-bold text-white shadow-maroon transition-all hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {processing ? t('Memproses...', 'Signing in...') : t('Masuk ke Admin', 'Sign In')}
                                    </button>

                                    <Link
                                        href="/"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold-500/35 bg-ivory py-3 text-xs font-bold uppercase tracking-wider text-primary-800 transition-all hover:border-primary-600/40 hover:bg-gold-50"
                                    >
                                        <ArrowLeftIcon />
                                        {t('Kembali ke Beranda', 'Back to Home')}
                                    </Link>
                                </div>
                            </form>

                            <p className="mt-6 text-center text-[11px] leading-relaxed text-gray-500">
                                {t('Mengalami kendala akses? Hubungi tim IT di', 'Having trouble signing in? Contact the IT team at')}{' '}
                                <a href="mailto:fh@usk.ac.id" className="font-semibold text-primary-700 hover:underline">
                                    fh@usk.ac.id
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 mt-6 text-center text-[11px] text-rose-100/75">
                    &copy; {new Date().getFullYear()} Fakultas Hukum Universitas Syiah Kuala. {t('Hak Cipta Dilindungi.', 'All Rights Reserved.')}
                </p>
            </div>
        </>
    );
}
