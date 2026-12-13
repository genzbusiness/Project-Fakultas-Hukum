import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

const steps = [
    { title: 'Penyelesaian Mata Kuliah', desc: 'Mahasiswa telah menempuh dan lulus seluruh mata kuliah yang dipersyaratkan dalam kurikulum.' },
    { title: 'Seminar Proposal', desc: 'Mahasiswa telah melaksanakan seminar proposal dan memperoleh persetujuan untuk melanjutkan penelitian.' },
    { title: 'Bimbingan & Penulisan', desc: 'Penyusunan skripsi dilakukan di bawah bimbingan dosen pembimbing dengan kartu bimbingan.' },
    { title: 'Verifikasi Berkas', desc: 'Berkas sidang diverifikasi oleh operator prodi, meliputi bebas pustaka, bebas plagiasi, dan persetujuan pembimbing.' },
    { title: 'Sidang Munaqasyah', desc: 'Sidang akhir dilaksanakan di hadapan tim penguji sesuai jadwal yang ditetapkan program studi.' },
    { title: 'Revisi & Yudisium', desc: 'Mahasiswa melakukan revisi naskah, menyerahkan berkas final, dan mengikuti yudisium kelulusan.' },
];

const requirements = [
    'Telah lulus seluruh mata kuliah dan memperoleh jumlah SKS yang dipersyaratkan.',
    'Telah melaksanakan seminar proposal dan mendapatkan persetujuan pembimbing.',
    'Naskah skripsi final sesuai format Buku Panduan Penulisan Tugas Akhir FH USK.',
    'Surat keterangan bebas pustaka dari Ruang Baca FH USK.',
    'Bukti bebas plagiasi/Turnitin sesuai ambang batas yang ditetapkan.',
    'Bukti kemampuan bahasa Inggris/TOEFL sesuai ketentuan prodi.',
    'Persetujuan dosen pembimbing dan berkas administratif lainnya.',
];

export default function SidangAkhir() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Sidang Akhir', href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Sidang Akhir / Munaqasyah</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Informasi persyaratan, alur, dan pelaksanaan sidang akhir skripsi mahasiswa Fakultas Hukum
                        Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-10 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Informasi Penting</p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-700">
                            Pendaftaran sidang akhir dibuka sesuai jadwal yang diumumkan program studi. Pastikan seluruh
                            berkas telah diverifikasi sebelum tenggat. Informasi resmi tersedia di{' '}
                            <a href="https://sih.fh.usk.ac.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                                SIH FH USK
                            </a>
                            .
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <SectionTitle
                                eyebrow="Alur Proses"
                                title="Tahapan Sidang Akhir"
                                subtitle="Enam tahapan menuju kelulusan sarjana hukum di FH USK."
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
                                <h3 className="font-display text-lg font-bold text-primary-900">Persyaratan Sidang</h3>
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
                                <h3 className="font-display text-lg font-bold text-gold-300">Formulir & Panduan</h3>
                                <p className="mt-1 text-xs leading-relaxed text-rose-100/75">
                                    Unduh formulir bebas syarat sidang, panduan tugas akhir, dan dokumen pendukung lainnya.
                                </p>
                                <div className="mt-4 space-y-2">
                                    <Link href="/dokumen" className="block rounded-xl bg-gold-gradient px-4 py-3 text-center text-[10px] font-extrabold uppercase tracking-wider text-primary-900">
                                        Pusat Unduhan
                                    </Link>
                                    <a
                                        href="https://law.usk.ac.id/wp-content/uploads/2021/09/Buku-Panduan-Tugas-Akhir.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block rounded-xl border border-gold-500/30 bg-white/5 px-4 py-3 text-center text-[10px] font-bold uppercase tracking-wider text-gold-200 transition-colors hover:bg-white/10"
                                    >
                                        Panduan Tugas Akhir
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
