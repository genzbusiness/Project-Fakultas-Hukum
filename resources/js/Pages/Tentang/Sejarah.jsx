import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function Sejarah() {
    const breadcrumbItems = [
        { label: 'Tentang Kami', href: '/tentang/sejarah' },
        { label: 'Sejarah & Visi Misi', href: '#' },
    ];

    const milestones = [
        {
            year: '1961',
            title: 'Pendirian Fakultas Hukum dan Pengetahuan Masyarakat',
            desc: 'Berdasarkan Keputusan Menteri Perguruan Tinggi dan Ilmu Pengetahuan (PTIP) Nomor 11 Tahun 1961, Fakultas Hukum dan Pengetahuan Masyarakat resmi berdiri sebagai cikal bakal Universitas Syiah Kuala.',
        },
        {
            year: '1976',
            title: 'Penyesuaian Struktur Kurikulum Hukum Nasional',
            desc: 'Mengadopsi kurikulum hukum nasional yang membagi konsentrasi keilmuan menjadi Pidana, Perdata, Hukum Tata Negara, dan Hukum Internasional.',
        },
        {
            year: '1993',
            title: 'Pembukaan Program Magister Ilmu Hukum (S2)',
            desc: 'Memperluas jangkauan pendidikan pascasarjana hukum di provinsi Aceh untuk melahirkan magister hukum profesional dan perancang regulasi otonomi daerah.',
        },
        {
            year: '2007',
            title: 'Pemberian Mandat Program Doktor Ilmu Hukum (S3)',
            desc: 'Menjadi satu-satunya penyelenggara Program Doktor Ilmu Hukum di wilayah Aceh dan Sumatera bagian utara.',
        },
        {
            year: '2019',
            title: 'Perintisan International Undergraduate Program (IUP)',
            desc: 'Meluncurkan kelas bertaraf internasional dengan pengantar bahasa Inggris dan kurikulum komparatif.',
        },
        {
            year: '2023 - Sekarang',
            title: 'Pencapaian Akreditasi Unggul BAN-PT & Internasionalisasi',
            desc: 'Mempertahankan peringkat Akreditasi Unggul serta aktif dalam jejaring Asian Law Schools Association (ALSA) dan kerjasama moot court global.',
        },
    ];

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Sejarah Perjalanan Fakultas Hukum USK"
                        subtitle="Menelusuri jejak pengabdian panjang Fakultas Hukum Universitas Syiah Kuala sejak 1961 dalam mencetak pendekar hukum berkeadilan."
                    />

                    {/* Intro Hero Section */}
                    <div className="bg-gradient-to-r from-[#7f1d1d] to-[#991b1b] rounded-2xl p-8 md:p-12 text-white mb-16 shadow-xl">
                        <div className="max-w-3xl">
                            <span className="text-[#d4a843] font-bold text-sm uppercase tracking-widest block mb-2">
                                Kilas Balik 1961
                            </span>
                            <h2 className="text-3xl font-extrabold mb-4 leading-tight">
                                Berakar dari Semangat Pembaharuan Hukum Tanah Rencong
                            </h2>
                            <p className="text-red-100 leading-relaxed text-sm md:text-base text-justify">
                                Fakultas Hukum Universitas Syiah Kuala merupakan salah satu fakultas tertua di lingkungan USK yang lahir beriringan dengan aspirasi luhur masyarakat Aceh untuk memiliki pusat pendidikan tinggi hukum yang bermartabat, berpegang teguh pada syariat, adat, dan konstitusi Negara Kesatuan Republik Indonesia.
                            </p>
                        </div>
                    </div>

                    {/* Visi Misi & Tujuan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-red-50/60 rounded-2xl p-8 border border-red-100 shadow-sm">
                            <div className="w-12 h-12 rounded-xl bg-[#991b1b] text-white flex items-center justify-center font-bold text-xl mb-4 shadow">
                                V
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Visi Fakultas</h3>
                            <p className="text-gray-700 leading-relaxed text-justify">
                                Menjadi Fakultas Hukum yang unggul, berdaya saing global, mandiri, dan berkarakter sosio-religius dalam pengembangan ilmu hukum dan penegakan keadilan pada tahun 2030.
                            </p>
                        </div>

                        <div className="bg-amber-50/60 rounded-2xl p-8 border border-amber-100 shadow-sm">
                            <div className="w-12 h-12 rounded-xl bg-[#d4a843] text-gray-900 flex items-center justify-center font-bold text-xl mb-4 shadow">
                                M
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Misi Fakultas</h3>
                            <ul className="space-y-2.5 text-gray-700 text-sm leading-relaxed list-disc list-inside text-justify">
                                <li>Menyelenggarakan pendidikan hukum berkualitas tinggi yang adaptif terhadap dinamika global dan kearifan lokal.</li>
                                <li>Melaksanakan penelitian hukum inovatif yang bermanfaat bagi pembaharuan hukum nasional dan daerah.</li>
                                <li>Mendarmabaktikan keahlian hukum melalui pengabdian masyarakat, advokasi, dan bantuan hukum pro bono.</li>
                                <li>Menjalin kemitraan strategis nasional dan internasional dengan institusi peradilan serta perguruan tinggi ternama.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Milestones Timeline */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                            <span className="w-2.5 h-8 bg-[#991b1b] rounded-full" />
                            Tonggak Sejarah Perkembangan
                        </h3>

                        <div className="relative border-l-2 border-[#991b1b]/30 ml-4 md:ml-32 space-y-8 pl-6 md:pl-8">
                            {milestones.map((item, idx) => (
                                <div key={idx} className="relative group">
                                    {/* Year badge on left */}
                                    <div className="md:absolute md:-left-40 md:text-right md:w-32 mb-2 md:mb-0">
                                        <span className="inline-block px-3 py-1 bg-[#991b1b] text-white text-xs font-bold rounded-lg shadow-sm">
                                            {item.year}
                                        </span>
                                    </div>
                                    {/* Circle dot on line */}
                                    <div className="absolute -left-[31px] md:-left-[39px] top-1 w-4 h-4 rounded-full bg-[#d4a843] border-4 border-white shadow" />

                                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                                        <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#991b1b] transition-colors">
                                            {item.title}
                                        </h4>
                                        <p className="text-gray-600 text-sm leading-relaxed text-justify">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
