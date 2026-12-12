import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function StrukturOrganisasi() {
    const breadcrumbItems = [
        { label: 'Tentang Kami', href: '/tentang/sejarah' },
        { label: 'Struktur Organisasi', href: '#' },
    ];

    const divisions = [
        { title: 'Senat Fakultas', head: 'Prof. Dr. Faisal A. Rani, S.H., M.Hum.', role: 'Ketua Senat' },
        { title: 'Dekan', head: 'Prof. Dr. M. Faisal, S.H., M.Hum.', role: 'Penanggung Jawab Utama' },
        { title: 'Wakil Dekan I', head: 'Dr. Sri Walny Rahayu, S.H., M.Hum.', role: 'Bidang Akademik' },
        { title: 'Wakil Dekan II', head: 'Dr. Sanusi, S.H., M.Hum.', role: 'Bidang Keuangan & Umum' },
        { title: 'Wakil Dekan III', head: 'Dr. M. Gaussyah, S.H., M.H.', role: 'Bidang Kemahasiswaan' },
    ];

    const departments = [
        { name: 'Bagian Hukum Pidana', chief: 'Dr. Dahlan, S.H., M.Hum.' },
        { name: 'Bagian Hukum Perdata', chief: 'Dr. Sulaiman, S.H., M.Hum.' },
        { name: 'Bagian Hukum Tata Negara', chief: 'Dr. Zainal Abidin, S.H., M.Si., M.H.' },
        { name: 'Bagian Hukum Internasional', chief: 'Dr. Teuku Muttaqin Mansur, M.H.' },
        { name: 'Bagian Hukum Adm. Negara', chief: 'Dr. Suhaimi, S.H., M.Hum.' },
    ];

    const supportUnits = [
        { name: 'Laboratorium Hukum & Moot Court', lead: 'Kurniawan, S.H., LL.M.' },
        { name: 'Unit Penjaminan Mutu Akademik (SJMF)', lead: 'Dr. Yanis Rinaldi, S.H., M.Hum.' },
        { name: 'Pusat Konsultasi & Bantuan Hukum (PKBH)', lead: 'Rizki Darmawan, S.H., M.H.' },
        { name: 'Pengelola Jurnal Kanun & Syiah Kuala Law Journal', lead: 'Dr. Mahfud, S.H., LL.M.' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Bagan Struktur Organisasi FH USK"
                        subtitle="Tata kelola kelembagaan dan susunan hierarki pimpinan di lingkungan Fakultas Hukum Universitas Syiah Kuala."
                    />

                    {/* Hierarchy Diagram Box */}
                    <div className="bg-gray-50 rounded-2xl p-6 md:p-10 border border-gray-200/80 shadow-inner mb-12">
                        {/* Level 1: Senat & Dekan */}
                        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
                            <div className="bg-[#450a0a] text-white p-5 rounded-xl shadow-md text-center w-full md:w-72">
                                <span className="text-[11px] font-bold text-[#d4a843] uppercase tracking-wider block">Pertimbangan & Norma</span>
                                <h4 className="font-bold text-base mt-1">Senat Fakultas</h4>
                                <p className="text-xs text-gray-300 mt-1">Ketua: Prof. Dr. Faisal A. Rani, S.H., M.Hum.</p>
                            </div>

                            <div className="hidden md:block w-8 h-0.5 bg-gray-400" />

                            <div className="bg-[#991b1b] text-white p-6 rounded-xl shadow-xl text-center w-full md:w-80 border-2 border-[#d4a843]">
                                <span className="text-[11px] font-bold text-[#d4a843] uppercase tracking-wider block">Pimpinan Eksekutif</span>
                                <h3 className="font-extrabold text-lg mt-1">Dekan Fakultas Hukum</h3>
                                <p className="text-xs text-red-100 mt-1">Prof. Dr. M. Faisal, S.H., M.Hum.</p>
                            </div>
                        </div>

                        {/* Connector Vertical Line */}
                        <div className="w-0.5 h-8 bg-gray-400 mx-auto mb-8 hidden md:block" />

                        {/* Level 2: Wakil Dekan */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-white p-5 rounded-xl border border-red-200 shadow-sm text-center">
                                <span className="text-xs font-semibold text-[#991b1b] block">Wakil Dekan I</span>
                                <h5 className="font-bold text-gray-800 text-sm mt-1">Dr. Sri Walny Rahayu, S.H., M.Hum.</h5>
                                <p className="text-xs text-gray-500 mt-0.5">Bidang Akademik & Perencanaan</p>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-red-200 shadow-sm text-center">
                                <span className="text-xs font-semibold text-[#991b1b] block">Wakil Dekan II</span>
                                <h5 className="font-bold text-gray-800 text-sm mt-1">Dr. Sanusi, S.H., M.Hum.</h5>
                                <p className="text-xs text-gray-500 mt-0.5">Bidang Umum, Keuangan & SDM</p>
                            </div>
                            <div className="bg-white p-5 rounded-xl border border-red-200 shadow-sm text-center">
                                <span className="text-xs font-semibold text-[#991b1b] block">Wakil Dekan III</span>
                                <h5 className="font-bold text-gray-800 text-sm mt-1">Dr. M. Gaussyah, S.H., M.H.</h5>
                                <p className="text-xs text-gray-500 mt-0.5">Bidang Kemahasiswaan & Kerjasama</p>
                            </div>
                        </div>

                        {/* Level 3: Bagian Keilmuan & Unit Pelaksana */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h4 className="font-bold text-gray-900 text-base mb-4 flex items-center gap-2">
                                    <span className="w-2.5 h-5 bg-[#991b1b] rounded" />
                                    Bagian / Departemen Akademik
                                </h4>
                                <div className="space-y-3">
                                    {departments.map((d, i) => (
                                        <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-gray-50 text-xs">
                                            <span className="font-semibold text-gray-800">{d.name}</span>
                                            <span className="text-gray-500">{d.chief}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h4 className="font-bold text-gray-900 text-base mb-4 flex items-center gap-2">
                                    <span className="w-2.5 h-5 bg-[#d4a843] rounded" />
                                    Unit Penunjang & Layanan Khusus
                                </h4>
                                <div className="space-y-3">
                                    {supportUnits.map((u, i) => (
                                        <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-gray-50 text-xs">
                                            <span className="font-semibold text-gray-800">{u.name}</span>
                                            <span className="text-gray-500">{u.lead}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
