import { useMemo, useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import DownloadCard from '../Components/DownloadCard';
import SearchBar from '../Components/SearchBar';
import { documents } from '../data/fhUsk';

export default function Dokumen() {
    const breadcrumbItems = [{ label: 'Pusat Unduhan', href: '/dokumen' }];
    const [category, setCategory] = useState('Semua');
    const [search, setSearch] = useState('');

    const categories = useMemo(() => ['Semua', ...new Set(documents.map((doc) => doc.cat))], []);

    const filtered = documents.filter((doc) => {
        const matchCategory = category === 'Semua' || doc.cat === category;
        const query = search.toLowerCase();
        const matchSearch = doc.title.toLowerCase().includes(query) || doc.desc.toLowerCase().includes(query);
        return matchCategory && matchSearch;
    });

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Layanan Akademik</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Pusat Unduhan Dokumen</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Akses cepat sertifikat akreditasi, kalender akademik, kurikulum, panduan tugas akhir, dan
                        dokumen resmi Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <SectionTitle
                        eyebrow="Dokumen Resmi"
                        title="Unduh Berkas & Formulir"
                        subtitle="Seluruh dokumen diarahkan ke sumber resmi FH USK, USK, atau BAN-PT. Pastikan Anda mengunduh versi terbaru."
                    />

                    <div className="mb-10 rounded-2xl border border-gold-500/20 bg-white p-6 shadow-sm">
                        <div className="mb-5 flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={`rounded-xl px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                                        category === cat
                                            ? 'bg-primary-700 text-gold-100 shadow-sm'
                                            : 'bg-ivory text-gray-600 hover:bg-gold-50 hover:text-primary-700'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <SearchBar
                            placeholder="Cari nama dokumen, berkas formulir, atau panduan..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {filtered.map((doc) => (
                                <DownloadCard
                                    key={doc.title}
                                    title={doc.title}
                                    description={doc.desc}
                                    fileSize={doc.size}
                                    fileType={doc.type}
                                    downloadUrl={doc.url}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-gold-500/20 bg-white py-16 text-center">
                            <p className="text-sm font-medium text-gray-500">Tidak ada dokumen yang sesuai dengan pencarian Anda.</p>
                        </div>
                    )}

                    <div className="mt-10 rounded-2xl border border-gold-500/25 bg-gold-50 p-6">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-700">Catatan</p>
                        <p className="mt-2 text-xs leading-relaxed text-gray-600">
                            Dokumen akademik resmi juga dapat diakses melalui{' '}
                            <a href="https://siakad.usk.ac.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                                SIAKAD USK
                            </a>{' '}
                            dan{' '}
                            <a href="https://law.usk.ac.id" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">
                                law.usk.ac.id
                            </a>
                            . Untuk legalisir dan surat akademik, silakan hubungi Subbag Akademik FH USK.
                        </p>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
