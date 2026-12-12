import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import NewsCard from '../../Components/NewsCard';

export default function BeritaShow({ slug = 'kerjasama-strategis-mahkamah-konstitusi-ri' }) {
    const article = {
        title: 'Fakultas Hukum USK Jalin Kerjasama Strategis dengan Mahkamah Konstitusi RI',
        date: '20 November 2026',
        category: 'Akademik',
        author: 'Humas Fakultas Hukum USK',
        content: [
            'Banda Aceh – Fakultas Hukum Universitas Syiah Kuala (FH USK) secara resmi menandatangani nota kesepahaman (MoU) dan perjanjian kerjasama strategis bersama Mahkamah Konstitusi Republik Indonesia (MK RI) bertempat di Gedung AAC Dayan Dawood, Darussalam.',
            'Dekan Fakultas Hukum USK, Prof. Dr. M. Faisal, S.H., M.Hum., dalam sambutannya menyampaikan bahwa kemitraan ini merupakan langkah konkrit dalam memperkuat literasi konstitusi, pengembangan riset peradilan tata negara, serta penyediaan fasilitas video conference persidangan jarak jauh bagi akademisi dan praktisi hukum di Aceh.',
            '“Kerjasama ini membuka akses seluas-luasnya bagi mahasiswa dan dosen kami untuk melakukan magang bersertifikat di Mahkamah Konstitusi, penyelenggaraan kompetisi peradilan semu (moot court) konstitusi tingkat regional, hingga akses perpustakaan digital hukum konstitusi secara terintegrasi,” tegas Prof. Faisal.',
            'Sementara itu, perwakilan dari Kepaniteraan MK RI menyambut hangat antusiasme civitas akademika FH USK. Ke depan, program kuliah umum bulanan yang diisi langsung oleh para Hakim Konstitusi akan dijadwalkan secara berkala di Kampus USK Banda Aceh.',
        ],
    };

    const breadcrumbItems = [
        { label: 'Warta & Berita', href: '/berita' },
        { label: article.title, href: '#' },
    ];

    const related = [
        {
            title: 'Delegasi FH USK Raih Juara 1 National Moot Court Competition 2026',
            slug: 'delegasi-fh-usk-raih-juara-1-nmcc-2026',
            excerpt: 'Tim mahasiswa Fakultas Hukum Universitas Syiah Kuala berhasil menorehkan prestasi gemilang di tingkat nasional.',
            date: '15 November 2026',
            category: 'Prestasi',
        },
        {
            title: 'Sosialisasi Pencegahan Tindak Pidana Korupsi bersama KPK RI di AAC Dayan Dawood',
            slug: 'sosialisasi-pencegahan-tipikor-kpk-ri',
            excerpt: 'Edukasi integritas dan budaya antikorupsi bagi seluruh civitas akademika dan mahasiswa baru.',
            date: '05 November 2026',
            category: 'Kemahasiswaan',
        },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    {/* Header */}
                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-red-100 text-[#991b1b] inline-block mb-3">
                            {article.category}
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                            {article.title}
                        </h1>
                        <div className="flex items-center gap-4 text-xs text-gray-500 border-b border-gray-100 pb-4">
                            <span>Ditulis oleh: <strong>{article.author}</strong></span>
                            <span>•</span>
                            <span>{article.date}</span>
                        </div>
                    </div>

                    {/* Featured Image Box */}
                    <div className="h-80 sm:h-96 w-full rounded-2xl bg-gradient-to-br from-[#7f1d1d] to-[#991b1b] flex flex-col items-center justify-center text-white mb-8 shadow-inner p-6 text-center">
                        <svg className="w-16 h-16 text-white/30 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                        <p className="text-sm font-semibold text-red-100">Dokumentasi Penandatanganan MoU FH USK - Mahkamah Konstitusi RI</p>
                    </div>

                    {/* Body text */}
                    <div className="prose prose-red max-w-none space-y-4 text-gray-700 leading-relaxed text-justify mb-12">
                        {article.content.map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}
                    </div>

                    {/* Share Bar */}
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 mb-16">
                        <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Bagikan Artikel Ini:</span>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors">
                                WhatsApp
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors">
                                Facebook
                            </button>
                            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg text-xs font-semibold hover:bg-black transition-colors">
                                X / Twitter
                            </button>
                        </div>
                    </div>

                    {/* Related Articles */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Berita Terkait Lainnya</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {related.map((r, i) => (
                                <NewsCard
                                    key={i}
                                    title={r.title}
                                    excerpt={r.excerpt}
                                    date={r.date}
                                    category={r.category}
                                    slug={r.slug}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
