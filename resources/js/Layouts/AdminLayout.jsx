import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import LanguageToggle from '../Components/LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';

const navGroups = [
    {
        title: { id: 'Utama', en: 'Main' },
        items: [
            { label: { id: 'Dashboard', en: 'Dashboard' }, href: '/admin/dashboard', icon: 'home' },
        ],
    },
    {
        title: { id: 'Profil & Akademik', en: 'Profile & Academic' },
        items: [
            { label: { id: 'Profil & Statistik', en: 'Profile & Stats' }, href: '/admin/profil', icon: 'building' },
            { label: { id: 'Akademik', en: 'Academic' }, href: '/admin/akademik', icon: 'calendar' },
            { label: { id: 'Bagian', en: 'Divisions' }, href: '/admin/bagian', icon: 'layers' },
        ],
    },
    {
        title: { id: 'Informasi & Kegiatan', en: 'Information & Events' },
        items: [
            { label: { id: 'Informasi / Berita', en: 'News & Info' }, href: '/admin/informasi', icon: 'newspaper' },
            { label: { id: 'Pengumuman', en: 'Announcements' }, href: '/admin/pengumuman', icon: 'megaphone' },
            { label: { id: 'Karya & Prestasi', en: 'Works & Achievements' }, href: '/admin/karya-prestasi', icon: 'trophy' },
        ],
    },
    {
        title: { id: 'Direktori & Layanan', en: 'Directory & Services' },
        items: [
            { label: { id: 'Direktori Dosen', en: 'Lecturers' }, href: '/admin/dosen', icon: 'users' },
            { label: { id: 'Dokumen', en: 'Documents' }, href: '/admin/dokumen', icon: 'file' },
            { label: { id: 'Pesan Kontak', en: 'Contact Messages' }, href: '/admin/pesan', icon: 'mail' },
        ],
    },
];

function NavIcon({ name }) {
    const cls = 'h-4 w-4 shrink-0';
    switch (name) {
        case 'home':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
        case 'building':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
        case 'calendar':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
        case 'layers':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>;
        case 'newspaper':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" /></svg>;
        case 'megaphone':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>;
        case 'trophy':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4m-5-9a5 5 0 0010 0V5H7v7zm-2-5H4a1 1 0 00-1 1v1a3 3 0 003 3h1m12-5h1a1 1 0 011 1v1a3 3 0 01-3 3h-1" /></svg>;
        case 'users':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
        case 'file':
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
        default:
            return <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
    }
}

export default function AdminLayout({ title, eyebrow, children }) {
    const { url, props } = usePage();
    const { t, lang } = useLanguage();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const user = props?.auth?.user;

    const handleLogout = () => {
        router.post('/admin/logout');
    };

    const SidebarContent = () => (
        <div className="flex h-full flex-col">
            <div className="border-b border-white/10 px-5 py-5">
                <Link href="/admin/dashboard" className="flex items-center gap-3">
                    <img src="/images/logo-fh-putih.png" alt="FH USK" className="h-10 w-auto" />
                </Link>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300">
                    {t('Panel Administrator', 'Administrator Panel')}
                </p>
            </div>

            <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                {navGroups.map((group) => (
                    <div key={group.title.id}>
                        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-rose-100/50">
                            {group.title[lang]}
                        </p>
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const active = url === item.href || url.startsWith(`${item.href}/`);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                                                active
                                                    ? 'bg-gold-500 text-primary-900 shadow-gold'
                                                    : 'text-rose-100/80 hover:bg-white/10 hover:text-gold-300'
                                            }`}
                                        >
                                            <NavIcon name={item.icon} />
                                            <span>{item.label[lang]}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="border-t border-white/10 p-4">
                <div className="rounded-xl border border-gold-500/25 bg-white/5 p-3">
                    <p className="truncate text-xs font-bold text-white">{user?.name || 'Administrator'}</p>
                    <p className="truncate text-[11px] text-rose-100/70">{user?.email || 'admin@law.usk.ac.id'}</p>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-3 w-full rounded-lg border border-gold-500/40 bg-white/5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-300 transition-colors hover:bg-gold-500 hover:text-primary-900"
                    >
                        {t('Keluar', 'Sign Out')}
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Head title={`${title} — Admin FH USK`} />

            <div className="flex min-h-screen bg-ivory text-gray-800">
                {/* Desktop Sidebar */}
                <aside className="relative hidden w-64 shrink-0 overflow-hidden bg-maroon-gradient text-white lg:block">
                    <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                    <div className="relative h-full">
                        <SidebarContent />
                    </div>
                </aside>

                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
                        <aside className="relative z-10 w-64 overflow-hidden bg-maroon-gradient text-white shadow-2xl">
                            <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                            <div className="relative h-full">
                                <SidebarContent />
                            </div>
                        </aside>
                    </div>
                )}

                {/* Main Workspace */}
                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-30 border-b border-gold-500/20 bg-white/90 backdrop-blur">
                        <div className="h-1 w-full bg-gold-gradient" />
                        <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSidebarOpen(true)}
                                    className="rounded-lg border border-gold-500/30 p-2 text-primary-800 lg:hidden"
                                    aria-label="Menu"
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                                <div>
                                    {eyebrow && (
                                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-700">
                                            {eyebrow}
                                        </p>
                                    )}
                                    <h1 className="font-display text-lg font-bold text-primary-900 sm:text-xl">{title}</h1>
                                </div>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <LanguageToggle />
                                <Link
                                    href="/"
                                    target="_blank"
                                    className="hidden items-center gap-1.5 rounded-xl border border-gold-500/35 bg-ivory px-3.5 py-2 text-xs font-bold text-primary-800 transition-colors hover:bg-gold-50 sm:inline-flex"
                                >
                                    {t('Lihat Situs', 'View Site')}
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
                </div>
            </div>
        </>
    );
}
