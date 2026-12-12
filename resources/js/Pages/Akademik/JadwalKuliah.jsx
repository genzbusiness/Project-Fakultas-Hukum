import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import SearchBar from '../../Components/SearchBar';

export default function JadwalKuliah() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Jadwal Kuliah', href: '#' },
    ];

    const [activeSemester, setActiveSemester] = useState('Ganjil 2026/2027');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterHari, setFilterHari] = useState('Semua');

    const schedules = [
        { no: 1, kode: 'HKU101', matkul: 'Pengantar Ilmu Hukum (PIH)', sks: 4, dosen: 'Prof. Dr. M. Faisal, S.H., M.Hum.', hari: 'Senin', jam: '08.00 - 10.30 WIB', ruang: 'Ruang Teater 1' },
        { no: 2, kode: 'HKU102', matkul: 'Hukum Tata Negara I', sks: 3, dosen: 'Dr. M. Gaussyah, S.H., M.H.', hari: 'Senin', jam: '10.45 - 13.15 WIB', ruang: 'R. 201 Gedung A' },
        { no: 3, kode: 'HKU204', matkul: 'Hukum Acara Pidana', sks: 3, dosen: 'Dr. Dahlan, S.H., M.Hum.', hari: 'Selasa', jam: '08.00 - 10.30 WIB', ruang: 'R. Moot Court' },
        { no: 4, kode: 'HKU208', matkul: 'Hukum Perikatan & Kontrak', sks: 3, dosen: 'Dr. Sanusi, S.H., M.Hum.', hari: 'Selasa', jam: '10.45 - 13.15 WIB', ruang: 'R. 204 Gedung B' },
        { no: 5, kode: 'HKU310', matkul: 'Hukum Internasional Publik', sks: 3, dosen: 'Dr. Teuku Muttaqin Mansur, M.H.', hari: 'Rabu', jam: '08.00 - 10.30 WIB', ruang: 'R. IUP Smart Class' },
        { no: 6, kode: 'HKU315', matkul: 'Hukum Adat & Kearifan Lokal Aceh', sks: 2, dosen: 'Dr. Sri Walny Rahayu, S.H., M.Hum.', hari: 'Rabu', jam: '10.45 - 12.25 WIB', ruang: 'R. 102 Gedung A' },
        { no: 7, kode: 'HKU320', matkul: 'Hukum Administrasi Negara', sks: 3, dosen: 'Dr. Suhaimi, S.H., M.Hum.', hari: 'Kamis', jam: '08.00 - 10.30 WIB', ruang: 'R. 205 Gedung B' },
        { no: 8, kode: 'HKU401', matkul: 'Perancangan Kontrak Bisnis (Legal Drafting)', sks: 3, dosen: 'Dr. Sulaiman, S.H., M.Hum.', hari: 'Kamis', jam: '13.30 - 16.00 WIB', ruang: 'Lab Komputer FH' },
        { no: 9, kode: 'HKU405', matkul: 'Hukum Lingkungan & SDA', sks: 2, dosen: 'Dr. Yanis Rinaldi, S.H., M.Hum.', hari: 'Jumat', jam: '08.00 - 09.40 WIB', ruang: 'R. 202 Gedung A' },
        { no: 10, kode: 'HKU412', matkul: 'Etika Profesi Hukum & Advokasi', sks: 2, dosen: 'Kurniawan, S.H., LL.M.', hari: 'Jumat', jam: '09.50 - 11.30 WIB', ruang: 'Ruang Teater 2' },
    ];

    const filtered = schedules.filter((s) => {
        const matchSearch = s.matkul.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.dosen.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.kode.toLowerCase().includes(searchQuery.toLowerCase());
        const matchHari = filterHari === 'Semua' || s.hari === filterHari;
        return matchSearch && matchHari;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Jadwal Perkuliahan Mahasiswa"
                        subtitle="Informasi alokasi mata kuliah, ruang kelas, dan dosen pengampu per semester di Fakultas Hukum USK."
                    />

                    {/* Filter & Selector Bar */}
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 shadow-sm mb-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pilih Semester:</span>
                                <div className="flex bg-white rounded-xl border border-gray-200 p-1">
                                    {['Ganjil 2026/2027', 'Genap 2025/2026'].map((sem) => (
                                        <button
                                            key={sem}
                                            onClick={() => setActiveSemester(sem)}
                                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                                                activeSemester === sem
                                                    ? 'bg-[#991b1b] text-white shadow-sm'
                                                    : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                        >
                                            {sem}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button className="self-start md:self-auto px-4 py-2.5 bg-white border border-gray-200 hover:border-[#991b1b] rounded-xl text-xs font-semibold text-gray-700 hover:text-[#991b1b] flex items-center gap-2 shadow-sm transition-all">
                                <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                                </svg>
                                Unduh Jadwal Lengkap (PDF)
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div className="md:col-span-8">
                                <SearchBar
                                    placeholder="Cari nama mata kuliah, kode, atau dosen pengampu..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="md:col-span-4">
                                <select
                                    value={filterHari}
                                    onChange={(e) => setFilterHari(e.target.value)}
                                    className="w-full py-3 px-4 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                >
                                    <option value="Semua">Semua Hari Perkuliahan</option>
                                    <option value="Senin">Hari Senin</option>
                                    <option value="Selasa">Hari Selasa</option>
                                    <option value="Rabu">Hari Rabu</option>
                                    <option value="Kamis">Hari Kamis</option>
                                    <option value="Jumat">Hari Jumat</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Table View */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-[#450a0a] text-white text-xs uppercase tracking-wider font-semibold">
                                    <tr>
                                        <th className="px-5 py-4 text-center">No</th>
                                        <th className="px-5 py-4">Kode & Mata Kuliah</th>
                                        <th className="px-4 py-4 text-center">SKS</th>
                                        <th className="px-6 py-4">Dosen Pengampu</th>
                                        <th className="px-5 py-4">Hari & Jam</th>
                                        <th className="px-5 py-4">Ruang</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filtered.length > 0 ? (
                                        filtered.map((item, index) => (
                                            <tr key={index} className="hover:bg-red-50/50 transition-colors">
                                                <td className="px-5 py-4 text-center font-bold text-gray-400">{item.no}</td>
                                                <td className="px-5 py-4">
                                                    <span className="text-xs font-mono font-semibold text-[#991b1b] bg-red-50 px-2 py-0.5 rounded mr-2">
                                                        {item.kode}
                                                    </span>
                                                    <span className="font-semibold text-gray-900">{item.matkul}</span>
                                                </td>
                                                <td className="px-4 py-4 text-center">
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                                                        {item.sks} SKS
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-800">{item.dosen}</td>
                                                <td className="px-5 py-4">
                                                    <div className="text-xs font-bold text-gray-900">{item.hari}</div>
                                                    <div className="text-xs text-gray-500">{item.jam}</div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700">
                                                        {item.ruang}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="py-12 text-center text-gray-400">
                                                Tidak ditemukan jadwal yang sesuai dengan pencarian Anda.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
