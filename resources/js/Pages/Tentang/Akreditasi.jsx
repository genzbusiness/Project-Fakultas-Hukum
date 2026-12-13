import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DownloadCard from '../../Components/DownloadCard';
import { programs } from '../../data/fhUsk';

export default function Akreditasi() {
    const breadcrumbItems = [
        { label: 'Profil', href: '/tentang/sejarah' },
        { label: 'Akreditasi', href: '#' },
    ];

    const s1 = programs.find((program) => program.level === 'S1');

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Penjaminan Mutu</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Status Akreditasi Program Studi</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Komitmen penjaminan mutu berkelanjutan Fakultas Hukum Universitas Syiah Kuala yang diakui secara
                        nasional oleh BAN-PT.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    {/* Highlight */}
                    <div className="relative mb-12 overflow-hidden rounded-2xl border border-gold-500/30 bg-white shadow-xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12">
                            <div className="relative bg-maroon-gradient p-8 text-white lg:col-span-7 md:p-10">
                                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                                <div className="relative">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-300">
                                        Akreditasi Program Studi Sarjana
                                    </span>
                                    <h2 className="font-display mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                                        Peringkat <span className="text-gold-300">UNGGUL</span>
                                    </h2>
                                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-rose-100/80">
                                        Program Studi Sarjana Ilmu Hukum FH USK meraih peringkat akreditasi tertinggi dari
                                        Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT), membuktikan standar kurikulum,
                                        kualitas dosen, dan fasilitas perkuliahan yang unggul.
                                    </p>
                                    <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-gold-500/30 bg-white/5 px-4 py-3 text-[11px] text-rose-100/80">
                                        <span className="font-bold text-gold-300">SK BAN-PT:</span>
                                        <span className="font-mono">{s1.sk}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-center bg-gold-gradient p-8 lg:col-span-5">
                                <div className="text-center text-primary-900">
                                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary-900/20 bg-white/40">
                                        <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                        </svg>
                                    </div>
                                    <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.2em]">Masa Berlaku</p>
                                    <p className="font-display mt-1 text-2xl font-black">s.d. {s1.validUntil}</p>
                                    <p className="mt-2 text-[10px] font-medium opacity-70">Berdasarkan SK BAN-PT 2025</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <SectionTitle
                        eyebrow="Rekap Akreditasi"
                        title="Daftar Akreditasi Seluruh Program Studi"
                        subtitle="Status akreditasi empat program studi FH USK berdasarkan data resmi BAN-PT dan Portal Data USK."
                    />

                    <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-primary-800 text-[10px] uppercase tracking-wider text-gold-100">
                                    <tr>
                                        <th className="px-6 py-4">Program Studi</th>
                                        <th className="px-6 py-4">Nomor SK BAN-PT</th>
                                        <th className="px-6 py-4">Peringkat</th>
                                        <th className="px-6 py-4">Masa Berlaku</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gold-500/10">
                                    {programs.map((row) => (
                                        <tr key={row.name} className="transition-colors hover:bg-gold-50/50">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-gray-900">{row.name}</p>
                                                <p className="text-[10px] font-medium text-gray-500">{row.level} · Ketua: {row.head}</p>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-[11px]">{row.sk}</td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                                                        row.accreditation === 'Unggul'
                                                            ? 'bg-gold-gradient text-primary-900'
                                                            : 'bg-primary-700 text-gold-100'
                                                    }`}
                                                >
                                                    {row.accreditation}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-semibold">{row.validUntil}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                                    Aktif
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* APT */}
                    <div className="mt-8 rounded-2xl border border-gold-500/25 bg-gold-50 p-6">
                        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Akreditasi Perguruan Tinggi</p>
                                <h3 className="mt-1 font-display text-xl font-bold text-primary-900">
                                    Universitas Syiah Kuala — Sertifikat APT 2025–2030
                                </h3>
                                <p className="mt-1 text-xs text-gray-600">
                                    FH USK berada di bawah naungan USK yang memiliki sertifikat akreditasi perguruan tinggi
                                    periode 2025–2030.
                                </p>
                            </div>
                            <a
                                href="https://sih.fh.usk.ac.id/storage/2026/09/2025-2030_Sertifikat-APT-USK-4-1.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 rounded-xl bg-primary-700 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-800"
                            >
                                Unduh Sertifikat APT
                            </a>
                        </div>
                    </div>

                    {/* Downloads */}
                    <div className="mt-12">
                        <SectionTitle
                            eyebrow="Dokumen Resmi"
                            title="Unduh Sertifikat Akreditasi"
                            subtitle="Salinan resmi sertifikat akreditasi BAN-PT untuk keperluan beasiswa, CPNS, dan registrasi alumni."
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {programs.map((program) => (
                                <DownloadCard
                                    key={program.name}
                                    title={`Sertifikat Akreditasi ${program.name} (${program.accreditation})`}
                                    description={`SK BAN-PT No. ${program.sk}, berlaku sampai ${program.validUntil}.`}
                                    fileSize="—"
                                    fileType="PDF"
                                    downloadUrl="https://sih.fh.usk.ac.id/akreditasi/"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
