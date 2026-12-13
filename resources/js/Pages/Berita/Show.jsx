import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import NewsCard from '../../Components/NewsCard';
import { news, academicCalendar, faculty } from '../../data/fhUsk';

function getDateParts(date) {
    const rangeMatch = date.match(/^(\d+)[–-](\d+)\s+([A-Za-z]+)/);
    if (rangeMatch) return { day: rangeMatch[1], month: rangeMatch[3] };
    const [day, month] = date.split(' ');
    return { day, month };
}

export default function BeritaShow({ slug = news[0].slug }) {
    const article = news.find((item) => item.slug === slug) || news[0];
    const related = news.filter((item) => item.slug !== article.slug).slice(0, 3);

    const breadcrumbItems = [
        { label: 'Berita', href: '/berita' },
        { label: article.title, href: '#' },
    ];

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareLinks = {
        WhatsApp: `https://wa.me/?text=${encodeURIComponent(`${article.title} ${shareUrl}`)}`,
        Facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        X: `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`,
    };

    const agendaItems = [
        ...academicCalendar.filter((item) => item.status === 'Mendatang'),
        ...academicCalendar.filter((item) => item.status === 'Berlangsung'),
    ].slice(0, 4);

    return (
        <MainLayout title={article.title}>
            <Breadcrumb items={breadcrumbItems} />

            <section className="bg-ivory py-12 md:py-16">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <article className="lg:col-span-8">
                            <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                                <div className="relative h-72 overflow-hidden md:h-96">
                                    <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-primary-900/10 to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <span className="rounded-full bg-gold-gradient px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                            {article.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 md:p-10">
                                    <h1 className="font-display text-2xl font-bold leading-tight text-primary-900 md:text-4xl">
                                        {article.title}
                                    </h1>
                                    <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-gold-500/15 pb-5 text-[11px] text-gray-500">
                                        <span className="font-semibold text-primary-700">{article.author}</span>
                                        <span className="h-3 w-px bg-gold-500/30" />
                                        <span>{article.date}</span>
                                        <span className="h-3 w-px bg-gold-500/30" />
                                        <span>FH USK · Banda Aceh</span>
                                    </div>

                                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-700 md:text-[15px]">
                                        {article.content.map((paragraph, index) => (
                                            <p key={index} className="text-justify">
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>

                                    <div className="mt-8 rounded-xl border border-gold-500/20 bg-ivory p-5">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Sumber</p>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-600">
                                            Publikasi resmi Fakultas Hukum Universitas Syiah Kuala. Artikel ini dihimpun
                                            dari kanal berita FH USK dan disajikan kembali untuk portal fakultas.
                                        </p>
                                    </div>

                                    <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-gold-500/20 bg-white p-5 sm:flex-row sm:items-center">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">Bagikan Artikel</span>
                                        <div className="flex gap-2">
                                            {['WhatsApp', 'Facebook', 'X'].map((platform) => (
                                                <a
                                                    key={platform}
                                                    href={shareLinks[platform]}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="rounded-lg border border-gold-500/30 px-3 py-2 text-[10px] font-bold text-primary-700 transition-colors hover:bg-gold-50"
                                                >
                                                    {platform}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link href="/berita" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7 7-7M3 12h18" />
                                    </svg>
                                    Kembali ke Semua Berita
                                </Link>
                            </div>
                        </article>

                        <aside className="space-y-6 lg:col-span-4">
                            <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                                <h3 className="font-display text-lg font-bold text-primary-900">Berita Lainnya</h3>
                                <div className="mt-4 space-y-4">
                                    {related.map((item) => (
                                        <Link key={item.slug} href={`/berita/${item.slug}`} className="group flex gap-3">
                                            <img src={item.image} alt={item.title} className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                                            <div className="min-w-0">
                                                <p className="text-[9px] font-bold uppercase tracking-wider text-gold-700">{item.category}</p>
                                                <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-gray-800 transition-colors group-hover:text-primary-700">
                                                    {item.title}
                                                </p>
                                                <p className="mt-1 text-[10px] text-gray-500">{item.date}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl bg-maroon-gradient p-6 text-white shadow-maroon">
                                <h3 className="font-display text-lg font-bold text-gold-300">Tautan Cepat</h3>
                                <div className="mt-4 space-y-2">
                                    {[
                                        { label: 'Direktori Dosen', href: '/direktori-dosen' },
                                        { label: 'Program Studi', href: '/departemen' },
                                        { label: 'Kalender Akademik', href: '/akademik/kalender-akademik' },
                                        { label: 'Kontak Fakultas', href: '/kontak' },
                                    ].map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="flex items-center justify-between rounded-lg border border-gold-500/20 bg-white/5 px-3 py-2.5 text-[11px] font-semibold transition-colors hover:border-gold-400/50 hover:bg-gold-500 hover:text-primary-900"
                                        >
                                            {link.label}
                                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                                <h3 className="font-display text-lg font-bold text-primary-900">Agenda Akademik</h3>
                                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                                    Semester Gasal 2026/2027
                                </p>
                                <div className="mt-4 space-y-3">
                                    {agendaItems.map((item) => {
                                        const { day, month } = getDateParts(item.date);
                                        return (
                                        <div key={`${item.date}-${item.title}`} className="flex gap-3 border-b border-gold-500/10 pb-3 last:border-0 last:pb-0">
                                            <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-primary-50 font-display font-bold leading-none text-primary-700">
                                                <span className="text-sm">{day}</span>
                                                <span className="mt-0.5 text-[8px] uppercase tracking-wide">{month?.slice(0, 3)}</span>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-semibold leading-snug text-gray-800">{item.title}</p>
                                                <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                                                    item.status === 'Selesai'
                                                        ? 'bg-gray-100 text-gray-600'
                                                        : item.status === 'Berlangsung'
                                                          ? 'bg-primary-50 text-primary-700'
                                                          : 'bg-gold-50 text-gold-800'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                        </div>
                                        );
                                    })}
                                </div>
                                <Link
                                    href="/akademik/kalender-akademik"
                                    className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700"
                                >
                                    Lihat Kalender Lengkap
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="rounded-2xl border border-gold-500/25 bg-primary-50 p-6">
                                <h3 className="font-display text-lg font-bold text-primary-900">Butuh Informasi?</h3>
                                <p className="mt-2 text-[11px] leading-relaxed text-gray-600">
                                    Hubungi bagian akademik dan kemahasiswaan FH USK untuk pertanyaan seputar perkuliahan,
                                    yudisium, dan layanan fakultas.
                                </p>
                                <div className="mt-4 space-y-2 text-[11px]">
                                    <a href={`mailto:${faculty.email}`} className="flex items-center gap-2 font-semibold text-primary-700 hover:text-gold-700">
                                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                                        {faculty.email}
                                    </a>
                                    <a href={`tel:${faculty.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-2 font-semibold text-primary-700 hover:text-gold-700">
                                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                                        {faculty.phone}
                                    </a>
                                </div>
                                <Link
                                    href="/kontak"
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-200 transition-colors hover:bg-primary-800"
                                >
                                    Hubungi Fakultas
                                </Link>
                            </div>
                        </aside>
                    </div>

                    <div className="mt-16">
                        <h3 className="font-display mb-6 text-2xl font-bold text-primary-900">Berita Terkait</h3>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {related.map((item) => (
                                <NewsCard
                                    key={item.id}
                                    title={item.title}
                                    excerpt={item.excerpt}
                                    date={item.date}
                                    category={item.category}
                                    slug={item.slug}
                                    image={item.image}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
