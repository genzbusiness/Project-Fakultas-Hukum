import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';

const navItems = [
    { label: 'Beranda', href: '/' },
    {
        label: 'Tentang',
        children: [
            { label: 'Sejarah', href: '/tentang/sejarah' },
            { label: 'Profil Pimpinan', href: '/tentang/profil-pimpinan' },
            { label: 'Struktur Organisasi', href: '/tentang/struktur-organisasi' },
            { label: 'Akreditasi', href: '/tentang/akreditasi' },
        ],
    },
    {
        label: 'Akademik',
        children: [
            { label: 'Jadwal Kuliah', href: '/akademik/jadwal-kuliah' },
            { label: 'Daftar Pembimbing', href: '/akademik/daftar-pembimbing' },
            { label: 'Seminar Proposal', href: '/akademik/seminar-proposal' },
            { label: 'Sidang Akhir', href: '/akademik/sidang-akhir' },
            { label: 'Kalender Akademik', href: '/akademik/kalender-akademik' },
        ],
    },
    {
        label: 'Departemen',
        children: [
            { label: 'Hukum Pidana', href: '/departemen/hukum-pidana' },
            { label: 'Hukum Perdata', href: '/departemen/hukum-perdata' },
            { label: 'Hukum Tata Negara', href: '/departemen/hukum-tata-negara' },
            { label: 'Hukum Internasional', href: '/departemen/hukum-internasional' },
            { label: 'Hukum Administrasi Negara', href: '/departemen/hukum-administrasi-negara' },
        ],
    },
    { label: 'Berita', href: '/berita' },
    { label: 'Direktori Dosen', href: '/direktori-dosen' },
    { label: 'Kelas Internasional', href: '/kelas-internasional' },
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

function GlobeIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
    );
}

function TwitterIcon() {
    return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function YoutubeIcon() {
    return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    );
}

