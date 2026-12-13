import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import { departments, leadership } from '../../data/fhUsk';

export default function DepartemenIndex() {
    const breadcrumbItems = [{ label: 'Departemen', href: '/departemen' }];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Bagian Keilmuan</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Departemen & Rumpun Hukum</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Enam rumpun kajian hukum yang menjadi pilar akademik Fakultas Hukum Universitas Syiah Kuala,
                        menaungi kurikulum spesialisasi, riset dosen, dan praktik hukum aplikatif.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Struktur Akademik"
                        title="Pilih Rumpun Keilmuan"
                        subtitle="Setiap departemen dipimpin oleh kepala bagian dan didukung dosen dengan kepakaran sesuai bidangnya."
                    />

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {departments.map((dept, index) => (
                            <Link
                                key={dept.slug}
                                href={`/departemen/${dept.slug}`}
                                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10"
                            >
                                <div className="relative h-44 overflow-hidden bg-primary-900">
                                    <img
                                        src={dept.image}
                                        alt={dept.name}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/20 to-transparent" />
                                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-gradient font-display text-sm font-black text-primary-900">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-gold-200 backdrop-blur-sm">
                                        {dept.lecturers} Dosen
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="font-display text-xl font-bold text-primary-900">{dept.name}</h3>
                                    <p className="mt-1 text-[11px] font-semibold text-gold-700">{dept.head}</p>
                                    <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-600">{dept.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {dept.focus.slice(0, 3).map((focus) => (
                                            <span key={focus} className="rounded-md bg-ivory-dark px-2 py-1 text-[9px] font-semibold text-gray-600">
                                                {focus}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-5 flex items-center gap-1.5 border-t border-gold-500/15 pt-4 text-[10px] font-bold uppercase tracking-wider text-primary-700 transition-colors group-hover:text-gold-700">
                                        Buka Detail Departemen
                                        <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-12 rounded-2xl border border-gold-500/25 bg-white p-6">
                        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Kepala Departemen Ilmu Hukum</p>
                                <h3 className="mt-1 font-display text-xl font-bold text-primary-900">{leadership.department.head}</h3>
                                <p className="text-xs text-gray-500">Didukung Sekretaris Departemen: {leadership.department.secretary}</p>
                            </div>
                            <Link href="/direktori-dosen" className="rounded-xl bg-primary-700 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-primary-800">
                                Lihat Direktori Dosen
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
