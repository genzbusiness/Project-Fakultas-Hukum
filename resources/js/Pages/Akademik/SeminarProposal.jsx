import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

const steps = [
    { title: 'Pengajuan Judul & Topik', desc: 'Mahasiswa mengajukan judul proposal sesuai rumpun keilmuan dan berkonsultasi dengan calon pembimbing.' },
    { title: 'Penetapan Pembimbing', desc: 'Program studi menetapkan dosen pembimbing berdasarkan kepakaran dan ketersediaan kuota bimbingan.' },
    { title: 'Proses Bimbingan', desc: 'Mahasiswa menyusun proposal dan melaksanakan bimbingan minimal sesuai ketentuan prodi, dengan kartu bimbingan.' },
    { title: 'Pendaftaran Seminar', desc: 'Pendaftaran dilakukan melalui SIH/SIAKAD dengan melengkapi berkas persyaratan dan persetujuan pembimbing.' },
    { title: 'Pelaksanaan Seminar', desc: 'Seminar proposal dilaksanakan di ruang seminar FH USK dan diuji oleh tim penguji.' },
    { title: 'Revisi & Lanjut Penelitian', desc: 'Mahasiswa merevisi proposal berdasarkan masukan penguji, lalu melanjutkan penelitian dan penulisan skripsi.' },
];

const requirements = [
    'Telah memenuhi syarat akademik yang ditetapkan Program Studi Sarjana Ilmu Hukum.',
    'Memiliki dosen pembimbing yang ditetapkan oleh program studi.',
    'Kartu bimbingan yang telah ditandatangani dosen pembimbing.',
    'Proposal skripsi sesuai format Buku Panduan Penulisan Tugas Akhir FH USK.',
    'Bukti bebas plagiasi/Turnitin sesuai ambang batas yang ditetapkan.',
    'Berkas administratif lain sesuai pengumuman Subbag Akademik.',
];

export default function SeminarProposal() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Seminar Proposal', href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Seminar Proposal Skripsi</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Informasi alur, persyaratan, dan pelaksanaan seminar proposal mahasiswa Program Studi Sarjana
                        Ilmu Hukum Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-10 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Jadwal Resmi</p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-700">
                            Jadwal seminar proposal dan daftar mahasiswa terbaru diumumkan melalui{' '}
                            <a href="https://sih.fh.usk.ac.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                                SIH FH USK
                            </a>{' '}
                            dan kanal resmi program studi. Silakan hubungi Subbag Akademik untuk informasi lebih lanjut.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <SectionTitle
                                eyebrow="Alur Proses"
                                title="Tahapan Seminar Proposal"
                                subtitle="Enam tahapan utama yang perlu dilalui mahasiswa sebelum dan setelah seminar proposal."
                            />
                            <div className="space-y-3">
                                {steps.map((step, index) => (
                                    <div key={step.title} className="flex gap-4 rounded-xl border border-gold-500/20 bg-white p-5">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-700 font-display text-sm font-bold text-gold-200">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-primary-900">{step.title}</h3>
                                            <p className="mt-1 text-xs leading-relaxed text-gray-600">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                                <h3 className="font-display text-lg font-bold text-primary-900">Persyaratan</h3>
                                <ul className="mt-4 space-y-3">
                                    {requirements.map((item, index) => (
                                        <li key={index} className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-600">
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-[9px] font-bold text-primary-700">
                                                ✓
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-6 rounded-2xl bg-maroon-gradient p-6 text-white shadow-maroon">
                                <h3 className="font-display text-lg font-bold text-gold-300">Dokumen & Layanan</h3>
                                <p className="mt-1 text-xs leading-relaxed text-rose-100/75">
                                    Unduh panduan penulisan dan formulir pendaftaran melalui pusat unduhan FH USK.
                                </p>
                                <div className="mt-4 space-y-2">
                                    <Link href="/dokumen" className="block rounded-xl bg-gold-gradient px-4 py-3 text-center text-[10px] font-extrabold uppercase tracking-wider text-primary-900">
                                        Pusat Unduhan
                                    </Link>
                                    <Link href="/kontak" className="block rounded-xl border border-gold-500/30 bg-white/5 px-4 py-3 text-center text-[10px] font-bold uppercase tracking-wider text-gold-200 transition-colors hover:bg-white/10">
                                        Hubungi Subbag Akademik
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
