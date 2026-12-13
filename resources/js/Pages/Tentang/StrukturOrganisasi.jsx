import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import { leadership } from '../../data/fhUsk';

function Box({ title, name, subtitle, tone = 'white' }) {
    const styles = {
        dark: 'bg-primary-900 text-white border-gold-500/40',
        maroon: 'bg-primary-700 text-white border-gold-400',
        gold: 'bg-gold-gradient text-primary-900 border-gold-500',
        white: 'bg-white text-gray-900 border-gold-500/25',
    };
    return (
        <div className={`rounded-xl border p-4 text-center shadow-sm ${styles[tone]}`}>
            <p className={`text-[9px] font-extrabold uppercase tracking-[0.16em] ${tone === 'white' ? 'text-gold-700' : 'text-gold-200'}`}>
                {title}
            </p>
            {name && <p className="mt-1 text-sm font-bold leading-snug">{name}</p>}
            {subtitle && <p className={`mt-0.5 text-[10px] ${tone === 'white' ? 'text-gray-500' : 'text-white/70'}`}>{subtitle}</p>}
        </div>
    );
}

export default function StrukturOrganisasi() {
    const breadcrumbItems = [
        { label: 'Profil', href: '/tentang/sejarah' },
        { label: 'Struktur Organisasi', href: '#' },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Tata Kelola</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Struktur Organisasi FH USK</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Susunan hierarki pimpinan, departemen, program studi, dan unit penunjang di lingkungan Fakultas
                        Hukum Universitas Syiah Kuala periode 2026–2030.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Bagan Organisasi"
                        title="Tata Kelola Kelembagaan"
                        subtitle="Struktur organisasi FH USK dirancang untuk memastikan penyelenggaraan Tridharma Perguruan Tinggi berjalan akuntabel, transparan, dan partisipatif."
                    />

                    <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm md:p-10">
                        {/* Senat */}
                        <div className="mx-auto max-w-md">
                            <Box title="Organ Pertimbangan & Norma" name="Senat Fakultas" subtitle="Pertimbangan kebijakan akademik dan norma fakultas" tone="dark" />
                        </div>
                        <div className="mx-auto h-8 w-0.5 bg-gold-500/40" />

                        {/* Dekan */}
                        <div className="mx-auto max-w-lg">
                            <Box
                                title="Pimpinan Eksekutif"
                                name={leadership.dean.name}
                                subtitle={`${leadership.dean.position} · ${leadership.dean.period}`}
                                tone="maroon"
                            />
                        </div>
                        <div className="mx-auto h-8 w-0.5 bg-gold-500/40" />

                        {/* Wakil Dekan */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {leadership.viceDeans.map((person) => (
                                <Box key={person.name} title={person.position} name={person.name} subtitle={person.specialty} tone="white" />
                            ))}
                        </div>

                        <div className="my-8 flex items-center gap-3">
                            <span className="h-px flex-1 bg-gold-500/25" />
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-700">Unit Akademik & Penunjang</span>
                            <span className="h-px flex-1 bg-gold-500/25" />
                        </div>

                        {/* Department & Prodi */}
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                            <div>
                                <h3 className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-800">
                                    <span className="h-4 w-1 rounded bg-gold-500" />
                                    Departemen Ilmu Hukum
                                </h3>
                                <div className="space-y-3">
                                    <Box title={leadership.department.headPosition} name={leadership.department.head} tone="white" />
                                    <Box title={leadership.department.secretaryPosition} name={leadership.department.secretary} tone="white" />
                                </div>

                                <h3 className="mb-4 mt-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-800">
                                    <span className="h-4 w-1 rounded bg-gold-500" />
                                    Program Studi
                                </h3>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {leadership.programHeads.map((person) => (
                                        <Box key={person.name} title={person.position} name={person.name} tone="white" />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-800">
                                    <span className="h-4 w-1 rounded bg-gold-500" />
                                    Kepala Bagian Keilmuan
                                </h3>
                                <div className="space-y-3">
                                    {leadership.sectionHeads.map((person) => (
                                        <Box key={person.name} title={person.position} name={person.name} tone="white" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {[
                            { title: 'Laboratorium & Klinik Hukum', desc: 'Pendidikan dan latihan kemahiran hukum (PLKH), peradilan semu, dan konsultasi hukum.' },
                            { title: 'Ruang Baca & Repositori', desc: 'Layanan OPAC, e-book FH USK, dan repositori karya ilmiah sivitas akademika.' },
                            { title: 'Penjaminan Mutu & Jurnal', desc: 'Sistem penjaminan mutu internal serta pengelolaan Kanun dan Syiah Kuala Law Journal.' },
                        ].map((unit) => (
                            <div key={unit.title} className="rounded-xl border border-gold-500/20 bg-white p-5">
                                <h4 className="text-sm font-bold text-primary-900">{unit.title}</h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{unit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
