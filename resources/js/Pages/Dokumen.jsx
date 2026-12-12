import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import DownloadCard from '../Components/DownloadCard';
import SearchBar from '../Components/SearchBar';

export default function Dokumen() {
    const breadcrumbItems = [
        { label: 'Pusat Unduh Dokumen (PDF)', href: '#' },
    ];

    const [category, setCategory] = useState('Semua');
    const [search, setSearch] = useState('');

    const categories = ['Semua', 'Akreditasi', 'Kalender & Jadwal', 'Formulir Skripsi', 'Pedoman & Panduan'];

    const docs = [
        { title: 'Sertifikat Akreditasi Sarjana Ilmu Hukum (Unggul) BAN-PT', desc: 'Salinan resmi sertifikat akreditasi program S1 masa berlaku 2023 - 2028.', size: '2.4 MB', type: 'PDF', cat: 'Akreditasi' },
        { title: 'Sertifikat Akreditasi Magister Ilmu Hukum (S2) BAN-PT', desc: 'Salinan resmi sertifikat akreditasi program S2 pascasarjana hukum.', size: '1.8 MB', type: 'PDF', cat: 'Akreditasi' },
        { title: 'Kalender Akademik Universitas Syiah Kuala 2026/2027', desc: 'Kalender resmi jadwal perkuliahan, registrasi, KRS, dan wisuda sarjana.', size: '3.1 MB', type: 'PDF', cat: 'Kalender & Jadwal' },
        { title: 'Buku Pedoman Penulisan Skripsi & Tugas Akhir Edisi 2026', desc: 'Tata cara format penulisan, sitasi hukum model Footnote, dan daftar pustaka.', size: '4.5 MB', type: 'PDF', cat: 'Pedoman & Panduan' },
        { title: 'Formulir Pendaftaran Seminar Proposal Skripsi (F-01)', desc: 'Blanko pengajuan judul, persetujuan dosen pembimbing, dan kartu kendali seminar.', size: '450 KB', type: 'PDF', cat: 'Formulir Skripsi' },
        { title: 'Formulir Bebas Syarat Sidang Munaqasyah / Komprehensif', desc: 'Format verifikasi bebas pustaka, bukti TOEFL / English test, dan bukti Turnitin.', size: '380 KB', type: 'PDF', cat: 'Formulir Skripsi' },
        { title: 'Panduan Etika Akademik & Pencegahan Plagiasi Naskah Hukum', desc: 'Regulasi penegakan integritas akademik dan sanksi pelanggaran hak cipta.', size: '1.2 MB', type: 'PDF', cat: 'Pedoman & Panduan' },
        { title: 'Brosur Program Kelas Internasional (IUP in Law) 2026/2027', desc: 'Informasi jalur masuk, biaya studi, daftar mata kuliah, dan universitas mitra.', size: '5.2 MB', type: 'PDF', cat: 'Pedoman & Panduan' },
    ];

    const filtered = docs.filter((d) => {
        const matchCat = category === 'Semua' || d.cat === category;
        const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) ||
                            d.desc.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Pusat Unduhan Dokumen & Formulir Akademik"
                        subtitle="Akses cepat pengunduhan berkas sertifikat akreditasi, kalender perkuliahan, pedoman skripsi, dan formulir administratif resmi."
                    />

                    {/* Filter & Search */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm mb-10">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setCategory(c)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                        category === c
                                            ? 'bg-[#991b1b] text-white shadow-sm'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>

                        <SearchBar
                            placeholder="Cari nama dokumen, berkas formulir, atau panduan..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Grid of Downloads */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filtered.map((item, idx) => (
                            <DownloadCard
                                key={idx}
                                title={item.title}
                                description={item.desc}
                                fileSize={item.size}
                                fileType={item.type}
                                downloadUrl="#"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
