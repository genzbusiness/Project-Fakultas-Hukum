import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import HeroSlider from '../Components/HeroSlider';
import NewsCard from '../Components/NewsCard';
import SectionTitle from '../Components/SectionTitle';
import StatsCounter from '../Components/StatsCounter';
import TestimoniCard from '../Components/TestimoniCard';
import { useLanguage } from '../i18n/LanguageContext';
import {
    achievements,
    alumni,
    announcements,
    departments,
    facilities,
    faculty,
    journals,
    leadership,
    news,
    programs,
    stats,
} from '../data/fhUsk';

function ArrowIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
    );
}

function CheckIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
}

export default function Beranda() {
    const { t } = useLanguage();
    const featuredNews = news.slice(0, 4);
    const latestAnnouncements = announcements.slice(0, 4);

    return (
        <MainLayout>
            <HeroSlider />

            {/* Info strip */}
            <section className="relative z-20 -mt-1 overflow-hidden border-b border-gold-500/20 bg-gold-gradient">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-3 text-primary-900 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 shrink-0 rounded-full bg-primary-800 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-gold-200">
                            {t('Pengumuman', 'Announcement')}
                        </span>
                        <p className="text-xs font-semibold leading-relaxed md:text-sm">{latestAnnouncements[0]?.title}</p>
                    </div>
                    <Link
                        href="/pengumuman"
                        className="flex shrink-0 items-center gap-1.5 self-start text-[11px] font-extrabold uppercase tracking-wider transition-opacity hover:opacity-70 sm:self-auto"
                    >
                        {t('Lihat Semua', 'View All')}
                        <ArrowIcon className="h-3.5 w-3.5" />
                    </Link>
                </div>
            </section>

            {/* Sambutan Dekan */}
            <section className="relative overflow-hidden bg-ivory py-16 md:py-24">
                <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full border border-gold-500/10" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <div className="relative mx-auto max-w-sm">
                                <div className="absolute -inset-3 rounded-[2rem] border border-gold-500/30" />
                                <div className="relative overflow-hidden rounded-[1.6rem] border-4 border-white bg-primary-800 shadow-2xl">
                                    <img
                                        src={leadership.dean.photo}
                                        alt={leadership.dean.name}
                                        className="h-[430px] w-full object-cover object-top"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-900 via-primary-900/70 to-transparent p-5 pt-16 text-white">
                                        <p className="font-display text-lg font-bold leading-tight">{leadership.dean.name}</p>
                                        <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-gold-300">
                                            {t(leadership.dean.position, 'Dean of the Faculty of Law')} · {leadership.dean.period}
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute -right-4 -top-5 rounded-2xl border-2 border-white bg-gold-gradient px-5 py-3 text-center text-primary-900 shadow-xl sm:-right-8">
                                    <span className="font-display block text-2xl font-black">65+</span>
                                    <span className="text-[9px] font-extrabold uppercase tracking-[0.16em]">{t('Tahun Mengabdi', 'Years of Service')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="mb-4 flex items-center gap-2">
                                <span className="h-px w-10 bg-gold-500" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary-600">
                                    {t('Sambutan Pimpinan', 'Leadership Message')}
                                </span>
                            </div>
                            <h2 className="font-display text-3xl font-bold leading-tight text-primary-900 md:text-4xl">
                                {t(
                                    'Menegakkan Keadilan, Membangun Peradaban Berwawasan Global',
                                    'Upholding Justice, Building a Globally Minded Civilization',
                                )}
                            </h2>
                            <p className="mt-6 text-sm leading-relaxed text-gray-600 md:text-base">
                                {t(
                                    'Selamat datang di portal resmi Fakultas Hukum Universitas Syiah Kuala. Sejak 2 September 1961, FH USK hadir sebagai rumah bagi para calon pemikir dan praktisi hukum yang berintegritas, kompeten, dan berdaya saing global.',
                                    'Welcome to the official portal of the Faculty of Law, Universitas Syiah Kuala. Since 2 September 1961, FH USK has been a home for future legal thinkers and practitioners who are integrity-driven, competent, and globally competitive.',
                                )}
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                                {t('Dengan semangat ', 'With the spirit of ')}
                                <strong className="text-primary-700">Lawpreneur</strong>
                                {t(
                                    ', kami mengintegrasikan pendidikan hukum berkualitas, riset yang berdampak, pengabdian kepada masyarakat, serta jejaring nasional dan internasional untuk menghasilkan lulusan yang siap menjawab tantangan hukum masa depan.',
                                    ', we integrate quality legal education, impactful research, community service, and national and international networks to produce graduates ready to address the legal challenges of the future.',
                                )}
                            </p>

                            <div className="mt-6 rounded-2xl border border-gold-500/25 bg-white p-5 shadow-sm">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">{t('Visi Fakultas', 'Faculty Vision')}</p>
                                <p className="mt-2 font-display text-lg font-semibold leading-snug text-primary-900">
                                    “
                                    {t(
                                        faculty.vision,
                                        'To become an innovative, independent, and excellent Lawpreneur Faculty at national and international levels.',
                                    )}
                                    ”
                                </p>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/tentang/profil-pimpinan"
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary-700 px-5 py-3 text-xs font-bold text-white shadow-maroon transition-all hover:-translate-y-0.5 hover:bg-primary-800"
                                >
                                    {t('Profil Pimpinan Lengkap', 'Full Leadership Profile')}
                                    <ArrowIcon className="h-4 w-4" />
                                </Link>
                                <Link
                                    href="/tentang/sejarah"
                                    className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 px-5 py-3 text-xs font-bold text-primary-700 transition-all hover:border-gold-500 hover:bg-gold-50"
                                >
                                    {t('Sejarah & Visi Misi', 'History & Vision')}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <StatsCounter stats={stats} />

            {/* Program Studi */}
            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <SectionTitle
                            eyebrow={t('Jenjang Pendidikan', 'Study Levels')}
                            title={t('Empat Program Studi, Satu Komitmen Keunggulan', 'Four Study Programs, One Commitment to Excellence')}
                            subtitle={t(
                                'FH USK menyelenggarakan pendidikan hukum dari jenjang sarjana hingga doktor dengan akreditasi yang diakui secara nasional.',
                                'FH USK offers legal education from undergraduate to doctoral level with nationally recognized accreditation.',
                            )}
                        />
                        <Link
                            href="/tentang/akreditasi"
                            className="hidden shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-700 transition-colors hover:text-gold-700 md:flex"
                        >
                            {t('Lihat Akreditasi', 'View Accreditation')}
                            <ArrowIcon className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {programs.map((program, index) => (
                            <div
                                key={program.name}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-ivory p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10"
                            >
                                <div className="mb-4 flex items-start justify-between">
                                    <span className="font-display text-4xl font-black text-gold-500/25 transition-colors group-hover:text-gold-500/50">
                                        0{index + 1}
                                    </span>
                                    <span
                                        className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider ${
                                            program.accreditation === 'Unggul'
                                                ? 'bg-gold-gradient text-primary-900'
                                                : 'bg-primary-700 text-gold-100'
                                        }`}
                                    >
                                        {t(program.accreditation, program.accreditationEn || program.accreditation)}
                                    </span>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">{program.level}</span>
                                <h3 className="mt-1 font-display text-xl font-bold leading-tight text-primary-900">{t(program.name, program.nameEn || program.name)}</h3>
                                <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-600">{t(program.description, program.descriptionEn || program.description)}</p>
                                <div className="mt-5 border-t border-gold-500/15 pt-4">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{t('Ketua Program Studi', 'Head of Study Program')}</p>
                                    <p className="mt-1 text-xs font-semibold text-gray-800">{program.head}</p>
                                    <p className="mt-1 text-[10px] text-gray-500">{t('Berlaku s.d.', 'Valid until')} {program.validUntil}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Departemen */}
            <section className="bg-ivory-dark/40 py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <SectionTitle
                            eyebrow={t('Bagian Keilmuan', 'Academic Sections')}
                            title={t('Enam Rumpun Kajian Hukum', 'Six Legal Study Clusters')}
                            subtitle={t(
                                'Pilar akademik FH USK yang menaungi kurikulum spesialisasi, riset dosen, dan laboratorium hukum aplikatif.',
                                "FH USK's academic pillars covering specialization curricula, faculty research, and applied law laboratories.",
                            )}
                        />
                        <Link
                            href="/departemen"
                            className="hidden shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-700 transition-colors hover:text-gold-700 md:flex"
                        >
                            {t('Semua Departemen', 'All Departments')}
                            <ArrowIcon className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {departments.map((dept, index) => (
                            <Link
                                key={dept.slug}
                                href={`/departemen/${dept.slug}`}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10"
                            >
                                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-gold-500/5 transition-transform duration-500 group-hover:scale-150" />
                                <div className="relative flex flex-1 flex-col">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-700 font-display text-lg font-bold text-gold-200">
                                            {index + 1}
                                        </div>
                                        <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary-700">
                                            {dept.lecturers} {t('Dosen', 'Lecturers')}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-primary-900">{dept.name}</h3>
                                    <p className="mt-1 text-[11px] font-semibold text-gold-700">{dept.head}</p>
                                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-gray-600">{dept.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {dept.focus.slice(0, 3).map((focus) => (
                                            <span key={focus} className="rounded-md bg-ivory-dark px-2 py-1 text-[9px] font-semibold text-gray-600">
                                                {focus}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-auto flex items-center gap-1.5 pt-5 text-[10px] font-bold uppercase tracking-wider text-primary-700 transition-colors group-hover:text-gold-700">
                                        {t('Buka Profil Departemen', 'Open Department Profile')}
                                        <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Berita & Pengumuman */}
            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <div className="mb-8 flex items-end justify-between gap-4">
                                <SectionTitle
                                    eyebrow={t('Warta Kampus', 'Campus News')}
                                    title={t('Berita & Kegiatan Terbaru', 'Latest News & Events')}
                                    subtitle={t(
                                        'Informasi terkini seputar akademik, prestasi, kemahasiswaan, dan kemitraan FH USK.',
                                        'Latest information on academics, achievements, student affairs, and FH USK partnerships.',
                                    )}
                                />
                                <Link
                                    href="/berita"
                                    className="hidden shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700 sm:flex"
                                >
                                    {t('Semua Berita', 'All News')}
                                    <ArrowIcon className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                {featuredNews.map((item) => (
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

                        <div className="space-y-8 lg:col-span-4">
                            <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-ivory shadow-sm">
                                <div className="flex items-center justify-between border-b border-gold-500/20 bg-gold-gradient px-5 py-4 text-primary-900">
                                    <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                        Pengumuman
                                    </h3>
                                    <Link href="/pengumuman" className="text-[10px] font-bold uppercase tracking-wider hover:underline">
                                        Semua
                                    </Link>
                                </div>
                                <div className="divide-y divide-gold-500/10">
                                    {latestAnnouncements.map((item) => (
                                        <Link key={item.id} href="/pengumuman" className="group block p-4 transition-colors hover:bg-gold-50/60">
                                            <div className="mb-1.5 flex items-center justify-between gap-2">
                                                <span className="rounded bg-primary-700 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold-100">
                                                    {item.category}
                                                </span>
                                                <span className="text-[10px] font-medium text-gray-500">{item.date}</span>
                                            </div>
                                            <p className="line-clamp-2 text-xs font-semibold leading-snug text-gray-800 transition-colors group-hover:text-primary-700">
                                                {item.title}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-2xl bg-primary-800 p-6 text-white shadow-maroon">
                                <h4 className="font-display text-lg font-bold text-gold-300">Layanan Cepat Akademik</h4>
                                <p className="mt-1 text-[11px] leading-relaxed text-rose-100/70">
                                    Akses cepat jadwal kuliah, bimbingan, seminar, dan sidang akhir.
                                </p>
                                <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] font-bold">
                                    {[
                                        { label: 'Jadwal Kuliah', href: '/akademik/jadwal-kuliah' },
                                        { label: 'Daftar Pembimbing', href: '/akademik/daftar-pembimbing' },
                                        { label: 'Seminar Proposal', href: '/akademik/seminar-proposal' },
                                        { label: 'Sidang Akhir', href: '/akademik/sidang-akhir' },
                                    ].map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="rounded-lg border border-gold-500/20 bg-white/5 px-2.5 py-2.5 text-center transition-colors hover:border-gold-400/50 hover:bg-gold-500 hover:text-primary-900"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alumni */}
            <section className="relative overflow-hidden bg-ivory-dark/50 py-16 md:py-24">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow={t('Jejaring Alumni', 'Alumni Network')}
                        title={t('Alumni FH USK di Panggung Nasional', 'FH USK Alumni on the National Stage')}
                        subtitle={t(
                            'Kiprah lulusan Fakultas Hukum USK di lembaga peradilan, pemerintahan, advokasi, dan dunia akademik.',
                            'The contributions of FH USK graduates in the judiciary, government, advocacy, and academia.',
                        )}
                        centered
                    />
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {alumni.map((item) => (
                            <TestimoniCard
                                key={item.name}
                                name={item.name}
                                role={item.role}
                                batch={item.batch}
                                desc={item.desc}
                                photo={item.photo}
                            />
                        ))}
                    </div>
                    <div className="mt-8 text-center">
                        <Link
                            href="/karya-prestasi"
                            className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary-700 transition-all hover:border-gold-500 hover:bg-gold-50"
                        >
                            {t('Lihat Karya & Prestasi', 'View Works & Achievements')}
                            <ArrowIcon className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Fasilitas & Jurnal */}
            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <SectionTitle
                                eyebrow={t('Sarana & Prasarana', 'Facilities & Infrastructure')}
                                title={t('Fasilitas Pendukung Pembelajaran Hukum', 'Facilities Supporting Legal Education')}
                                subtitle={t(
                                    'Lingkungan akademik yang lengkap untuk mendukung perkuliahan, praktik peradilan semu, riset, dan kegiatan ilmiah.',
                                    'A complete academic environment supporting lectures, moot court practice, research, and scholarly activities.',
                                )}
                            />
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {facilities.slice(0, 6).map((item, index) => (
                                    <div
                                        key={item.name}
                                        className="flex items-start gap-3 rounded-xl border border-gold-500/15 bg-ivory p-4 transition-colors hover:border-gold-500/40"
                                    >
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-[11px] font-bold text-gold-200">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-gray-900">{item.name}</h4>
                                            <p className="mt-1 text-[11px] leading-relaxed text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <SectionTitle
                                eyebrow={t('Publikasi Ilmiah', 'Scientific Publications')}
                                title={t('Jurnal Hukum FH USK', 'FH USK Law Journals')}
                                subtitle={t(
                                    'Ruang publikasi akademik yang terindeks SINTA dan terbuka bagi sivitas akademika.',
                                    'Academic publication outlets indexed by SINTA and open to the academic community.',
                                )}
                            />
                            <div className="space-y-4">
                                {journals.map((journal) => (
                                    <a
                                        key={journal.name}
                                        href={journal.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block rounded-2xl border border-gold-500/20 bg-ivory p-5 transition-all hover:border-gold-500/50 hover:shadow-lg"
                                    >
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-gold-gradient px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                                {journal.accreditation}
                                            </span>
                                            <ArrowIcon className="h-4 w-4 text-gold-500 transition-transform group-hover:translate-x-1" />
                                        </div>
                                        <h4 className="font-display text-lg font-bold text-primary-900">{journal.name}</h4>
                                        <p className="mt-1 text-[11px] leading-relaxed text-gray-600">{journal.desc}</p>
                                        <p className="mt-2 text-[10px] font-medium text-gray-500">
                                            ISSN {journal.issn} · e-ISSN {journal.eissn}
                                        </p>
                                    </a>
                                ))}
                            </div>

                            <div className="mt-6 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">{t('Prestasi Terbaru', 'Latest Achievement')}</p>
                                <h4 className="mt-2 text-sm font-bold text-primary-900">{achievements[0].title}</h4>
                                <p className="mt-1 text-[11px] leading-relaxed text-gray-600">{achievements[0].desc}</p>
                                <Link href="/karya-prestasi" className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700">
                                    {t('Selengkapnya', 'Learn More')}
                                    <ArrowIcon className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative overflow-hidden bg-maroon-gradient py-16 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-500/15" />
                <div className="relative mx-auto max-w-5xl px-4 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">{t('Penerimaan Mahasiswa Baru', 'New Student Admission')}</span>
                    <h2 className="font-display mx-auto mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                        {t(
                            'Siap Memulai Langkah Menjadi Praktisi Hukum Unggul?',
                            'Ready to Take the First Step Toward Becoming an Excellent Legal Practitioner?',
                        )}
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-rose-100/75">
                        {t(
                            'Bergabunglah bersama keluarga besar Fakultas Hukum Universitas Syiah Kuala. Tersedia jalur SNBP, SNBT, Mandiri USK, serta seleksi khusus Kelas Internasional.',
                            'Join the Faculty of Law, Universitas Syiah Kuala. Admission pathways include SNBP, SNBT, USK Independent, and a special International Class selection.',
                        )}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <a
                            href="https://pmb.usk.ac.id"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-7 py-3.5 text-sm font-extrabold text-primary-900 shadow-gold transition-all hover:-translate-y-0.5"
                        >
                            {t('Informasi PMB USK', 'USK Admission Info')}
                            <ArrowIcon className="h-4 w-4" />
                        </a>
                        <Link
                            href="/kontak"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-gold-300 hover:text-gold-200"
                        >
                            {t('Hubungi Bagian Akademik', 'Contact Academic Affairs')}
                        </Link>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-medium uppercase tracking-wider text-rose-100/75">
                        {[
                            { id: 'Akreditasi Unggul', en: 'Excellent Accreditation' },
                            { id: '65+ Tahun Pengabdian', en: '65+ Years of Service' },
                            { id: '4 Program Studi', en: '4 Study Programs' },
                            { id: 'Jejaring Internasional', en: 'International Network' },
                        ].map((item) => (
                            <span key={item.id} className="flex items-center gap-1.5">
                                <CheckIcon className="h-3.5 w-3.5 text-gold-400" />
                                {t(item.id, item.en)}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
