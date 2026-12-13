import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DownloadCard from '../../Components/DownloadCard';
import { academicCalendar } from '../../data/fhUsk';

export default function KalenderAkademik() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Kalender Akademik', href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Kalender Akademik 2026/2027</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Agenda resmi rangkaian aktivitas perkuliahan, evaluasi hasil studi, masa bimbingan, KKN, dan
                        wisuda Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="mb-10">
                        <DownloadCard
                            title="Kalender Akademik Universitas Syiah Kuala 2026/2027 (Resmi)"
                            description="Keputusan Rektor USK Nomor 1207/UN11/KPT/2026 tentang Penetapan Kalender Akademik TA 2026/2027."
                            fileSize="505 KB"
                            fileType="PDF"
                            downloadUrl="https://mesin.usk.ac.id/wp-content/uploads/2026/06/1207-215-tte-Penetapan-Kalender-Akademik-USK-TA-2026-2027..pdf"
                        />
                    </div>

                    <SectionTitle
                        eyebrow="Agenda Resmi"
                        title="Rincian Kegiatan Akademik"
                        subtitle="Jadwal utama semester gasal 2026/2027, masa transisi, dan semester genap 2026/2027."
                    />

                    <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-gold-500/15 bg-primary-800 px-6 py-4">
                            <h3 className="text-sm font-bold text-gold-100">Semester Gasal & Genap 2026/2027</h3>
                            <span className="rounded-full bg-gold-gradient px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                Kalender Resmi
                            </span>
                        </div>
                        <div className="divide-y divide-gold-500/10">
                            {academicCalendar.map((event, index) => (
                                <div key={`${event.date}-${event.title}`} className="flex flex-col gap-3 p-5 transition-colors hover:bg-gold-50/40 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-700 font-display text-xs font-bold text-gold-200">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-gold-700">{event.date}</p>
                                            <h4 className="mt-0.5 text-sm font-semibold leading-snug text-gray-900">{event.title}</h4>
                                        </div>
                                    </div>
                                    <span
                                        className={`self-start rounded-full px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider sm:self-auto ${
                                            event.status === 'Berlangsung'
                                                ? 'bg-gold-gradient text-primary-900'
                                                : event.status === 'Selesai'
                                                  ? 'bg-gray-100 text-gray-500'
                                                  : 'bg-primary-50 text-primary-700'
                                        }`}
                                    >
                                        {event.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {[
                            { title: 'Perubahan Jadwal', desc: 'Jadwal dapat berubah sesuai kebijakan universitas dan fakultas. Pantau SIAKAD dan kanal resmi FH USK.' },
                            { title: 'Libur Nasional', desc: 'Hari libur nasional dan cuti bersama disesuaikan dengan ketetapan Pemerintah Republik Indonesia.' },
                            { title: 'Layanan Akademik', desc: 'Untuk perubahan KRS, cuti, dan legalisir, hubungi Subbag Akademik FH USK pada jam layanan.' },
                        ].map((note) => (
                            <div key={note.title} className="rounded-xl border border-gold-500/20 bg-white p-5">
                                <h4 className="text-xs font-bold text-primary-900">{note.title}</h4>
                                <p className="mt-1.5 text-[11px] leading-relaxed text-gray-600">{note.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
