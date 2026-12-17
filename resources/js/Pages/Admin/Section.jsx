import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../Layouts/AdminLayout';
import { useLanguage } from '../../i18n/LanguageContext';
import {
    academicCalendar,
    achievements,
    announcements,
    departments,
    documents,
    lecturers,
    news,
} from '../../data/fhUsk';

const sampleMessages = [
    {
        id: 1,
        name: 'Cut Sarah Mutia',
        email: 'cutsarah@mhs.usk.ac.id',
        category: 'Informasi Akademik & Perkuliahan',
        date: '16 Desember 2026',
        status: 'Baru',
        message: 'Mohon informasi jadwal pendaftaran seminar proposal periode Januari 2027.',
    },
    {
        id: 2,
        name: 'Muhammad Farhan',
        email: 'farhan.legal@gmail.com',
        category: 'Kerjasama & Kunjungan Institusi',
        date: '14 Desember 2026',
        status: 'Dibaca',
        message: 'Kami dari LBH Banda Aceh ingin menjajaki kerja sama magang mahasiswa.',
    },
    {
        id: 3,
        name: 'Nadia Putri',
        email: 'nadia.p@usk.ac.id',
        category: 'Pendaftaran Kelas Internasional (ICP)',
        date: '10 Desember 2026',
        status: 'Selesai',
        message: 'Apakah syarat TOEFL untuk kelas internasional bisa menggunakan IELTS?',
    },
];

