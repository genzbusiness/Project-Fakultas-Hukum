import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DownloadCard from '../../Components/DownloadCard';

export default function KalenderAkademik() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Kalender Akademik', href: '#' },
    ];

    const events = [
        { date: '01 - 15 Agustus 2026', title: 'Pembayaran UKT & Pengisian Kartu Rencana Studi (KRS) Online', status: 'Selesai' },
        { date: '18 Agustus 2026', title: 'Awal Perkuliahan Semester Ganjil TA 2026/2027', status: 'Selesai' },
        { date: '06 - 17 Oktober 2026', title: 'Ujian Tengah Semester (UTS) Ganjil', status: 'Selesai' },
        { date: '01 - 30 November 2026', title: 'Pendaftaran Seminar Proposal & Munaqasyah Skripsi Gelombang Akhir', status: 'Berlangsung' },
        { date: '15 - 26 Desember 2026', title: 'Ujian Akhir Semester (UAS) Ganjil', status: 'Mendatang' },
        { date: '05 - 16 Januari 2027', title: 'Pengumuman Nilai KHS & Konsultasi Pembimbing Akademik', status: 'Mendatang' },
        { date: '25 Februari 2027', title: 'Upacara Wisuda Sarjana & Magister USK Periode I 2027', status: 'Mendatang' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Kalender Akademik Tahun Ajaran 2026/2027"
                        subtitle="Agenda resmi rangkaian aktivitas perkuliahan, evaluasi hasil studi, masa bimbingan, dan wisuda sarjana."
                    />

                    {/* Download Card Highlight */}
                    <div className="mb-12">
                        <DownloadCard
                            title="Kalender Akademik Universitas Syiah Kuala 2026/2027 (Resmi)"
                            description="Dokumen PDF lengkap yang disahkan oleh Rektor Universitas Syiah Kuala memuat seluruh tanggal penting semester ganjil dan genap."
                            fileSize="3.2 MB"
                            fileType="PDF"
                            downloadUrl="#"
                        />
                    </div>

                    {/* Event Timeline Table */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 text-base">Rincian Agenda Semester Ganjil 2026/2027</h3>
                            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-100 text-[#991b1b]">
                                Semester Aktif
                            </span>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {events.map((ev, index) => (
                                <div key={index} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-red-50/30 transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-[#991b1b]/10 text-[#991b1b] flex items-center justify-center font-bold text-xs shrink-0">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-[#991b1b] block">{ev.date}</span>
                                            <h4 className="text-sm font-semibold text-gray-900 mt-0.5">{ev.title}</h4>
                                        </div>
                                    </div>
                                    <span className={`self-start sm:self-auto text-xs px-3 py-1 rounded-full font-bold ${
                                        ev.status === 'Berlangsung' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                                        ev.status === 'Selesai' ? 'bg-gray-100 text-gray-600' : 'bg-red-50 text-[#991b1b]'
                                    }`}>
                                        {ev.status}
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
