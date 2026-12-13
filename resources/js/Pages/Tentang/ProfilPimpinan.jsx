import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';
import { leadership } from '../../data/fhUsk';
import { getInitials } from '../../utils/initials';

function MailIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}

function GraduationIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422A12.083 12.083 0 0124 12.083V17a2 2 0 01-2 2H6a2 2 0 01-2-2v-4.917c0-1.067.14-2.11.405-3.11L12 14z" />
        </svg>
    );
}

function ScaleIcon({ className = 'w-4 h-4' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M7 7l-4 8h8L7 7zm10 0l-4 8h8l-4-8zM5 21h14" />
        </svg>
    );
}

function PersonCard({ person, accent = false }) {
    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl">
            <div className={`h-1 w-full ${accent ? 'bg-gold-gradient' : 'bg-primary-700'}`} />
            <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center gap-4">
                    {person.photo ? (
                        <img
                            src={person.photo}
                            alt={person.name}
                            className="h-20 w-20 rounded-2xl border-2 border-gold-500/30 object-cover object-top"
                        />
                    ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-maroon-gradient">
                            <span className="font-display text-xl font-bold text-gold-200">
                                {getInitials(person.name)}
                            </span>
                        </div>
                    )}
                    <div className="min-w-0">
                        <span className="inline-block rounded-full bg-gold-50 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-700">
                            {person.position}
                        </span>
                        <h3 className="mt-2 text-base font-bold leading-snug text-gray-900">{person.name}</h3>
                        {person.period && <p className="mt-0.5 text-[10px] font-medium text-gray-500">Periode {person.period}</p>}
                    </div>
                </div>
                {person.nip && (
                    <p className="mb-3 text-[10px] font-medium tracking-wide text-gray-500">NIP: {person.nip}</p>
                )}
                {person.bio && <p className="flex-1 text-xs leading-relaxed text-gray-600">{person.bio}</p>}
                {person.education && (
                    <div className="mt-4 border-t border-gold-500/15 pt-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Pendidikan</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-gray-600">{person.education}</p>
                    </div>
                )}
                {person.specialty && (
                    <div className="mt-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Keahlian</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-gray-600">{person.specialty}</p>
                    </div>
                )}
                {person.email && (
                    <a
                        href={`mailto:${person.email}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary-700 hover:text-gold-700"
                    >
                        <MailIcon className="h-3.5 w-3.5" />
                        {person.email}
                    </a>
                )}
            </div>
        </div>
    );
}

export default function ProfilPimpinan() {
    const breadcrumbItems = [
        { label: 'Profil', href: '/tentang/sejarah' },
        { label: 'Profil Pimpinan', href: '#' },
    ];

    const dean = leadership.dean;

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Kepemimpinan</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Profil Pimpinan Fakultas Hukum</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Mengenal Dekan, Wakil Dekan, Kepala Departemen, Ketua Program Studi, dan Kepala Bagian di
                        lingkungan Fakultas Hukum Universitas Syiah Kuala periode 2026–2030.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Pimpinan Utama"
                        title="Dekan Fakultas Hukum"
                        subtitle="Prof. Dr. Zahratul Idami, S.H., M.Hum. memimpin FH USK periode 2026–2030 dengan fokus pada penguatan akademik, integritas, dan internasionalisasi."
                    />

                    <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-xl">
                        <div className="grid grid-cols-1 lg:grid-cols-12">
                            <div className="relative bg-maroon-gradient p-8 lg:col-span-4">
                                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                                <div className="relative flex h-full flex-col items-center justify-center text-center">
                                    <div className="relative">
                                        <div className="absolute -inset-2 rounded-[1.8rem] border border-gold-500/40" />
                                        <img
                                            src={dean.photo}
                                            alt={dean.name}
                                            className="relative h-72 w-56 rounded-[1.4rem] border-4 border-white object-cover object-top shadow-2xl"
                                        />
                                    </div>
                                    <span className="mt-5 rounded-full bg-gold-gradient px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-primary-900">
                                        Dekan · {dean.period}
                                    </span>
                                    <h3 className="font-display mt-3 text-xl font-bold leading-tight text-white">{dean.name}</h3>
                                    <p className="mt-1 text-[11px] font-medium text-rose-100/70">{dean.position}</p>
                                </div>
                            </div>

                            <div className="p-8 lg:col-span-8">
                                <blockquote className="border-l-4 border-gold-500 pl-5 font-display text-lg font-semibold leading-relaxed text-primary-900">
                                    “Selamat datang di portal resmi Fakultas Hukum Universitas Syiah Kuala. Kami
                                    berkomitmen menghadirkan pendidikan hukum yang unggul, berintegritas, dan berdaya
                                    saing global.”
                                </blockquote>

                                <p className="mt-5 text-sm leading-relaxed text-gray-600">{dean.bio}</p>

                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl border border-gold-500/20 bg-ivory p-4">
                                        <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                            <GraduationIcon className="h-3.5 w-3.5 text-gold-700" /> Riwayat Pendidikan
                                        </p>
                                        <p className="mt-1.5 text-xs leading-relaxed text-gray-700">{dean.education}</p>
                                    </div>
                                    <div className="rounded-xl border border-gold-500/20 bg-ivory p-4">
                                        <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-500">
                                            <ScaleIcon className="h-3.5 w-3.5 text-gold-700" /> Fokus Keahlian
                                        </p>
                                        <p className="mt-1.5 text-xs leading-relaxed text-gray-700">{dean.specialty}</p>
                                    </div>
                                    <div className="rounded-xl border border-gold-500/20 bg-ivory p-4">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">NIP</p>
                                        <p className="mt-1.5 text-xs font-semibold text-gray-700">{dean.nip}</p>
                                    </div>
                                    <div className="rounded-xl border border-gold-500/20 bg-ivory p-4">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Email Resmi</p>
                                        <a href={`mailto:${dean.email}`} className="mt-1.5 block text-xs font-semibold text-primary-700 hover:text-gold-700">
                                            {dean.email}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Jajaran Dekanat"
                        title="Wakil Dekan"
                        subtitle="Tiga wakil dekan yang mendukung bidang akademik, sumber daya dan keuangan, serta kemahasiswaan, alumni, dan kemitraan."
                    />
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {leadership.viceDeans.map((person, index) => (
                            <PersonCard key={person.name} person={person} accent={index === 0} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-ivory-dark/40 py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Struktur Akademik"
                        title="Departemen & Program Studi"
                        subtitle="Kepala Departemen, Sekretaris Departemen, dan Ketua Program Studi yang mengelola penyelenggaraan pendidikan di FH USK."
                    />

                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <PersonCard
                            person={{
                                name: leadership.department.head,
                                position: leadership.department.headPosition,
                                period: '2026–2030',
                                photo: '/images/kaprodi-fikri.webp',
                                bio: 'Dosen tetap FH USK sejak 2003. Menyelesaikan S1 di FH USK dan S2 di Universitas Padjadjaran. Berpengalaman mengelola program akademik non-reguler serta kerja sama FH USK dengan Polda Aceh.',
                                specialty: 'Hukum Internasional',
                                email: 'hukum@usk.ac.id',
                            }}
                            accent
                        />
                        <PersonCard
                            person={{
                                name: leadership.department.secretary,
                                position: leadership.department.secretaryPosition,
                                period: '2026–2030',
                                photo: '/images/sekdep-khairani.webp',
                                bio: 'Dosen FH USK yang menguasai hukum dagang. Aktif dalam penelitian, pelatihan paralegal, serta penguatan hak asasi manusia dan hak perempuan di Aceh.',
                                specialty: 'Hukum Dagang, HAM & Hak Perempuan',
                                email: 'hukum@usk.ac.id',
                            }}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {leadership.programHeads.map((person) => (
                            <div key={person.name} className="rounded-2xl border border-gold-500/20 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-lg">
                                {person.photo ? (
                                    <img src={person.photo} alt={person.name} className="mx-auto h-24 w-24 rounded-full border-2 border-gold-500/30 object-cover object-top" />
                                ) : (
                                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-maroon-gradient">
                                        <span className="font-display text-xl font-bold text-gold-200">
                                            {getInitials(person.name)}
                                        </span>
                                    </div>
                                )}
                                <span className="mt-4 inline-block rounded-full bg-gold-50 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-wider text-primary-700">
                                    {person.position}
                                </span>
                                <h4 className="mt-2 text-sm font-bold leading-snug text-gray-900">{person.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Bagian Keilmuan"
                        title="Kepala Bagian"
                        subtitle="Pimpinan bagian keilmuan yang menaungi kurikulum, dosen, dan kegiatan akademik di masing-masing rumpun hukum."
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {leadership.sectionHeads.map((person) => (
                            <div key={person.name} className="flex items-start gap-3 rounded-xl border border-gold-500/20 bg-ivory p-4 transition-colors hover:border-gold-500/50">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-700 font-display text-sm font-bold text-gold-200">
                                    {getInitials(person.name)}
                                </div>
                                <div>
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-gold-700">{person.position}</p>
                                    <p className="mt-0.5 text-sm font-bold leading-snug text-gray-900">{person.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
