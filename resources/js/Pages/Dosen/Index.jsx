import { useMemo, useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DosenCard from '../../Components/DosenCard';
import SearchBar from '../../Components/SearchBar';
import { lecturers } from '../../data/fhUsk';

const departments = [
    'Semua',
    'Hukum Keperdataan',
    'Hukum Pidana',
    'Hukum Tata Negara',
    'Hukum Administrasi Negara',
    'Hukum Internasional',
    'Hukum dan Masyarakat',
];

const ranks = ['Semua', 'Guru Besar', 'Lektor Kepala', 'Lektor', 'Asisten Ahli', 'Tenaga Pengajar'];

export default function DosenIndex() {
    const breadcrumbItems = [{ label: 'Direktori Dosen', href: '/direktori-dosen' }];
    const [search, setSearch] = useState('');
    const [selectedDept, setSelectedDept] = useState('Semua');
    const [selectedRank, setSelectedRank] = useState('Semua');
    const [visible, setVisible] = useState(12);

    const stats = useMemo(
        () => ({
            total: lecturers.length,
            professors: lecturers.filter((item) => item.fungsional.toLowerCase().includes('guru besar')).length,
            doctors: lecturers.filter((item) => item.name.toLowerCase().includes('dr.')).length,
            departments: departments.length - 1,
        }),
        []
    );

    const filtered = useMemo(() => {
        const query = search.toLowerCase();
        return lecturers.filter((lecturer) => {
            const matchDept = selectedDept === 'Semua' || lecturer.departemen === selectedDept;
            const matchRank =
                selectedRank === 'Semua' ||
                lecturer.fungsional.toLowerCase().includes(selectedRank.toLowerCase());
            const matchSearch =
                lecturer.name.toLowerCase().includes(query) ||
                (lecturer.nip || '').includes(query) ||
                lecturer.rumpun.toLowerCase().includes(query) ||
                lecturer.departemen.toLowerCase().includes(query);
            return matchDept && matchRank && matchSearch;
        });
    }, [search, selectedDept, selectedRank]);

    const shown = filtered.slice(0, visible);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Sumber Daya Manusia</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Direktori Dosen FH USK</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Profil tenaga pengajar, Guru Besar, Lektor Kepala, kepakaran hukum, dan rumpun keilmuan dosen
                        Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-12 md:py-20">
                <div className="mx-auto max-w-7xl px-4">
                    {/* Stats */}
                    <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {[
                            { label: 'Total Dosen', value: stats.total },
                            { label: 'Guru Besar', value: stats.professors },
                            { label: 'Bergelar Doktor', value: stats.doctors },
                            { label: 'Rumpun Keilmuan', value: stats.departments },
                        ].map((item) => (
                            <div key={item.label} className="rounded-2xl border border-gold-500/25 bg-white p-5 text-center shadow-sm">
                                <p className="font-display text-3xl font-bold text-primary-800">{item.value}</p>
                                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">{item.label}</p>
                            </div>
                        ))}
                    </div>

                    <SectionTitle
                        eyebrow="Data Resmi"
                        title="Daftar Dosen Ilmu Hukum"
                        subtitle="Data dihimpun dari laman resmi Program Studi Ilmu Hukum FH USK. Gunakan filter untuk menemukan dosen berdasarkan rumpun keilmuan atau jabatan fungsional."
                    />

                    {/* Filters */}
                    <div className="mb-10 rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex flex-wrap gap-2">
                            {departments.map((dept) => (
                                <button
                                    key={dept}
                                    onClick={() => {
                                        setSelectedDept(dept);
                                        setVisible(12);
                                    }}
                                    className={`rounded-xl px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                                        selectedDept === dept
                                            ? 'bg-primary-700 text-gold-100 shadow-sm'
                                            : 'bg-ivory text-gray-600 hover:bg-gold-50 hover:text-primary-700'
                                    }`}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                            <div className="md:col-span-8">
                                <SearchBar
                                    placeholder="Cari nama dosen, NIP, atau kepakaran hukum..."
                                    value={search}
                                    onChange={(event) => {
                                        setSearch(event.target.value);
                                        setVisible(12);
                                    }}
                                />
                            </div>
                            <div className="md:col-span-4">
                                <select
                                    value={selectedRank}
                                    onChange={(event) => {
                                        setSelectedRank(event.target.value);
                                        setVisible(12);
                                    }}
                                    className="w-full rounded-xl border border-gold-500/25 bg-white px-4 py-3 text-sm font-medium text-gray-700 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                >
                                    {ranks.map((rank) => (
                                        <option key={rank} value={rank}>
                                            {rank === 'Semua' ? 'Semua Jabatan Fungsional' : rank}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-xs font-medium text-gray-500">
                            Menampilkan <strong className="text-primary-700">{shown.length}</strong> dari{' '}
                            <strong className="text-primary-700">{filtered.length}</strong> dosen
                        </p>
                    </div>

                    {shown.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {shown.map((lecturer) => (
                                    <DosenCard
                                        key={lecturer.id}
                                        name={lecturer.name}
                                        nip={lecturer.nip}
                                        fungsional={lecturer.fungsional}
                                        pangkat={lecturer.pangkat}
                                        jabatan={lecturer.jabatan}
                                        rumpun={lecturer.rumpun}
                                        departemen={lecturer.departemen}
                                        photo={lecturer.photo}
                                        email={lecturer.photo ? 'hukum@usk.ac.id' : ''}
                                    />
                                ))}
                            </div>

                            {visible < filtered.length && (
                                <div className="mt-8 text-center">
                                    <button
                                        onClick={() => setVisible((value) => value + 12)}
                                        className="rounded-xl bg-primary-700 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-800"
                                    >
                                        Tampilkan Lebih Banyak ({filtered.length - visible} lagi)
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="rounded-2xl border border-gold-500/20 bg-white py-16 text-center">
                            <p className="text-sm font-medium text-gray-500">Tidak ada dosen yang cocok dengan filter Anda.</p>
                        </div>
                    )}

                    <p className="mt-8 text-center text-[10px] leading-relaxed text-gray-500">
                        Sumber: laman resmi Program Studi Ilmu Hukum FH USK (sih.fh.usk.ac.id/dosen). Data dapat
                        berubah sewaktu-waktu sesuai SK dan pembaruan kepegawaian.
                    </p>
                </div>
            </section>
        </MainLayout>
    );
}
