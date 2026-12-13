import { Link } from '@inertiajs/react';
import { useLanguage } from '../i18n/LanguageContext';

const breadcrumbLabels = {
    Beranda: 'Home',
    Profil: 'Profile',
    Akademik: 'Academic',
    Departemen: 'Departments',
    Berita: 'News',
    Dosen: 'Lecturers',
    'Kelas Internasional': 'International Class',
    Kontak: 'Contact',
    'Karya & Prestasi': 'Works & Achievements',
    Pengumuman: 'Announcements',
    Dokumen: 'Documents',
    'Sejarah & Visi Misi': 'History & Vision',
    'Profil Pimpinan': 'Leadership Profile',
    'Struktur Organisasi': 'Organizational Structure',
    Akreditasi: 'Accreditation',
    'Jadwal Kuliah': 'Class Schedule',
    'Daftar Pembimbing': 'Thesis Advisors',
    'Seminar Proposal': 'Proposal Seminar',
    'Sidang Akhir': 'Final Defense',
    'Kalender Akademik': 'Academic Calendar',
};

export default function Breadcrumb({ items = [] }) {
    const { lang, t } = useLanguage();
    const translateLabel = (label) => (lang === 'en' ? breadcrumbLabels[label] || label : label);

    return (
        <nav aria-label={t('Breadcrumb', 'Breadcrumb')} className="border-y border-gold-500/20 bg-ivory-dark/60">
            <div className="mx-auto max-w-7xl px-4 py-3">
                <ol className="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
                    <li className="flex items-center">
                        <Link
                            href="/"
                            className="flex items-center gap-1.5 font-medium text-gray-500 transition-colors hover:text-primary-700"
                        >
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            <span>{t('Beranda', 'Home')}</span>
                        </Link>
                    </li>

                    {items.map((item, index) => {
                        const isLast = index === items.length - 1;
                        return (
                            <li key={index} className="flex items-center">
                                <svg className="mx-1 h-3.5 w-3.5 text-gold-500/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                                {isLast ? (
                                    <span className="font-semibold text-primary-700">{translateLabel(item.label)}</span>
                                ) : (
                                    <Link href={item.href} className="font-medium text-gray-500 transition-colors hover:text-primary-700">
                                        {translateLabel(item.label)}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </nav>
    );
}
