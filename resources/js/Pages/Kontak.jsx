import { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';
import Breadcrumb from '../Components/Breadcrumb';
import SectionTitle from '../Components/SectionTitle';

export default function Kontak() {
    const breadcrumbItems = [
        { label: 'Hubungi Kami', href: '#' },
    ];

    const [form, setForm] = useState({
        nama: '',
        email: '',
        telepon: '',
        keperluan: 'Informasi Akademik',
        pesan: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            alert('Terima kasih! Pesan Anda telah terkirim ke bagian Humas & Informasi FH USK.');
            setForm({ nama: '', email: '', telepon: '', keperluan: 'Informasi Akademik', pesan: '' });
            setSubmitted(false);
        }, 800);
    };

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Hubungi Fakultas Hukum Universitas Syiah Kuala"
                        subtitle="Pusat layanan informasi terpadu, konsultasi pendaftaran mahasiswa, kemitraan lembaga, dan pengaduan layanan publik."
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Info Contacts on Left */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-[#450a0a] text-white p-8 rounded-2xl shadow-xl">
                                <h3 className="text-xl font-bold mb-6 text-[#d4a843]">Sekretariat Dekanat FH USK</h3>

                                <div className="space-y-5 text-sm text-gray-200">
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            📍
                                        </div>
                                        <div>
                                            <strong className="block text-white font-semibold">Alamat Kampus:</strong>
                                            <span>Gedung Dekanat Fakultas Hukum, Jl. Putroe Phang No. 1, Kopelma Darussalam, Kec. Syiah Kuala, Kota Banda Aceh, Aceh 23111</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            📞
                                        </div>
                                        <div>
                                            <strong className="block text-white font-semibold">Telepon Kantor:</strong>
                                            <span>(0651) 7552232, 7552233</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            ✉️
                                        </div>
                                        <div>
                                            <strong className="block text-white font-semibold">Email Resmi:</strong>
                                            <span>hukum@usk.ac.id | info.fh@usk.ac.id</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                            ⏰
                                        </div>
                                        <div>
                                            <strong className="block text-white font-semibold">Jam Pelayanan Kantor:</strong>
                                            <span>Senin - Jumat: 08.00 - 16.30 WIB<br />Istirahat: 12.30 - 14.00 WIB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Location Map Placeholder */}
                            <div className="h-64 rounded-2xl bg-gray-100 border border-gray-200 flex flex-col items-center justify-center p-6 text-center">
                                <span className="text-3xl mb-2">🗺️</span>
                                <h4 className="font-bold text-gray-800 text-sm">Peta Kampus Darussalam</h4>
                                <p className="text-xs text-gray-500 max-w-xs mt-1">
                                    Berlokasi di komplek Kampus Jantong Hate Rakyat Aceh, berdampingan dengan Perpustakaan Pusat USK dan Gelanggang Mahasiswa.
                                </p>
                            </div>
                        </div>

                        {/* Contact Form on Right */}
                        <div className="lg:col-span-7 bg-gray-50 p-8 rounded-2xl border border-gray-200/80 shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Kirim Pesan / Pengaduan Online</h3>
                            <p className="text-xs text-gray-500 mb-6">
                                Silakan lengkapi formulir di bawah ini. Tim layanan sekretariat akan menindaklanjuti pesan Anda dalam 1x24 jam kerja.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nama Lengkap *</label>
                                        <input
                                            type="text"
                                            required
                                            value={form.nama}
                                            onChange={(e) => setForm({ ...form, nama: e.target.value })}
                                            placeholder="Contoh: Cut Sarah Mutia"
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Alamat Email *</label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="alamat@email.com"
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Nomor WhatsApp / Telp</label>
                                        <input
                                            type="text"
                                            value={form.telepon}
                                            onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                                            placeholder="0812xxxxxxxx"
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Kategori Keperluan</label>
                                        <select
                                            value={form.keperluan}
                                            onChange={(e) => setForm({ ...form, keperluan: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                        >
                                            <option>Informasi Akademik & Perkuliahan</option>
                                            <option>Pendaftaran Kelas Internasional (IUP)</option>
                                            <option>Konsultasi Bantuan Hukum (PKBH)</option>
                                            <option>Kerjasama & Kunjungan Institusi</option>
                                            <option>Lainnya / Pengaduan Layanan</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Isi Pesan / Pertanyaan *</label>
                                    <textarea
                                        rows={5}
                                        required
                                        value={form.pesan}
                                        onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                                        placeholder="Tuliskan pesan, rincian pertanyaan, atau hal yang ingin Anda koordinasikan..."
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#991b1b]"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitted}
                                    className="w-full py-3.5 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold text-sm rounded-xl transition-all shadow-md"
                                >
                                    {submitted ? 'Mengirimkan Pesan...' : 'Kirim Pesan Sekarang'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