const sectionConfigs = {
    akademik: {
        eyebrow: { id: 'Akademik', en: 'Academic' },
        title: { id: 'Agenda & Kalender Akademik', en: 'Academic Agenda & Calendar' },
        description: {
            id: 'Kelola jadwal seminar proposal, sidang akhir, dan kalender akademik semester.',
            en: 'Manage proposal seminars, final defenses, and semester academic calendar.',
        },
        fields: [
            { key: 'title', label: 'Kegiatan / Agenda', required: true },
            { key: 'date', label: 'Tanggal', required: true },
            { key: 'category', label: 'Kategori', required: true, defaultValue: 'Akademik' },
        ],
        columns: ['title', 'category', 'date'],
        getInitialRows: () =>
            academicCalendar.map((item, idx) => ({
                id: item.id || idx + 1,
                title: item.event || item.title || item.activity || `Agenda ${idx + 1}`,
                category: item.semester || item.category || 'Kalender Akademik',
                date: item.date || item.period || '-',
            })),
    },
    bagian: {
        eyebrow: { id: 'Struktur Keilmuan', en: 'Academic Divisions' },
        title: { id: 'Kelola Bagian Hukum', en: 'Manage Law Divisions' },
        description: {
            id: 'Daftar 6 bagian hukum di Fakultas Hukum Universitas Syiah Kuala.',
            en: 'List of 6 legal divisions at the Faculty of Law, Universitas Syiah Kuala.',
        },
        fields: [
            { key: 'name', label: 'Nama Bagian', required: true },
            { key: 'head', label: 'Ketua Bagian', required: true },
            { key: 'slug', label: 'Slug URL', required: true },
        ],
        columns: ['name', 'head', 'slug'],
        getInitialRows: () =>
            departments.map((item, idx) => ({
                id: item.id || idx + 1,
                name: item.name,
                head: item.head || 'Ketua Bagian',
                slug: item.slug,
            })),
    },
    informasi: {
        eyebrow: { id: 'Informasi & Kegiatan', en: 'Information & Events' },
        title: { id: 'Kelola Informasi / Berita', en: 'Manage News & Information' },
        description: {
            id: 'Publikasi berita, liputan kegiatan akademik, dan kerja sama fakultas.',
            en: 'Publish news, academic event coverage, and faculty partnerships.',
        },
        fields: [
            { key: 'title', label: 'Judul Berita', required: true },
            { key: 'category', label: 'Kategori', required: true, defaultValue: 'Akademik' },
            { key: 'date', label: 'Tanggal', required: true },
            { key: 'author', label: 'Penulis', defaultValue: 'Humas FH USK' },
        ],
        columns: ['title', 'category', 'date', 'author'],
        getInitialRows: () => news.map((item) => ({ ...item })),
    },
    pengumuman: {
        eyebrow: { id: 'Informasi & Kegiatan', en: 'Information & Events' },
        title: { id: 'Kelola Pengumuman', en: 'Manage Announcements' },
        description: {
            id: 'Kelola pengumuman resmi akademik, beasiswa, dan kegiatan mahasiswa.',
            en: 'Manage official academic announcements, scholarships, and student events.',
        },
        fields: [
            { key: 'title', label: 'Judul Pengumuman', required: true },
            { key: 'category', label: 'Kategori', required: true, defaultValue: 'Pengumuman' },
            { key: 'date', label: 'Tanggal', required: true },
        ],
        columns: ['title', 'category', 'date'],
        getInitialRows: () =>
            announcements.map((item, idx) => ({
                id: item.id || idx + 1,
                title: item.title,
                category: item.category || 'Pengumuman',
                date: item.date || '-',
            })),
    },
    'karya-prestasi': {
        eyebrow: { id: 'Informasi & Kegiatan', en: 'Information & Events' },
        title: { id: 'Kelola Karya & Prestasi', en: 'Manage Works & Achievements' },
        description: {
            id: 'Catat prestasi mahasiswa, delegasi moot court, dan karya ilmiah civitas.',
            en: 'Record student achievements, moot court delegations, and scholarly works.',
        },
        fields: [
            { key: 'title', label: 'Judul Prestasi / Karya', required: true },
            { key: 'category', label: 'Tingkat / Kategori', required: true, defaultValue: 'Nasional' },
            { key: 'year', label: 'Tahun', required: true, defaultValue: '2026' },
        ],
        columns: ['title', 'category', 'year'],
        getInitialRows: () =>
            achievements.map((item, idx) => ({
                id: item.id || idx + 1,
                title: item.title || item.name,
                category: item.level || item.category || 'Nasional',
                year: item.year || item.date || '2026',
            })),
    },
    dosen: {
        eyebrow: { id: 'Direktori', en: 'Directory' },
        title: { id: 'Kelola Direktori Dosen', en: 'Manage Lecturer Directory' },
        description: {
            id: 'Kelola data dosen tetap, bagian keilmuan, dan bidang kepakaran.',
            en: 'Manage faculty members, legal divisions, and areas of expertise.',
        },
        fields: [
            { key: 'name', label: 'Nama Lengkap & Gelar', required: true },
            { key: 'department', label: 'Bagian', required: true, defaultValue: 'Hukum Keperdataan' },
            { key: 'nidn', label: 'NIP / NIDN', defaultValue: '-' },
        ],
        columns: ['name', 'department', 'nidn'],
        getInitialRows: () =>
            lecturers.map((item, idx) => ({
                id: item.id || idx + 1,
                name: item.name,
                department: item.department || item.division || '-',
                nidn: item.nip || item.nidn || '-',
            })),
    },
    dokumen: {
        eyebrow: { id: 'Pusat Unduhan', en: 'Download Center' },
        title: { id: 'Kelola Dokumen', en: 'Manage Documents' },
        description: {
            id: 'Kelola pedoman akademik, SOP, formulir tugas akhir, dan berkas unduhan.',
            en: 'Manage academic guidelines, SOPs, thesis forms, and downloadable files.',
        },
        fields: [
            { key: 'title', label: 'Nama Dokumen', required: true },
            { key: 'category', label: 'Kategori', required: true, defaultValue: 'Pedoman' },
            { key: 'size', label: 'Ukuran File', defaultValue: 'PDF' },
        ],
        columns: ['title', 'category', 'size'],
        getInitialRows: () =>
            documents.map((item, idx) => ({
                id: item.id || idx + 1,
                title: item.title,
                category: item.category || 'Dokumen',
                size: item.size || item.fileSize || 'PDF',
            })),
    },
    pesan: {
        eyebrow: { id: 'Layanan Publik', en: 'Public Service' },
        title: { id: 'Pesan Masuk (Kontak)', en: 'Incoming Messages' },
        description: {
            id: 'Daftar pesan, pertanyaan akademik, dan pengaduan dari formulir kontak.',
            en: 'List of inquiries and feedback submitted through the contact form.',
        },
        fields: [
            { key: 'name', label: 'Pengirim', required: true },
            { key: 'email', label: 'Email', required: true },
            { key: 'category', label: 'Kategori', required: true },
            { key: 'status', label: 'Status', defaultValue: 'Baru' },
        ],
        columns: ['name', 'category', 'date', 'status'],
        getInitialRows: () => sampleMessages.map((item) => ({ ...item })),
    },
};

