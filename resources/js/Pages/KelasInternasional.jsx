import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';

export default function KelasInternasional() {
    const breadcrumbItems = [
        { label: 'Kelas Internasional (IUP)', href: '#' },
    ];

    const partners = [
        { name: 'National University of Singapore (NUS)', country: 'Singapura', flag: '🇸🇬', prog: 'Guest Lecturer & Exchange' },
        { name: 'Universiti Malaya (UM)', country: 'Malaysia', flag: '🇲🇾', prog: 'Credit Transfer & Dual Seminar' },
        { name: 'Leiden University Law School', country: 'Belanda', flag: '🇳🇱', prog: 'Comparative Law & Archive Research' },
        { name: 'Melbourne Law School', country: 'Australia', flag: '🇦🇺', prog: 'International Moot Court Bench' },
    ];

    const benefits = [
        'Perkuliahan diselenggarakan penuh dalam Bahasa Inggris (English-medium instruction)',
        'Kesempatan Credit Transfer dan Student Exchange ke universitas mitra luar negeri',
        'Fasilitas Smart Classroom interaktif dan akses jurnal internasional Scopus/HeinOnline',
        'Pelatihan intensif International Moot Court Competition (Philip C. Jessup, Willem C. Vis)',
        'Materi hukum komparatif ASEAN Law, International Trade Law, dan Marine Environmental Law',
        'Jejaring karir langsung dengan kantor hukum multinasional dan badan PBB (UN Agencies)',
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Hero IUP */}
                    <div className="bg-gradient-to-r from-[#450a0a] via-[#7f1d1d] to-[#991b1b] text-white rounded-2xl p-8 md:p-14 mb-16 shadow-2xl relative overflow-hidden">
                        <div className="relative z-10 max-w-3xl">
                            <span className="text-[#d4a843] font-bold text-xs uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full inline-block mb-3">
                                International Undergraduate Program in Law (IUP FH USK)
                            </span>
                            <h1 className="text-3xl sm:text-5xl font-extrabold mb-4 leading-tight">
                                Global Competence, Universal Justice
                            </h1>
                            <p className="text-red-100 text-sm sm:text-base leading-relaxed mb-8 text-justify">
                                Program sarjana bertaraf internasional Fakultas Hukum Universitas Syiah Kuala yang dirancang khusus untuk membekali calon yuris dengan kemampuan analisis hukum lintas batas, kemahiran advokasi internasional, dan kefasihan bernegosiasi dalam forum global.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/kontak"
                                    className="px-6 py-3 bg-[#d4a843] hover:bg-[#b8922e] text-gray-900 font-bold rounded-xl text-sm transition-all shadow-md"
                                >
                                    Konsultasi Pendaftaran IUP
                                </Link>
                                <Link
                                    href="/dokumen"
                                    className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-xl text-sm transition-all"
                                >
                                    Unduh Kurikulum IUP (PDF)
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Keunggulan Program */}
                    <div className="mb-16">
                        <SectionTitle
                            title="Keunggulan & Fasilitas Kelas Internasional"
                            subtitle="Standar pendidikan tinggi hukum bereputasi dunia yang kami hadirkan di jantung Universitas Syiah Kuala."
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {benefits.map((b, i) => (
                                <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-[#991b1b] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                                        ✓
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed font-medium">{b}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Universitas Mitra */}
                    <div>
                        <SectionTitle
                            title="Jejaring Universitas Mitra Luar Negeri"
                            subtitle="Kolaborasi pertukaran mahasiswa, riset bersama, dan benchmarking mutu pendidikan dengan fakultas hukum dunia."
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {partners.map((p, idx) => (
                                <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow">
                                    <div className="text-4xl mb-3">{p.flag}</div>
                                    <h4 className="font-bold text-sm text-gray-900 mb-1">{p.name}</h4>
                                    <span className="text-xs text-gray-400 block mb-2">{p.country}</span>
                                    <span className="text-[11px] font-semibold text-[#991b1b] bg-red-50 px-2.5 py-1 rounded-full inline-block">
                                        {p.prog}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
