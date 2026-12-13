import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import TestimoniCard from '../Components/TestimoniCard';
import { achievements, alumni } from '../data/fhUsk';

export default function KaryaPrestasi() {
    const breadcrumbItems = [{ label: 'Karya & Prestasi', href: '/karya-prestasi' }];
    const [tab, setTab] = useState('Semua');

    const categories = useMemo(() => ['Semua', ...new Set(achievements.map((item) => item.category))], []);
    const filtered = achievements.filter((item) => tab === 'Semua' || item.category === tab);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Rekam Jejak</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Karya & Prestasi FH USK</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Raihan penghargaan, prestasi mahasiswa, capaian akademik, dan kontribusi dosen Fakultas Hukum
                        Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Dokumentasi"
                        title="Prestasi & Capaian Terbaru"
                        subtitle="Kumpulan capaian sivitas akademika FH USK di tingkat nasional dan internasional."
                    />

                    <div className="mb-8 flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setTab(category)}
                                className={`rounded-xl px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                                    tab === category
                                        ? 'bg-primary-700 text-gold-100 shadow-sm'
                                        : 'bg-white text-gray-600 hover:bg-gold-50 hover:text-primary-700'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((item) => (
                            <div key={item.title} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl">
                                {item.image ? (
                                    <div className="relative h-44 overflow-hidden">
                                        <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
                                        <span className="absolute left-3 top-3 rounded-full bg-gold-gradient px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                            {item.category}
                                        </span>
                                    </div>
                                ) : (
                                    <div className="relative flex h-32 items-center justify-center bg-maroon-gradient">
                                        <svg className="h-12 w-12 text-gold-500/40" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span className="absolute left-3 top-3 rounded-full bg-gold-gradient px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                            {item.category}
                                        </span>
                                    </div>
                                )}
                                <div className="flex flex-1 flex-col p-5">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-gold-700">{item.date}</p>
                                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-primary-900">{item.title}</h3>
                                    <p className="mt-2 text-[11px] font-semibold text-primary-700">Peraih: {item.winner}</p>
                                    <p className="mt-2 flex-1 text-xs leading-relaxed text-gray-600">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Jejaring Alumni"
                        title="Alumni FH USK"
                        subtitle="Kiprah lulusan FH USK di lembaga peradilan, advokasi, pemerintahan, dan dunia akademik."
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
                        <Link href="/berita" className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary-700 transition-colors hover:bg-gold-50">
                            Lihat Berita Alumni
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
