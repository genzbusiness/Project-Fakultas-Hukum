import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DosenCard from '../../Components/DosenCard';
import SearchBar from '../../Components/SearchBar';

export default function DosenIndex() {
    const breadcrumbItems = [
        { label: 'Direktori Dosen', href: '/direktori-dosen' },
    ];

    const [search, setSearch] = useState('');
    const [selectedDept, setSelectedDept] = useState('Semua');

    const depts = [
        'Semua',
        'Hukum Pidana',
        'Hukum Perdata',
        'Hukum Tata Negara',
        'Hukum Internasional',
        'Hukum Adm. Negara',
    ];

    const lecturers = [
        { name: 'Prof. Dr. M. Faisal, S.H., M.Hum.', nip: '19680415 199303 1 002', pangkat: 'Guru Besar / IV-e', jabatan: 'Dekan & Guru Besar', rumpun: 'Hukum Pidana', email: 'faisal.pidana@usk.ac.id' },
        { name: 'Dr. Sri Walny Rahayu, S.H., M.Hum.', nip: '19710822 199702 2 001', pangkat: 'Lektor Kepala / IV-c', jabatan: 'Wakil Dekan I', rumpun: 'Hukum Perdata', email: 'sriwalny@usk.ac.id' },
        { name: 'Dr. Sanusi, S.H., M.Hum.', nip: '19700511 199603 1 003', pangkat: 'Lektor Kepala / IV-b', jabatan: 'Wakil Dekan II', rumpun: 'Hukum Perdata', email: 'sanusi.hukum@usk.ac.id' },
        { name: 'Dr. M. Gaussyah, S.H., M.H.', nip: '19750914 200112 1 002', pangkat: 'Lektor Kepala / IV-b', jabatan: 'Wakil Dekan III', rumpun: 'Hukum Tata Negara', email: 'gaussyah@usk.ac.id' },
        { name: 'Prof. Dr. Faisal A. Rani, S.H., M.Hum.', nip: '19621230 198803 1 004', pangkat: 'Guru Besar / IV-e', jabatan: 'Ketua Senat Fakultas', rumpun: 'Hukum Tata Negara', email: 'faisal.arani@usk.ac.id' },
        { name: 'Dr. Dahlan, S.H., M.Hum.', nip: '19700315 199603 1 002', pangkat: 'Lektor Kepala / IV-c', jabatan: 'Ketua Bagian Pidana', rumpun: 'Hukum Pidana', email: 'dahlan.hukum@usk.ac.id' },
        { name: 'Dr. Sulaiman, S.H., M.Hum.', nip: '19730612 199903 1 001', pangkat: 'Lektor Kepala / IV-b', jabatan: 'Ketua Bagian Perdata', rumpun: 'Hukum Perdata', email: 'sulaiman.pdt@usk.ac.id' },
        { name: 'Dr. Zainal Abidin, S.H., M.Si., M.H.', nip: '19740810 200003 1 002', pangkat: 'Lektor Kepala / IV-a', jabatan: 'Ketua Bagian HTN', rumpun: 'Hukum Tata Negara', email: 'zainal.htn@usk.ac.id' },
        { name: 'Dr. Teuku Muttaqin Mansur, M.H.', nip: '19800312 200501 1 003', pangkat: 'Lektor Kepala / IV-a', jabatan: 'Ketua Bagian HI', rumpun: 'Hukum Internasional', email: 'muttaqin@usk.ac.id' },
        { name: 'Dr. Suhaimi, S.H., M.Hum.', nip: '19690720 199403 1 003', pangkat: 'Lektor Kepala / IV-c', jabatan: 'Ketua Bagian HAN', rumpun: 'Hukum Adm. Negara', email: 'suhaimi.han@usk.ac.id' },
        { name: 'Dr. Yanis Rinaldi, S.H., M.Hum.', nip: '19671118 199303 1 003', pangkat: 'Lektor Kepala / IV-b', jabatan: 'Ketua SJMF Mutu', rumpun: 'Hukum Adm. Negara', email: 'yanis.rinaldi@usk.ac.id' },
        { name: 'Kurniawan, S.H., LL.M.', nip: '19821104 200812 1 003', pangkat: 'Lektor / III-d', jabatan: 'Kepala Lab Moot Court', rumpun: 'Hukum Pidana', email: 'kurniawan@usk.ac.id' },
    ];

    const filtered = lecturers.filter((lec) => {
        const matchDept = selectedDept === 'Semua' || lec.rumpun.toLowerCase().includes(selectedDept.toLowerCase());
        const matchSearch = lec.name.toLowerCase().includes(search.toLowerCase()) ||
                            lec.nip.includes(search) ||
                            lec.rumpun.toLowerCase().includes(search.toLowerCase());
        return matchDept && matchSearch;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Direktori Pendidik & Dosen Fakultas Hukum"
                        subtitle="Profil lengkap tenaga pengajar, Guru Besar, Lektor Kepala, kepakaran hukum, dan kontak resmi dosen FH USK."
                    />

                    {/* Filter Bar */}
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 shadow-sm mb-10">
                        <div className="flex flex-wrap gap-2 mb-6">
                            {depts.map((d) => (
                                <button
                                    key={d}
                                    onClick={() => setSelectedDept(d)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                        selectedDept === d
                                            ? 'bg-[#991b1b] text-white shadow-sm'
                                            : 'bg-white text-gray-600 border border-gray-200 hover:border-[#991b1b]'
                                    }`}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>

                        <SearchBar
                            placeholder="Cari dosen berdasarkan nama lengkap, NIP, atau kepakaran ilmu hukum..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Grid */}
                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((lec, idx) => (
                                <DosenCard
                                    key={idx}
                                    name={lec.name}
                                    nip={lec.nip}
                                    pangkat={lec.pangkat}
                                    jabatan={lec.jabatan}
                                    rumpun={lec.rumpun}
                                    email={lec.email}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
                            <p className="text-gray-500 font-medium">Tidak ada dosen yang cocok dengan pencarian Anda.</p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
