import { Link } from '@inertiajs/react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import DosenCard from '../../Components/DosenCard';
import { departments, lecturers } from '../../data/fhUsk';

export default function DepartemenShow({ slug = 'hukum-pidana' }) {
    const deptInfo = departments.find((item) => item.slug === slug) || departments[0];
    const deptLecturers = lecturers.filter((lecturer) => lecturer.departemen === deptInfo.name).slice(0, 8);

    const breadcrumbItems = [
        { label: 'Departemen', href: '/departemen' },
        { label: deptInfo.name, href: '#' },
    ];

    return (
        <MainLayout title={deptInfo.name}>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Profil Bagian Keilmuan</span>
                            <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{deptInfo.name}</h1>
                            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-rose-100/80 md:text-base">{deptInfo.description}</p>
                            <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-semibold">
                                <span className="rounded-lg border border-gold-500/30 bg-white/5 px-3 py-1.5">
                                    <strong className="text-gold-300">Kepala Bagian:</strong> {deptInfo.head}
                                </span>
                                <span className="rounded-lg border border-gold-500/30 bg-white/5 px-3 py-1.5">
                                    <strong className="text-gold-300">Dosen:</strong> {deptInfo.lecturers} orang
                                </span>
                            </div>
                        </div>
                        <div className="lg:col-span-4">
                            <div className="overflow-hidden rounded-2xl border-2 border-gold-500/40 shadow-2xl">
                                <img src={deptInfo.image} alt={deptInfo.name} className="h-56 w-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <SectionTitle
                                eyebrow="Fokus Keilmuan"
                                title="Bidang Kajian Unggulan"
                                subtitle="Ruang lingkup riset, pengajaran, dan pengabdian yang dikembangkan oleh bagian ini."
                            />
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {deptInfo.focus.map((focus, index) => (
                                    <div
                                        key={focus}
                                        className={`flex items-start gap-3 rounded-xl border border-gold-500/20 bg-white p-4 ${
                                            index === deptInfo.focus.length - 1 && deptInfo.focus.length % 2 === 1 ? 'sm:col-span-2' : ''
                                        }`}
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-[10px] font-bold text-gold-200">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <p className="text-xs font-semibold leading-relaxed text-gray-700">{focus}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <SectionTitle
                                eyebrow="Kurikulum"
                                title="Mata Kuliah Inti"
                                subtitle="Mata kuliah keahlian yang diselenggarakan oleh bagian ini."
                            />
                            <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-primary-800 text-[10px] uppercase tracking-wider text-gold-100">
                                        <tr>
                                            <th className="px-4 py-3">No</th>
                                            <th className="px-4 py-3">Mata Kuliah</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gold-500/10">
                                        {deptInfo.courses.map((course, index) => (
                                            <tr key={course} className="hover:bg-gold-50/50">
                                                <td className="px-4 py-3 text-xs font-bold text-gray-500">{String(index + 1).padStart(2, '0')}</td>
                                                <td className="px-4 py-3 text-xs font-semibold text-gray-800">{course}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16">
                        <div className="mb-6 flex items-end justify-between gap-4">
                            <SectionTitle
                                eyebrow="Dosen Pengampu"
                                title={`Dosen Bagian ${deptInfo.shortName}`}
                                subtitle="Sebagian dosen yang mengajar dan meneliti di bagian ini."
                            />
                            <Link href="/direktori-dosen" className="hidden shrink-0 text-xs font-bold uppercase tracking-wider text-primary-700 hover:text-gold-700 sm:block">
                                Semua Dosen
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                            {deptLecturers.map((lecturer) => (
                                <DosenCard
                                    key={lecturer.id}
                                    name={lecturer.name}
                                    nip={lecturer.nip}
                                    fungsional={lecturer.fungsional}
                                    pangkat={lecturer.pangkat}
                                    jabatan={lecturer.jabatan}
                                    rumpun={lecturer.rumpun}
                                    departemen={lecturer.departemen}
                                    photo={lecturer.photo}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
