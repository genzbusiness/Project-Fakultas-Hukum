import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DownloadCard from '../../Components/DownloadCard';

export default function Akreditasi() {
    const breadcrumbItems = [
        { label: 'Tentang Kami', href: '/tentang/sejarah' },
        { label: 'Status Akreditasi', href: '#' },
    ];

    const historyData = [
        {
            prodi: 'Sarjana Ilmu Hukum (S1)',
            sk: 'SK BAN-PT No. 1293/SK/BAN-PT/Akred/S/V/2023',
            grade: 'Unggul',
            validUntil: '24 Mei 2028',
            status: 'Aktif',
        },
        {
            prodi: 'Magister Ilmu Hukum (S2)',
            sk: 'SK BAN-PT No. 892/SK/BAN-PT/Ak-PPJ/M/II/2022',
            grade: 'A (Sangat Baik)',
            validUntil: '15 Februari 2027',
            status: 'Aktif',
        },
        {
            prodi: 'Magister Kenotariatan (M.Kn)',
            sk: 'SK BAN-PT No. 3412/SK/BAN-PT/Akred/M/IX/2021',
            grade: 'B (Baik)',
            validUntil: '12 September 2026',
            status: 'Aktif',
        },
        {
            prodi: 'Doktor Ilmu Hukum (S3)',
            sk: 'SK BAN-PT No. 2108/SK/BAN-PT/Akred/D/VI/2022',
            grade: 'Baik Sekali',
            validUntil: '30 Juni 2027',
            status: 'Aktif',
        },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Status Akreditasi Program Studi"
                        subtitle="Komitmen penjaminan mutu berkelanjutan Fakultas Hukum Universitas Syiah Kuala yang diakui secara nasional oleh BAN-PT."
                    />

                    {/* Highlight Badge Unggul */}
                    <div className="bg-gradient-to-r from-[#450a0a] via-[#7f1d1d] to-[#991b1b] text-white rounded-2xl p-8 md:p-10 mb-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <span className="text-[#d4a843] font-bold text-xs uppercase tracking-widest block mb-2">
                                Akreditasi Institusional Program Studi S1
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Peringkat &ldquo;UNGGUL&rdquo;</h2>
                            <p className="text-red-100 text-sm max-w-xl leading-relaxed">
                                Program Studi Sarjana Ilmu Hukum FH USK telah resmi meraih predikat akreditasi tertinggi
                                dari Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT), membuktikan standar kurikulum,
                                kualitas dosen, dan fasilitas perkuliahan bertaraf nasional dan regional.
                            </p>
                        </div>
                        <div className="shrink-0 bg-white/10 backdrop-blur-sm border-2 border-[#d4a843] p-6 rounded-2xl text-center">
                            <span className="text-xs text-gray-200 block">Masa Berlaku s/d</span>
                            <span className="text-2xl font-black text-[#d4a843] block my-1">MEI 2028</span>
                            <span className="text-[11px] text-gray-300">Surat Keputusan BAN-PT</span>
                        </div>
                    </div>

                    {/* Table of All Degrees */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-12">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-gray-900 text-lg">Daftar Akreditasi Seluruh Strata Pendidikan</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-gray-50 text-gray-700 text-xs uppercase tracking-wider font-semibold">
                                    <tr>
                                        <th className="px-6 py-4">Program Studi</th>
                                        <th className="px-6 py-4">Nomor SK BAN-PT</th>
                                        <th className="px-6 py-4">Peringkat</th>
                                        <th className="px-6 py-4">Masa Berlaku</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {historyData.map((row, i) => (
                                        <tr key={i} className="hover:bg-red-50/40 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-gray-900">{row.prodi}</td>
                                            <td className="px-6 py-4 font-mono text-xs">{row.sk}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                                    {row.grade}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-medium">{row.validUntil}</td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                    {row.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Download Certificate Section */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Unduh Sertifikat Akreditasi Resmi</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <DownloadCard
                                title="Sertifikat Akreditasi S1 Ilmu Hukum (Unggul)"
                                description="Salinan resmi sertifikat akreditasi BAN-PT untuk keperluan beasiswa, CPNS, dan registrasi alumni."
                                fileSize="2.4 MB"
                                fileType="PDF"
                                downloadUrl="#"
                            />
                            <DownloadCard
                                title="Sertifikat Akreditasi Magister Ilmu Hukum (S2)"
                                description="Salinan resmi sertifikat akreditasi program magister pascasarjana hukum FH USK."
                                fileSize="1.8 MB"
                                fileType="PDF"
                                downloadUrl="#"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
