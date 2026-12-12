import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import HeroSlider from '../Components/HeroSlider';
import NewsCard from '../Components/NewsCard';
import SectionTitle from '../Components/SectionTitle';
import StatsCounter from '../Components/StatsCounter';
import TestimoniCard from '../Components/TestimoniCard';

export default function Beranda({ stats = [], berita = [], testimoni = [] }) {
    const departments = [
        {
            name: 'Hukum Pidana',
            slug: 'hukum-pidana',
            desc: 'Mengkaji sistem hukum pidana materiil, formil, kriminologi, viktimologi, dan sistem peradilan pidana kontemporer.',
            count: '18 Dosen',
        },
        {
            name: 'Hukum Perdata',
            slug: 'hukum-perdata',
            desc: 'Fokus pada hukum perdata bisnis, perikatan, hukum adat, hukum keluarga, dan penyelesaian sengketa perdata.',
            count: '22 Dosen',
        },
        {
            name: 'Hukum Tata Negara (HTN)',
            slug: 'hukum-tata-negara',
            desc: 'Mendalami hukum konstitusi, keparlemenan, peradilan tata negara, hak asasi manusia, dan kelembagaan negara.',
            count: '16 Dosen',
        },
        {
            name: 'Hukum Internasional',
            slug: 'hukum-internasional',
            desc: 'Kajian hukum perjanjian internasional, hukum laut, hukum humaniter, dan hubungan diplomatik antarnegara.',
            count: '14 Dosen',
        },
        {
            name: 'Hukum Administrasi Negara (HAN)',
            slug: 'hukum-administrasi-negara',
            desc: 'Kajian tata kelola pemerintahan yang baik, hukum perizinan, kebijakan publik, dan peradilan tata usaha negara.',
            count: '15 Dosen',
        },
    ];

    const quickAnnouncements = [
        {
            tag: 'Penting',
            title: 'Pemberitahuan Batas Masa Studi Mahasiswa Angkatan 2019/2020',
            date: '18 November 2026',
            link: '/pengumuman',
        },
        {
            tag: 'Akademik',
            title: 'Pendaftaran Seminar Proposal & Sidang Skripsi Gelombang IV Dibuka',
            date: '14 November 2026',
            link: '/akademik/seminar-proposal',
        },
        {
            tag: 'Unduhan',
            title: 'Pedoman Penulisan Skripsi & Karya Tulis Ilmiah Edisi Terbaru 2026',
            date: '02 November 2026',
            link: '/dokumen',
        },
    ];

    return (
        <MainLayout>
            <HeroSlider />

            {/* Quick Strip */}
            <section className="bg-[#450a0a] text-white py-3 border-b border-[#991b1b]/30">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d4a843] text-gray-900 uppercase tracking-wide">
                            Info Terkini
                        </span>
                        <span className="text-gray-200">
                            Pendaftaran Kelas Internasional (IUP Law) Semester Genap 2026/2027 telah dibuka!
                        </span>
                    </div>
                    <Link
                        href="/kelas-internasional"
                        className="text-[#d4a843] hover:underline font-medium flex items-center gap-1 text-xs md:text-sm"
                    >
                        Lihat Ketentuan
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* Sambutan Dekan */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5 relative">
                            <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-tr from-[#7f1d1d] to-[#991b1b] p-1">
                                <div className="h-96 rounded-xl bg-gradient-to-b from-[#991b1b]/80 to-[#450a0a] flex flex-col items-center justify-end p-6 text-white text-center">
                                    <div className="w-24 h-24 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-3xl font-bold mb-4 shadow-inner">
                                        MF
                                    </div>
                                    <h4 className="text-xl font-bold">Prof. Dr. M. Faisal, S.H., M.Hum.</h4>
                                    <p className="text-[#d4a843] text-sm font-medium">Dekan Fakultas Hukum USK</p>
                                    <p className="text-xs text-gray-300 mt-1">Periode 2024 - 2028</p>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#d4a843] text-gray-900 font-bold px-6 py-4 rounded-xl shadow-lg border-2 border-white">
                                <span className="block text-2xl font-black">65+</span>
                                <span className="text-xs uppercase tracking-wider">Tahun Mengabdi</span>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-1 bg-[#d4a843]" />
                                <span className="text-[#991b1b] font-semibold text-sm uppercase tracking-wider">
                                    Sambutan Pimpinan
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                                Menegakkan Keadilan, Membangun Peradaban Berwawasan Global
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4 text-justify">
                                Selamat datang di portal resmi Sistem Informasi Hukum (SIH) Fakultas Hukum Universitas Syiah Kuala (FH USK), Banda Aceh.
                                Sebagai salah satu fakultas hukum tertua dan terkemuka di ujung barat Nusantara, kami bertekad mencetak sarjana hukum yang berkarakter moral kuat, unggul secara intelektual, dan responsif terhadap dinamika hukum nasional maupun internasional.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8 text-justify">
                                Dengan dukungan kurikulum mutakhir, program Kelas Internasional (IUP), peradilan semu (moot court) berstandar internasional, serta sinergi erat dengan Mahkamah Konstitusi, Mahkamah Agung, dan penegak hukum lainnya, kami siap mengantarkan mahasiswa menjadi insan hukum masa depan.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href="/tentang/profil-pimpinan"
                                    className="px-6 py-3 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-medium rounded-xl shadow-md transition-all flex items-center gap-2"
                                >
                                    Profil Pimpinan Lengkap
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                                <Link
                                    href="/tentang/sejarah"
                                    className="px-6 py-3 border border-gray-300 hover:border-[#991b1b] text-gray-700 hover:text-[#991b1b] font-medium rounded-xl transition-all"
                                >
                                    Sejarah & Visi Misi
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistik Section */}
            <StatsCounter stats={stats} />

            {/* Departemen / Bagian Keilmuan */}
            <section className="py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <SectionTitle
                            title="Bagian & Departemen Keilmuan"
                            subtitle="Fakultas Hukum USK menaungi 5 departemen spesialisasi hukum yang didukung pakar dan akademisi berpengalaman."
                        />
                        <Link
                            href="/departemen"
                            className="hidden md:flex items-center gap-2 text-[#991b1b] font-semibold hover:text-[#450a0a] transition-colors"
                        >
                            Semua Departemen
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {departments.map((dept, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#991b1b]/10 text-[#991b1b] flex items-center justify-center font-bold text-xl">
                                            {index + 1}
                                        </div>
                                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-50 text-[#991b1b]">
                                            {dept.count}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{dept.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">{dept.desc}</p>
                                </div>
                                <Link
                                    href={`/departemen/${dept.slug}`}
                                    className="text-sm font-semibold text-[#991b1b] hover:text-[#d4a843] flex items-center gap-1.5 transition-colors"
                                >
                                    Lihat Profil & Kurikulum
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        ))}

                        <div className="bg-gradient-to-br from-[#991b1b] to-[#450a0a] rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
                            <div>
                                <span className="text-xs uppercase tracking-wider font-bold bg-[#d4a843] text-gray-900 px-3 py-1 rounded-full inline-block mb-4">
                                    Program Unggulan
                                </span>
                                <h3 className="text-2xl font-bold mb-2">International Undergraduate Program (IUP)</h3>
                                <p className="text-red-100 text-sm leading-relaxed mb-6">
                                    Perkuliahan dwibahasa, program pertukaran pelajar internasional, joint degree, dan bimbingan karir global.
                                </p>
                            </div>
                            <Link
                                href="/kelas-internasional"
                                className="inline-block text-center py-2.5 px-4 bg-[#d4a843] hover:bg-[#b8922e] text-gray-900 font-bold rounded-xl transition-colors text-sm"
                            >
                                Info Kelas Internasional
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Berita & Pengumuman */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8">
                            <div className="flex items-center justify-between mb-8">
                                <SectionTitle
                                    title="Warta & Berita Fakultas"
                                    subtitle="Informasi terupdate seputar kegiatan akademik, riset dosen, dan prestasi mahasiswa FH USK."
                                />
                                <Link
                                    href="/berita"
                                    className="hidden sm:flex items-center gap-1 text-[#991b1b] font-semibold hover:underline text-sm"
                                >
                                    Semua Berita
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {berita.slice(0, 4).map((item) => (
                                    <NewsCard
                                        key={item.id}
                                        title={item.title}
                                        excerpt={item.excerpt}
                                        date={item.date}
                                        category={item.category}
                                        slug={item.slug}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 shadow-sm">
                                <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200">
                                    <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                                        <svg className="w-5 h-5 text-[#d4a843]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                        Pengumuman
                                    </h3>
                                    <Link href="/pengumuman" className="text-xs text-[#991b1b] font-semibold hover:underline">
                                        Lihat Semua
                                    </Link>
                                </div>

                                <div className="space-y-4">
                                    {quickAnnouncements.map((p, i) => (
                                        <Link
                                            key={i}
                                            href={p.link}
                                            className="block p-3.5 bg-white rounded-xl border border-gray-100 hover:border-[#991b1b]/30 hover:shadow-md transition-all group"
                                        >
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-red-50 text-[#991b1b]">
                                                    {p.tag}
                                                </span>
                                                <span className="text-[11px] text-gray-400">{p.date}</span>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-800 group-hover:text-[#991b1b] line-clamp-2 transition-colors">
                                                {p.title}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-[#991b1b] text-white rounded-2xl p-6 shadow-md">
                                <h4 className="font-bold text-lg mb-2 text-[#d4a843]">Layanan Cepat Akademik</h4>
                                <p className="text-xs text-red-100 mb-4">
                                    Akses cepat menu jadwal, bimbingan, hingga pendaftaran sidang skripsi mahasiswa.
                                </p>
                                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                                    <Link
                                        href="/akademik/jadwal-kuliah"
                                        className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-center transition-colors"
                                    >
                                        Jadwal Kuliah
                                    </Link>
                                    <Link
                                        href="/akademik/daftar-pembimbing"
                                        className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-center transition-colors"
                                    >
                                        Daftar Pembimbing
                                    </Link>
                                    <Link
                                        href="/akademik/seminar-proposal"
                                        className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-center transition-colors"
                                    >
                                        Seminar Proposal
                                    </Link>
                                    <Link
                                        href="/akademik/sidang-akhir"
                                        className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-center transition-colors"
                                    >
                                        Sidang Skripsi
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimoni Alumni */}
            <section className="py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Apa Kata Alumni Kami?"
                        subtitle="Kisah inspiratif para lulusan Fakultas Hukum USK yang kini berkiprah di lembaga peradilan, kementerian, dan korporasi terkemuka."
                        centered
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimoni.map((t) => (
                            <TestimoniCard
                                key={t.id}
                                name={t.name}
                                quote={t.quote}
                                angkatan={t.angkatan}
                                jabatan={t.jabatan}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 bg-gradient-to-r from-[#450a0a] via-[#7f1d1d] to-[#991b1b] text-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <span className="text-[#d4a843] font-bold text-sm tracking-widest uppercase mb-2 block">
                        Penerimaan Mahasiswa Baru
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                        Siap Memulai Langkah Menjadi Praktisi Hukum Unggul?
                    </h2>
                    <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
                        Bergabunglah bersama keluarga besar Fakultas Hukum Universitas Syiah Kuala.
                        Tersedia jalur SNBP, SNBT, Mandiri USK, serta seleksi khusus Kelas Internasional.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/kontak"
                            className="px-8 py-3.5 bg-[#d4a843] hover:bg-[#b8922e] text-gray-900 font-bold rounded-xl shadow-lg transition-all"
                        >
                            Hubungi Bagian Akademik
                        </Link>
                        <Link
                            href="/dokumen"
                            className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-xl transition-all"
                        >
                            Unduh Brosur Informasi
                        </Link>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
