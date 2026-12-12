import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';

export default function Pengumuman() {
    const breadcrumbItems = [
        { label: 'Pengumuman Resmi', href: '#' },
    ];

    const [activeTab, setActiveTab] = useState('Semua');

    const announcements = [
        {
            id: 1,
            title: 'Pemberitahuan Batas Masa Studi Mahasiswa Jenjang S1 Angkatan 2019 dan 2020',
            date: '18 November 2026',
            category: 'Penting',
            summary: 'Berdasarkan Peraturan Akademik Universitas Syiah Kuala, mahasiswa angkatan 2019 yang belum menyelesaikan sidang skripsi diwajibkan mendaftarkan ujian munaqasyah sebelum tanggal 15 Januari 2027.',
            file: 'Pengumuman-Batas-Studi-2019.pdf',
        },
        {
            id: 2,
            title: 'Pendaftaran Ujian Munaqasyah / Sidang Skripsi Gelombang Akhir Semester Ganjil 2026/2027',
            date: '14 November 2026',
            category: 'Akademik',
            summary: 'Pendaftaran dibuka sampai tanggal 05 Desember 2026 melalui portal SIH. Seluruh persyaratan berkas fisik diserahkan ke Subbag Akademik.',
            file: 'Panduan-Pendaftaran-Sidang-2026.pdf',
        },
        {
            id: 3,
            title: 'Jadwal Libur Nasional Hari Raya dan Penyesuaian Kalender Perkuliahan',
            date: '10 November 2026',
            category: 'Umum',
            summary: 'Pengalihan perkuliahan tatap muka secara asinkron daring melalui e-learning USK selama periode libur resmi.',
            file: null,
        },
        {
            id: 4,
            title: 'Pembukaan Seleksi Program Pertukaran Mahasiswa Merdeka (PMM) Semester Genap',
            date: '02 November 2026',
            category: 'Akademik',
            summary: 'Kesempatan belajar di 10 fakultas hukum mitra di Pulau Jawa dan Bali dengan pembiayaan penuh pemerintah.',
            file: 'Sosialisasi-PMM-Genap.pdf',
        },
        {
            id: 5,
            title: 'Sosialisasi Penggunaan Cek Plagiasi Turnitin Mandiri untuk Mahasiswa Skripsi',
            date: '25 Oktober 2026',
            category: 'Akademik',
            summary: 'Fakultas menyediakan akun Turnitin student gratis untuk memastikan naskah tugas akhir memenuhi ambang batas maksimal kemiripan 20%.',
            file: 'Panduan-Turnitin-FH-USK.pdf',
        },
    ];

    const filtered = announcements.filter((a) => activeTab === 'Semua' || a.category === activeTab);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Papan Pengumuman & Edaran Resmi Fakultas"
                        subtitle="Pemberitahuan administratif penting, batas masa studi mahasiswa, dan surat edaran Dekanat FH USK."
                    />

                    {/* Filter Tabs */}
                    <div className="flex gap-2 mb-8">
                        {['Semua', 'Penting', 'Akademik', 'Umum'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    activeTab === tab
                                        ? 'bg-[#991b1b] text-white shadow-sm'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Announcement List */}
                    <div className="space-y-4">
                        {filtered.map((item) => (
                            <div
                                key={item.id}
                                className={`p-6 rounded-2xl border transition-all ${
                                    item.category === 'Penting'
                                        ? 'bg-red-50/40 border-red-200'
                                        : 'bg-white border-gray-200 shadow-sm'
                                }`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                            item.category === 'Penting'
                                                ? 'bg-rose-600 text-white'
                                                : item.category === 'Akademik'
                                                ? 'bg-amber-100 text-amber-900'
                                                : 'bg-gray-100 text-gray-700'
                                        }`}>
                                            {item.category}
                                        </span>
                                        <span className="text-xs text-gray-400 font-medium">{item.date}</span>
                                    </div>
                                    {item.file && (
                                        <a
                                            href="#"
                                            className="inline-flex items-center gap-1.5 text-xs text-[#991b1b] font-bold hover:underline self-start sm:self-auto"
                                        >
                                            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                                            </svg>
                                            Lampiran Surat (PDF)
                                        </a>
                                    )}
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed text-justify">{item.summary}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
