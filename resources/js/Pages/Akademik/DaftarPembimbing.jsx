import { useMemo, useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import SearchBar from '../../Components/SearchBar';
import { lecturers } from '../../data/fhUsk';

const departments = ['Semua', 'Hukum Keperdataan', 'Hukum Pidana', 'Hukum Tata Negara', 'Hukum Administrasi Negara', 'Hukum Internasional', 'Hukum dan Masyarakat'];

export default function DaftarPembimbing() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Daftar Pembimbing', href: '#' },
    ];

    const [search, setSearch] = useState('');
    const [selectedDept, setSelectedDept] = useState('Semua');

    const filtered = useMemo(() => {
        const query = search.toLowerCase();
        return lecturers.filter((lecturer) => {
            const matchDept = selectedDept === 'Semua' || lecturer.departemen === selectedDept;
            const matchSearch =
                lecturer.name.toLowerCase().includes(query) ||
                lecturer.rumpun.toLowerCase().includes(query) ||
                lecturer.departemen.toLowerCase().includes(query);
            return matchDept && matchSearch;
        });
    }, [search, selectedDept]);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Daftar Pembimbing Tugas Akhir</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Informasi dosen pembimbing tugas akhir (skripsi) Program Studi Sarjana Ilmu Hukum Fakultas
                        Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-8 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Data Resmi</p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-700">
                            Daftar pembimbing dan mahasiswa bimbingan terbaru tersedia di laman resmi{' '}
                            <a
                                href="https://sih.fh.usk.ac.id/daftar-pembimbing-mahasiswa/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-primary-700 hover:underline"
                            >
                                SIH FH USK — Daftar Pembimbing & Mahasiswa
                            </a>
                            . Halaman ini menampilkan daftar dosen yang dapat menjadi pembimbing sesuai rumpun
                            keilmuan.
                        </p>
                    </div>

                    <SectionTitle
                        eyebrow="Dosen Pembimbing"
                        title="Pilih Pembimbing Sesuai Rumpun Keilmuan"
                        subtitle="Gunakan filter departemen dan pencarian untuk menemukan dosen dengan kepakaran yang sesuai dengan topik tugas akhir Anda."
                    />

                    <div className="mb-8 rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex flex-wrap gap-2">
                            {departments.map((dept) => (
                                <button
                                    key={dept}
                                    onClick={() => setSelectedDept(dept)}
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
                        <SearchBar
                            placeholder="Cari nama dosen atau kepakaran hukum..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-primary-800 text-[10px] uppercase tracking-wider text-gold-100">
                                    <tr>
                                        <th className="px-5 py-4">No</th>
                                        <th className="px-5 py-4">Nama Dosen</th>
                                        <th className="px-5 py-4">Rumpun Keilmuan</th>
                                        <th className="px-5 py-4">Jabatan Fungsional</th>
                                        <th className="px-5 py-4">Departemen</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gold-500/10">
                                    {filtered.map((lecturer, index) => (
                                        <tr key={lecturer.id} className="transition-colors hover:bg-gold-50/50">
                                            <td className="px-5 py-4 text-xs font-bold text-gray-500">{String(index + 1).padStart(2, '0')}</td>
                                            <td className="px-5 py-4">
                                                <p className="text-xs font-bold text-gray-900">{lecturer.name}</p>
                                                <p className="text-[10px] text-gray-500">NIP: {lecturer.nip}</p>
                                            </td>
                                            <td className="px-5 py-4 text-xs text-gray-700">{lecturer.rumpun}</td>
                                            <td className="px-5 py-4 text-xs text-gray-700">{lecturer.fungsional}</td>
                                            <td className="px-5 py-4">
                                                <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary-700">
                                                    {lecturer.departemen}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-8 rounded-2xl bg-maroon-gradient p-6 text-white">
                        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <h3 className="font-display text-lg font-bold text-gold-300">Butuh Panduan Tugas Akhir?</h3>
                                <p className="mt-1 text-xs leading-relaxed text-rose-100/75">
                                    Unduh Buku Panduan Penulisan Tugas Akhir dan formulir pendaftaran seminar proposal.
                                </p>
                            </div>
                            <a
                                href="https://law.usk.ac.id/wp-content/uploads/2021/09/Buku-Panduan-Tugas-Akhir.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 rounded-xl bg-gold-gradient px-5 py-3 text-xs font-extrabold text-primary-900"
                            >
                                Unduh Panduan
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
