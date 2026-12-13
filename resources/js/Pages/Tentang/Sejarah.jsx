import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import { faculty } from '../../data/fhUsk';

const milestones = [
    {
        year: '1960',
        title: 'Pendirian Perguruan Tinggi Rakyat Ilmu Hukum dan Pengetahuan Masyarakat',
        desc: 'Pada November 1960, enam tokoh pendidikan — Dr. T. Iskandar, Yahya Zamzami, Drs. Ahmad Sadiq, Ibrahim Husein, M.A., Drs. Marzuki Nyakman, dan Overste Sri Hardiman, BcHK — memprakarsai berdirinya perguruan tinggi hukum swasta di Aceh.',
    },
    {
        year: '1961',
        title: 'Resmi Menjadi Fakultas Hukum dan Pengetahuan Masyarakat USK',
        desc: 'Melalui SK Menteri PTIP No. 10 Tahun 1961 tertanggal 20 Juli 1961, perguruan tinggi rakyat tersebut ditetapkan sebagai Fakultas Hukum dan Pengetahuan Masyarakat dalam lingkungan Universitas Syiah Kuala. Peresmiannya dilakukan bersamaan dengan peresmian USK pada 2 September 1961.',
    },
    {
        year: '2004',
        title: 'Akreditasi A Pertama untuk Program Studi Ilmu Hukum',
        desc: 'Program Studi Ilmu Hukum memperoleh peringkat akreditasi A dari BAN-PT, menandai pengakuan nasional atas mutu pendidikan hukum FH USK.',
    },
    {
        year: '2009',
        title: 'Akreditasi A Kembali & Perintisan International Class',
        desc: 'FH USK mempertahankan peringkat A dan mulai menyelenggarakan International Class Program (ICP) sebagai langkah internasionalisasi pendidikan hukum.',
    },
    {
        year: '2012',
        title: 'Pendirian Program Doktor Ilmu Hukum (S3)',
        desc: 'Berdasarkan SK Dirjen Dikti No. 398/E/O/2012 tanggal 23 November 2012, Program Studi Doktor Ilmu Hukum FH USK resmi didirikan.',
    },
    {
        year: '2022',
        title: 'Akreditasi Unggul Program Studi S1 Ilmu Hukum',
        desc: 'BAN-PT menetapkan peringkat Unggul melalui SK No. 4679/SK/BAN-PT/Ak.KP/S/VII/2022 tanggal 26 Juli 2022.',
    },
    {
        year: '2025',
        title: 'Pembaruan Akreditasi Unggul & Penguatan Guru Besar',
        desc: 'Akreditasi Unggul S1 diperbarui melalui SK No. 6692/SK/BAN-PT/Ak.Ppj/S/V/2025. Pada Desember 2025, empat dosen FH USK resmi menerima gelar Guru Besar.',
    },
    {
        year: '2026',
        title: 'Kepemimpinan Baru & Internasionalisasi',
        desc: 'Prof. Dr. Zahratul Idami, S.H., M.Hum. dilantik sebagai Dekan periode 2026–2030. FH USK memperluas jejaring internasional melalui kerja sama dengan UniSZA, UiTM, IIUM, Kiel University, dan mitra lainnya.',
    },
];

const goals = [
    'Menghasilkan lulusan yang memiliki kompetensi dan karakter law-preneur yang kompetitif.',
    'Menghasilkan penelitian hukum yang unggul, inovatif, berdaya saing, dan berkelanjutan.',
    'Menghasilkan pengabdian hukum kepada masyarakat yang bermanfaat dan berkelanjutan.',
    'Menghasilkan kerja sama lembaga di tingkat nasional dan internasional yang saling menguntungkan dan berkelanjutan.',
    'Mewujudkan manajemen mutu terpadu di bidang Tridharma Perguruan Tinggi dan tata kelola yang akuntabel.',
];

