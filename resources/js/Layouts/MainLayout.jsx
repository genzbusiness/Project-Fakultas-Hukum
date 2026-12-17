import { useEffect, useRef, useState } from 'react';
import { Link, Head, usePage } from '@inertiajs/react';
import { faculty } from '../data/fhUsk';
import LanguageToggle from '../Components/LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';

const navItems = [
    { label: 'Beranda', href: '/' },
    {
        label: 'Profil',
        children: [
            { label: 'Sejarah & Visi Misi', href: '/tentang/sejarah' },
            { label: 'Profil Pimpinan', href: '/tentang/profil-pimpinan' },
            { label: 'Struktur Organisasi', href: '/tentang/struktur-organisasi' },
            { label: 'Akreditasi', href: '/tentang/akreditasi' },
        ],
    },
    {
        label: 'Akademik',
        children: [
            { label: 'Seminar Proposal', href: '/akademik/seminar-proposal' },
            { label: 'Sidang Akhir', href: '/akademik/sidang-akhir' },
            { label: 'Kalender Akademik', href: '/akademik/kalender-akademik' },
        ],
    },
    {
        label: 'Bagian',
        children: [
            { label: 'Hukum Keperdataan', href: '/departemen/hukum-perdata' },
            { label: 'Hukum Pidana', href: '/departemen/hukum-pidana' },
            { label: 'Hukum Tata Negara', href: '/departemen/hukum-tata-negara' },
            { label: 'Hukum Administrasi Negara', href: '/departemen/hukum-administrasi-negara' },
            { label: 'Hukum Internasional', href: '/departemen/hukum-internasional' },
            { label: 'Hukum dan Masyarakat', href: '/departemen/hukum-dan-masyarakat' },
        ],
    },
    {
        label: 'Informasi',
        children: [
            { label: 'Informasi', href: '/berita' },
            { label: 'Pengumuman', href: '/pengumuman' },
            { label: 'Karya & Prestasi', href: '/karya-prestasi' },
        ],
    },
    { label: 'Dosen', href: '/direktori-dosen' },
    { label: 'Kelas Internasional', href: '/kelas-internasional' },
    { label: 'Dokumen', href: '/dokumen' },
    { label: 'Kontak', href: '/kontak' },
];

function ChevronDownIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
    );
}

function ChevronRightIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
    );
}

function HamburgerIcon({ className = 'w-6 h-6' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
    );
}

function CloseIcon({ className = 'w-6 h-6' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

function MapPinIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );
}

function PhoneIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
    );
}

function MailIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}

function GlobeIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
    );
}

function YoutubeIcon() {
    return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    );
}

const navTranslations = {
    en: {
        Beranda: 'Home',
        Profil: 'Profile',
        Akademik: 'Academic',
        Bagian: 'Divisions',
        Dokumen: 'Documents',
        'Informasi & Kegiatan': 'Information & Events',
        Informasi: 'Information',
        Berita: 'News',
        Pengumuman: 'Announcements',
        'Karya & Prestasi': 'Works & Achievements',
        Dosen: 'Lecturers',
        'Kelas Internasional': 'Intl. Class',
        Kontak: 'Contact',
        'Sejarah & Visi Misi': 'History & Vision',
        'Profil Pimpinan': 'Leadership Profile',
        'Struktur Organisasi': 'Organizational Structure',
        Akreditasi: 'Accreditation',
        'Jadwal Kuliah': 'Class Schedule',
        'Daftar Pembimbing': 'Thesis Advisors',
        'Seminar Proposal': 'Proposal Seminar',
        'Sidang Akhir': 'Final Defense',
        'Kalender Akademik': 'Academic Calendar',
        'Hukum Keperdataan': 'Civil Law',
        'Hukum Pidana': 'Criminal Law',
        'Hukum Tata Negara': 'Constitutional Law',
        'Hukum Administrasi Negara': 'Administrative Law',
        'Hukum Internasional': 'International Law',
        'Hukum dan Masyarakat': 'Law & Society',
        'Pusat Unduhan': 'Download Center',
    },
};

