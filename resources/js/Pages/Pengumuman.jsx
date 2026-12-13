import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import { academicCalendar, announcements, faculty } from '../data/fhUsk';

export default function Pengumuman() {
    const breadcrumbItems = [{ label: 'Pengumuman', href: '/pengumuman' }];
    const [activeTab, setActiveTab] = useState('Semua');

    const categories = useMemo(() => ['Semua', ...new Set(announcements.map((item) => item.category))], []);
    const filtered = announcements.filter((item) => activeTab === 'Semua' || item.category === activeTab);
    const upcoming = academicCalendar.filter((item) => item.status !== 'Selesai').slice(0, 5);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Informasi Resmi</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Papan Pengumuman</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Pemberitahuan administratif, jadwal akademik, batas masa studi, dan surat edaran Dekanat
                        Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <SectionTitle
                                eyebrow="Edaran & Pemberitahuan"
                                title="Pengumuman Terbaru"
                                subtitle="Pastikan Anda membaca pengumuman hingga selesai dan memperhatikan tenggat waktu yang berlaku."
                            />

                            <div className="mb-6 flex flex-wrap gap-2">
                                {categories.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`rounded-xl px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                                            activeTab === tab
                                                ? 'bg-primary-700 text-gold-100 shadow-sm'
                                                : 'bg-white text-gray-600 hover:bg-gold-50 hover:text-primary-700'
                                        }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-4">
                                {filtered.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`rounded-2xl border p-6 transition-all ${
                                            item.category === 'Penting'
                                                ? 'border-gold-500/50 bg-gold-50'
                                                : 'border-gold-500/20 bg-white shadow-sm hover:border-gold-500/40'
                                        }`}
                                    >
                                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider ${
                                                        item.category === 'Penting'
                                                            ? 'bg-primary-700 text-gold-100'
                                                            : item.category === 'Akademik'
                                                              ? 'bg-gold-gradient text-primary-900'
                                                              : 'bg-ivory-dark text-gray-600'
                                                    }`}
                                                >
                                                    {item.category}
                                                </span>
                                                <span className="text-[10px] font-medium text-gray-500">{item.date}</span>
                                            </div>
                                            {item.link && (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-[10px] font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700"
                                                >
                                                    Tautan Resmi
                                                </a>
                                            )}
                                        </div>
                                        <h3 className="font-display text-lg font-bold leading-snug text-primary-900">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.summary}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <aside className="space-y-6 lg:col-span-4">
                            <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                                <h3 className="font-display text-lg font-bold text-primary-900">Agenda Akademik</h3>
                                <div className="mt-4 space-y-4">
                                    {upcoming.map((item) => (
                                        <div key={`${item.date}-${item.title}`} className="border-l-2 border-gold-500/40 pl-3">
                                            <p className="text-[9px] font-bold uppercase tracking-wider text-gold-700">{item.date}</p>
                                            <p className="mt-0.5 text-xs font-semibold leading-snug text-gray-800">{item.title}</p>
                                        </div>
                                    ))}
                                </div>
                                <Link
                                    href="/akademik/kalender-akademik"
                                    className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-gold-500/40 py-2.5 text-[10px] font-bold uppercase tracking-wider text-primary-700 transition-colors hover:bg-gold-50"
                                >
                                    Lihat Kalender Lengkap
                                </Link>
                            </div>

                            <div className="rounded-2xl bg-maroon-gradient p-6 text-white shadow-maroon">
                                <h3 className="font-display text-lg font-bold text-gold-300">Butuh Bantuan?</h3>
                                <p className="mt-2 text-xs leading-relaxed text-rose-100/75">
                                    Hubungi Subbag Akademik FH USK untuk informasi lebih lanjut mengenai pengumuman,
                                    KRS, cuti, dan layanan akademik.
                                </p>
                                <div className="mt-4 space-y-2 text-[11px] text-rose-100/80">
                                    <p>{faculty.phone}</p>
                                    <p>{faculty.email}</p>
                                </div>
                                <Link
                                    href="/kontak"
                                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-gold-gradient py-2.5 text-[10px] font-extrabold uppercase tracking-wider text-primary-900"
                                >
                                    Hubungi Kami
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
