import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import NewsCard from '../../Components/NewsCard';
import SearchBar from '../../Components/SearchBar';
import { news } from '../../data/fhUsk';

export default function BeritaIndex() {
    const breadcrumbItems = [{ label: 'Berita', href: '/berita' }];
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = useMemo(() => ['Semua', ...new Set(news.map((item) => item.category))], []);
    const featured = news[0];

    const filtered = news.filter((item) => {
        const matchCategory = activeCategory === 'Semua' || item.category === activeCategory;
        const query = searchQuery.toLowerCase();
        const matchSearch = item.title.toLowerCase().includes(query) || item.excerpt.toLowerCase().includes(query);
        return matchCategory && matchSearch;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Warta Kampus</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Berita & Kegiatan FH USK</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Kabar terbaru seputar akademik, prestasi, kemahasiswaan, kerja sama, dan internasionalisasi
                        Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    {/* Featured */}
                    <Link
                        href={`/berita/${featured.slug}`}
                        className="group mb-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm transition-all hover:border-gold-500/50 hover:shadow-xl lg:grid-cols-12"
                    >
                        <div className="relative h-64 overflow-hidden lg:col-span-6 lg:h-auto">
                            <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
                            <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                Berita Utama
                            </span>
                        </div>
                        <div className="flex flex-col justify-center p-7 lg:col-span-6 md:p-10">
                            <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                                <span className="rounded-full bg-primary-700 px-2.5 py-1 text-gold-100">{featured.category}</span>
                                <span className="text-gray-500">{featured.date}</span>
                            </div>
                            <h2 className="font-display text-2xl font-bold leading-tight text-primary-900 transition-colors group-hover:text-primary-700 md:text-3xl">
                                {featured.title}
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-gray-600">{featured.excerpt}</p>
                            <div className="mt-5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-700">
                                Baca Selengkapnya
                                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </Link>

                    <SectionTitle
                        eyebrow="Arsip Berita"
                        title="Semua Warta & Artikel"
                        subtitle="Telusuri berita berdasarkan kategori atau kata kunci."
                    />

                    <div className="mb-10 rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`rounded-xl px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                                        activeCategory === category
                                            ? 'bg-primary-700 text-gold-100 shadow-sm'
                                            : 'bg-ivory text-gray-600 hover:bg-gold-50 hover:text-primary-700'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                        <SearchBar
                            placeholder="Cari judul berita atau artikel..."
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                    </div>

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filtered.map((item) => (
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
                    ) : (
                        <div className="rounded-2xl border border-gold-500/20 bg-white py-16 text-center">
                            <p className="text-sm font-medium text-gray-500">Tidak ada berita yang sesuai dengan pencarian Anda.</p>
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}
