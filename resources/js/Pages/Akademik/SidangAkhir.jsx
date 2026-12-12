import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function SidangAkhir() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Sidang Akhir (Skripsi)', href: '#' },
    ];

    const defenses = [
        { no: 1, nama: 'M. Alif Pratama', nim: '2003101010008', judul: 'Penerapan Sanksi Adat Seulangke dalam Penyelesaian Tindak Pidana Zina di Kabupaten Aceh Besar', ketua: 'Prof. Dr. M. Faisal, S.H., M.Hum.', penguji1: 'Dr. Dahlan, S.H., M.Hum.', penguji2: 'Dr. Sri Walny Rahayu, S.H., M.Hum.', jadwal: '28 Nov 2026 | 09.00 WIB', ruang: 'R. Sidang Utama Gedung Dekanat' },
        { no: 2, nama: 'Annisa Fitriani', nim: '2003101010077', judul: 'Kepastian Hukum Klausula Baku Perjanjian Kredit Konsumen pada Lembaga Pembiayaan Finansial Syariah', ketua: 'Dr. Sanusi, S.H., M.Hum.', penguji1: 'Dr. Sulaiman, S.H., M.Hum.', penguji2: 'Kurniawan, S.H., LL.M.', jadwal: '28 Nov 2026 | 10.30 WIB', ruang: 'R. Sidang II' },
        { no: 3, nama: 'Teuku Ryan Ardiansyah', nim: '2003101010091', judul: 'Konstruksi Yuridis Hak Imunitas Advokat Berdasarkan Putusan Mahkamah Konstitusi Nomor 26/PUU-XI/2013', ketua: 'Dr. M. Gaussyah, S.H., M.H.', penguji1: 'Dr. Zainal Abidin, S.H., M.H.', penguji2: 'Dr. Suhaimi, S.H., M.Hum.', jadwal: '29 Nov 2026 | 09.00 WIB', ruang: 'R. Sidang Utama' },
        { no: 4, nama: 'Desi Ratnasari', nim: '2003101010102', judul: 'Tanggung Jawab Negara Bendera (Flag State Responsibility) Terkait Praktik IUU Fishing di Wilayah ZEE Selat Malaka', ketua: 'Dr. Teuku Muttaqin Mansur, M.H.', penguji1: 'Prof. Dr. Faisal A. Rani, S.H.', penguji2: 'Dr. Yanis Rinaldi, S.H., M.Hum.', jadwal: '29 Nov 2026 | 13.30 WIB', ruang: 'R. Sidang II' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Jadwal Sidang Akhir / Munaqasyah Skripsi"
                        subtitle="Informasi pelaksanaan ujian komprehensif skripsi penentu kelulusan sarjana hukum Fakultas Hukum USK."
                    />

                    {/* Notice */}
                    <div className="bg-gradient-to-r from-[#991b1b] to-[#450a0a] text-white p-6 rounded-2xl shadow-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div>
                            <span className="text-xs uppercase tracking-wider font-bold text-[#d4a843] block mb-1">
                                Periode Wisuda Semester Ganjil 2026/2027
                            </span>
                            <h3 className="text-xl font-bold">Pendaftaran Sidang Gelombang Terakhir Ditutup 05 Desember 2026</h3>
                            <p className="text-xs text-red-100 mt-1">
                                Pastikan seluruh berkas bebas pustaka, naskah bebas plagiasi Turnitin (&lt; 20%), dan persetujuan pembimbing telah diverifikasi operator prodi.
                            </p>
                        </div>
                        <a
                            href="/dokumen"
                            className="shrink-0 px-4 py-2.5 bg-[#d4a843] hover:bg-[#b8922e] text-gray-900 font-bold text-xs rounded-xl transition-colors"
                        >
                            Unduh Form Bebas Syarat
                        </a>
                    </div>

                    {/* Defense Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {defenses.map((d, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-lg transition-shadow">
                                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                                    <div>
                                        <h4 className="font-bold text-base text-gray-900">{d.nama}</h4>
                                        <span className="text-xs font-mono text-[#991b1b] font-semibold">NIM: {d.nim}</span>
                                    </div>
                                    <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200">
                                        Siap Ujian
                                    </span>
                                </div>

                                <p className="text-xs text-gray-700 font-medium italic mb-4 leading-relaxed">
                                    &ldquo;{d.judul}&rdquo;
                                </p>

                                <div className="space-y-1.5 text-xs text-gray-600 bg-gray-50 p-4 rounded-xl mb-4">
                                    <div><strong className="text-gray-800">Ketua Penguji:</strong> {d.ketua}</div>
                                    <div><strong className="text-gray-800">Penguji I:</strong> {d.penguji1}</div>
                                    <div><strong className="text-gray-800">Penguji II:</strong> {d.penguji2}</div>
                                </div>

                                <div className="flex items-center justify-between text-xs pt-2 text-gray-500 font-medium">
                                    <span className="flex items-center gap-1.5 text-[#991b1b]">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {d.jadwal}
                                    </span>
                                    <span>{d.ruang}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
