import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function DepartemenIndex() {
    const breadcrumbItems = [
        { label: 'Departemen', href: '/departemen' },
    ];

    const departments = [
        {
            name: 'Bagian Hukum Pidana',
            slug: 'hukum-pidana',
            chief: 'Dr. Dahlan, S.H., M.Hum.',
            lecturers: 18,
            courses: 14,
            description: 'Mengembangkan penalaran hukum seputar tindak pidana umum, khusus, tindak pidana korupsi, kriminologi forensik, hukum acara pidana, serta peradilan anak dan hak asasi manusia.',
            topics: ['Hukum Pidana Materiil & Formil', 'Kriminologi & Viktimologi', 'Tindak Pidana Khusus & Siber', 'Sistem Peradilan Jinayat Aceh'],
        },
        {
            name: 'Bagian Hukum Perdata',
            slug: 'hukum-perdata',
            chief: 'Dr. Sulaiman, S.H., M.Hum.',
            lecturers: 22,
            courses: 18,
            description: 'Pusat kajian hukum perjanjian komersial, hukum perdata adat, kenotariatan, hak kebendaan, hukum perbankan syariah, dan alternatif penyelesaian sengketa (ADR).',
            topics: ['Hukum Kontrak & Bisnis', 'Hukum Keluarga & Waris Adat', 'Hukum Perlindungan Konsumen', 'Hukum Perbankan & Pasar Modal'],
        },
        {
            name: 'Bagian Hukum Tata Negara (HTN)',
            slug: 'hukum-tata-negara',
            chief: 'Dr. Zainal Abidin, S.H., M.Si., M.H.',
            lecturers: 16,
            courses: 12,
            description: 'Mengkaji prinsip kedaulatan, lembaga perwakilan, sistem presidensial, pengujian undang-undang di Mahkamah Konstitusi, pemilu, dan keistimewaan otonomi khusus Aceh.',
            topics: ['Hukum Konstitusi & Peradilan MK', 'Hukum Pemilu & Kepartaian', 'Kajian Otonomi Khusus & Mou Helsinki', 'Hak Asasi Manusia & Demokrasi'],
        },
        {
            name: 'Bagian Hukum Internasional',
            slug: 'hukum-internasional',
            chief: 'Dr. Teuku Muttaqin Mansur, M.H.',
            lecturers: 14,
            courses: 10,
            description: 'Fokus pada hukum laut internasional (UNCLOS), hukum lingkungan lintas batas, hukum humaniter internasional, perdagangan internasional (WTO), dan hubungan diplomatik.',
            topics: ['Hukum Laut & Maritim Selat Malaka', 'Hukum Perjanjian Internasional', 'Hukum Humaniter & Pengungsi', 'Hukum Organisasi Internasional'],
        },
        {
            name: 'Bagian Hukum Administrasi Negara (HAN)',
            slug: 'hukum-administrasi-negara',
            chief: 'Dr. Suhaimi, S.H., M.Hum.',
            lecturers: 15,
            courses: 11,
            description: 'Mendalami hukum tata kelola pemerintahan yang bersih (good governance), hukum perizinan, kebijakan publik, perpajakan, dan peradilan tata usaha negara (PTUN).',
            topics: ['Hukum Pemerintahan Daerah', 'Peradilan Tata Usaha Negara', 'Hukum Keuangan & Pajak Negara', 'Hukum Kepegawaian & Pelayanan Publik'],
        },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Bagian & Departemen Keilmuan Hukum"
                        subtitle="Pilar akademik Fakultas Hukum USK yang menaungi kurikulum spesialisasi, penelitian dosen, dan laboratorium hukum aplikatif."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {departments.map((dept, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold text-[#991b1b] bg-red-50 px-3 py-1 rounded-full">
                                            {dept.lecturers} Dosen Pengajar
                                        </span>
                                        <span className="text-xs text-gray-400 font-medium">
                                            {dept.courses} Mata Kuliah
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{dept.name}</h3>
                                    <p className="text-xs text-[#d4a843] font-bold mb-3">Ketua Bagian: {dept.chief}</p>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6 text-justify">
                                        {dept.description}
                                    </p>

                                    <div className="mb-6">
                                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                                            Fokus Riset Unggulan:
                                        </span>
                                        <div className="flex flex-wrap gap-2">
                                            {dept.topics.map((t, i) => (
                                                <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-lg">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href={`/departemen/${dept.slug}`}
                                    className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-semibold text-sm rounded-xl transition-all shadow-sm"
                                >
                                    Buka Detail Departemen
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
