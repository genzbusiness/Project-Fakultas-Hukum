import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';
import { faculty } from '../data/fhUsk';

function Icon({ type, className = 'w-4 h-4' }) {
    const paths = {
        pin: (
            <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </>
        ),
        phone: (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        ),
        mail: (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        ),
        globe: (
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z" />
        ),
        clock: (
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        ),
    };
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {paths[type]}
        </svg>
    );
}

export default function Kontak() {
    const breadcrumbItems = [{ label: 'Kontak', href: '/kontak' }];

    const [form, setForm] = useState({
        nama: '',
        email: '',
        telepon: '',
        keperluan: 'Informasi Akademik & Perkuliahan',
        pesan: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setForm({ nama: '', email: '', telepon: '', keperluan: 'Informasi Akademik & Perkuliahan', pesan: '' });
        }, 5000);
    };

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <section className="relative overflow-hidden bg-maroon-gradient py-14 text-white md:py-20">
                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                <div className="relative mx-auto max-w-7xl px-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-300">Hubungi Kami</span>
                    <h1 className="font-display mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">Kontak Fakultas Hukum USK</h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-rose-100/80 md:text-base">
                        Pusat layanan informasi terpadu, konsultasi akademik, kemitraan lembaga, dan pengaduan layanan
                        publik Fakultas Hukum Universitas Syiah Kuala.
                    </p>
                </div>
            </section>

            <section className="bg-ivory py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        {/* Contact info */}
                        <div className="space-y-6 lg:col-span-5">
                            <div className="relative overflow-hidden rounded-2xl bg-maroon-gradient p-8 text-white shadow-maroon">
                                <div className="pointer-events-none absolute inset-0 bg-gold-pattern" />
                                <div className="relative">
                                    <h2 className="font-display text-xl font-bold text-gold-300">Sekretariat Dekanat FH USK</h2>
                                    <div className="mt-6 space-y-5 text-sm text-rose-100/85">
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-white/5 text-gold-300">
                                                <Icon type="pin" />
                                            </span>
                                            <div>
                                                <strong className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">Alamat Kampus</strong>
                                                <span className="mt-1 block text-xs leading-relaxed">{faculty.address}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-white/5 text-gold-300">
                                                <Icon type="phone" />
                                            </span>
                                            <div>
                                                <strong className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">Telepon / Faksimile</strong>
                                                <span className="mt-1 block text-xs">{faculty.phone}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-white/5 text-gold-300">
                                                <Icon type="mail" />
                                            </span>
                                            <div>
                                                <strong className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">Email Resmi</strong>
                                                <a href={`mailto:${faculty.email}`} className="mt-1 block text-xs hover:text-gold-300">
                                                    {faculty.email}
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-white/5 text-gold-300">
                                                <Icon type="globe" />
                                            </span>
                                            <div>
                                                <strong className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">Situs Resmi</strong>
                                                <a href={faculty.website} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs hover:text-gold-300">
                                                    law.usk.ac.id
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-500/30 bg-white/5 text-gold-300">
                                                <Icon type="clock" />
                                            </span>
                                            <div>
                                                <strong className="block text-[10px] font-bold uppercase tracking-wider text-gold-300">Jam Pelayanan</strong>
                                                <span className="mt-1 block text-xs leading-relaxed">
                                                    Senin–Jumat: 08.00–16.30 WIB
                                                    <br />
                                                    Istirahat: 12.30–14.00 WIB
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                                <iframe
                                    title="Peta Fakultas Hukum Universitas Syiah Kuala"
                                    src={faculty.mapEmbed}
                                    className="h-64 w-full"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                                <div className="p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-gold-700">Lokasi</p>
                                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                                        Kampus Darussalam, Banda Aceh. Berada di kompleks Universitas Syiah Kuala,
                                        dekat Perpustakaan Pusat USK dan Gelanggang Mahasiswa.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="lg:col-span-7">
                            <div className="rounded-2xl border border-gold-500/25 bg-white p-7 shadow-sm md:p-9">
                                <SectionTitle
                                    eyebrow="Layanan Pesan"
                                    title="Kirim Pesan / Pengaduan Online"
                                    subtitle="Silakan lengkapi formulir berikut. Tim sekretariat akan menindaklanjuti pesan Anda dalam 1×24 jam kerja."
                                />

                                {submitted && (
                                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                                        Terima kasih! Pesan Anda telah kami terima. Tim sekretariat akan menghubungi Anda
                                        melalui email atau telepon.
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                Nama Lengkap *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={form.nama}
                                                onChange={(event) => setForm({ ...form, nama: event.target.value })}
                                                placeholder="Contoh: Cut Sarah Mutia"
                                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                Alamat Email *
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={(event) => setForm({ ...form, email: event.target.value })}
                                                placeholder="alamat@email.com"
                                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                Nomor WhatsApp / Telepon
                                            </label>
                                            <input
                                                type="text"
                                                value={form.telepon}
                                                onChange={(event) => setForm({ ...form, telepon: event.target.value })}
                                                placeholder="0812xxxxxxxx"
                                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                                Kategori Keperluan
                                            </label>
                                            <select
                                                value={form.keperluan}
                                                onChange={(event) => setForm({ ...form, keperluan: event.target.value })}
                                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                            >
                                                <option>Informasi Akademik & Perkuliahan</option>
                                                <option>Pendaftaran Kelas Internasional (ICP)</option>
                                                <option>Konsultasi Bantuan Hukum</option>
                                                <option>Kerjasama & Kunjungan Institusi</option>
                                                <option>Lainnya / Pengaduan Layanan</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                            Isi Pesan / Pertanyaan *
                                        </label>
                                        <textarea
                                            rows={6}
                                            required
                                            value={form.pesan}
                                            onChange={(event) => setForm({ ...form, pesan: event.target.value })}
                                            placeholder="Tuliskan pesan, rincian pertanyaan, atau hal yang ingin Anda koordinasikan..."
                                            className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitted}
                                        className="w-full rounded-xl bg-primary-700 py-3.5 text-sm font-bold text-white shadow-maroon transition-all hover:bg-primary-800 disabled:opacity-60"
                                    >
                                        {submitted ? 'Pesan Terkirim' : 'Kirim Pesan Sekarang'}
                                    </button>
                                    <p className="text-center text-[10px] leading-relaxed text-gray-500">
                                        Formulir ini merupakan simulasi antarmuka. Untuk layanan resmi, silakan hubungi{' '}
                                        <a href={`mailto:${faculty.email}`} className="font-semibold text-primary-700">
                                            {faculty.email}
                                        </a>
                                        .
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MainLayout>
    );
}