const pageTitles = {
    id: {
        '/': 'Beranda',
        '/tentang/sejarah': 'Sejarah & Visi Misi',
        '/tentang/profil-pimpinan': 'Profil Pimpinan',
        '/tentang/struktur-organisasi': 'Struktur Organisasi',
        '/tentang/akreditasi': 'Akreditasi',
        '/akademik/jadwal-kuliah': 'Jadwal Kuliah',
        '/akademik/daftar-pembimbing': 'Daftar Pembimbing',
        '/akademik/seminar-proposal': 'Seminar Proposal',
        '/akademik/sidang-akhir': 'Sidang Akhir',
        '/akademik/kalender-akademik': 'Kalender Akademik',
        '/departemen': 'Departemen',
        '/berita': 'Berita & Kegiatan',
        '/direktori-dosen': 'Direktori Dosen',
        '/kelas-internasional': 'Kelas Internasional',
        '/karya-prestasi': 'Karya & Prestasi',
        '/pengumuman': 'Pengumuman',
        '/dokumen': 'Dokumen',
        '/kontak': 'Kontak',
    },
    en: {
        '/': 'Home',
        '/tentang/sejarah': 'History & Vision',
        '/tentang/profil-pimpinan': 'Leadership Profile',
        '/tentang/struktur-organisasi': 'Organizational Structure',
        '/tentang/akreditasi': 'Accreditation',
        '/akademik/jadwal-kuliah': 'Class Schedule',
        '/akademik/daftar-pembimbing': 'Thesis Advisors',
        '/akademik/seminar-proposal': 'Proposal Seminar',
        '/akademik/sidang-akhir': 'Final Defense',
        '/akademik/kalender-akademik': 'Academic Calendar',
        '/departemen': 'Departments',
        '/berita': 'News & Events',
        '/direktori-dosen': 'Lecturer Directory',
        '/kelas-internasional': 'International Class',
        '/karya-prestasi': 'Works & Achievements',
        '/pengumuman': 'Announcements',
        '/dokumen': 'Documents',
        '/kontak': 'Contact',
    },
};

function isActive(url, href) {
    if (href === '/') return url === '/';
    return url === href || url.startsWith(`${href}/`);
}

