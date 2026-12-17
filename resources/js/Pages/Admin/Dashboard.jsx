import { Link, usePage } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { useLanguage } from '../../i18n/LanguageContext';
import {
    academicCalendar,
    achievements,
    announcements,
    departments,
    documents,
    lecturers,
    news,
    stats,
} from '../../data/fhUsk';

export default function AdminDashboard() {
    const { t } = useLanguage();
    const { props } = usePage();
    const user = props?.auth?.user;

    const moduleCards = [
        {
            title: t('Informasi / Berita', 'News & Information'),
            count: news.length,
            desc: t('Artikel berita, kegiatan, dan liputan fakultas.', 'Faculty news articles and events.'),
            href: '/admin/informasi',
        },
        {
            title: t('Pengumuman', 'Announcements'),
            count: announcements.length,
            desc: t('Edaran akademik, beasiswa, dan agenda penting.', 'Academic circulars, scholarships, and agendas.'),
            href: '/admin/pengumuman',
        },
        {
            title: t('Karya & Prestasi', 'Works & Achievements'),
            count: achievements.length,
            desc: t('Capaian mahasiswa, dosen, dan delegasi lomba.', 'Student, lecturer, and competition achievements.'),
            href: '/admin/karya-prestasi',
        },
        {
            title: t('Bagian Hukum', 'Law Divisions'),
            count: departments.length,
            desc: t('6 bagian keilmuan hukum di FH USK.', '6 legal divisions at FH USK.'),
            href: '/admin/bagian',
        },
        {
            title: t('Direktori Dosen', 'Lecturer Directory'),
            count: lecturers.length,
            desc: t('Data pengajar, NIP, jabatan, dan kepakaran.', 'Lecturer profiles, NIP, rank, and expertise.'),
            href: '/admin/dosen',
        },
        {
            title: t('Dokumen Unduhan', 'Downloadable Documents'),
            count: documents.length,
            desc: t('Pedoman akademik, SOP, dan formulir PDF.', 'Academic guides, SOPs, and PDF forms.'),
            href: '/admin/dokumen',
        },
        {
            title: t('Agenda Akademik', 'Academic Calendar'),
            count: academicCalendar.length,
            desc: t('Jadwal seminar, sidang, dan kalender semester.', 'Seminars, defenses, and semester calendar.'),
            href: '/admin/akademik',
        },
        {
            title: t('Pesan Kontak', 'Contact Messages'),
            count: 3,
            desc: t('Pertanyaan dan pengaduan dari formulir kontak.', 'Inquiries submitted via contact form.'),
            href: '/admin/pesan',
        },
    ];

    return (
        <AdminLayout
            eyebrow={t('Ringkasan Sistem', 'System Overview')}
            title={t('Dashboard Admin', 'Admin Dashboard')}
        >
            {/* Welcome Banner */}
            <div className="relative mb-8 overflow-hidden rounded-2xl bg-maroon-gradient p-6 text-white shadow-maroon sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-300">
                            {t('Selamat Datang', 'Welcome Back')}
                        </span>
                        <h2 className="font-display mt-1.5 text-2xl font-bold sm:text-3xl">
                            {user?.name || 'Administrator FH USK'}
                        </h2>
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-rose-100/80 sm:text-sm">
                            {t(
                                'Kelola seluruh konten portal resmi Fakultas Hukum Universitas Syiah Kuala secara terpusat—mulai dari profil, akademik, bagian, informasi, dosen, hingga dokumen.',
                                'Manage all content of the official Faculty of Law Universitas Syiah Kuala portal centrally—from profile, academics, divisions, news, lecturers, to documents.',
                            )}
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2.5">
                        <Link
                            href="/admin/informasi"
                            className="rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-primary-900 shadow-gold transition-colors hover:bg-gold-400"
                        >
                            {t('Kelola Informasi', 'Manage News')}
                        </Link>
                        <Link
                            href="/admin/profil"
                            className="rounded-xl border border-gold-500/40 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/15"
                        >
                            {t('Edit Profil & Angka', 'Edit Profile & Stats')}
                        </Link>
                    </div>
                </div>
            </div>

            {/* FH USK dalam Angka */}
            <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {stats.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-gold-500/25 bg-white p-5 shadow-sm"
                    >
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            {item.label}
                        </p>
                        <p className="font-display mt-2 text-3xl font-bold text-primary-900">
                            {item.number.toLocaleString('id-ID')}
                            {item.suffix || ''}
                        </p>
                    </div>
                ))}
            </div>

            {/* Module Cards */}
            <div className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-primary-900">
                        {t('Modul Konten Website', 'Website Content Modules')}
                    </h3>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {moduleCards.map((card) => (
                        <Link
                            key={card.href}
                            href={card.href}
                            className="group rounded-2xl border border-gold-500/25 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary-600/40 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-bold text-gold-700">
                                    {card.count} {t('Data', 'Items')}
                                </span>
                                <span className="text-xs font-bold text-primary-700 transition-transform group-hover:translate-x-0.5">
                                    &rarr;
                                </span>
                            </div>
                            <h4 className="font-display mt-3 text-base font-bold text-primary-900 group-hover:text-primary-700">
                                {card.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500">{card.desc}</p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent News & Announcements */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-display text-lg font-bold text-primary-900">
                            {t('Informasi Terbaru', 'Latest News')}
                        </h3>
                        <Link href="/admin/informasi" className="text-xs font-bold text-primary-700 hover:underline">
                            {t('Semua', 'View All')}
                        </Link>
                    </div>
                    <div className="divide-y divide-gold-500/15">
                        {news.slice(0, 4).map((item) => (
                            <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold-700">
                                    <span>{item.category}</span>
                                    <span>·</span>
                                    <span className="text-gray-400">{item.date}</span>
                                </div>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-gray-800">{item.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-display text-lg font-bold text-primary-900">
                            {t('Pengumuman Terbaru', 'Latest Announcements')}
                        </h3>
                        <Link href="/admin/pengumuman" className="text-xs font-bold text-primary-700 hover:underline">
                            {t('Semua', 'View All')}
                        </Link>
                    </div>
                    <div className="divide-y divide-gold-500/15">
                        {announcements.slice(0, 4).map((item) => (
                            <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary-700">
                                    <span>{item.category || 'Pengumuman'}</span>
                                    <span>·</span>
                                    <span className="text-gray-400">{item.date}</span>
                                </div>
                                <p className="mt-1 line-clamp-1 text-sm font-semibold text-gray-800">{item.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
