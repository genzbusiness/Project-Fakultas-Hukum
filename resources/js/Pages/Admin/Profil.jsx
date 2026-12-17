import { useState } from 'react';
import AdminLayout from '../../Layouts/AdminLayout';
import { useLanguage } from '../../i18n/LanguageContext';
import { faculty as initialFaculty, leadership as initialLeadership, stats as initialStats } from '../../data/fhUsk';

export default function AdminProfil() {
    const { t } = useLanguage();
    const [facultyForm, setFacultyForm] = useState(initialFaculty);
    const [statsForm, setStatsForm] = useState(initialStats);
    const [deanForm, setDeanForm] = useState(initialLeadership.dean);
    const [saved, setSaved] = useState(false);

    const handleSave = (event) => {
        event.preventDefault();
        setSaved(true);
        window.setTimeout(() => setSaved(false), 3000);
    };

    const updateStat = (index, value) => {
        setStatsForm((prev) =>
            prev.map((item, idx) => (idx === index ? { ...item, number: Number(value) || 0 } : item)),
        );
    };

    return (
        <AdminLayout
            eyebrow={t('Identitas & Statistik', 'Identity & Statistics')}
            title={t('Profil Fakultas & Angka', 'Faculty Profile & Stats')}
        >
            {saved && (
                <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                    {t(
                        'Perubahan profil & statistik berhasil disimpan pada sesi ini.',
                        'Profile & statistics changes have been saved for this session.',
                    )}
                </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
                {/* Identitas Fakultas */}
                <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                    <h2 className="font-display text-lg font-bold text-primary-900">
                        {t('Informasi Umum Fakultas', 'General Faculty Information')}
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Nama Fakultas', 'Faculty Name')}
                            </label>
                            <input
                                type="text"
                                value={facultyForm.name}
                                onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Email Resmi', 'Official Email')}
                            </label>
                            <input
                                type="email"
                                value={facultyForm.email}
                                onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Telepon', 'Phone')}
                            </label>
                            <input
                                type="text"
                                value={facultyForm.phone}
                                onChange={(e) => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Situs Web', 'Website')}
                            </label>
                            <input
                                type="text"
                                value={facultyForm.website}
                                onChange={(e) => setFacultyForm({ ...facultyForm, website: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Alamat Kampus', 'Campus Address')}
                            </label>
                            <input
                                type="text"
                                value={facultyForm.address}
                                onChange={(e) => setFacultyForm({ ...facultyForm, address: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                    </div>
                </div>

                {/* FH USK dalam Angka */}
                <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                    <h2 className="font-display text-lg font-bold text-primary-900">
                        {t('FH USK dalam Angka', 'FH USK in Numbers')}
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {statsForm.map((item, idx) => (
                            <div key={item.label}>
                                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                    {item.label}
                                </label>
                                <input
                                    type="number"
                                    value={item.number}
                                    onChange={(e) => updateStat(idx, e.target.value)}
                                    className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm font-bold text-primary-900 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Profil Dekan */}
                <div className="rounded-2xl border border-gold-500/25 bg-white p-6 shadow-sm">
                    <h2 className="font-display text-lg font-bold text-primary-900">
                        {t('Pimpinan Fakultas (Dekan)', 'Faculty Leadership (Dean)')}
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Nama Dekan', 'Dean Name')}
                            </label>
                            <input
                                type="text"
                                value={deanForm.name}
                                onChange={(e) => setDeanForm({ ...deanForm, name: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Jabatan', 'Position')}
                            </label>
                            <input
                                type="text"
                                value={deanForm.position}
                                onChange={(e) => setDeanForm({ ...deanForm, position: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                {t('Periode', 'Period')}
                            </label>
                            <input
                                type="text"
                                value={deanForm.period}
                                onChange={(e) => setDeanForm({ ...deanForm, period: e.target.value })}
                                className="w-full rounded-xl border border-gold-500/25 bg-ivory px-4 py-2.5 text-sm focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="rounded-xl bg-primary-700 px-6 py-3 text-sm font-bold text-white shadow-maroon transition-colors hover:bg-primary-800"
                    >
                        {t('Simpan Perubahan', 'Save Changes')}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
