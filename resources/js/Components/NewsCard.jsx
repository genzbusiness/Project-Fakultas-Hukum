import { Link } from '@inertiajs/react';

export default function NewsCard({ title, excerpt, date, category, slug, image }) {
    const categoryColors = {
        Akademik: 'bg-red-100 text-red-800',
        Kegiatan: 'bg-green-100 text-green-800',
        Pengumuman: 'bg-yellow-100 text-yellow-800',
        Prestasi: 'bg-purple-100 text-purple-800',
        Penelitian: 'bg-amber-100 text-amber-800',
    };

    const colorClass = categoryColors[category] || 'bg-gray-100 text-gray-800';

    return (
        <Link
            href={slug ? `/berita/${slug}` : '#'}
            className="group block bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
        >
            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#7f1d1d] to-[#991b1b] flex items-center justify-center">
                        <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                )}
                {/* Category Badge */}
                {category && (
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
                        {category}
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{date}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#991b1b] transition-colors duration-200">
                    {title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{excerpt}</p>

                {/* Read More */}
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[#991b1b] group-hover:text-[#d4a843] transition-colors duration-200">
                    <span>Baca Selengkapnya</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </div>
        </Link>
    );
}
