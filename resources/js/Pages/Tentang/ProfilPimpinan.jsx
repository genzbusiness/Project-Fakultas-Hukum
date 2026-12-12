import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function ProfilPimpinan() {
    const breadcrumbItems = [
        { label: 'Tentang Kami', href: '/tentang/sejarah' },
        { label: 'Profil Pimpinan', href: '#' },
    ];

    const dekan = {
        name: 'Prof. Dr. M. Faisal, S.H., M.Hum.',
        nip: '19680415 199303 1 002',
        position: 'Dekan Fakultas Hukum',
        education: 'S1 FH USK, S2 Magister Hukum UGM, S3 Doktor Ilmu Hukum Universitas Indonesia',
        specialty: 'Hukum Acara Pidana & Pembaharuan Peradilan Pidana',
        email: 'dekan.fh@usk.ac.id',
        quote: 'Mewujudkan Fakultas Hukum USK yang berkarakter sosio-religius, berintegritas tinggi, dan mampu bersaing di kancah hukum internasional.',
    };

    const wakilDekan = [
        {
            name: 'Dr. Sri Walny Rahayu, S.H., M.Hum.',
            nip: '19710822 199702 2 001',
            position: 'Wakil Dekan I (Bidang Akademik)',
            education: 'S1 FH USK, S2 Magister Hukum Unpad, S3 Doktor Ilmu Hukum USU',
            specialty: 'Hukum Adat & Kebijakan Pertanahan',
            email: 'wd1.fh@usk.ac.id',
        },
        {
            name: 'Dr. Sanusi, S.H., M.Hum.',
            nip: '19700511 199603 1 003',
            position: 'Wakil Dekan II (Bidang Keuangan & Sumber Daya)',
            education: 'S1 FH USK, S2 Magister Kenotariatan USU, S3 Doktor Ilmu Hukum USK',
            specialty: 'Hukum Perjanjian & Kenotariatan',
            email: 'wd2.fh@usk.ac.id',
        },
        {
            name: 'Dr. M. Gaussyah, S.H., M.H.',
            nip: '19750914 200112 1 002',
            position: 'Wakil Dekan III (Bidang Kemahasiswaan, Alumni & Kemitraan)',
            education: 'S1 FH USK, S2 Magister Hukum UII, S3 Doktor Ilmu Hukum Universitas Brawijaya',
            specialty: 'Hukum Tata Negara & Peradilan Konstitusi',
            email: 'wd3.fh@usk.ac.id',
        },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Profil Pimpinan Fakultas Hukum"
                        subtitle="Mengenal Dekan dan para Wakil Dekan Fakultas Hukum Universitas Syiah Kuala Periode 2024 - 2028."
                    />

                    {/* Dekan Card Highlight */}
                    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-lg overflow-hidden mb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12">
                            <div className="lg:col-span-4 bg-gradient-to-br from-[#7f1d1d] to-[#991b1b] p-8 flex flex-col items-center justify-center text-center text-white">
                                <div className="w-36 h-36 rounded-full bg-white/10 border-4 border-[#d4a843] flex items-center justify-center text-5xl font-black mb-4 shadow-xl">
                                    MF
                                </div>
                                <span className="bg-[#d4a843] text-gray-900 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2">
                                    Pimpinan Utama
                                </span>
                                <h3 className="text-xl font-bold">{dekan.name}</h3>
                                <p className="text-red-200 text-sm font-medium mt-1">{dekan.position}</p>
                            </div>

                            <div className="lg:col-span-8 p-8 flex flex-col justify-between">
                                <div>
                                    <div className="border-b border-gray-100 pb-4 mb-6">
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Amanah & Visi Kepemimpinan
                                        </h4>
                                        <blockquote className="text-gray-700 italic text-base leading-relaxed">
                                            &ldquo;{dekan.quote}&rdquo;
                                        </blockquote>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-6">
                                        <div className="bg-gray-50 p-4 rounded-xl">
                                            <span className="block text-xs font-semibold text-gray-400 uppercase">NIP</span>
                                            <span className="font-semibold text-gray-800">{dekan.nip}</span>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-xl">
                                            <span className="block text-xs font-semibold text-gray-400 uppercase">Email Resmi</span>
                                            <span className="font-semibold text-[#991b1b]">{dekan.email}</span>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-xl sm:col-span-2">
                                            <span className="block text-xs font-semibold text-gray-400 uppercase">Riwayat Pendidikan</span>
                                            <span className="text-gray-800">{dekan.education}</span>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-xl sm:col-span-2">
                                            <span className="block text-xs font-semibold text-gray-400 uppercase">Fokus Keahlian</span>
                                            <span className="text-gray-800 font-medium">{dekan.specialty}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Wakil Dekan Grid */}
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <span className="w-2 h-6 bg-[#d4a843] rounded" />
                            Jajaran Wakil Dekan
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {wakilDekan.map((wd, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#991b1b] to-[#7f1d1d] text-white flex items-center justify-center font-bold text-2xl mx-auto mb-4 shadow">
                                            {wd.name.split(' ')[1] ? wd.name.split(' ')[1][0] : 'W'}
                                        </div>
                                        <div className="text-center mb-4">
                                            <span className="text-xs font-bold text-[#991b1b] bg-red-50 px-3 py-1 rounded-full">
                                                {wd.position}
                                            </span>
                                            <h4 className="text-lg font-bold text-gray-900 mt-2">{wd.name}</h4>
                                            <p className="text-xs text-gray-400 mt-0.5">{wd.nip}</p>
                                        </div>

                                        <div className="space-y-2.5 text-xs text-gray-600 border-t border-gray-100 pt-4">
                                            <div>
                                                <strong className="text-gray-800 block">Pendidikan:</strong>
                                                <span>{wd.education}</span>
                                            </div>
                                            <div>
                                                <strong className="text-gray-800 block">Keahlian:</strong>
                                                <span>{wd.specialty}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-400">Kontak:</span>
                                        <a href={`mailto:${wd.email}`} className="text-[#991b1b] hover:underline font-medium">
                                            {wd.email}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
