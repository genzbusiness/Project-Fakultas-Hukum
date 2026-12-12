import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import SearchBar from '../../Components/SearchBar';

export default function DaftarPembimbing() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Daftar Pembimbing & Mahasiswa', href: '#' },
    ];

    const [search, setSearch] = useState('');
    const [expandedDosen, setExpandedDosen] = useState(null);

    const supervisors = [
        {
            id: 1,
            nama: 'Prof. Dr. M. Faisal, S.H., M.Hum.',
            nip: '19680415 199303 1 002',
            bagian: 'Hukum Pidana',
            kuota: '6 Mahasiswa',
            mahasiswa: [
                { nim: '2103101010012', nama: 'Rian Syahputra', judul: 'Analisis Yuridis Penerapan Restorative Justice dalam Tindak Pidana Penganiayaan Ringan di Wilayah Hukum Kejari Banda Aceh' },
                { nim: '2103101010045', nama: 'Zahra Ramadhani', judul: 'Pertanggungjawaban Pidana Korporasi dalam Tindak Pidana Pencemaran Lingkungan Hidup Pesisir Aceh' },
                { nim: '2003101010118', nama: 'Farhan Maulana', judul: 'Kedudukan Saksi Mahkota (Crown Witness) dalam Pembuktian Tindak Pidana Narkotika Terorganisir' },
            ],
        },
        {
            id: 2,
            nama: 'Dr. Sri Walny Rahayu, S.H., M.Hum.',
            nip: '19710822 199702 2 001',
            bagian: 'Hukum Perdata & Adat',
            kuota: '5 Mahasiswa',
            mahasiswa: [
                { nim: '2103101010088', nama: 'Cut Meutia Putri', judul: 'Kedudukan Tanah Ulayat Mukim Pasca Lahirnya Qanun Aceh Nomor 9 Tahun 2008' },
                { nim: '2103101010095', nama: 'Ilham Hidayat', judul: 'Perlindungan Hak Waris Anak Angkat Berdasarkan Kompilasi Hukum Islam dan Hukum Adat Aceh' },
            ],
        },
        {
            id: 3,
            nama: 'Dr. M. Gaussyah, S.H., M.H.',
            nip: '19750914 200112 1 002',
            bagian: 'Hukum Tata Negara',
            kuota: '7 Mahasiswa',
            mahasiswa: [
                { nim: '2103101010023', nama: 'Ahmad Muzakkir', judul: 'Implikasi Yuridis Putusan Mahkamah Konstitusi Mengenai Ambang Batas Pencalonan Kepala Daerah' },
                { nim: '2103101010067', nama: 'Nadia Safitri', judul: 'Kewenangan Badan Reintegrasi Aceh (BRA) dalam Penyelesaian Klaim Kompensasi Korban Konflik' },
                { nim: '2003101010145', nama: 'Teuku Firman', judul: 'Harmonisasi Regulasi Qanun Kabupaten/Kota dengan Peraturan Perundang-undangan Nasional' },
            ],
        },
        {
            id: 4,
            nama: 'Dr. Teuku Muttaqin Mansur, M.H.',
            nip: '19800312 200501 1 003',
            bagian: 'Hukum Internasional & Adat Laut',
            kuota: '4 Mahasiswa',
            mahasiswa: [
                { nim: '2103101010034', nama: 'Sarah Alawiyah', judul: 'Peran Lembaga Panglima Laot dalam Penyelesaian Sengketa Perikanan Tradisional di Selat Malaka' },
                { nim: '2103101010112', nama: 'Muhammad Daffa', judul: 'Tinjauan UNCLOS 1982 terhadap Penanganan Pengungsi Lintas Batas di Perairan ZEE Indonesia' },
            ],
        },
        {
            id: 5,
            nama: 'Dr. Sanusi, S.H., M.Hum.',
            nip: '19700511 199603 1 003',
            bagian: 'Hukum Perdata & Bisnis',
            kuota: '6 Mahasiswa',
            mahasiswa: [
                { nim: '2103101010056', nama: 'Dinda Lestari', judul: 'Kekuatan Pembuktian Akta Notaris Elektronik (Cyber Notary) dalam Transaksi Perbankan Syariah' },
                { nim: '2103101010078', nama: 'Rizki Pratama', judul: 'Tanggung Jawab Hukum Penyelenggara Layanan FinTech Peer-to-Peer Lending terhadap Kebocoran Data Nasabah' },
            ],
        },
    ];

    const toggleExpand = (id) => {
        setExpandedDosen(expandedDosen === id ? null : id);
    };

    const filtered = supervisors.filter((s) => {
        const query = search.toLowerCase();
        const matchDosen = s.nama.toLowerCase().includes(query) || s.nip.includes(query) || s.bagian.toLowerCase().includes(query);
        const matchMhs = s.mahasiswa.some(m => m.nama.toLowerCase().includes(query) || m.nim.includes(query) || m.judul.toLowerCase().includes(query));
        return matchDosen || matchMhs;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Daftar Pembimbing & Mahasiswa Tugas Akhir"
                        subtitle="Transparansi data bimbingan tugas akhir (skripsi), rekap mahasiswa aktif bimbingan, dan topik penelitian hukum terkini."
                    />

                    {/* Search Bar */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm mb-8">
                        <SearchBar
                            placeholder="Cari nama dosen pembimbing, nama mahasiswa, NIM, atau judul skripsi..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* List of Supervisors Accordion */}
                    <div className="space-y-4">
                        {filtered.map((dosen) => {
                            const isExpanded = expandedDosen === dosen.id;
                            return (
                                <div
                                    key={dosen.id}
                                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-200"
                                >
                                    {/* Header Row */}
                                    <div
                                        onClick={() => toggleExpand(dosen.id)}
                                        className="p-6 cursor-pointer hover:bg-red-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-[#991b1b] text-white flex items-center justify-center font-bold text-lg shrink-0">
                                                {dosen.nama.split(' ')[1] ? dosen.nama.split(' ')[1][0] : 'D'}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-50 text-[#991b1b]">
                                                        {dosen.bagian}
                                                    </span>
                                                    <span className="text-xs text-gray-400">NIP: {dosen.nip}</span>
                                                </div>
                                                <h3 className="text-lg font-bold text-gray-900 mt-1">{dosen.nama}</h3>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 self-end md:self-auto">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                {dosen.mahasiswa.length} Bimbingan Aktif
                                            </span>
                                            <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                                <svg
                                                    className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded Students Details */}
                                    {isExpanded && (
                                        <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50/60">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                                                Daftar Mahasiswa Bimbingan:
                                            </h4>
                                            <div className="space-y-3">
                                                {dosen.mahasiswa.map((m, idx) => (
                                                    <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs">
                                                        <div className="flex items-center justify-between mb-1.5">
                                                            <span className="font-bold text-sm text-gray-900">{m.nama}</span>
                                                            <span className="text-xs font-mono font-medium text-[#991b1b] bg-red-50 px-2 py-0.5 rounded">
                                                                NIM: {m.nim}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-600 italic">
                                                            &ldquo;{m.judul}&rdquo;
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