export default function Sejarah() {
    const breadcrumbItems = [
        { label: 'Profil', href: '/tentang/sejarah' },
        { label: 'Sejarah & Visi Misi', href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            {/* Page header */}
            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-500/15" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <div className="max-w-3xl">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Profil Fakultas</span>
                        <h1 className="font-display mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                            Sejarah & Visi Misi
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                            Menelusuri jejak pengabdian Fakultas Hukum Universitas Syiah Kuala sejak 1961, serta arah
                            pengembangan fakultas menuju keunggulan nasional dan internasional.
                        </p>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <div className="relative">
                                <div className="absolute -inset-3 rounded-[2rem] border border-gold-500/30" />
                                <img
                                    src="/images/fh-building.webp"
                                    alt="Gedung Fakultas Hukum Universitas Syiah Kuala"
                                    className="relative h-[360px] w-full rounded-[1.6rem] object-cover shadow-2xl"
                                />
                                <div className="absolute bottom-5 left-5 rounded-xl bg-primary-900/90 px-4 py-3 text-white backdrop-blur-sm">
                                    <p className="font-display text-2xl font-bold text-gold-300">1961</p>
                                    <p className="text-[10px] font-bold uppercase tracking-wider">Tahun Berdiri</p>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-7">
                            <SectionTitle
                                eyebrow="Kilas Balik"
                                title="Berakar dari Semangat Pembaharuan Hukum Tanah Rencong"
                                subtitle="Fakultas Hukum USK lahir beriringan dengan aspirasi masyarakat Aceh untuk memiliki pusat pendidikan tinggi hukum yang bermartabat, berpegang teguh pada syariat, adat, dan konstitusi Negara Kesatuan Republik Indonesia."
                            />
                            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                                Fakultas Hukum Universitas Syiah Kuala berasal dari Perguruan Tinggi Rakyat Ilmu Hukum
                                dan Pengetahuan Masyarakat yang didirikan pada November 1960. Setelah ditetapkan sebagai
                                fakultas negeri melalui SK Menteri PTIP No. 10 Tahun 1961, fakultas ini resmi menjadi
                                bagian dari Universitas Syiah Kuala pada 2 September 1961.
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                                Kini FH USK menyelenggarakan empat program studi — S1 Ilmu Hukum, S2 Magister Ilmu Hukum,
                                S2 Magister Kenotariatan, dan S3 Doktor Ilmu Hukum — dengan dukungan 102 dosen dan tenaga
                                pendidik serta lebih dari 2.600 mahasiswa.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <span className="rounded-full bg-gold-gradient px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-primary-900">
                                    {faculty.founded}
                                </span>
                                <span className="rounded-full border border-gold-500/30 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-700">
                                    Akreditasi S1: Unggul
                                </span>
                                <span className="rounded-full border border-gold-500/30 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-700">
                                    4 Program Studi
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visi Misi */}
            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Arah Pengembangan"
                        title="Visi, Misi & Tujuan Fakultas"
                        subtitle="Rumusan arah strategis FH USK yang menjadi landasan pendidikan, penelitian, pengabdian, dan tata kelola fakultas."
                        centered
                    />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <div className="relative h-full overflow-hidden rounded-2xl bg-maroon-gradient p-8 text-white shadow-maroon">
                                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                                <div className="relative">
                                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-gradient font-display text-xl font-black text-primary-900">
                                        V
                                    </span>
                                    <h3 className="font-display mt-5 text-2xl font-bold text-gold-200">Visi Fakultas</h3>
                                    <p className="mt-4 text-base leading-relaxed text-rose-50/90">
                                        “{faculty.vision}”
                                    </p>
                                    <p className="mt-6 border-t border-white/15 pt-4 text-[11px] leading-relaxed text-rose-100/75">
                                        Visi ini selaras dengan visi Universitas Syiah Kuala sebagai universitas
                                        sosio-teknopreneur yang inovatif, mandiri, dan terkemuka di tingkat global.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="h-full rounded-2xl border border-gold-500/25 bg-ivory p-8 shadow-sm">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-700 font-display text-xl font-black text-gold-200">
                                        M
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-primary-900">Misi Fakultas</h3>
                                </div>
                                <ul className="space-y-3">
                                    {faculty.mission.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600">
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-[10px] font-bold text-primary-700">
                                                {index + 1}
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 rounded-2xl border border-gold-500/25 bg-ivory p-8">
                        <h3 className="font-display mb-5 text-xl font-bold text-primary-900">Tujuan Fakultas</h3>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            {goals.map((goal, index) => (
                                <div key={index} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-gray-600">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-[10px] font-bold text-gold-200">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    {goal}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="bg-ivory-dark/40 py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Tonggak Sejarah"
                        title="Perjalanan Panjang FH USK"
                        subtitle="Dari perguruan tinggi rakyat pada 1960 hingga menjadi fakultas hukum terkemuka di ujung barat Nusantara."
                    />

                    <div className="relative ml-4 border-l-2 border-gold-500/30 pl-8 md:ml-32 md:pl-10">
                        {milestones.map((item, index) => (
                            <div key={index} className="relative mb-8 last:mb-0">
                                <div className="mb-2 md:absolute md:-left-44 md:mb-0 md:w-36 md:text-right">
                                    <span className="inline-block rounded-lg bg-primary-700 px-3 py-1 text-xs font-bold text-gold-200 shadow-sm">
                                        {item.year}
                                    </span>
                                </div>
                                <div className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-ivory-dark bg-gold-500 shadow md:-left-[49px]" />
                                <div className="rounded-xl border border-gold-500/20 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
                                    <h4 className="text-base font-bold text-primary-900">{item.title}</h4>
                                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-white py-14">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-gold-500/30 bg-ivory p-8 md:flex-row">
                        <div>
                            <h3 className="font-display text-2xl font-bold text-primary-900">Mengenal Lebih Dekat FH USK</h3>
                            <p className="mt-1 text-sm text-gray-600">Lihat profil pimpinan, struktur organisasi, dan status akreditasi fakultas.</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/tentang/profil-pimpinan" className="rounded-xl bg-primary-700 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-800">
                                Profil Pimpinan
                            </Link>
                            <Link href="/tentang/akreditasi" className="rounded-xl border border-gold-500/40 px-5 py-3 text-xs font-bold text-primary-700 transition-colors hover:bg-gold-50">
                                Status Akreditasi
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
