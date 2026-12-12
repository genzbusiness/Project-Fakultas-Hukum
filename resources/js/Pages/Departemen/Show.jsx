import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DosenCard from '../../Components/DosenCard';

export default function DepartemenShow({ slug = 'hukum-pidana' }) {
    const deptInfo = {
        name: 'Bagian Hukum Pidana',
        chief: 'Dr. Dahlan, S.H., M.Hum.',
        nip: '19700315 199603 1 002',
        desc: 'Bagian Hukum Pidana Fakultas Hukum USK berorientasi pada pengembangan keilmuan hukum pidana yang mencakup hukum pidana materiil, hukum pidana formil (acara pidana), viktimologi, kriminologi, serta hukum pidana khusus seperti korupsi, siber, dan penerapan hukum jinayat di Provinsi Aceh.',
        courses: [
            { code: 'HKP101', name: 'Hukum Pidana I', sks: 3 },
            { code: 'HKP102', name: 'Hukum Pidana II', sks: 3 },
            { code: 'HKP201', name: 'Hukum Acara Pidana', sks: 4 },
            { code: 'HKP203', name: 'Kriminologi & Viktimologi', sks: 2 },
            { code: 'HKP301', name: 'Tindak Pidana Khusus (Tipikor, Narkotika & Siber)', sks: 3 },
            { code: 'HKP305', name: 'Sistem Peradilan Anak', sks: 2 },
            { code: 'HKP309', name: 'Hukum Jinayat Aceh', sks: 2 },
        ],
        lecturers: [
            { name: 'Prof. Dr. M. Faisal, S.H., M.Hum.', nip: '19680415 199303 1 002', pangkat: 'Guru Besar / IV-e', jabatan: 'Dekan & Dosen Senior', rumpun: 'Hukum Acara Pidana', email: 'faisal.pidana@usk.ac.id' },
            { name: 'Dr. Dahlan, S.H., M.Hum.', nip: '19700315 199603 1 002', pangkat: 'Lektor Kepala / IV-c', jabatan: 'Ketua Bagian Hukum Pidana', rumpun: 'Hukum Pidana Khusus', email: 'dahlan.hukum@usk.ac.id' },
            { name: 'Dr. Efendi, S.H., M.Si.', nip: '19720510 199802 1 001', pangkat: 'Lektor Kepala / IV-b', jabatan: 'Dosen Bagian Pidana', rumpun: 'Kriminologi', email: 'efendi.krim@usk.ac.id' },
            { name: 'Kurniawan, S.H., LL.M.', nip: '19821104 200812 1 003', pangkat: 'Lektor / III-d', jabatan: 'Kepala Lab Moot Court', rumpun: 'Peradilan Pidana & Forensik', email: 'kurniawan@usk.ac.id' },
        ],
    };

    const breadcrumbItems = [
        { label: 'Departemen', href: '/departemen' },
        { label: deptInfo.name, href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Header Detail */}
                    <div className="bg-gradient-to-r from-[#450a0a] via-[#7f1d1d] to-[#991b1b] text-white rounded-2xl p-8 md:p-12 mb-12 shadow-xl">
                        <span className="text-[#d4a843] font-bold text-xs uppercase tracking-widest block mb-2">
                            Profil Bagian Keilmuan
                        </span>
                        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{deptInfo.name}</h1>
                        <p className="text-red-100 max-w-3xl leading-relaxed text-sm md:text-base text-justify mb-6">
                            {deptInfo.desc}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs">
                            <span className="px-3 py-1.5 bg-white/10 rounded-lg backdrop-blur-sm">
                                <strong>Ketua Bagian:</strong> {deptInfo.chief}
                            </span>
                            <span className="px-3 py-1.5 bg-white/10 rounded-lg backdrop-blur-sm">
                                <strong>NIP:</strong> {deptInfo.nip}
                            </span>
                        </div>
                    </div>

                    {/* Mata Kuliah Section */}
                    <div className="mb-16">
                        <SectionTitle
                            title="Sebaran Mata Kuliah Keahlian"
                            subtitle="Daftar mata kuliah wajib dan pilihan konsentrasi yang diselenggarakan oleh bagian ini."
                        />

                        <div className="bg-gray-50 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-600">
                                    <thead className="bg-[#450a0a] text-white text-xs uppercase tracking-wider font-semibold">
                                        <tr>
                                            <th className="px-6 py-4">Kode MK</th>
                                            <th className="px-6 py-4">Nama Mata Kuliah</th>
                                            <th className="px-6 py-4 text-center">Bobot SKS</th>
                                            <th className="px-6 py-4">Sifat</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {deptInfo.courses.map((c, i) => (
                                            <tr key={i} className="hover:bg-red-50/40 transition-colors">
                                                <td className="px-6 py-4 font-mono text-xs font-bold text-[#991b1b]">{c.code}</td>
                                                <td className="px-6 py-4 font-semibold text-gray-900">{c.name}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">
                                                        {c.sks} SKS
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-xs font-medium text-gray-500">Wajib Konsentrasi</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Dosen Pengampu Section */}
                    <div>
                        <SectionTitle
                            title="Dosen Pengampu di Bagian Ini"
                            subtitle="Para dosen bergelar magister dan doktor dengan rekam jejak riset serta publikasi internasional."
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {deptInfo.lecturers.map((d, i) => (
                                <DosenCard
                                    key={i}
                                    name={d.name}
                                    nip={d.nip}
                                    pangkat={d.pangkat}
                                    jabatan={d.jabatan}
                                    rumpun={d.rumpun}
                                    email={d.email}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
