import { useState } from 'react';
import MainLayout from '../../Layouts/MainLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import SectionTitle from '../../Components/SectionTitle';

export default function SeminarProposal() {
    const breadcrumbItems = [
        { label: 'Akademik', href: '/akademik/jadwal-kuliah' },
        { label: 'Seminar Proposal Skripsi', href: '#' },
    ];

    const [filterStatus, setFilterStatus] = useState('Semua');

    const proposals = [
        { no: 1, nama: 'T. Muhammad Hafidz', nim: '2103101010041', judul: 'Tinjauan Yuridis Terhadap Penegakan Hukum Jinayat Terkait Pelecehan Seksual Anak di Wilayah Mahkamah Syar’iyah Banda Aceh', pembimbing: 'Prof. Dr. M. Faisal, S.H., M.Hum.', tgl: '26 Nov 2026', jam: '09.00 WIB', ruang: 'R. Seminar A', status: 'Terjadwal' },
        { no: 2, nama: 'Sarah Mutia', nim: '2103101010082', judul: 'Keabsahan Kontrak Kerja Berbasis Artificial Intelligence Ditinjau dari Hukum Ketenagakerjaan Indonesia', pembimbing: 'Dr. Sanusi, S.H., M.Hum.', tgl: '26 Nov 2026', jam: '10.30 WIB', ruang: 'R. Seminar B', status: 'Terjadwal' },
        { no: 3, nama: 'Rizki Ananda', nim: '2003101010015', judul: 'Perlindungan Hak Kekayaan Intelektual Terhadap Motif Kain Tradisional Aceh dalam Era Perdagangan Digital', pembimbing: 'Dr. Sri Walny Rahayu, S.H., M.Hum.', tgl: '27 Nov 2026', jam: '09.00 WIB', ruang: 'R. Seminar A', status: 'Terjadwal' },
        { no: 4, nama: 'Cut Dinda Zahira', nim: '2103101010119', judul: 'Implikasi Hukum Ratifikasi Traktat Bantuan Hukum Timbal Balik (MLA) dalam Pemberantasan Tindak Pidana Korupsi Lintas Negara', pembimbing: 'Dr. Teuku Muttaqin Mansur, M.H.', tgl: '27 Nov 2026', jam: '11.00 WIB', ruang: 'R. Smart IUP', status: 'Terjadwal' },
        { no: 5, nama: 'Ilham Firdaus', nim: '2003101010098', judul: 'Wewenang Pengawasan Komisi Yudisial Terhadap Putusan Hakim yang Mengandung Unsur Perbuatan Merendahkan Kehormatan Hakim', pembimbing: 'Dr. M. Gaussyah, S.H., M.H.', tgl: '22 Nov 2026', jam: '14.00 WIB', ruang: 'R. Seminar A', status: 'Selesai' },
        { no: 6, nama: 'Fajar Alamsyah', nim: '2003101010054', judul: 'Tanggung Jawab Pemegang Saham Pengendali pada Kepailitan Perseroan Terbatas Sektor Perkebunan di Aceh', pembimbing: 'Dr. Sulaiman, S.H., M.Hum.', tgl: '20 Nov 2026', jam: '09.00 WIB', ruang: 'R. Seminar B', status: 'Selesai' },
    ];

    const filtered = proposals.filter((p) => filterStatus === 'Semua' || p.status === filterStatus);

    return (
        <MainLayout>
            <Breadcrumb items={breadcrumbItems} />

            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <SectionTitle
                        title="Jadwal Seminar Proposal Skripsi (Sempro)"
                        subtitle="Pemberitahuan resmi jadwal pemaparan usulan penelitian mahasiswa strata satu (S1) Ilmu Hukum USK."
                    />

                    {/* Info Notice Banner */}
                    <div className="bg-amber-50 border-l-4 border-[#d4a843] p-4 rounded-xl mb-8 flex items-start gap-3">
                        <svg className="w-5 h-5 text-[#d4a843] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-xs text-amber-900 leading-relaxed">
                            <strong>Ketentuan Peserta & Audiens:</strong> Mahasiswa wajib hadir 15 menit sebelum seminar dimulai dengan pakaian sipil lengkap (PSL/Jas Almamater). Audiens mahasiswa minimal semester 5 dipersilakan hadir sebagai syarat pemenuhan kartu kendali seminar.
                        </p>
                    </div>

                    {/* Filter Status */}
                    <div className="flex gap-2 mb-6">
                        {['Semua', 'Terjadwal', 'Selesai'].map((st) => (
                            <button
                                key={st}
                                onClick={() => setFilterStatus(st)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    filterStatus === st
                                        ? 'bg-[#991b1b] text-white shadow-sm'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {st}
                            </button>
                        ))}
                    </div>

                    {/* Table View */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-[#450a0a] text-white text-xs uppercase tracking-wider font-semibold">
                                    <tr>
                                        <th className="px-5 py-4 text-center">No</th>
                                        <th className="px-5 py-4">Mahasiswa & NIM</th>
                                        <th className="px-6 py-4">Judul Proposal</th>
                                        <th className="px-5 py-4">Pembimbing</th>
                                        <th className="px-5 py-4">Waktu & Ruang</th>
                                        <th className="px-4 py-4 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filtered.map((item, index) => (
                                        <tr key={index} className="hover:bg-red-50/40 transition-colors">
                                            <td className="px-5 py-4 text-center font-bold text-gray-400">{item.no}</td>
                                            <td className="px-5 py-4">
                                                <div className="font-bold text-gray-900">{item.nama}</div>
                                                <div className="text-xs font-mono text-[#991b1b]">{item.nim}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-xs text-gray-800 leading-relaxed font-medium line-clamp-2">
                                                    {item.judul}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4 text-xs font-medium text-gray-700">{item.pembimbing}</td>
                                            <td className="px-5 py-4 text-xs">
                                                <div className="font-semibold text-gray-900">{item.tgl} ({item.jam})</div>
                                                <div className="text-gray-500">{item.ruang}</div>
                                            </td>
                                            <td className="px-4 py-4 text-center">
                                                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                                    item.status === 'Terjadwal' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-700'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
