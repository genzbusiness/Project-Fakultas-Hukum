import { Link } from '@inertiajs/react';

export default function NewsCard({ title, excerpt, date, category, slug, image }) {
    const categoryColors = {
        Akademik: 'bg-primary-700 text-gold-100',
        Prestasi: 'bg-gold-gradient text-primary-900',
        Kemahasiswaan: 'bg-primary-600 text-white',
        'Kelas Internasional': 'bg-gold-700 text-white',
        'Kerja Sama': 'bg-primary-800 text-gold-200',
        Penelitian: 'bg-gold-700 text-white',
        Pengumuman: 'bg-primary-500 text-white',
    };

    const colorClass = categoryColors[category] || 'bg-primary-700 text-gold-100';

    return (
        <Link
            href={slug ? `/berita/${slug}` : '#'}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-primary-900/10"
        >
            <div className="relative h-48 overflow-hidden bg-primary-900">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-maroon-gradient">
                        <svg className="h-14 w-14 text-gold-500/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/45 via-transparent to-transparent" />
                {category && (
                    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-sm ${colorClass}`}>
                        {category}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
                    <svg className="h-3.5 w-3.5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{date}</span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors duration-200 group-hover:text-primary-700">
                    {title}
                </h3>

                <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-gray-500">{excerpt}</p>

                <div className="mt-4 flex items-center gap-1.5 border-t border-gold-500/15 pt-3 text-xs font-bold uppercase tracking-wider text-primary-700 transition-colors group-hover:text-gold-700">
                    <span>Baca Selengkapnya</span>
                    <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </div>
        </Link>
    );
}