function DesktopDropdown({ item, openDropdown, setOpenDropdown }) {
    const ref = useRef(null);
    const isOpen = openDropdown === item.label;

    useEffect(() => {
        function handleClickOutside(event) {
            if (ref.current && !ref.current.contains(event.target)) {
                setOpenDropdown(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [setOpenDropdown]);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-200 hover:text-[#d4a843] transition-colors duration-200"
            >
                {item.label}
                <ChevronDownIcon className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute left-0 top-full mt-1 w-56 rounded-lg bg-white shadow-xl border border-gray-100 py-2 z-50 animate-[fadeIn_0.15s_ease-out]">
                    {item.children.map((child) => (
                        <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-[#991b1b] transition-colors duration-150"
                            onClick={() => setOpenDropdown(null)}
                        >
                            {child.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

function MobileMenuItem({ item, openMobileDropdown, setOpenMobileDropdown, setMobileOpen }) {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openMobileDropdown === item.label;

    if (!hasChildren) {
        return (
            <Link
                href={item.href}
                className="block px-4 py-3 text-base font-medium text-gray-200 hover:text-[#d4a843] hover:bg-white/5 transition-colors duration-150"
                onClick={() => setMobileOpen(false)}
            >
                {item.label}
            </Link>
        );
    }

    return (
        <div>
            <button
                onClick={() => setOpenMobileDropdown(isOpen ? null : item.label)}
                className="flex items-center justify-between w-full px-4 py-3 text-base font-medium text-gray-200 hover:text-[#d4a843] hover:bg-white/5 transition-colors duration-150"
            >
                {item.label}
                <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="bg-white/5 border-l-2 border-[#d4a843] ml-4">
                    {item.children.map((child) => (
                        <Link
                            key={child.href}
                            href={child.href}
                            className="block px-6 py-2.5 text-sm text-gray-300 hover:text-[#d4a843] transition-colors duration-150"
                            onClick={() => setMobileOpen(false)}
                        >
                            {child.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function MainLayout({ children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const [lang, setLang] = useState('ID');

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 10);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    return (
        <div className="min-h-screen flex flex-col font-['Inter',sans-serif]">
            {/* Top Bar */}
            <div className="bg-[#450a0a] text-gray-300 text-xs py-1.5 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                    <span>Universitas Syiah Kuala — Banda Aceh, Indonesia</span>
                    <div className="flex items-center gap-4">
                        <a href="mailto:fh@usk.ac.id" className="hover:text-[#d4a843] transition-colors">fh@usk.ac.id</a>
                        <span>|</span>
                        <span>(0651) 7551111</span>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <nav
                className={`sticky top-0 z-50 bg-[#7f1d1d] border-b-2 border-[#d4a843]/40 transition-shadow duration-300 ${
                    scrolled ? 'shadow-lg shadow-black/20' : ''
                }`}
            >
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 shrink-0">
                            <div className="w-10 h-10 rounded-full bg-[#d4a843] flex items-center justify-center">
                                <span className="text-[#450a0a] font-bold text-sm">FH</span>
                            </div>
                            <div className="hidden sm:block">
                                <div className="text-white font-bold text-sm leading-tight">Fakultas Hukum</div>
                                <div className="text-gray-300 text-xs leading-tight">Universitas Syiah Kuala</div>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center">
                            {navItems.map((item) =>
                                item.children ? (
                                    <DesktopDropdown
                                        key={item.label}
                                        item={item}
                                        openDropdown={openDropdown}
                                        setOpenDropdown={setOpenDropdown}
                                    />
                                ) : (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="px-3 py-2 text-sm font-medium text-gray-200 hover:text-[#d4a843] transition-colors duration-200"
                                    >
                                        {item.label}
                                    </Link>
                                )
                            )}
                        </div>

                        {/* Right Section */}
                        <div className="flex items-center gap-2">
                            {/* Language Switcher */}
                            <button
                                onClick={() => setLang(lang === 'ID' ? 'EN' : 'ID')}
                                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-gray-200 hover:text-[#d4a843] hover:bg-white/10 transition-colors duration-200"
                            >
                                <GlobeIcon className="w-3.5 h-3.5" />
                                {lang}
                            </button>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="lg:hidden p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/10 transition-colors duration-200"
                                aria-label="Toggle menu"
                            >
                                <HamburgerIcon />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/50 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-[#7f1d1d] transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
                    mobileOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <div>
                        <div className="text-white font-bold text-sm">Fakultas Hukum</div>
                        <div className="text-gray-300 text-xs">Universitas Syiah Kuala</div>
                    </div>
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label="Close menu"
                    >
                        <CloseIcon />
                    </button>
                </div>
                <div className="py-2">
                    {navItems.map((item) => (
                        <MobileMenuItem
                            key={item.label}
                            item={item}
                            openMobileDropdown={openMobileDropdown}
                            setOpenMobileDropdown={setOpenMobileDropdown}
                            setMobileOpen={setMobileOpen}
                        />
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="bg-[#450a0a] text-gray-300 border-t-4 border-[#d4a843]">
                <div className="max-w-7xl mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Column 1: Tentang */}
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-[#d4a843] flex items-center justify-center shrink-0">
                                    <span className="text-[#450a0a] font-bold text-sm">FH</span>
                                </div>
                                <div>
                                    <div className="text-white font-bold text-sm leading-tight">Fakultas Hukum</div>
                                    <div className="text-gray-400 text-xs leading-tight">Universitas Syiah Kuala</div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Fakultas Hukum Universitas Syiah Kuala merupakan salah satu fakultas tertua di USK yang
                                berkomitmen menghasilkan lulusan yang unggul, berintegritas, dan berdaya saing global di
                                bidang hukum.
                            </p>
                        </div>

                        {/* Column 2: Link Cepat */}
                        <div>
                            <h3 className="text-white font-semibold text-sm mb-4">Link Cepat</h3>
                            <ul className="space-y-2.5">
                                {[
                                    { label: 'Pendaftaran Mahasiswa Baru', href: '/pendaftaran' },
                                    { label: 'Sistem Informasi Akademik', href: '/sia' },
                                    { label: 'Perpustakaan Digital', href: '/perpustakaan' },
                                    { label: 'Jurnal Ilmiah', href: '/jurnal' },
                                    { label: 'Penelitian & Pengabdian', href: '/penelitian' },
                                    { label: 'Kerja Sama', href: '/kerja-sama' },
                                ].map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-[#d4a843] transition-colors duration-200 flex items-center gap-2"
                                        >
                                            <ChevronRightIcon className="w-3 h-3 shrink-0" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Kontak */}
                        <div>
                            <h3 className="text-white font-semibold text-sm mb-4">Kontak</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3 text-sm text-gray-400">
                                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#d4a843]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>Jl. Putroe Phang No. 1, Darussalam, Banda Aceh 23111, Aceh, Indonesia</span>
                                </li>
                                <li className="flex items-center gap-3 text-sm text-gray-400">
                                    <svg className="w-4 h-4 shrink-0 text-[#d4a843]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span>(0651) 7551111</span>
                                </li>
                                <li className="flex items-center gap-3 text-sm text-gray-400">
                                    <svg className="w-4 h-4 shrink-0 text-[#d4a843]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>fh@usk.ac.id</span>
                                </li>
                            </ul>
                        </div>

                        {/* Column 4: Media Sosial */}
                        <div>
                            <h3 className="text-white font-semibold text-sm mb-4">Media Sosial</h3>
                            <p className="text-sm text-gray-400 mb-4">
                                Ikuti kami di media sosial untuk informasi terbaru seputar kegiatan dan berita Fakultas Hukum USK.
                            </p>
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#d4a843] hover:text-[#450a0a] transition-all duration-200"
                                    aria-label="Facebook"
                                >
                                    <FacebookIcon />
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#d4a843] hover:text-[#450a0a] transition-all duration-200"
                                    aria-label="Instagram"
                                >
                                    <InstagramIcon />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#d4a843] hover:text-[#450a0a] transition-all duration-200"
                                    aria-label="Twitter"
                                >
                                    <TwitterIcon />
                                </a>
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#d4a843] hover:text-[#450a0a] transition-all duration-200"
                                    aria-label="YouTube"
                                >
                                    <YoutubeIcon />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <p className="text-xs text-gray-500">
                            &copy; {new Date().getFullYear()} Fakultas Hukum Universitas Syiah Kuala. Hak Cipta Dilindungi.
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                            <Link href="/kebijakan-privasi" className="hover:text-gray-300 transition-colors">
                                Kebijakan Privasi
                            </Link>
                            <Link href="/syarat-ketentuan" className="hover:text-gray-300 transition-colors">
                                Syarat & Ketentuan
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
