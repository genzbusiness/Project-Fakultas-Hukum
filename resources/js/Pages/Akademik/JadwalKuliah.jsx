import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import SearchBar from '../../Components/SearchBar';

const schedules = [
    { no: 1, kode: 'HKU101', matkul: 'Pengantar Ilmu Hukum', sks: 4, dosen: 'Tim Pengajar FH USK', hari: 'Senin', jam: '08.00–10.30 WIB', ruang: 'Ruang Kuliah 1' },
    { no: 2, kode: 'HKU102', matkul: 'Hukum Tata Negara I', sks: 3, dosen: 'Dr. Zainal Abidin, S.H., M.Si.', hari: 'Senin', jam: '10.45–13.15 WIB', ruang: 'Ruang Kuliah 2' },
    { no: 3, kode: 'HKU103', matkul: 'Hukum Perdata', sks: 3, dosen: 'Susiana, S.H., M.H.', hari: 'Selasa', jam: '08.00–10.30 WIB', ruang: 'Ruang Kuliah 3' },
    { no: 4, kode: 'HKU104', matkul: 'Hukum Pidana I', sks: 3, dosen: 'M. Iqbal, S.H., M.H.', hari: 'Selasa', jam: '10.45–13.15 WIB', ruang: 'Ruang Kuliah 4' },
    { no: 5, kode: 'HKU105', matkul: 'Hukum Administrasi Negara', sks: 3, dosen: 'Dedy Yuliansyah, S.H., M.H.', hari: 'Rabu', jam: '08.00–10.30 WIB', ruang: 'Ruang Kuliah 2' },
    { no: 6, kode: 'HKU106', matkul: 'Hukum Internasional Publik', sks: 3, dosen: 'Nellyana Roesa, S.H., LL.M.', hari: 'Rabu', jam: '10.45–13.15 WIB', ruang: 'Smart Classroom IUP' },
    { no: 7, kode: 'HKU107', matkul: 'Hukum Adat', sks: 2, dosen: 'Prof. Dr. Teuku Muttaqin Mansur, M.H.', hari: 'Kamis', jam: '08.00–09.40 WIB', ruang: 'Ruang Kuliah 5' },
    { no: 8, kode: 'HKU108', matkul: 'Sosiologi Hukum', sks: 2, dosen: 'Saifuddin, S.H., M.A.', hari: 'Kamis', jam: '09.50–11.30 WIB', ruang: 'Ruang Kuliah 1' },
    { no: 9, kode: 'HKU109', matkul: 'Bahasa Indonesia Hukum', sks: 2, dosen: 'Tim MKU USK', hari: 'Jumat', jam: '08.00–09.40 WIB', ruang: 'Ruang Kuliah 3' },
    { no: 10, kode: 'HKU110', matkul: 'Pendidikan Agama Islam', sks: 2, dosen: 'Tim MKU USK', hari: 'Jumat', jam: '09.50–11.30 WIB', ruang: 'Ruang Kuliah 4' },
];

export default function JadwalKuliah() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Jadwal Kuliah', href: '#' },
    ];

    const [activeSemester, setActiveSemester] = useState('Ganjil 2026/2027');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterHari, setFilterHari] = useState('Semua');

    const filtered = schedules.filter((item) => {
        const query = searchQuery.toLowerCase();
        const matchSearch =
            item.matkul.toLowerCase().includes(query) ||
            item.dosen.toLowerCase().includes(query) ||
            item.kode.toLowerCase().includes(query);
        const matchHari = filterHari === 'Semua' || item.hari === filterHari;
        return matchSearch && matchHari;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Jadwal Perkuliahan</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Informasi alokasi mata kuliah, ruang kelas, dan dosen pengampu di Fakultas Hukum Universitas
                        Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-8 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Informasi Resmi</p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-700">
                            Jadwal resmi dan terbaru dapat diakses melalui{' '}
                            <a href="https://siakad.usk.ac.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                                SIAKAD USK
                            </a>{' '}
                            atau diumumkan oleh Subbag Akademik FH USK. Tabel di bawah merupakan ilustrasi jadwal
                            semester 1 Program Studi Sarjana Ilmu Hukum.
                        </p>
                    </div>

                    <SectionTitle
                        eyebrow="Semester Ganjil 2026/2027"
                        title="Jadwal Kuliah Semester 1"
                        subtitle="Contoh sebaran mata kuliah dan dosen pengampu. Silakan verifikasi jadwal final melalui SIAKAD."
                    />

                    <div className="mb-8 rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Semester:</span>
                                <div className="flex rounded-xl border border-gold-500/25 bg-ivory p-1">
                                    {['Ganjil 2026/2027', 'Genap 2026/2027'].map((semester) => (
                                        <button
                                            key={semester}
                                            onClick={() => setActiveSemester(semester)}
                                            className={`rounded-lg px-3 py-2 text-[10px] font-bold transition-all ${
                                                activeSemester === semester
                                                    ? 'bg-primary-700 text-gold-100 shadow-sm'
                                                    : 'text-gray-600 hover:text-primary-700'
                                            }`}
                                        >
                                            {semester}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <a
                                href="https://siakad.usk.ac.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-primary-700 transition-colors hover:bg-gold-50"
                            >
                                Buka SIAKAD
                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                                </svg>
                            </a>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                            <div className="md:col-span-8">
                                <SearchBar
                                    placeholder="Cari nama mata kuliah, kode, atau dosen pengampu..."
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                />
                            </div>
                            <div className="md:col-span-4">
                                <select
                                    value={filterHari}
                                    onChange={(event) => setFilterHari(event.target.value)}
                                    className="w-full rounded-xl border border-gold-500/25 bg-white px-4 py-3 text-sm font-medium text-gray-700 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                >
                                    <option value="Semua">Semua Hari</option>
                                    {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'].map((day) => (
                                        <option key={day} value={day}>
                                            Hari {day}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-primary-800 text-[10px] uppercase tracking-wider text-gold-100">
                                    <tr>
                                        <th className="px-5 py-4 text-center">No</th>
                                        <th className="px-5 py-4">Kode & Mata Kuliah</th>
                                        <th className="px-4 py-4 text-center">SKS</th>
                                        <th className="px-6 py-4">Dosen Pengampu</th>
                                        <th className="px-5 py-4">Hari & Jam</th>
                                        <th className="px-5 py-4">Ruang</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gold-500/10">
                                    {filtered.length > 0 ? (
                                        filtered.map((item) => (
                                            <tr key={item.no} className="transition-colors hover:bg-gold-50/50">
                                                <td className="px-5 py-4 text-center font-bold text-gray-500">{item.no}</td>
                                                <td className="px-5 py-4">
                                                    <span className="mr-2 rounded bg-primary-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary-700">
                                                        {item.kode}
                                                    </span>
                                                    <span className="font-semibold text-gray-900">{item.matkul}</span>
                                                </td>
                                                <td className="px-4 py-4 text-center">
                                                    <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[10px] font-bold text-gold-800">{item.sks} SKS</span>
                                                </td>
                                                <td className="px-6 py-4 text-xs font-medium text-gray-800">{item.dosen}</td>
                                                <td className="px-5 py-4">
                                                    <div className="text-xs font-bold text-gray-900">{item.hari}</div>
                                                    <div className="text-[10px] text-gray-500">{item.jam}</div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className="inline-block rounded-lg bg-ivory-dark px-2.5 py-1 text-[10px] font-semibold text-gray-700">{item.ruang}</span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="py-12 text-center text-sm text-gray-500">
                                                Tidak ditemukan jadwal yang sesuai dengan pencarian Anda.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
