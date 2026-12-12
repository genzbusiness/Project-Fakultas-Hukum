import { useState } from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import NewsCard from '../../Components/NewsCard';
import SearchBar from '../../Components/SearchBar';

export default function BeritaIndex() {
    const breadcrumbItems = [
        { label: 'Warta & Berita', href: '/berita' },
    ];

    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['Semua', 'Akademik', 'Prestasi', 'Kelas Internasional', 'Kemahasiswaan', 'Penelitian'];

    const articles = [
        {
            id: 1,
            title: 'Fakultas Hukum USK Jalin Kerjasama Strategis dengan Mahkamah Konstitusi RI',
            slug: 'kerjasama-strategis-mahkamah-konstitusi-ri',
            excerpt: 'Kolaborasi peningkatan riset konstitusi, peradilan semu (moot court), dan kuliah umum berkala bagi mahasiswa FH USK bersama para Hakim Konstitusi.',
            date: '20 November 2026',
            category: 'Akademik',
            author: 'Humas FH USK',
        },
        {
            id: 2,
            title: 'Delegasi FH USK Raih Juara 1 National Moot Court Competition 2026',
            slug: 'delegasi-fh-usk-raih-juara-1-nmcc-2026',
            excerpt: 'Tim mahasiswa Fakultas Hukum Universitas Syiah Kuala berhasil menorehkan prestasi gemilang di tingkat nasional dengan menyabet berkas terbaik dan pemutus terbaik.',
            date: '15 November 2026',
            category: 'Prestasi',
            author: 'BEM FH USK',
        },
        {
            id: 3,
            title: 'Kuliah Umum Internasional: Perkembangan Hukum Laut Internasional di Kawasan Malaka',
            slug: 'kuliah-umum-hukum-laut-internasional',
            excerpt: 'Menghadirkan pakar maritim dari National University of Singapore untuk mahasiswa Kelas Internasional (IUP) membahas dinamika ZEE dan keselamatan pelayaran.',
            date: '10 November 2026',
            category: 'Kelas Internasional',
            author: 'Prodi Ilmu Hukum',
        },
        {
            id: 4,
            title: 'Sosialisasi Pencegahan Tindak Pidana Korupsi bersama KPK RI di AAC Dayan Dawood',
            slug: 'sosialisasi-pencegahan-tipikor-kpk-ri',
            excerpt: 'Edukasi integritas dan budaya antikorupsi bagi seluruh civitas akademika dan mahasiswa baru angkatan 2026.',
            date: '05 November 2026',
            category: 'Kemahasiswaan',
            author: 'Humas FH USK',
        },
        {
            id: 5,
            title: 'Peluncuran Jurnal Kanun Edisi Khusus Pembaharuan Hukum Adat dan Hak Ulayat',
            slug: 'peluncuran-jurnal-kanun-edisi-khusus',
            excerpt: 'Edisi terindeks SINTA 2 ini memuat puluhan artikel ilmiah dari akademisi terkemuka seluruh Indonesia dan mancanegara.',
            date: '02 November 2026',
            category: 'Penelitian',
            author: 'Tim Editorial Jurnal',
        },
        {
            id: 6,
            title: 'Pelatihan Legal Drafting dan Advokasi Hukum bagi Mahasiswa Tingkat Akhir',
            slug: 'pelatihan-legal-drafting-advokasi-hukum',
            excerpt: 'Mempersiapkan lulusan yang cakap dalam penyusunan kontrak perdata, nota pembelaan pidana, dan perancangan peraturan perundang-undangan.',
            date: '28 Oktober 2026',
            category: 'Akademik',
            author: 'Laboratorium Hukum',
        },
    ];

    const filtered = articles.filter((a) => {
        const matchCat = activeCategory === 'Semua' || a.category === activeCategory;
        const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Warta, Artikel & Berita Terkini"
                        subtitle="Kabar terbaru seputar dinamika kampus, publikasi ilmiah, prestasi nasional, dan seminar hukum di Fakultas Hukum USK."
                    />

                    {/* Filter and Search Bar */}
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 shadow-sm mb-10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                            activeCategory === cat
                                                ? 'bg-[#991b1b] text-white shadow-sm'
                                                : 'bg-white text-gray-600 border border-gray-200 hover:border-[#991b1b]'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <SearchBar
                            placeholder="Cari judul berita atau artikel..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* News Grid */}
                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filtered.map((item) => (
                                <NewsCard
                                    key={item.id}
                                    title={item.title}
                                    excerpt={item.excerpt}
                                    date={item.date}
                                    category={item.category}
                                    slug={item.slug}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
                            <p className="text-gray-500 font-medium">Tidak ada berita yang sesuai dengan kata kunci pencarian Anda.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