function DesktopDropdown({ item, openDropdown, setOpenDropdown, currentUrl, translate }) {
    const ref = useRef(null);
    const isOpen = openDropdown === item.label;
    const active = item.children.some((child) => isActive(currentUrl, child.href));

    useEffect(() => {
        if (!isOpen) return undefined;

        function handleClickOutside(event) {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, setOpenDropdown]);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className={`group relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 xl:px-3 ${
                    active || isOpen ? 'text-gold-300' : 'text-rose-50/90 hover:text-gold-300'
                }`}
            >
                {translate(item.label)}
                <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gold-400 transition-all duration-200 ${
                        active || isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                />
            </button>
            {isOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-xl border border-gold-500/30 bg-ivory shadow-2xl shadow-primary-900/30">
                    <div className="h-1 w-full bg-gold-gradient" />
                    <div className="py-2">
                        {item.children.map((child) => (
                            <Link
                                key={child.href}
                                href={child.href}
                                className={`flex items-center justify-between px-4 py-2.5 text-[13px] font-medium transition-colors duration-150 ${
                                    isActive(currentUrl, child.href)
                                        ? 'bg-gold-50 text-primary-700'
                                        : 'text-gray-700 hover:bg-gold-50 hover:text-primary-700'
                                }`}
                                onClick={() => setOpenDropdown(null)}
                            >
                                {translate(child.label)}
                                <ChevronRightIcon className="w-3.5 h-3.5 text-gold-500" />
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function MobileMenuItem({ item, openMobileDropdown, setOpenMobileDropdown, setMobileOpen, currentUrl, translate }) {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openMobileDropdown === item.label;

    if (!hasChildren) {
        return (
            <Link
                href={item.href}
                className={`block border-l-2 px-4 py-3 text-sm font-semibold transition-colors duration-150 ${
                    isActive(currentUrl, item.href)
                        ? 'border-gold-400 bg-white/10 text-gold-300'
                        : 'border-transparent text-rose-50/90 hover:border-gold-400/60 hover:bg-white/5 hover:text-gold-300'
                }`}
                onClick={() => setMobileOpen(false)}
            >
                {translate(item.label)}
            </Link>
        );
    }

    return (
        <div>
            <button
                onClick={() => setOpenMobileDropdown(isOpen ? null : item.label)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between border-l-2 border-transparent px-4 py-3 text-sm font-semibold text-rose-50/90 transition-colors hover:border-gold-400/60 hover:bg-white/5 hover:text-gold-300"
            >
                {translate(item.label)}
                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="ml-3 border-l border-gold-500/40 bg-black/10">
                    {item.children.map((child) => (
                        <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-5 py-2.5 text-[13px] font-medium transition-colors ${
                                isActive(currentUrl, child.href)
                                    ? 'text-gold-300'
                                    : 'text-rose-100/80 hover:text-gold-300'
                            }`}
                            onClick={() => setMobileOpen(false)}
                        >
                            {translate(child.label)}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function MainLayout({ children, title }) {
    const { url } = usePage();
    const { lang, t } = useLanguage();
    const translateNav = (label) => (lang === 'en' ? navTranslations.en[label] || label : label);
    const pageTitle =
        title ||
        pageTitles[lang][url] ||
        (url.startsWith('/berita/')
            ? t('Berita & Kegiatan', 'News & Events')
            : url.startsWith('/departemen/')
              ? t('Departemen', 'Departments')
              : url.startsWith('/akademik/')
                ? t('Akademik', 'Academic')
                : 'Fakultas Hukum Universitas Syiah Kuala');

    useEffect(() => {
        if (lang !== 'en') return undefined;

        // Google Translate works on the initial HTML. Force a real browser
        // navigation for internal links so every Inertia page is translated
        // as well, instead of only the first page.
        const handleInternalLink = (event) => {
            const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!target) return;
            if (target.target === '_blank' || target.hasAttribute('download')) return;

            const href = target.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
                return;
            }

            const url = new URL(target.href, window.location.href);
            if (url.origin !== window.location.origin) return;

            event.preventDefault();
            event.stopPropagation();
            window.location.assign(url.href);
        };

        document.addEventListener('click', handleInternalLink, true);
        return () => document.removeEventListener('click', handleInternalLink, true);
    }, [lang]);

    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(
        () => typeof window !== 'undefined' && window.scrollY > 32,
    );
    const mobileCloseRef = useRef(null);
    const hamburgerRef = useRef(null);
    const wasMobileOpen = useRef(false);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 32);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    useEffect(() => {
        if (mobileOpen) {
            mobileCloseRef.current?.focus();
        } else if (wasMobileOpen.current) {
            hamburgerRef.current?.focus();
        }
        wasMobileOpen.current = mobileOpen;
    }, [mobileOpen]);

    useEffect(() => {
        setMobileOpen(false);
        setOpenDropdown(null);
    }, [url]);

    return (
        <>
            <Head>
                <title>{`${pageTitle} — FH USK`}</title>
            </Head>
            <div className="flex min-h-screen flex-col overflow-x-hidden bg-ivory font-sans">
            {/* Navbar */}
            <div className="relative z-50 h-[72px]">
                <nav
                    className={`fixed inset-x-0 top-0 z-50 border-b-2 border-gold-500/70 bg-primary-800 transition-shadow duration-300 ${
                        scrolled ? 'shadow-xl shadow-primary-900/30' : ''
                    }`}
                >
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-[70px] items-center justify-between gap-4">
                        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={t('Beranda FH USK', 'FH USK Home')}>
                            <img
                                src="/images/logo-fh-putih.png"
                                alt="Logo Fakultas Hukum Universitas Syiah Kuala"
                                className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="hidden h-9 w-px bg-gold-500/50 xl:block" />
                            <span className="hidden flex-col xl:flex">
                                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-300">{t('Portal Resmi', 'Official Portal')}</span>
                                <span className="text-[11px] font-medium text-rose-100/70">{t('Lawpreneur · Unggul', 'Lawpreneur · Excellent')}</span>
                            </span>
                        </Link>

                        <div className="hidden items-center lg:flex">
                            {navItems.map((item) =>
                                item.children ? (
                                    <DesktopDropdown
                                        key={item.label}
                                        item={item}
                                        openDropdown={openDropdown}
                                        setOpenDropdown={setOpenDropdown}
                                        currentUrl={url}
                                        translate={translateNav}
                                    />
                                ) : (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        aria-current={isActive(url, item.href) ? 'page' : undefined}
                                        className={`group relative whitespace-nowrap px-2.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 xl:px-3 ${
                                            isActive(url, item.href) ? 'text-gold-300' : 'text-rose-50/90 hover:text-gold-300'
                                        }`}
                                    >
                                        {translateNav(item.label)}
                                        <span
                                            className={`absolute bottom-0 left-2.5 right-2.5 h-0.5 rounded-full bg-gold-400 transition-all duration-200 xl:left-3 xl:right-3 ${
                                                isActive(url, item.href) ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                                            }`}
                                        />
                                    </Link>
                                )
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="hidden xl:inline-flex">
                                <LanguageToggle />
                            </span>
                            <span className="hidden lg:inline-flex xl:hidden">
                                <LanguageToggle compact />
                            </span>
                            <span className="lg:hidden">
                                <LanguageToggle compact />
                            </span>
                            <button
                                ref={hamburgerRef}
                                onClick={() => setMobileOpen(!mobileOpen)}
                                aria-expanded={mobileOpen}
                                aria-controls="mobile-menu"
                                className="rounded-lg p-2 text-rose-50 transition-colors hover:bg-white/10 hover:text-gold-300 lg:hidden"
                                aria-label={mobileOpen ? t('Tutup menu', 'Close menu') : t('Buka menu', 'Open menu')}
                            >
                                <HamburgerIcon />
                            </button>
                        </div>
                    </div>
                </div>
                </nav>
            </div>

            {/* Mobile overlay */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
            )}

            {/* Mobile drawer */}
            <div
                id="mobile-menu"
                aria-hidden={!mobileOpen}
                inert={!mobileOpen}
                className={`fixed right-0 top-0 z-50 h-full w-80 max-w-[86vw] transform overflow-y-auto border-l border-gold-500/40 bg-primary-800 transition-transform duration-300 ease-in-out lg:hidden ${
                    mobileOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between border-b border-white/10 p-4">
                    <img src="/images/logo-fh-putih.png" alt="Logo FH USK" className="h-10 w-auto" />
                    <button
                        ref={mobileCloseRef}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-md p-2 text-rose-100 transition-colors hover:bg-white/10 hover:text-gold-300"
                        aria-label={t('Tutup menu', 'Close menu')}
                    >
                        <CloseIcon />
                    </button>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-100/70">
                        {t('Bahasa', 'Language')}
                    </span>
                    <LanguageToggle />
                </div>
                <div className="py-2">
                    {navItems.map((item) => (
                        <MobileMenuItem
                            key={item.label}
                            item={item}
                            openMobileDropdown={openMobileDropdown}
                            setOpenMobileDropdown={setOpenMobileDropdown}
                            setMobileOpen={setMobileOpen}
                            currentUrl={url}
                            translate={translateNav}
                        />
                    ))}
                </div>
                <div className="border-t border-white/10 p-4">
                    <div className="space-y-2 text-[11px] text-rose-100/70">
                        <p className="flex items-start gap-2">
                            <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400" />
                            {faculty.address}
                        </p>
                        <p className="flex items-center gap-2">
                            <PhoneIcon className="h-3.5 w-3.5 text-gold-400" />
                            {faculty.phone}
                        </p>
                        <p className="flex items-center gap-2">
                            <MailIcon className="h-3.5 w-3.5 text-gold-400" />
                            {faculty.email}
                        </p>
                    </div>
                </div>
            </div>

            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="relative overflow-hidden border-t-4 border-gold-500 bg-primary-900 text-rose-100">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4 py-14">
                    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <img src="/images/logo-fh-putih.png" alt="Logo Fakultas Hukum USK" className="mb-5 h-14 w-auto" />
                            <p className="max-w-sm text-sm leading-relaxed text-rose-100/75">
                                {t(
                                    'Fakultas Hukum Universitas Syiah Kuala merupakan salah satu fakultas tertua di USK yang berkomitmen menghasilkan lulusan yang unggul, berintegritas, dan berdaya saing global di bidang hukum.',
                                    'The Faculty of Law of Universitas Syiah Kuala is one of the oldest faculties at USK, committed to producing excellent, integrity-driven, and globally competitive law graduates.',
                                )}
                            </p>
                            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-300">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
                                {t('Akreditasi S1: Unggul BAN-PT', 'S1 Accreditation: Excellent (BAN-PT)')}
                            </div>
                        </div>

                        <div className="lg:col-span-3">
                            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">{t('Profil & Akademik', 'Profile & Academic')}</h3>
                            <ul className="space-y-2.5">
                                {[
                                    { label: 'Sejarah & Visi Misi', href: '/tentang/sejarah' },
                                    { label: 'Profil Pimpinan', href: '/tentang/profil-pimpinan' },
                                    { label: 'Struktur Organisasi', href: '/tentang/struktur-organisasi' },
                                    { label: 'Akreditasi', href: '/tentang/akreditasi' },
                                    { label: 'Kalender Akademik', href: '/akademik/kalender-akademik' },
                                    { label: 'Pusat Unduhan', href: '/dokumen' },
                                ].map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group flex items-center gap-2 text-sm text-rose-100/70 transition-colors hover:text-gold-300"
                                        >
                                            <ChevronRightIcon className="h-3 w-3 shrink-0 text-gold-500 transition-transform group-hover:translate-x-0.5" />
                                            {translateNav(link.label)}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-2">
                            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">{t('Program Studi', 'Study Programs')}</h3>
                            <ul className="space-y-2.5 text-sm text-rose-100/70">
                                <li>{t('S1 Ilmu Hukum', 'Bachelor of Law')}</li>
                                <li>{t('S2 Magister Ilmu Hukum', 'Master of Law')}</li>
                                <li>{t('S2 Magister Kenotariatan', 'Master of Notary')}</li>
                                <li>{t('S3 Doktor Ilmu Hukum', 'Doctor of Law')}</li>
                                <li className="pt-1">
                                    <Link href="/kelas-internasional" className="text-gold-300 hover:underline">
                                        International Class
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="lg:col-span-3">
                            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-gold-300">{t('Kontak', 'Contact')}</h3>
                            <ul className="space-y-3.5 text-sm text-rose-100/70">
                                <li className="flex items-start gap-3">
                                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                                    <span>{faculty.address}</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <PhoneIcon className="h-4 w-4 shrink-0 text-gold-400" />
                                    <span>{faculty.phone}</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <MailIcon className="h-4 w-4 shrink-0 text-gold-400" />
                                    <a href={`mailto:${faculty.email}`} className="hover:text-gold-300">
                                        {faculty.email}
                                    </a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <GlobeIcon className="h-4 w-4 shrink-0 text-gold-400" />
                                    <a href={faculty.website} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                                        law.usk.ac.id
                                    </a>
                                </li>
                            </ul>
                            <div className="mt-5 flex items-center gap-2">
                                {[
                                    { label: 'Facebook', href: 'https://facebook.com', icon: <FacebookIcon /> },
                                    { label: 'Instagram', href: faculty.instagram, icon: <InstagramIcon /> },
                                    { label: 'YouTube', href: 'https://youtube.com', icon: <YoutubeIcon /> },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/30 bg-white/5 text-rose-100/80 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-primary-900"
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 sm:flex-row">
                        <p className="text-[11px] text-rose-100/65">
                            &copy; {new Date().getFullYear()} Fakultas Hukum Universitas Syiah Kuala. {t('Hak Cipta Dilindungi.', 'All Rights Reserved.')}
                        </p>
                        <div className="flex items-center gap-4 text-[11px] text-rose-100/65">
                            <Link href="/tentang/akreditasi" className="hover:text-gold-300">
                                {t('Akreditasi', 'Accreditation')}
                            </Link>
                            <span className="h-3 w-px bg-white/20" />
                            <Link href="/kontak" className="hover:text-gold-300">
                                {t('Kontak', 'Contact')}
                            </Link>
                            <span className="h-3 w-px bg-white/20" />
                            <a href={faculty.website} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                                law.usk.ac.id
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
            </div>
        </>
    );
}