const PER_PAGE_OPTIONS = [5, 10, 20, 30, 50, 100];

export default function AdminSection({ section }) {
    const { t, lang } = useLanguage();
    const config = sectionConfigs[section] || sectionConfigs.informasi;

    const [rows, setRows] = useState(() => config.getInitialRows());
    const [search, setSearch] = useState('');
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({});

    useEffect(() => {
        setRows(config.getInitialRows());
        setSearch('');
        setCurrentPage(1);
        setModalOpen(false);
        setEditingId(null);
    }, [section]);

    const filteredRows = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return rows;
        return rows.filter((row) =>
            Object.values(row).some((val) => String(val ?? '').toLowerCase().includes(q)),
        );
    }, [rows, search]);

    const totalPages = Math.max(1, Math.ceil(filteredRows.length / perPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * perPage;
    const paginatedRows = useMemo(
        () => filteredRows.slice(startIndex, startIndex + perPage),
        [filteredRows, startIndex, perPage],
    );

    const openCreateModal = () => {
        const initial = {};
        config.fields.forEach((f) => {
            initial[f.key] = f.defaultValue || '';
        });
        setForm(initial);
        setEditingId(null);
        setModalOpen(true);
    };

    const openEditModal = (row) => {
        const initial = {};
        config.fields.forEach((f) => {
            initial[f.key] = row[f.key] ?? '';
        });
        setForm(initial);
        setEditingId(row.id);
        setModalOpen(true);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (editingId !== null) {
            setRows((prev) =>
                prev.map((row) => (row.id === editingId ? { ...row, ...form } : row)),
            );
        } else {
            const nextId = rows.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;
            setRows((prev) => [{ id: nextId, date: '17 Desember 2026', ...form }, ...prev]);
        }
        setModalOpen(false);
    };

    const handleDelete = (id) => {
        setRows((prev) => prev.filter((row) => row.id !== id));
    };

    return (
        <AdminLayout eyebrow={config.eyebrow[lang]} title={config.title[lang]}>
            {/* Header & Actions */}
            <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-gold-500/25 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">{config.description[lang]}</p>
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="shrink-0 rounded-xl bg-primary-700 px-4 py-2.5 text-xs font-bold text-white shadow-maroon transition-colors hover:bg-primary-800"
                >
                    + {t('Tambah Data', 'Add New')}
                </button>
            </div>

            {/* Search, Per-Page Filter & Count */}
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        placeholder={t('Cari data...', 'Search items...')}
                        className="w-full rounded-xl border border-gold-500/25 bg-white px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20 sm:max-w-sm"
                    />
                    <div className="flex items-center gap-2">
                        <label htmlFor="per-page-select" className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                            {t('Tampilkan', 'Show')}
                        </label>
                        <select
                            id="per-page-select"
                            value={perPage}
                            onChange={(e) => {
                                setPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="rounded-xl border border-gold-500/25 bg-white px-3 py-2.5 text-xs font-bold text-primary-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                        >
                            {PER_PAGE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt} {t('data', 'entries')}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <p className="text-xs font-semibold text-gray-500">
                    {filteredRows.length === 0
                        ? t('0 data', '0 items')
                        : `${t('Menampilkan', 'Showing')} ${startIndex + 1}–${Math.min(startIndex + perPage, filteredRows.length)} ${t('dari', 'of')} ${filteredRows.length} ${t('data', 'items')}`}
                </p>
            </div>

            {/* Data Table */}
            <div className="overflow-hidden rounded-2xl border border-gold-500/25 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gold-500/15 text-left text-sm">
                        <thead className="bg-maroon-gradient text-white">
                            <tr>
                                <th className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">#</th>
                                {config.columns.map((col) => (
                                    <th key={col} className="px-5 py-3.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">
                                        {col}
                                    </th>
                                ))}
                                <th className="px-5 py-3.5 text-right text-[10px] font-bold uppercase tracking-wider text-gold-300">
                                    {t('Aksi', 'Actions')}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gold-500/15">
                            {filteredRows.length === 0 ? (
                                <tr>
                                    <td colSpan={config.columns.length + 2} className="px-5 py-10 text-center text-xs text-gray-500">
                                        {t('Tidak ada data yang cocok.', 'No matching records found.')}
                                    </td>
                                </tr>
                            ) : (
                                paginatedRows.map((row, index) => (
                                    <tr key={row.id} className="transition-colors hover:bg-ivory">
                                        <td className="px-5 py-3.5 text-xs font-semibold text-gray-400">{startIndex + index + 1}</td>
                                        {config.columns.map((col, colIndex) => (
                                            <td
                                                key={col}
                                                className={`px-5 py-3.5 text-xs ${
                                                    colIndex === 0 ? 'font-semibold text-primary-900' : 'text-gray-600'
                                                }`}
                                            >
                                                {col === 'category' || col === 'status' ? (
                                                    <span className="inline-flex rounded-full bg-gold-50 px-2.5 py-0.5 text-[11px] font-bold text-gold-700">
                                                        {row[col] || '-'}
                                                    </span>
                                                ) : (
                                                    row[col] || '-'
                                                )}
                                            </td>
                                        ))}
                                        <td className="whitespace-nowrap px-5 py-3.5 text-right text-xs">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(row)}
                                                className="mr-2 rounded-lg border border-gold-500/35 px-2.5 py-1 font-semibold text-primary-800 transition-colors hover:bg-gold-50"
                                            >
                                                {t('Edit', 'Edit')}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(row.id)}
                                                className="rounded-lg border border-primary-200 px-2.5 py-1 font-semibold text-primary-700 transition-colors hover:bg-primary-50"
                                            >
                                                {t('Hapus', 'Delete')}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/15 bg-ivory/60 px-5 py-3.5">
                        <p className="text-xs font-medium text-gray-500">
                            {t('Halaman', 'Page')} <span className="font-bold text-primary-900">{safePage}</span> {t('dari', 'of')} {totalPages}
                        </p>
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                disabled={safePage <= 1}
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                className="rounded-lg border border-gold-500/30 bg-white px-3 py-1.5 text-xs font-semibold text-primary-800 transition-colors hover:bg-gold-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {t('Sebelumnya', 'Previous')}
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() => setCurrentPage(page)}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                                        page === safePage
                                            ? 'bg-primary-700 text-white shadow-sm'
                                            : 'border border-gold-500/30 bg-white text-primary-800 hover:bg-gold-50'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                type="button"
                                disabled={safePage >= totalPages}
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                className="rounded-lg border border-gold-500/30 bg-white px-3 py-1.5 text-xs font-semibold text-primary-800 transition-colors hover:bg-gold-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {t('Berikutnya', 'Next')}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal Tambah / Edit */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-gold-500/30 bg-white shadow-2xl">
                        <div className="h-1 w-full bg-gold-gradient" />
                        <div className="border-b border-gold-500/15 px-6 py-4">
                            <h3 className="font-display text-lg font-bold text-primary-900">
                                {editingId !== null ? t('Edit Data', 'Edit Record') : t('Tambah Data Baru', 'Add New Record')}
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4 p-6">
                            {config.fields.map((field) => (
                                <div key={field.key}>
                                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                        {field.label} {field.required ? '*' : ''}
                                    </label>
                                    <input
                                        type="text"
                                        required={field.required}
                                        value={form[field.key] ?? ''}
                                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                                        className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                    />
                                </div>
                            ))}
                            <div className="flex justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="rounded-xl border border-gold-500/30 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50"
                                >
                                    {t('Batal', 'Cancel')}
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-primary-700 px-5 py-2 text-xs font-bold text-white shadow-maroon hover:bg-primary-800"
                                >
                                    {t('Simpan', 'Save')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
