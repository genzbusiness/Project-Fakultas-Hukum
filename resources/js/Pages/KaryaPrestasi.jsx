import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';

export default function KaryaPrestasi() {
    const breadcrumbItems = [
        { label: 'Karya & Prestasi', href: '#' },
    ];

    const [tab, setTab] = useState('Semua');

    const achievements = [
        {
            title: 'Juara 1 National Moot Court Competition (NMCC) Piala Mahkamah Agung RI 2026',
            category: 'Mahasiswa',
            winner: 'Delegasi Komunitas Peradilan Semu (KPS) FH USK',
            date: 'Oktober 2026',
            desc: 'Menyabet predikat Berkas Perkara Terbaik dan Majelis Hakim Terbaik dalam simulasi persidangan tindak pidana korupsi tingkat nasional.',
        },
        {
            title: 'Publikasi Jurnal Terindeks Scopus Q1: "Customary Marine Tenure and Traditional Governance in Aceh"',
            category: 'Dosen',
            winner: 'Dr. Teuku Muttaqin Mansur, M.H. & Tim',
            date: 'September 2026',
            desc: 'Artikel ilmiah hukum laut adat diterbitkan di Marine Policy Journal berorientasi internasional.',
        },
        {
            title: 'Medali Emas Lomba Karya Tulis Ilmiah Nasional (LKTIN) Hukum Konstitusi',
            category: 'Mahasiswa',
            winner: 'M. Rizky Alamsyah & Cut Nabila',
            date: 'Agustus 2026',
            desc: 'Karya gagasan pembaharuan sistem pengujian formil undang-undang pasca amandemen di Universitas Indonesia.',
        },
        {
            title: 'Penerima Hibah Riset Fundamental Kementerian Pendidikan Tinggi RI Rp 250 Juta',
            category: 'Dosen',
            winner: 'Prof. Dr. M. Faisal, S.H., M.Hum.',
            date: 'Juli 2026',
            desc: 'Riset bertema model restoratif peradilan anak berbasis integrasi kearifan adat lokal Aceh.',
        },
        {
            title: 'Best Oralist Award pada International Maritime Law Arbitration Moot di Singapura',
            category: 'Mahasiswa',
            winner: 'Siti Sarah Alawiyah (Mahasiswi IUP Law)',
            date: 'Mei 2026',
            desc: 'Penghargaan pembicara terbaik dalam kompetisi arbitrase maritim internasional bersaing dengan universitas se-Asia Pasifik.',
        },
        {
            title: 'Buku Ajar Terbaik: "Hukum Tata Negara Khusus Aceh Pasca MoU Helsinki"',
            category: 'Dosen',
            winner: 'Dr. M. Gaussyah, S.H., M.H.',
            date: 'April 2026',
            desc: 'Buku rujukan utama kurikulum hukum tata negara yang dicetak oleh penerbit nasional dan ber-ISBN resmi.',
        },
    ];

    const filtered = achievements.filter((a) => tab === 'Semua' || a.category === tab);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Dokumentasi Karya & Prestasi Sivitas Akademika"
                        subtitle="Koleksi raihan penghargaan, kejuaraan moot court, riset fundamental, dan publikasi ilmiah bereputasi dosen serta mahasiswa FH USK."
                    />

                    {/* Filter Tabs */}
                    <div className="flex gap-2 mb-8">
                        {['Semua', 'Mahasiswa', 'Dosen'].map((t) => (
                            <button
                                key={t}
                                onClick={() => setTab(t)}
                                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                    tab === t
                                        ? 'bg-[#991b1b] text-white shadow-md'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-[#991b1b]'
                                }`}
                            >
                                Prestasi {t}
                            </button>
                        ))}
                    </div>

                    {/* Grid of Achievements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                                            item.category === 'Mahasiswa' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-[#991b1b]'
                                        }`}>
                                            Kategori: {item.category}
                                        </span>
                                        <span className="text-xs text-gray-400 font-medium">{item.date}</span>
                                    </div>
                                    <h3 className="font-bold text-base text-gray-900 mb-2 leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs font-semibold text-[#991b1b] mb-3">
                                        Peraih: {item.winner}
                                    </p>
                                    <p className="text-xs text-gray-600 leading-relaxed text-justify mb-4">
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-100 flex items-center gap-1.5 text-xs text-[#d4a843] font-bold">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    Prestasi Nasional & Internasional
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
