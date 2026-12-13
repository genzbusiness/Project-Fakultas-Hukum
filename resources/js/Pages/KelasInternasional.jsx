import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import { leadership, partners } from '../data/fhUsk';

const benefits = [
    'Perkuliahan diselenggarakan dalam Bahasa Inggris (English-medium instruction) dengan pendekatan komparatif.',
    'Kesempatan credit transfer, student exchange, dan short course ke universitas mitra di Asia, Eropa, dan Australia.',
    'Fasilitas Smart Classroom, akses jurnal internasional, dan perpustakaan digital.',
    'Pelatihan intensif international moot court dan legal drafting dalam Bahasa Inggris.',
    'Materi hukum komparatif: ASEAN Law, International Trade Law, Human Rights Law, dan Marine Environmental Law.',
    'Jejaring dengan praktisi, diplomat, dan akademisi internasional melalui kuliah tamu dan seminar.',
];

export default function KelasInternasional() {
    const breadcrumbItems = [{ label: 'Kelas Internasional', href: '/kelas-internasional' }];
    const head = leadership.sectionHeads.find((person) => person.position.includes('Kelas Internasional'));

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            {/* Hero */}
            <section className="relative overflow-hidden bg-maroon-gradient py-16 text-white md:py-24">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold-500/15" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <span className="inline-block rounded-full border border-gold-500/40 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                                International Class Program
                            </span>
                            <h1 className="font-display mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                                Kelas Internasional FH USK
                            </h1>
                            <p className="font-display mt-2 text-lg italic text-gold-300">
                                Global Competence, Universal Justice
                            </p>
                            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                                Program kelas internasional Fakultas Hukum Universitas Syiah Kuala yang membekali calon
                                yuris dengan kemampuan analisis hukum lintas batas, kemahiran advokasi internasional, dan
                                kefasihan bernegosiasi dalam forum global.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="/kontak" className="rounded-xl bg-gold-gradient px-6 py-3.5 text-sm font-extrabold text-primary-900 shadow-gold transition-transform hover:-translate-y-0.5">
                                    Konsultasi Pendaftaran
                                </Link>
                                <Link href="/dokumen" className="rounded-xl border border-white/40 bg-black/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold-300 hover:text-gold-200">
                                    Unduh Informasi ICP
                                </Link>
                            </div>
                        </div>
                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-gold-500/30 bg-white/5 p-6 backdrop-blur-sm">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">Kepala Bagian Kelas Internasional</p>
                                <p className="font-display mt-2 text-xl font-bold text-white">{head?.name || 'Eka Kurniasari, S.H., M.H., LL.M.'}</p>
                                <p className="mt-1 text-xs text-rose-100/70">Dosen FH USK · Pengelola ICP</p>
                                <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-[11px] text-rose-100/75">
                                    <p>• Berdiri sejak 2009 dengan dukungan Nuffic/CINOP-Netherlands.</p>
                                    <p>• Terbuka bagi mahasiswa S1 Ilmu Hukum FH USK.</p>
                                    <p>• Kurikulum dwibahasa dan berorientasi global.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Keunggulan Program"
                        title="Mengapa Memilih Kelas Internasional?"
                        subtitle="Standar pendidikan tinggi hukum bereputasi global yang dihadirkan di jantung Universitas Syiah Kuala."
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {benefits.map((benefit, index) => (
                            <div key={benefit} className="flex items-start gap-3 rounded-xl border border-gold-500/20 bg-white p-5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-[10px] font-bold text-gold-200">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <p className="text-xs leading-relaxed text-gray-700">{benefit}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="bg-ivory-dark/40 py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Jejaring Global"
                        title="Universitas & Lembaga Mitra"
                        subtitle="Kolaborasi pertukaran mahasiswa, riset bersama, short course, dan visiting lecturer dengan mitra internasional FH USK."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {partners.map((partner) => (
                            <div key={partner.name} className="group rounded-2xl border border-gold-500/20 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-lg">
                                <div className="text-4xl">{partner.flag}</div>
                                <h4 className="mt-3 text-sm font-bold leading-snug text-primary-900">{partner.name}</h4>
                                <p className="mt-1 text-[10px] font-medium text-gray-500">{partner.country}</p>
                                <span className="mt-3 inline-block rounded-full bg-gold-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary-700">
                                    {partner.program}
                                </span>
                                <p className="mt-2 text-[10px] text-gray-500">{partner.year}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="relative overflow-hidden rounded-2xl bg-maroon-gradient p-8 text-white shadow-maroon md:p-12">
                        <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                            <div>
                                <h2 className="font-display text-2xl font-bold text-gold-200 md:text-3xl">Siap Berkiprah di Panggung Global?</h2>
                                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-rose-100/75">
                                    Bergabunglah dengan International Class Program FH USK dan perluas wawasan hukum Anda
                                    melalui pengalaman belajar lintas negara.
                                </p>
                            </div>
                            <div className="flex shrink-0 flex-wrap gap-3">
                                <Link href="/kontak" className="rounded-xl bg-gold-gradient px-6 py-3 text-xs font-extrabold text-primary-900">
                                    Hubungi Kami
                                </Link>
                                <a
                                    href="https://pmb.usk.ac.id"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-xl border border-gold-500/40 px-6 py-3 text-xs font-bold text-gold-200 transition-colors hover:bg-white/10"
                                >
                                    Info PMB
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
